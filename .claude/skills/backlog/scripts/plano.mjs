// Verificador do Planejamento do Sistema (docs/PLANEJAMENTO.md) do repositório atual.
//
//   node .claude/skills/backlog/scripts/plano.mjs [checar] [--hook] [--json]
//       saúde do plano: commits sem atualizar o plano, funcionalidades construídas em cima de
//       premissa não confirmada, referências quebradas, números divergentes
//   node .claude/skills/backlog/scripts/plano.mjs ref M2.F3
//       pode construir? a funcionalidade, o estado, as premissas e as perguntas que a travam
//   node .claude/skills/backlog/scripts/plano.mjs modulo M2
//       o texto do módulo, para ler só o que importa
//
// Sem dependências. Mantido no monorepo da Scalasys (.claude/skills/backlog/scripts) e copiado
// para cada repositório de cliente; o modelo do planejamento está em docs/planejamento-sistema.
import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

export const ESTADOS = ['ideia', 'a detalhar', 'pronta', 'em construção', 'em validação', 'em produção', 'aceita']
// Até onde o agente leva uma funcionalidade sozinho; o resto é decisão humana
export const AGENTE_ATE = 'em validação'
const CONSTRUIVEL = ['pronta', 'em construção', 'em validação', 'em produção', 'aceita']
export const REF_RE = /\b(M\d+\.F\d+)\b/g

const sh = (cmd, cwd) => { try { return execSync(cmd, { cwd, stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8' }).trim() } catch { return '' } }

export function raizRepo() {
  const g = sh('git rev-parse --show-toplevel', process.cwd())
  if (g && fs.existsSync(path.join(g, 'docs', 'PLANEJAMENTO.md'))) return g
  const daqui = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..')
  if (fs.existsSync(path.join(daqui, 'docs', 'PLANEJAMENTO.md'))) return daqui
  return g || null
}

const celulas = l => l.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(c => c.trim())
const status = s => /🟢/.test(s) ? 'conf' : /🔴/.test(s) ? 'der' : /⚪/.test(s) ? 'sub' : /🟡/.test(s) ? (/assumida/i.test(s) ? 'assum' : 'hip') : '?'
export const ST = { conf: '🟢 confirmada', hip: '🟡 hipótese', assum: '🟡 assumida', der: '🔴 derrubada', sub: '⚪ substituída', '?': 'sem status' }

export function lerPlano(raiz = raizRepo()) {
  if (!raiz) return null
  const arq = path.join(raiz, 'docs', 'PLANEJAMENTO.md')
  if (!fs.existsSync(arq)) return null
  const txt = fs.readFileSync(arq, 'utf8')
  const linhas = txt.split(/\r?\n/)
  const fm = {}
  const mf = txt.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (mf) for (const l of mf[1].split(/\r?\n/)) { const m = l.match(/^(\w+):\s*"?(.*?)"?\s*$/); if (m) fm[m[1]] = m[2] }
  const P = { raiz, arq, fm, linhas, modulos: [], premissas: new Map(), funcs: new Map(), perguntas: [], avanco: new Map() }
  let mod = null
  for (let i = 0; i < linhas.length; i++) {
    const l = linhas[i]
    const h = l.match(/^###\s+(M\d+)\s*·\s*(.+)$/)
    if (h) { mod = { ref: h[1], nome: h[2].trim(), linha: i }; P.modulos.push(mod); continue }
    if (/^##\s/.test(l)) mod = null
    // tabela: cabeçalho seguido de separador
    if (!/^\s*\|/.test(l) || !/^\s*\|[\s:|-]+\|\s*$/.test(linhas[i + 1] || '')) continue
    const cab = celulas(l).map(c => c.toLowerCase())
    const col = nome => cab.findIndex(c => c.startsWith(nome))
    let j = i + 2
    for (; j < linhas.length && /^\s*\|/.test(linhas[j]); j++) {
      const c = celulas(linhas[j])
      const id = (c[0] || '').replace(/[`*]/g, '')
      if (/^(PG|P\d+)\.\d+$/.test(id) && col('status') >= 0) P.premissas.set(id, { id, texto: c[1], st: status(c[col('status')] || ''), bruto: c[col('status')], mod: mod?.ref || null, linha: j + 1 })
      else if (/^M\d+\.F\d+$/.test(id) && col('estado') >= 0) {
        const est = ((c[col('estado')] || '').match(/`([^`]+)`/) || [])[1] || (c[col('estado')] || '').trim()
        // funcionalidade substituída ou derrubada aponta para outra e sai da conta (MODELO: IDs não se reaproveitam)
        if (/^(substitu|derrubad|removid)/i.test(est)) continue
        const ap = col('apoia') >= 0 ? (c[col('apoia')] || '') : ''
        P.funcs.set(id, { ref: id, nome: c[1], pronto: col('pronto') >= 0 ? c[col('pronto')] : '', apoia: [...ap.matchAll(/\b(PG|P\d+)\.\d+\b/g)].map(m => m[0]), estado: est, mod: id.split('.')[0], linha: j + 1 })
      } else if (/^Q[\dG]+\.\d+$/.test(id) && col('bloqueia') >= 0) P.perguntas.push({ id, texto: c[1], para: c[col('para')] || '', bloqueia: c[col('bloqueia')] || '', desde: col('desde') >= 0 ? c[col('desde')] : '', mod: mod?.ref || null })
      else if (/^M\d+$/.test(id) && col('avanço') >= 0) P.avanco.set(id, c[col('avanço')])
    }
    i = j - 1
  }
  return P
}

export const contaFuncs = (P, ref) => {
  const fs_ = [...P.funcs.values()].filter(f => !ref || f.mod === ref)
  return { total: fs_.length, noAr: fs_.filter(f => f.estado === 'em produção' || f.estado === 'aceita').length }
}

// As perguntas abertas que travam uma funcionalidade (pela coluna Bloqueia: "M1.F2", "M3.F2 a F4", "M4 inteiro")
export function travas(P, ref) {
  const [m, f] = ref.split('.')
  const n = +f.slice(1)
  return P.perguntas.filter(q => {
    const b = q.bloqueia
    if (new RegExp(`\\b${ref.replace('.', '\\.')}\\b`).test(b)) return true
    if (new RegExp(`\\b${m}\\s+inteiro\\b`, 'i').test(b)) return true
    const r = b.match(new RegExp(`\\b${m}\\.F(\\d+)\\s*a\\s*F?(\\d+)`))
    return r ? n >= +r[1] && n <= +r[2] : false
  })
}

// Pode construir? Devolve { ok, motivos[] }
export function podeConstruir(P, ref) {
  const f = P.funcs.get(ref)
  if (!f) return { ok: false, motivos: [`${ref} não existe no plano: é mudança de escopo`] }
  const motivos = []
  if (!CONSTRUIVEL.includes(f.estado)) motivos.push(`está \`${f.estado}\`; só se constrói a partir de \`pronta\` (quem marca \`pronta\` é o responsável Scalasys)`)
  for (const id of f.apoia) {
    const p = P.premissas.get(id)
    if (!p) motivos.push(`apoia-se em ${id}, que não existe no plano`)
    else if (p.st === 'der' || p.st === 'sub') motivos.push(`apoia-se em ${id} (${ST[p.st]}): não construir em cima dela`)
    else if (p.st === 'hip') motivos.push(`apoia-se em ${id} (🟡 hipótese, não assumida)`)
  }
  const q = travas(P, ref)
  if (q.length) motivos.push(`pergunta aberta: ${q.map(x => x.id).join(', ')}`)
  return { ok: motivos.length === 0, motivos, func: f, travas: q }
}

function checar(P) {
  const avisos = []
  const add = (nivel, t) => avisos.push({ nivel, t })
  // 1. o plano acompanha o código?
  const ult = sh('git log -1 --format=%H%x09%cs -- docs/PLANEJAMENTO.md', P.raiz)
  let commits = []
  if (ult) {
    const [sha, data] = ult.split('\t')
    // só conta commit que pode ter mudado funcionalidade: fica de fora o `base` (técnico, sem
    // funcionalidade nova) e o que só mexe em .claude/, docs/ ou arquivos .md
    commits = sh(`git log ${sha}..HEAD --no-merges --format=%x01%s --name-only`, P.raiz).split('\x01').filter(Boolean)
      .map(b => { const [s, ...fs] = b.split('\n').filter(Boolean); return { s, fs } })
      .filter(c => !/^base\b/i.test(c.s) && c.fs.some(f => !/^(\.claude\/|docs\/)|\.md$/i.test(f)))
      .map(c => c.s)
    if (commits.length) {
      const semRef = commits.filter(s => !/\bM\d+(\.F\d+)?\b|\bbase\b/i.test(s))
      add(commits.length >= 5 ? 'alto' : 'medio', `${commits.length} commit(s) desde a última atualização do plano (${data.split('-').reverse().slice(0, 2).join('/')}); ${semRef.length} sem referência M.F. Atualize o estado das funcionalidades que eles mexeram e o Histórico. Últimos: ${commits.slice(0, 4).map(s => `"${s.length > 70 ? s.slice(0, 69) + '…' : s}"`).join('; ')}`)
    }
  }
  // 2. construído em cima de premissa que não sustenta
  const emObra = [...P.funcs.values()].filter(f => ['pronta', 'em construção', 'em validação'].includes(f.estado))
  const ruins = [], fracas = []
  for (const f of emObra) for (const id of f.apoia) {
    const p = P.premissas.get(id)
    if (!p) continue
    if (p.st === 'der' || p.st === 'sub') ruins.push(`${f.ref} → ${id}`)
    else if (p.st === 'hip') fracas.push(`${f.ref} → ${id}`)
  }
  if (ruins.length) add('alto', `Funcionalidade em obra apoiada em premissa derrubada ou substituída: ${ruins.join(', ')}`)
  if (fracas.length) add('medio', `${fracas.length} funcionalidade(s) \`pronta\`, \`em construção\` ou \`em validação\` apoiadas em 🟡 hipótese não assumida (confirme com o cliente ou marque \`🟡 assumida\` com a decisão): ${fracas.slice(0, 8).join(', ')}${fracas.length > 8 ? '…' : ''}`)
  // 3. referências quebradas
  const quebradas = []
  for (const f of P.funcs.values()) for (const id of f.apoia) if (!P.premissas.has(id)) quebradas.push(`${f.ref} apoia-se em ${id}`)
  for (const q of P.perguntas) for (const m of q.bloqueia.matchAll(REF_RE)) if (!P.funcs.has(m[1])) quebradas.push(`${q.id} bloqueia ${m[1]}`)
  if (quebradas.length) add('medio', `Referência que não existe: ${quebradas.slice(0, 8).join('; ')}${quebradas.length > 8 ? '…' : ''}`)
  const semEstado = [...P.funcs.values()].filter(f => !ESTADOS.includes(f.estado))
  if (semEstado.length) add('medio', `Estado fora da lista: ${semEstado.map(f => `${f.ref} (${f.estado || 'vazio'})`).join(', ')}`)
  // 4. números da seção 4 e do roadmap.json
  const div = []
  for (const m of P.modulos) {
    const c = contaFuncs(P, m.ref)
    const a = P.avanco.get(m.ref)
    if (a && a.replace(/\s/g, '') !== `${c.noAr}/${c.total}`) div.push(`${m.ref} seção 4 diz ${a}, contando dá ${c.noAr}/${c.total}`)
  }
  const rj = path.join(P.raiz, 'docs', 'roadmap.json')
  if (fs.existsSync(rj)) {
    try {
      const R = JSON.parse(fs.readFileSync(rj, 'utf8'))
      for (const m of R.modulos || []) {
        if (!m.ref || !P.modulos.some(x => x.ref === m.ref)) continue
        const c = contaFuncs(P, m.ref)
        if (m.f != null && m.f !== c.total) div.push(`${m.ref} roadmap.json diz ${m.f} funcionalidades, o plano tem ${c.total}`)
        else if (m.fNoAr != null && m.fNoAr !== c.noAr) div.push(`${m.ref} roadmap.json diz ${m.fNoAr} no ar, o plano tem ${c.noAr}`)
      }
    } catch { div.push('docs/roadmap.json não abre como JSON') }
  }
  if (div.length) add('baixo', `Números desatualizados: ${div.slice(0, 6).join('; ')}${div.length > 6 ? '…' : ''}`)
  return { avisos, commits }
}

function resumo(P) {
  const e = {}
  for (const f of P.funcs.values()) e[f.estado] = (e[f.estado] || 0) + 1
  const ps = [...P.premissas.values()]
  const conf = ps.filter(p => p.st === 'conf').length
  const prontas = [...P.funcs.values()].filter(f => f.estado === 'pronta').map(f => f.ref)
  return { e, prem: { total: ps.length, conf, assum: ps.filter(p => p.st === 'assum').length, hip: ps.filter(p => p.st === 'hip').length }, prontas, perguntas: P.perguntas.length }
}

const REGRAS = [
  'Só se constrói funcionalidade `pronta` (ou já em construção, validação ou produção). `ideia` e `a detalhar` não se constroem: quem marca `pronta` é o responsável Scalasys.',
  'Todo trabalho tem referência: item do backlog e commit citam a funcionalidade (ex.: `M2.F3 · …`), ou `base` para trabalho técnico que não acrescenta funcionalidade (segurança, build, dados de teste).',
  'Pedido que não está no plano não vira tarefa: `/backlog criar --fora-do-plano` e espera a decisão de escopo.',
  'O agente leva a funcionalidade de `pronta` até `em validação`, no mesmo commit do código. `em produção` e `aceita` são de pessoas.',
  'Antes de construir: `node .claude/skills/backlog/scripts/plano.mjs ref M2.F3` diz se pode e o que trava.'
]

// ---------- linha de comando ----------
const principal = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (principal) {
  const args = process.argv.slice(2)
  const HOOK = args.includes('--hook'), JSONO = args.includes('--json')
  const pos = args.filter(a => !a.startsWith('--'))
  const acao = pos[0] || 'checar'
  const P = lerPlano()
  if (!P) { if (!HOOK) console.error('Este repositório não tem docs/PLANEJAMENTO.md.'); process.exit(HOOK ? 0 : 1) }
  const dt = s => (s || '').split('-').reverse().join('/')

  if (acao === 'ref') {
    const ref = (pos[1] || '').toUpperCase()
    if (!/^M\d+\.F\d+$/.test(ref)) { console.error('uso: plano.mjs ref M2.F3'); process.exit(1) }
    const r = podeConstruir(P, ref)
    if (JSONO) { console.log(JSON.stringify(r, null, 1)); process.exit(0) }
    if (!r.func) { console.log(`✗ ${r.motivos[0]}. Registre com /backlog criar --fora-do-plano.`); process.exit(2) }
    const f = r.func
    console.log(`${r.ok ? '✓ pode construir' : '✗ ainda não'} · ${f.ref} ${f.nome} · \`${f.estado}\` (docs/PLANEJAMENTO.md:${f.linha})`)
    console.log(`  pronto quando: ${f.pronto || '[sem critério]'}`)
    for (const id of f.apoia) { const p = P.premissas.get(id); console.log(`  ${id} ${p ? ST[p.st] : 'não existe'}${p ? ' · ' + p.texto : ''}`) }
    for (const q of r.travas) console.log(`  ${q.id} aberta (${q.para}): ${q.texto}`)
    if (!r.ok) { console.log('  motivo: ' + r.motivos.join('; ')); console.log('  Pare e registre a dúvida no backlog (tipo validacao) para o responsável Scalasys.') }
    process.exit(r.ok ? 0 : 3)
  }

  if (acao === 'modulo') {
    const ref = (pos[1] || '').toUpperCase()
    const m = P.modulos.find(x => x.ref === ref)
    if (!m) { console.error(`Módulo ${ref} não existe. Há: ${P.modulos.map(x => x.ref).join(', ')}`); process.exit(1) }
    let fim = P.linhas.findIndex((l, i) => i > m.linha && (/^###\s+M\d+/.test(l) || /^##\s/.test(l)))
    if (fim < 0) fim = P.linhas.length
    console.log(P.linhas.slice(m.linha, fim).join('\n').trim())
    process.exit(0)
  }

  const { avisos } = checar(P)
  const R = resumo(P)
  if (JSONO) { console.log(JSON.stringify({ versao: P.fm.versao, atualizado: P.fm.atualizado_em, resumo: R, avisos }, null, 1)); process.exit(0) }
  const L = [`# Plano do sistema · docs/PLANEJAMENTO.md v${P.fm.versao || '?'} (atualizado ${dt(P.fm.atualizado_em)})`,
    `${P.funcs.size} funcionalidades: ${ESTADOS.filter(k => R.e[k]).map(k => `${R.e[k]} ${k}`).join(' · ')}. Premissas: ${R.prem.conf}/${R.prem.total} confirmadas${R.prem.assum ? `, ${R.prem.assum} assumidas` : ''}. ${R.perguntas} perguntas abertas.`,
    R.prontas.length ? `Prontas para construir: ${R.prontas.join(', ')}.` : 'Nenhuma funcionalidade `pronta`: construção nova depende de decisão do responsável Scalasys.']
  const ord = { alto: 0, medio: 1, baixo: 2 }
  if (avisos.length) { L.push('', '## Atenção'); for (const a of avisos.sort((x, y) => ord[x.nivel] - ord[y.nivel])) L.push(`- ${a.nivel === 'alto' ? '**' : ''}${a.t}${a.nivel === 'alto' ? '**' : ''}`) }
  L.push('', '## Regras do plano', ...REGRAS.map(r => '- ' + r))
  console.log(L.join('\n'))
  process.exit(0)
}
