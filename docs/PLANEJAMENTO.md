---
documento: planejamento-do-sistema
modelo: "1.0"
cliente: "Lúcia Cílio · Office Consulting"
cliente_id: "52b83a81-a61f-4a4c-98a5-b8b1b43c9ee5"
projeto_id: "[a preencher]"
sistema: "Plataforma LC Office"
produto: "ScalaSys (sob medida)"
versao: "1.0"
atualizado_em: "2026-12-16"
anexo_i: "[sem Anexo I; contrato de 14/05/2026, com desenvolvimento até 14/11/2026]"
---

# Planejamento do Sistema · LC Office · Plataforma LC Office

> Norte do desenvolvimento. Diz o que o sistema é, módulo por módulo, e em quais premissas cada
> decisão se apoia. Quem constrói (pessoa ou agente) lê antes de começar e atualiza ao terminar.
> Não é peça contratual.
> Modelo e guia: `docs/planejamento-sistema/` no repositório interno da Scalasys.

**Marcadores**

- `[colchetes]`: falta preencher ou validar.
- Premissa: 🟡 hipótese · 🟡 assumida (hipótese que aceitamos construir em cima, com a decisão: `🟡 assumida D.006`) · 🟢 confirmada · 🔴 derrubada · ⚪ substituída
- Funcionalidade: `ideia` · `a detalhar` · `pronta` · `em construção` · `em validação` · `em produção` · `aceita`
- IDs nunca se reaproveitam. O que muda ganha um ID novo e o antigo aponta para ele.

**Estado desta versão.** Primeira versão deste documento, escrita com a plataforma já no ar. Ela
junta o que estava espalhado: as 17 reuniões de 16/07 a 03/12, o histórico do git (340 commits na
`main`, de 13/05 a 25/11), o backlog do sistema interno, os planos e as auditorias da pasta `docs/`.
O desenvolvimento do contrato terminou a 14/11, com acertos de fecho até 25/11. Desde então a
plataforma está em uso e em pausa de desenvolvimento: só correções. O próximo ciclo ainda não está
combinado; a Lúcia falou em retomar em março ou abril de 2027 (reuniões de 29/10 e 03/12).

**Onde está o resto.** Este documento aponta para os outros em vez de repeti-los:

- `CLAUDE.md`: como o código está organizado, regras técnicas e pegadinhas.
- `docs/PLANO_MELHORIAS.md`, `docs/PLANO_CONSULTORIA.md`, `docs/PLANO_ESG.md`: desenho original da
  Contabilidade, da consultoria (base IHK) e da ESG.
- `docs/auditorias/`: QA de interface (13/08), segurança e RGPD (21/08), jornada do cliente (05/10),
  permissões (11/10) e simplificação (12/10).
- `docs/Guia-da-Plataforma-Origem-dos-Dados.pdf`: de onde vem cada número, ecrã a ecrã.
- `BACKLOG.md`: arquivo morto desde 14/10/2026. A lista viva é o backlog do sistema interno (`/backlog`).

---

## 1. Ficha

| | |
|---|---|
| Cliente e decisor | Lúcia Cílio · Office Consulting (contabilista certificada em Portugal, consultora de negócio e ESG, clientes em Portugal e na Alemanha) · a Lúcia decide escopo, prioridade e aceite |
| Contatos por área | Letícia (administradora desde 08/10; consultorias, marketing, horas e sugestões por WhatsApp) · consultora fiscal da Lúcia (categorias de despesa e validação da conciliação) · advogada da Lúcia (contratos e pacote RGPD) |
| Produto e período | Plataforma sob medida · contrato de 14/05/2026, desenvolvimento até 14/11/2026 · pausa em dezembro · próximo ciclo [a combinar] |
| Responsável Scalasys | Vinícius (projeto e construção) · Raquel (acompanhamento) |
| Repositório | `vinibohnb-work/lucia-cilio-platform` |
| Ambientes | produção https://app.lcoffice.pt e https://lcoffice.pt/momentos · Supabase "LC Office (EU)" em Frankfurt (produção) e DEV em Frankfurt (só dados fictícios, sem front) |
| Reunião recorrente | semanal de 16/07 a 29/10; desde 29/10 os pedidos chegam por mensagem (decisão da Lúcia) |
| Fontes | reuniões 16/07, 23/07, 30/07, 06/08, 13/08, 20/08, 27/08, 10/09, 18/09, 25/09, 01/10, 08/10, 15/10, 20/10 (duas), 29/10 e 03/12 · git · backlog · `docs/` |

## 2. Norte

**Estrela-guia.** A pergunta "se em 90 dias resolvermos só uma coisa..." não foi feita assim. O que
mais se aproxima, nas palavras da Lúcia: "quero uma solução simples mas que seja útil" (13/08) e,
sobre a conciliação, "o banco no final tem que dar certo na contabilidade" (15/10). Para 2027, o
pedido mais forte é a conciliação bancária: "principalmente na parte das reconciliações bancárias"
(03/12).

**Indicador de referência.** [a definir com a Lúcia] · candidatos: número de clientes com acesso
ativo à plataforma; meses fechados com a conciliação a bater com o Livro de Caixa; tempo para fechar
o mês de um cliente.

**O que não pode quebrar.**

- Um cliente nunca vê dados de outro cliente, nem valores ou notas internas da equipa (25/09, 08/10,
  auditorias de 04/11 e 06/11).
- As regras fiscais seguem o país da empresa, nunca a língua: "não sou certificada em Inglaterra"
  (30/07).
- A contabilidade das clientes que já a usam no dia a dia, em especial o Livro de Caixa e o EÜR.

**Princípios do projeto.**

- O mais simples possível. Simplificar antes de acrescentar; o que ninguém usa sai em vez de ser
  corrigido (25/09 e 08/10).
- Saídas descritivas, não analíticas: a plataforma organiza, a análise é da Lúcia (16/07, 13/08).
- Valores fiscais são estimativas e dizem isso no ecrã (30/07).
- Dados na União Europeia e RGPD desde já, porque a plataforma pode vir a ser vendida (13/08, 21/08).
- Automatizar só o que não agrega valor; a conversa com o cliente é humana (23/07, 30/07).
- Três línguas (PT-PT, DE, EN); a nomenclatura final é revista pela Lúcia (30/07, 04/08).

## 3. Quem usa

| Papel | Quem é hoje | O que faz no sistema | O que não vê |
|---|---|---|---|
| `admin` | Lúcia, Letícia | tudo na Gestão: clientes, agenda, tarefas, horas, mensagens, CRM, marketing, eventos, financeiro, acessos, consultorias e ESG; Contabilidade como demonstração | |
| `comercial` | [sem pessoa fixa hoje] | lista e ficha básica dos clientes, agenda, CRM, horas de atividade | obrigações, documentos, mensagens, notas e horas por cliente; não altera fichas (desde 20/11) |
| `marketing` | [sem pessoa fixa hoje] | o mesmo que o comercial e edita a área de Marketing | o mesmo que o comercial |
| `user` com Contabilidade | clientes com contabilidade completa (ex.: uma cliente alemã desde julho) | Livro de Caixa, conciliação, recorrentes, catálogo, obrigações, reservas, planeamento, preços, EÜR (se DE), documentos e mensagens | dados de outros clientes; notas internas |
| `user` Lite | clientes só com o dia a dia | Início, Painel, Caixa, Recorrentes, Catálogo, Obrigações | o resto da Contabilidade |
| `user` ESG | clientes da consultoria ESG | o caso ESG que a Lúcia marca como visível; comentários por item | o que a Lúcia não liberou; notas internas |
| `user` só consulta | trabalhadores independentes (primeira cliente prevista desde 29/10) | Início e prazos, sem editar nada | valores, PDF do contrato, anexos internos |
| participante de evento | quem esteve no Momentos | perfil, lista de participantes, fotografias, avaliação e opinião, sem conta | dados da Gestão |

## 4. Mapa do sistema

```
┌──────────────────────────────────────────────────────────────────────┐
│ GESTÃO INTERNA (Lúcia e Letícia)                                     │
│ M6 · Gestão do escritório   M8 · Comercial e marketing   M9 · Eventos│
├──────────────────────────────────────────────────────────────────────┤
│ SERVIÇOS                                                             │
│ M4 · Consultoria de negócio        M5 · Consultoria ESG              │
│ M1 · Contabilidade do cliente ── M2 · Conciliação bancária           │
│ M3 · Obrigações fiscais e calendário                                 │
├──────────────────────────────────────────────────────────────────────┤
│ M7 · PORTAL DO CLIENTE (o que o cliente vê, sem valores)             │
├──────────────────────────────────────────────────────────────────────┤
│ M10 · SEGURANÇA E RGPD (Frankfurt, papéis, notas internas, cópias)   │
└──────────────────────────────────────────────────────────────────────┘
```

| Ref | Módulo | Área do Método | Entrega | Estado | Avanço |
|---|---|---|---|---|---|
| M1 | Contabilidade do cliente | Operacional | E1 | em produção, decisões pendentes | 11/17 |
| M2 | Conciliação bancária | Operacional | E1 · E3 · E4 | em produção, uso real a validar | 8/11 |
| M3 | Obrigações fiscais e calendário | Operacional | E1 · E2 | em produção | 4/6 |
| M4 | Consultoria de negócio | Operacional | E1 · E2 | em produção | 4/9 |
| M5 | Consultoria ESG | Operacional | E1 · E2 | em produção | 6/9 |
| M6 | Gestão do escritório | Administrativo | E1 · E2 · E3 · E4 | em produção | 8/11 |
| M7 | Portal do cliente | Operacional | E2 · E3 · E4 | em produção, primeiro acesso só de consulta por abrir | 8/10 |
| M8 | Comercial e marketing | Comercial | E1 · E2 · E4 | em produção, modo comercial por desenhar | 5/11 |
| M9 | Eventos e presença online | Comercial | E2 · E3 | em produção | 6/9 |
| M10 | Segurança e RGPD | Administrativo | E1 · E2 · E3 | em produção, pacote RGPD pendente | 6/9 |

Avanço = funcionalidades `em produção` ou `aceita` ÷ total do módulo. Total: 66 de 102.

## 5. Base técnica

Detalhes de rotina no `CLAUDE.md` deste repositório.

| Tema | Escolha | Por quê |
|---|---|---|
| Aplicação | React 19 + Vite 8, SPA com código dividido por rota, JavaScript; funções Vercel em `api/` | plataforma começou em maio como app contábil e cresceu sobre a mesma base |
| Banco, login, arquivos | Supabase "LC Office (EU)" em Frankfurt, plano com cópias de segurança diárias; DEV separado em Frankfurt | RGPD: dados na UE (migração de 24/08) |
| Hospedagem e publicação | Vercel, funções em `fra1`; todo push na `main` publica em produção; mudanças de outras pessoas entram por Pull Request | não há front de testes; o DEV de banco é usado localmente |
| Migrações | `supabase/migration_NNN.sql` (até à 067), aplicadas à mão: primeiro no DEV, depois na produção; código que depende de uma migração só entra na `main` depois dela | evitar código no ar sem a estrutura no banco |
| Permissões | RLS em tudo; `is_admin()`, `is_equipa()`, `is_portal()`; tabelas só da equipa para as notas internas (063) | a tela esconde, o banco protege (auditorias de 04/11 e 06/11) |
| Dados sensíveis e RGPD | dados fiscais e financeiros de clientes, comprovativos, perfis e fotografias de participantes de eventos; o relatório de consultoria envia a ficha à API da Anthropic (EUA) | pacote RGPD com a advogada pendente (Q10.01) |
| Línguas | PT-PT, DE e EN em `src/i18n/translations.js`; regras fiscais pelo país da empresa | público em dois países |
| Sistemas que saíram | JotForm → `/diagnostico` (29/10) · Notion das consultorias → módulo de consultoria · lista própria de clientes em `clients` → fichas da Gestão [a juntar, M6.F9] | centralizar e cortar assinaturas |

Segredos e senhas nunca entram neste documento.

## 6. Premissas gerais

Tipos: `negócio` · `dado` · `técnica` · `integração` · `operação` · `legal`.

| ID | Premissa | Tipo | Status | Fonte | Atualizada |
|---|---|---|---|---|---|
| PG.01 | Uma plataforma só, com Gestão interna e Serviços, o mesmo login e o mesmo banco | negócio | 🟢 | reuniões 10/09 e 01/10; commit 710ea4d (08/07) | 01/10 |
| PG.02 | O cliente vê só os próprios dados e nada de valores, financeiro interno ou notas da equipa | legal | 🟢 | reuniões 25/09, 01/10 e 08/10; auditoria 04/11 | 20/11 |
| PG.03 | Dados entram à mão ou por ficheiro; sem integração bancária nem fiscal automática | dado | 🟢 | reuniões 16/07 e 13/08 | 13/08 |
| PG.04 | A plataforma descreve e organiza; a análise fica com a Lúcia | negócio | 🟢 | reuniões 16/07 e 13/08 | 13/08 |
| PG.05 | As regras fiscais seguem o país da empresa (PT ou DE), nunca a língua da interface | negócio | 🟢 | reuniões 30/07 e 06/08 | 06/08 |
| PG.06 | Interface em PT-PT, DE e EN; a Lúcia revê a nomenclatura e manda as correções | operação | 🟢 | reuniões 30/07 e 04/08 | 04/08 |
| PG.07 | O mais simples possível: simplificar antes de acrescentar | negócio | 🟢 | reuniões 25/09 e 08/10 | 08/10 |
| PG.08 | Dados na UE e RGPD desde já, porque a plataforma pode vir a ser vendida | legal | 🟢 | reunião 13/08; auditoria 21/08 | 24/08 |
| PG.09 | Valores fiscais são estimativas a confirmar com as Finanças ou o contabilista | legal | 🟢 | reunião 30/07; commit 9f77b5f | 05/08 |
| PG.10 | Automatizar só o que não agrega valor; humano decide | negócio | 🟢 | reuniões 23/07 e 30/07 | 30/07 |
| PG.11 | Mensagens para o cliente saem como texto pronto a copiar para o WhatsApp, sem integração | integração | 🟢 | reuniões 01/10 e 29/10 | 29/10 |
| PG.12 | A plataforma, ou parte dela, vai ser oferecida como licença a microempresas em PT e DE | negócio | 🟡 | reuniões 20/08, 01/10 e 29/10; sem data nem modelo | 03/12 |
| PG.13 | Correções de erros seguem cobertas pelo suporte do contrato; melhorias novas são combinadas à parte | operação | 🟢 | reuniões 25/09, 29/10 e 03/12 | 03/12 |
| PG.14 | O desenvolvimento retoma num ciclo novo no início de 2027 | operação | 🟢 | reuniões 18/09, 25/09, 29/10 e 03/12 | 03/12 |
| PG.15 | O próximo ciclo começa em março ou abril, com a conciliação em primeiro | operação | 🟡 | reuniões 29/10 e 03/12; a data e o escopo não estão combinados | 03/12 |

## 7. Módulos

### M1 · Contabilidade do cliente

**Área:** Operacional · **Entrega:** E1 · **Estado:** em produção, decisões pendentes · **Dono no cliente:** Lúcia · **Prioridade:** 6

**Objetivo.** Antes, a Lúcia acompanhava as clientes por planilhas e não via o que elas lançavam.
Com o módulo, a cliente lança o dia a dia (caixa, banco, recorrentes, catálogo) e a plataforma mostra
IVA, reservas, planeamento e o relatório EÜR alemão; a Lúcia acompanha pela Gestão.

**Triagem.** Necessário: a parte repetitiva (somar, apurar IVA, reservar imposto) passa para a
plataforma. Só você: o enquadramento fiscal de cada cliente fica com a Lúcia (país, regime, serviço).

**Fica fora deste módulo.** Contabilidade de empresas com património (decisão de 29/10); finanças
pessoais (fase 7 do `PLANO_MELHORIAS.md`, nunca pedida de novo).

#### Premissas

| ID | Premissa | Tipo | Status | Fonte | Atualizada |
|---|---|---|---|---|---|
| P1.01 | O público são microempreendedores e trabalhadores independentes em PT e DE | negócio | 🟢 | reuniões 23/07 e 29/10 | 29/10 |
| P1.02 | Com IVA em regime normal, resultado e relatório usam valores líquidos; isento, tudo é custo | negócio | 🟢 | reunião 20/08; commit 7948476 | 21/08 |
| P1.03 | A reserva de imposto calcula-se sem o IVA por pagar | negócio | 🟢 | decisão da Lúcia 15/10; commit c46408a (08/11) | 08/11 |
| P1.04 | A Contabilidade Lite mantém-se | negócio | 🟢 | decisão de 28/10 (backlog) | 28/10 |
| P1.05 | As regras alemãs (IVA, reservas, Familienversicherung) estão certas | legal | 🟡 | construídas a partir das planilhas de uma cliente; sem validação de especialista (06/08) | 06/08 |
| P1.06 | Regime de IVA vazio conta como regime normal em todas as contas | técnica | 🟢 | QA 17/11; commit ee5502e | 20/11 |

#### Funcionalidades

| Ref | Funcionalidade | Pronto quando | Apoia-se em | Estado |
|---|---|---|---|---|
| M1.F1 | Livro de Caixa | caixa e banco, IVA por lançamento, quantidade, movimentos privados, paginação | P1.01 | `aceita` |
| M1.F2 | Dados da empresa | país, regime de IVA, reserva de IR e Segurança Social com ícone (i) | PG.05 | `em produção` |
| M1.F3 | Despesas recorrentes | previsto do mês confirmado como realizado | P1.01 | `em produção` |
| M1.F4 | Painel | resultado, IVA a entregar, reserva de IR na mesma base das Reservas | P1.02, P1.03 | `em produção` |
| M1.F5 | Alerta de limite de lucro | aviso a 80 % e 100 % para a Lúcia e para a cliente | P1.05 | `em produção` |
| M1.F6 | Reservas & Impostos (DE) | Total, previdência e Disponível somam no mesmo período | P1.03, P1.05 | `em produção` |
| M1.F7 | Relatório EÜR | entradas, despesas por categoria e resultado, em PDF | P1.02 | `em produção` |
| M1.F8 | Planeamento mensal | break-even, horas e notas por linha | P1.01 | `em produção` |
| M1.F9 | Catálogo de produtos e serviços | itens usados no Caixa e no Planeamento | P1.01 | `em produção` |
| M1.F10 | Contabilidade Lite | conta Lite vê só o dia a dia, bloqueado por rota | P1.04 | `em produção` |
| M1.F11 | Contabilidade de demonstração da administradora | a Lúcia mostra a Contabilidade com dados da própria conta | PG.01 | `em produção` |
| M1.F12 | Calculadora de Preços | as quatro regras decididas e as linhas somam o total em todas as calculadoras | Q1.01 | `em validação` |
| M1.F13 | Relatório fiscal PT, detalhado e resumido | gerado do Livro de Caixa, uma língua por relatório, no modelo da Lúcia | Q1.02 | `a detalhar` |
| M1.F14 | Limite de faturação de Portugal | aviso como o alemão, com as regras portuguesas | Q1.03 | `a detalhar` |
| M1.F15 | Exportação no formato do Excel da Lúcia | o ano sai no ficheiro que ela usa hoje | Q1.04 | `a detalhar` |
| M1.F16 | Lançamento dividido | um lançamento repartido por categorias | Q1.05 | `ideia` |
| M1.F17 | PDF do painel, reserva pessoal e painel de reservas | painel exportável e reservas de IVA, IR e pessoal juntas | P1.01 | `ideia` |

#### Regras de negócio

- **R1.01** IVA a entregar = IVA liquidado nas entradas − IVA dedutível nas saídas, por período.
- **R1.02** Movimentos privados contam para o saldo, nunca para lucro, IVA ou reservas.
- **R1.03** Reserva de IR = % definida na Empresa × resultado sem IVA (P1.03).
- **R1.04** Toda página de cálculo mostra o aviso de valores estimados (PG.09).

#### Dados

| Entidade | Campos que importam | Quem cria · quem lê |
|---|---|---|
| `cash_entries` | data, valor, IVA, categoria, caixa ou banco, privado | cliente · cliente, admin |
| `company_settings` | país, regime de IVA, % de IR, Segurança Social | cliente (país e serviço só a Lúcia, 061) · cliente, admin |
| `recurring_expenses`, `catalog_items`, `monthly_plans` | previsto, realizado, preço, horas | cliente · cliente, admin |

#### Integrações e dependências

- **Depende de:** M2 para fechar o banco com o caixa; consultora fiscal para validar regras (P1.05).
- **Integra com:** M3 (obrigações) e M7 (o cliente vê a sua contabilidade).

#### Perguntas abertas

| ID | Pergunta | Para quem | Bloqueia | Desde |
|---|---|---|---|---|
| Q1.01 | As quatro regras da Calculadora de Preços: definição de margem, reserva de IR no preço, IVA por omissão, catálogo com ou sem IVA (folha de decisão de 03/11) | Lúcia | M1.F12 | 15/10 |
| Q1.02 | O modelo do relatório fiscal português (nunca chegou) | Lúcia | M1.F13 | 10/09 |
| Q1.03 | As regras do limite de faturação em Portugal | Lúcia | M1.F14 | 23/07 |
| Q1.04 | O ficheiro Excel que serve de modelo para a exportação | Lúcia | M1.F15 | 23/07 |
| Q1.05 | O lançamento dividido faz falta no dia a dia? | Lúcia | M1.F16 | 20/08 |
| Q1.06 | Contabilidade → Clientes (lista própria de cada utilizador) sai ou fica? | Lúcia | M6.F9 | 15/10 |

---

### M2 · Conciliação bancária

**Área:** Operacional · **Entrega:** E1 · E3 · E4 · **Estado:** em produção, uso real a validar · **Dono no cliente:** Lúcia · **Prioridade:** 1

**Objetivo.** Hoje a Lúcia cruza à mão o extrato do banco com o caixa de cada cliente. Com o módulo,
o extrato entra por ficheiro, a plataforma propõe os pares, a categoria e o lançamento em falta,
guarda o comprovativo e o EÜR sai do resultado. É o módulo que a Lúcia mais quer levar a
microempresas no futuro (29/10).

**Triagem.** Necessário: o cruzamento linha a linha passa para a plataforma. Só você: a categoria
final e a decisão sobre o que não bate continuam com a Lúcia.

**Fica fora deste módulo.** Ligação direta aos bancos (decisão de 13/08).

#### Premissas

| ID | Premissa | Tipo | Status | Fonte | Atualizada |
|---|---|---|---|---|---|
| P2.01 | Extrato por ficheiro CSV ou Excel, sem integração bancária | integração | 🟢 | reunião 13/08 | 13/08 |
| P2.02 | O formato do extrato é detetado pelo conteúdo, sem mapear colunas à mão | técnica | 🟡 | testado com extratos sintéticos PT, DE, EN e com um extrato anual real alemão (169 movimentos, 22/10); faltam outros bancos | 22/10 |
| P2.03 | Entradas e saídas têm categoria; cada cliente pode ter categorias próprias em texto livre | negócio | 🟢 | reunião 29/10; commit 27e4688 | 29/10 |
| P2.04 | Cada movimento pode ter um comprovativo anexado | negócio | 🟢 | reunião 29/10 | 29/10 |
| P2.05 | Um movimento do banco pode ligar a vários lançamentos do caixa | negócio | 🟢 | corte de 04/11; commit db74278 (20/11) | 20/11 |
| P2.06 | As categorias base seguem a lista da consultora fiscal | dado | 🟡 | reunião 15/10; a lista ainda não chegou | 03/12 |
| P2.07 | A conciliação é o produto que a Lúcia quer oferecer a microempresas e associações | negócio | 🟡 | reunião 29/10; sem modelo definido | 03/12 |

#### Funcionalidades

| Ref | Funcionalidade | Pronto quando | Apoia-se em | Estado |
|---|---|---|---|---|
| M2.F1 | Importação de extratos | CSV e Excel com colunas de entrada e saída, reimportar é inofensivo | P2.01, P2.02 | `em produção` |
| M2.F2 | Conciliação automática e lançamentos em falta | pares propostos por valor e data; o que falta vira lançamento | P2.01 | `em produção` |
| M2.F3 | Categoria proposta pelo extrato e categoria nas entradas | coluna "Kategorie EÜR" tem prioridade; entradas pedem categoria | P2.03 | `em produção` |
| M2.F4 | Categorias próprias por cliente | cartão na ficha; aparecem nos seletores da conta dele | P2.03 | `em produção` |
| M2.F5 | Comprovativo por movimento | anexar, abrir, trocar e retirar na pasta privada do cliente | P2.04 | `em produção` |
| M2.F6 | Ligação manual ao Livro de Caixa | escolher o lançamento, marca "Ligado ao banco" abre o movimento certo, EÜR avisa os sem par | P2.05 | `em produção` |
| M2.F7 | Conciliar em lote e um movimento para vários lançamentos | confirmar vários pares de uma vez; soma avisa quando não bate | P2.05 | `em produção` |
| M2.F8 | Carga por período | conciliados dos últimos 12 meses com seletor; "A carregar…" e aviso de falha | P2.01 | `em produção` |
| M2.F9 | Acabamentos no celular e estados de carga | alvos de 44 px, aviso ao apagar lançamento ligado, seletor volta ao período carregado se a leitura falhar, sem "Ainda não importaste" a meio da carga | P2.01 | `pronta` |
| M2.F10 | Extratos de vários bancos PT e DE | extratos reais de pelo menos três bancos importados sem ajuste | P2.02 | `em validação` |
| M2.F11 | Conciliação como produto para microempresas | [modelo de acesso e o que a conta desse cliente vê] | P2.07 | `ideia` |

#### Regras de negócio

- **R2.01** Um lançamento do caixa liga a um só movimento do banco; um movimento pode ligar a vários
  lançamentos (unicidade cruzada no banco, migração 066).
- **R2.02** Apagar um lançamento ligado devolve o movimento a "por conciliar" e avisa antes.

#### Dados

| Entidade | Campos que importam | Quem cria · quem lê |
|---|---|---|
| `bank_imports`, `bank_transactions` | data, valor, descrição, categoria, estado, comprovativo | cliente ou admin · cliente, admin |
| `bank_transaction_entries` | movimento, lançamento | cliente ou admin · cliente, admin |
| `clientes.categorias` | categorias próprias de entradas e saídas | admin · cliente, admin |

#### Integrações e dependências

- **Depende de:** M1 (Livro de Caixa); lista de categorias da consultora fiscal; extratos reais.
- **Integra com:** M1.F7 (EÜR).

#### Perguntas abertas

| ID | Pergunta | Para quem | Bloqueia | Desde |
|---|---|---|---|---|
| Q2.01 | A lista oficial de categorias da consultora fiscal | Lúcia | P2.06 | 15/10 |
| Q2.02 | Extratos reais de outros bancos (PT e DE), sem dados sensíveis | Lúcia | M2.F10 | 13/08 |
| Q2.03 | O que entra no próximo ciclo da conciliação e quando a Lúcia, a Letícia e a consultora fiscal testam com clientes reais | Lúcia e Vinícius | M2.F11, E4 | 03/12 |

---

### M3 · Obrigações fiscais e calendário

**Área:** Operacional · **Entrega:** E1 · E2 · **Estado:** em produção · **Dono no cliente:** Lúcia · **Prioridade:** 10

**Objetivo.** A equipa e o cliente veem os prazos de IVA, Segurança Social e impostos sobre o
rendimento de cada cliente, gerados pelo país e pelo regime, com estado e comprovativo.

**Triagem.** Necessário: gerar e lembrar os prazos passa para a plataforma.

**Fica fora deste módulo.** Envio de declarações às Finanças.

#### Premissas

| ID | Premissa | Tipo | Status | Fonte | Atualizada |
|---|---|---|---|---|---|
| P3.01 | O calendário é gerado por regras fixas por país e regime | técnica | 🟢 | reunião 16/07 (não há base pública utilizável); commit 67e23e4 | 15/07 |
| P3.02 | Cliente novo: prazos antes de "cliente desde" entram como entregues | negócio | 🟢 | reunião 15/10; commit ddf1fcd | 16/10 |
| P3.03 | Os prazos portugueses se conferem com os quadros oficiais da AT | integração | 🟢 | reunião 15/10; commit 7b8c034 | 19/10 |

#### Funcionalidades

| Ref | Funcionalidade | Pronto quando | Apoia-se em | Estado |
|---|---|---|---|---|
| M3.F1 | Calendário fiscal automático | obrigações PT e DE geradas por regime | P3.01 | `em produção` |
| M3.F2 | Avisos de prazos | sino com contagem e avisos no Início | P3.01 | `em produção` |
| M3.F3 | Calendário de cliente novo | prazos anteriores à entrada marcados como entregues | P3.02 | `em produção` |
| M3.F4 | Prazos da AT | Agenda lista obrigações com prazo diferente do quadro oficial | P3.03 | `em produção` |
| M3.F5 | Dia de pagamento por imposto | a mensagem para o cliente leva o dia certo de cada imposto | Q3.01 | `a detalhar` |
| M3.F6 | Prazos alemães conferidos com fonte oficial | como o M3.F4, para a Alemanha | P3.03 | `ideia` |

#### Perguntas abertas

| ID | Pergunta | Para quem | Bloqueia | Desde |
|---|---|---|---|---|
| Q3.01 | O dia de pagamento de cada imposto, para as mensagens ao cliente | Lúcia | M3.F5 | 15/10 |

---

### M4 · Consultoria de negócio

**Área:** Operacional · **Entrega:** E1 · E2 · **Estado:** em produção · **Dono no cliente:** Lúcia e Letícia · **Prioridade:** 7

**Objetivo.** Antes a consultoria vivia no Word e no Notion. Com o módulo, a Lúcia preenche ao vivo,
com o cliente a ver o ecrã, os blocos do plano de negócio (base IHK), e sai um relatório em PDF para
o banco, com números calculados e prosa descritiva.

**Triagem.** Só você: o julgamento da Lúcia fica nas notas internas e na análise; a IA só escreve
texto descritivo e nunca decide.

**Fica fora deste módulo.** Consultoria gratuita como fluxo próprio (retirada a 13/08); IA durante
as reuniões (a Lúcia não usa, 15/10).

#### Premissas

| ID | Premissa | Tipo | Status | Fonte | Atualizada |
|---|---|---|---|---|---|
| P4.01 | O destino do relatório é o banco, na ordem do documento da IHK | negócio | 🟢 | reunião 13/08; `docs/PLANO_CONSULTORIA.md` | 13/08 |
| P4.02 | Os números saem do cálculo da plataforma, nunca da IA | técnica | 🟢 | reunião 13/08 | 13/08 |
| P4.03 | O cliente de consultoria não ganha conta; o contacto pode virar lead | negócio | 🟢 | reunião 13/08 | 13/08 |
| P4.04 | Notas internas nunca vão para o PDF | negócio | 🟢 | decisão de 14/10; commit 0b1046b | 14/10 |
| P4.05 | Marketing é um bloco opcional fora do relatório para o banco | negócio | 🟡 | pedido da Letícia 05/11; falta decidir se vira relatório próprio (Q4.02) | 06/11 |

#### Funcionalidades

| Ref | Funcionalidade | Pronto quando | Apoia-se em | Estado |
|---|---|---|---|---|
| M4.F1 | Consultoria de implementação | Bloco 0 e quatro blocos, SWOT, TOWS, tabelas de números, gravação automática | P4.01, P4.02 | `aceita` |
| M4.F2 | Relatório com IA em PDF | relatório no modelo aprovado, sem secções vazias | P4.01, P4.02 | `em produção` |
| M4.F3 | Notas internas e modo apresentação | notas fora do PDF; ecrã sem a lista dos outros clientes | P4.04 | `em produção` |
| M4.F4 | Bloco 5 opcional de Marketing | perguntas de diagnóstico de marketing guardadas por cliente | P4.05 | `em produção` |
| M4.F5 | Perguntas a retirar e numeração IHK | as perguntas que a Lúcia indicar saem; secções numeradas pelos blocos | Q4.01 | `a detalhar` |
| M4.F6 | Marketing no relatório | secção no relatório ou relatório próprio, como a Lúcia decidir | Q4.02 | `a detalhar` |
| M4.F7 | Consultoria de Marketing | a Letícia cria, preenche as perguntas e o diagnóstico, sai e encontra tudo gravado | P4.05 | `pronta` |
| M4.F8 | Consultoria de organização administrativa | blocos, formulário e relatório desenhados pela Letícia com a Lúcia | Q4.03 | `ideia` |
| M4.F9 | Bloco 1 para negócio já aberto | perguntas que não assumem negócio por abrir | P4.01 | `ideia` |

#### Perguntas abertas

| ID | Pergunta | Para quem | Bloqueia | Desde |
|---|---|---|---|---|
| Q4.01 | Que perguntas saem da consultoria geral | Lúcia | M4.F5 | 15/10 |
| Q4.02 | Marketing: secção no relatório atual ou relatório separado | Lúcia e Letícia | M4.F6 | 06/11 |
| Q4.03 | Como é o serviço de organização administrativa | Letícia com a Lúcia | M4.F8 | 10/09 |

---

### M5 · Consultoria ESG

**Área:** Operacional · **Entrega:** E1 · E2 · **Estado:** em produção · **Dono no cliente:** Lúcia · **Prioridade:** 9

**Objetivo.** A Lúcia conduz a consultoria ESG pelo método dela, caso a caso, e mostra ao cliente o
percurso, a materialidade, o plano de ação, os KPIs e o relatório, com o impacto financeiro de cada
projeto.

**Triagem.** Só você: o método é da Lúcia; a plataforma guarda e apresenta.

**Fica fora deste módulo.** O cliente preencher a ESG (invertido a 18/09).

#### Premissas

| ID | Premissa | Tipo | Status | Fonte | Atualizada |
|---|---|---|---|---|---|
| P5.01 | A ESG é ferramenta interna da Lúcia; o cliente só vê o que ela libera | negócio | 🟢 | reunião 18/09 | 18/09 |
| P5.02 | Cada caso ESG é o dono dos dados, um por cliente | técnica | 🟢 | reunião 18/09; migração 036 | 18/09 |
| P5.03 | O fluxo segue o método da Lúcia: arranque, três reuniões com protocolo, fotografia, problemas, plano, acompanhamento | negócio | 🟢 | documento do método e reunião 15/10; PR #1 (20/10) | 20/10 |
| P5.04 | Projetos entram com impacto ambiental, social e financeiro (payback) | negócio | 🟢 | reunião 23/07 | 23/07 |
| P5.05 | As 28 perguntas do diagnóstico estão corretas | dado | 🟡 | cerca de 80 % confirmadas; validação do mentor pendente (16/07) | 16/07 |

#### Funcionalidades

| Ref | Funcionalidade | Pronto quando | Apoia-se em | Estado |
|---|---|---|---|---|
| M5.F1 | Casos ESG por cliente | caso abre em aba própria com o menu da ESG | P5.02 | `em produção` |
| M5.F2 | Método da Lúcia | arranque, reuniões, fotografia, problemas, plano e acompanhamento | P5.03 | `aceita` |
| M5.F3 | Diagnóstico, materialidade, KPIs e projetos | diagnóstico multi-ano, matriz, KPIs pelos temas materiais, payback | P5.04, P5.05 | `em produção` |
| M5.F4 | Relatório ESG | sem secções vazias, com o financeiro em cada elo | P5.04 | `em produção` |
| M5.F5 | Modo apresentação | página sem menus nem notas internas para mostrar ao cliente | P5.01 | `em produção` |
| M5.F6 | Comentários por item e documentos | cliente comenta; documentos na pasta do caso | P5.01 | `em produção` |
| M5.F7 | Pontos de método | CO₂ total ou por scopes, rotatividade, sinal do gap salarial, "não se aplica", nomes das fases | Q5.01 | `a detalhar` |
| M5.F8 | A Lúcia ajusta perguntas e campos sozinha | [o que ela quer mudar sem programador] | Q5.02 | `ideia` |
| M5.F9 | Limpeza técnica das tabelas ESG | dados só pelo caso, sem `user_id` | P5.02 | `ideia` |

#### Perguntas abertas

| ID | Pergunta | Para quem | Bloqueia | Desde |
|---|---|---|---|---|
| Q5.01 | Os pontos de método da ESG (lista em M5.F7) | Lúcia | M5.F7 | 15/10 |
| Q5.02 | O que a Lúcia quer poder "alterar sozinha" na ESG | Lúcia | M5.F8 | 29/10 |
| Q5.03 | A validação das perguntas do diagnóstico pelo mentor | Lúcia | P5.05 | 16/07 |

---

### M6 · Gestão do escritório

**Área:** Administrativo · **Entrega:** E1 · E2 · E3 · E4 · **Estado:** em produção · **Dono no cliente:** Lúcia e Letícia · **Prioridade:** 4

**Objetivo.** A equipa entra no Início e vê o dia: tarefas, prazos em atraso, documentos em falta e
mensagens, sem abrir cliente a cliente. A ficha de cada cliente junta serviços, contrato, categorias,
obrigações e histórico; horas e financeiro ficam no mesmo lugar.

**Triagem.** Necessário: o que a Lúcia guardava de cabeça vira tarefa, prazo e indicador.

**Fica fora deste módulo.** Folha de pagamento da equipa.

#### Premissas

| ID | Premissa | Tipo | Status | Fonte | Atualizada |
|---|---|---|---|---|---|
| P6.01 | O portal de gestão de clientes desenhado pela Lúcia e pela Letícia é o definitivo | negócio | 🟢 | reunião 25/09; oficial a 29/09 | 29/09 |
| P6.02 | Comercial e marketing veem a ficha básica e não alteram nada | legal | 🟡 | decisão do Vinícius 07/11 (opção B), migração 056; falta a confirmação da Lúcia | 20/11 |
| P6.03 | As horas ficam ligadas à conta de quem lança; cada um vê as suas | operação | 🟡 | decisão do Vinícius 07/11, migração 059; a Letícia pediu as horas (09/10) | 20/11 |
| P6.04 | Cada cliente deve existir numa só ficha, com consultorias, casos ESG, leads e contratos ligados a ela | dado | 🟢 | revisão de 12/10 (R-C1); 12-A e 12-B no ar a 07/11 | 07/11 |
| P6.05 | Contratos ligam-se à ficha escolhida, nunca pelo nome escrito | dado | 🟢 | simplificação 13/10 | 13/10 |

#### Funcionalidades

| Ref | Funcionalidade | Pronto quando | Apoia-se em | Estado |
|---|---|---|---|---|
| M6.F1 | Lista e ficha do cliente | serviços, logótipo, contrato, categorias, obrigações e histórico na ficha | P6.01, P6.05 | `em produção` |
| M6.F2 | Início da equipa | tarefas de hoje, atrasos, próximos 7 dias e documentos em falta | P6.01 | `em produção` |
| M6.F3 | Agenda, tarefas e reuniões | reunião com dia, hora e "Adicionar ao Google Calendar" | P6.01 | `em produção` |
| M6.F4 | Horas da equipa com relatório | horas por cliente ou atividade; relatório em PDF e Excel | P6.03 | `em produção` |
| M6.F5 | Mensagens e relatórios trimestrais | mensagem e relatório por cliente, com estado | P6.01 | `em produção` |
| M6.F6 | Financeiro | contratos e recebimentos por cliente | P6.05 | `em produção` |
| M6.F7 | Acessos | criar conta ligada à ficha numa só operação; senha temporária; papéis | P6.04 | `em produção` |
| M6.F8 | Comercial e marketing só a ver | as duas contas de teste veem a ficha básica sem botões de gravar | P6.02 | `em produção` |
| M6.F9 | Uma ficha por cliente, completa | consultorias, casos ESG, leads e diagnósticos ligados à ficha; fichas repetidas juntadas | P6.04, Q6.03 | `a detalhar` |
| M6.F10 | Guia da plataforma e vídeos | guia atualizado (v1.3 a 08/11) e vídeos curtos por área entregues à Lúcia e à Letícia | P6.01 | `em construção` |
| M6.F11 | Uma pessoa em mais de um perfil | [como combinar papéis] | Q6.04 | `ideia` |

#### Dados

| Entidade | Campos que importam | Quem cria · quem lê |
|---|---|---|
| `clientes` | serviços, periodicidade, país, cliente desde, `user_id`, categorias, logótipo | admin · equipa (básico), cliente (a sua) |
| `tarefas`, `horas_cliente`, `mensagens_cliente`, `relatorios_trimestrais` | data, responsável, autor, estado | equipa · equipa, cliente (o que é dele) |
| `client_billing`, `billing_payments` | valor, periodicidade, recebimentos | admin · admin |

#### Perguntas abertas

| ID | Pergunta | Para quem | Bloqueia | Desde |
|---|---|---|---|---|
| Q6.01 | O que o comercial e o marketing devem ver (confirmar a opção aplicada a 20/11) | Lúcia | P6.02 | 11/10 |
| Q6.02 | Verificação em dois passos obrigatória para as administradoras? | Lúcia | M10.F4 | 15/10 |
| Q6.03 | Que fichas repetidas juntar (consulta só de leitura pronta) | Lúcia | M6.F9 | 04/11 |
| Q6.04 | Uma pessoa precisa de dois perfis ao mesmo tempo? | Lúcia | M6.F11 | 15/10 |

---

### M7 · Portal do cliente

**Área:** Operacional · **Entrega:** E2 · E3 · E4 · **Estado:** em produção, primeiro acesso só de consulta por abrir · **Dono no cliente:** Lúcia · **Prioridade:** 2

**Objetivo.** Todo cliente, mesmo o que só compra um serviço, tem um acesso básico: vê prazos, o que
foi entregue, documentos pedidos e mensagens, sem valores. A plataforma passa a ser o canal da Lúcia
com o cliente, no lugar do e-mail e do Gmail (10/09, 29/10).

**Triagem.** Necessário: responder "o que falta?" e "quando é o prazo?" sai do WhatsApp e vai para
o portal.

**Fica fora deste módulo.** Notificações automáticas por WhatsApp (PG.11).

#### Premissas

| ID | Premissa | Tipo | Status | Fonte | Atualizada |
|---|---|---|---|---|---|
| P7.01 | Todos os clientes têm acesso básico, mesmo os que só compram consultoria | negócio | 🟢 | reuniões 10/09 e 29/10 | 29/10 |
| P7.02 | O portal é só informativo: obrigação, data, período, estado; sem valores | legal | 🟢 | reuniões 25/09 e 08/10 | 08/10 |
| P7.03 | O cliente entra na língua do país da empresa | negócio | 🟢 | decisão de 14/10; commit f09e9c9 | 14/10 |
| P7.04 | As páginas do cliente estão adequadas; nada a retirar | negócio | 🟢 | decisão de 28/10 (backlog, ponto 9) | 28/10 |
| P7.05 | Trabalhadores independentes entram com acesso só de consulta | negócio | 🟢 | reunião 29/10; migrações 057 e 061 | 20/11 |

#### Funcionalidades

| Ref | Funcionalidade | Pronto quando | Apoia-se em | Estado |
|---|---|---|---|---|
| M7.F1 | Início do cliente enxuto | mensagens, 3 próximas obrigações, documentos do mês, último relatório e pendências, sem valores | P7.02 | `em produção` |
| M7.F2 | Obrigações e documentos | cliente vê os prazos e os documentos pedidos e envia ficheiros | P7.02 | `em produção` |
| M7.F3 | Mensagens da equipa | o cliente lê as mensagens no Início | P7.01 | `em produção` |
| M7.F4 | Língua pelo país | DE entra em alemão, PT em português; a escolha nas bandeiras fica guardada | P7.03 | `em produção` |
| M7.F5 | Ver como o cliente | a administradora vê a conta do cliente em só leitura | P7.02 | `em produção` |
| M7.F6 | Acesso só de consulta | Início e prazos, sem editar, sem valor nem PDF do contrato, sem anexos internos, garantido pelo banco | P7.05 | `em produção` |
| M7.F7 | Notas internas fora do alcance do cliente | notas da ficha, do contrato e das obrigações só em tabelas da equipa | P7.02 | `em produção` |
| M7.F8 | Aplicação instalável (PWA) | instala no telemóvel com ícone e funciona com rede fraca | P7.01 | `em produção` |
| M7.F9 | Relatórios trimestrais no portal | [visíveis no portal ou só em PDF] | Q7.01 | `a detalhar` |
| M7.F10 | App nativa Android e iOS | publicada nas lojas, com câmara para faturas e avisos | P7.01 | `ideia` |

#### Integrações e dependências

- **Depende de:** M6.F7 (criar o acesso a partir da ficha); M10 (permissões).

#### Perguntas abertas

| ID | Pergunta | Para quem | Bloqueia | Desde |
|---|---|---|---|---|
| Q7.01 | Os relatórios trimestrais aparecem já ao cliente ou só em PDF? | Lúcia | M7.F9 | 05/10 |
| Q7.02 | O que interessa da aba "Conta na plataforma" | Lúcia | M7.F1 | 05/10 |
| Q7.03 | Quando abrir o primeiro acesso só de consulta e quem acompanha a primeira semana | Lúcia e Vinícius | P7.05 | 14/11 |

---

### M8 · Comercial e marketing

**Área:** Comercial · **Entrega:** E1 · E2 · E4 · **Estado:** em produção, modo comercial por desenhar · **Dono no cliente:** Lúcia e Letícia · **Prioridade:** 5

**Objetivo.** Os contactos que chegam pelo Instagram, pelo formulário e pelas consultorias ficam num
funil só, com temperatura e lembrete de retorno; o marketing do escritório e dos clientes com esse
serviço é planeado na mesma plataforma. A Lúcia disse que "a minha urgência era mais essa, do CRM"
(27/08).

**Triagem.** Necessário: lembrar de retomar o lead e qualificar quem chega. Só você: a venda continua
com a Lúcia e a Letícia, por conteúdo e diagnóstico gratuito (01/10).

**Fica fora deste módulo.** Publicação automática no Instagram (01/10: só organização); departamento
comercial externo (01/10).

#### Premissas

| ID | Premissa | Tipo | Status | Fonte | Atualizada |
|---|---|---|---|---|---|
| P8.01 | Leads entram no CRM à mão ("Juntar ao CRM"), para evitar registos indevidos | negócio | 🟢 | reunião 18/09 | 18/09 |
| P8.02 | O formulário de qualificação é da plataforma e funciona como filtro | negócio | 🟢 | reunião 27/08; `/diagnostico` a 29/10 | 29/10 |
| P8.03 | Quem vende são a Lúcia e a Letícia, por Instagram e diagnóstico gratuito de 15 minutos | negócio | 🟢 | reunião 01/10 | 01/10 |
| P8.04 | A aba de Marketing é partilhada pela equipa e existe por cliente com o serviço | operação | 🟢 | reunião 01/10; pedido da Letícia 05/11 | 10/11 |
| P8.05 | O próximo ciclo traz um modo comercial mais guiado e a conversa de WhatsApp e Instagram para o CRM | integração | 🟡 | reunião 03/12; contraria PG.11 se entrar a integração | 03/12 |

#### Funcionalidades

| Ref | Funcionalidade | Pronto quando | Apoia-se em | Estado |
|---|---|---|---|---|
| M8.F1 | CRM de prospeção | funil de 8 etapas, origem, temperatura, retorno aos 7 dias, cliente ideal | P8.01 | `em produção` |
| M8.F2 | Formulário `/diagnostico` | anti-robôs, triagem com motivo, "Juntar ao CRM" | P8.02 | `em produção` |
| M8.F3 | Lead fechado vira contrato e acesso | só a administradora cria contrato e acesso a partir do lead | P8.01 | `em produção` |
| M8.F4 | Aba de Marketing | feed do Instagram, calendário, lista e anotações | P8.04 | `em produção` |
| M8.F5 | Marketing por cliente | aba Marketing na ficha dos clientes com esse serviço | P8.04 | `em produção` |
| M8.F6 | Modo comercial | [a desenhar com a Lúcia no próximo ciclo] | P8.05, Q8.01 | `a detalhar` |
| M8.F7 | WhatsApp e Instagram no CRM | conversa do lead no cartão | P8.05 | `ideia` |
| M8.F8 | Números do Meta e do Google na aba de Marketing | alcance e origem dos leads sem sair da plataforma | Q8.02 | `ideia` |
| M8.F9 | Marcação do diagnóstico gratuito | o lead escolhe a hora e cai na Agenda | Q8.03 | `ideia` |
| M8.F10 | Mapa da jornada do cliente | documento do Instagram ao serviço, antes de automatizar | P8.03 | `ideia` |
| M8.F11 | Resumo das reuniões com IA | resumo e próximos passos validados pela Lúcia | PG.10 | `ideia` |

#### Perguntas abertas

| ID | Pergunta | Para quem | Bloqueia | Desde |
|---|---|---|---|---|
| Q8.01 | O que é o modo comercial que a Lúcia quer em 2027 e se a conversa de WhatsApp e Instagram entra | Lúcia e Vinícius | M8.F6, M8.F7 | 03/12 |
| Q8.02 | Acesso às contas do Instagram e da Meta e o que medir | Lúcia | M8.F8 | 30/07 |
| Q8.03 | Marcação pela Agenda, pelo Google ou por uma ferramenta externa | Lúcia | M8.F9 | 30/07 |

---

### M9 · Eventos e presença online

**Área:** Comercial · **Entrega:** E2 · E3 · **Estado:** em produção · **Dono no cliente:** Lúcia · **Prioridade:** 3

**Objetivo.** O Momentos entre Empreendedores tem página própria em lcoffice.pt, área de
participantes com QR no dia, avaliação das apresentações, opinião e fotografias para quem esteve, e a
Lúcia muda datas e oradores de cada edição sem programador. É também porta de entrada de leads.

**Triagem.** Necessário: crachás, listas e envio de fotos passam para a plataforma.

**Fica fora deste módulo.** Venda de bilhetes (fica no Luma); site institucional na raiz do domínio
[ver Q9.03].

#### Premissas

| ID | Premissa | Tipo | Status | Fonte | Atualizada |
|---|---|---|---|---|---|
| P9.01 | O evento repete-se com o mesmo nome; mudam datas, oradores e programa | negócio | 🟢 | reunião 29/10 | 29/10 |
| P9.02 | A área de participantes abre no dia, sem conta, e as fotos ficam para quem entrou | negócio | 🟢 | reuniões 20/10 e 29/10 | 06/11 |
| P9.03 | A próxima edição é no fim de março ou em abril de 2027 | negócio | 🟡 | reunião 29/10 | 29/10 |
| P9.04 | Perfis e fotografias apagam-se depois de um prazo conhecido pelo participante | legal | 🟡 | revisão de segurança 06/11; o prazo não está decidido | 17/11 |
| P9.05 | A plataforma fica em app.lcoffice.pt e o evento em lcoffice.pt/momentos | técnica | 🟢 | reunião 20/10; no ar a 22/10 | 22/10 |

#### Funcionalidades

| Ref | Funcionalidade | Pronto quando | Apoia-se em | Estado |
|---|---|---|---|---|
| M9.F1 | Página do Momentos | página da edição de 24/10 em lcoffice.pt/momentos | P9.05 | `aceita` |
| M9.F2 | Área de participantes | QR no dia, perfil com empresa e cargo, lista, avaliação das apresentações | P9.02 | `em produção` |
| M9.F3 | Fotografias e opinião dos participantes | link das fotos só para quem entrou; formulário anónimo | P9.02 | `em produção` |
| M9.F4 | Página por edição | a Lúcia muda datas, oradores, programa e imagem em Gestão → Eventos | P9.01 | `em produção` |
| M9.F5 | Edição por publicar fica privada | nenhum endereço público mostra nome, data ou local de uma edição antes de publicada; a troca de edição atual é uma só operação | P9.01 | `pronta` |
| M9.F6 | Prazo de conservação | o aviso mostra a data-limite real e perfis e fotos somem passado o prazo | P9.04 | `em construção` |
| M9.F7 | Domínio próprio | lcoffice.pt e app.lcoffice.pt no ar; endereço antigo redireciona | P9.05 | `em produção` |
| M9.F8 | Instagram dos participantes para a equipa | lista "Quem entrou" com o Instagram, só para a equipa | P9.02 | `em produção` |
| M9.F9 | E-mail @lcoffice.pt | caixa principal e aliases a funcionar, com SPF, DKIM e DMARC conferidos | Q9.02 | `a detalhar` |

#### Perguntas abertas

| ID | Pergunta | Para quem | Bloqueia | Desde |
|---|---|---|---|---|
| Q9.01 | Quantos dias depois do evento se apagam perfis e fotografias | Lúcia | M9.F6 | 06/11 |
| Q9.02 | A conta de e-mail do domínio já está criada? Falta conferir os registos | Lúcia | M9.F9 | 05/11 |
| Q9.03 | Quem faz o site institucional na raiz de lcoffice.pt, e quando | Lúcia | fora do escopo | 08/10 |

---

### M10 · Segurança e RGPD

**Área:** Administrativo · **Entrega:** E1 · E2 · E3 · **Estado:** em produção, pacote RGPD pendente · **Dono no cliente:** Lúcia, com a advogada · **Prioridade:** 8

**Objetivo.** A Lúcia pediu uma arquitetura ao nível dos programas de contabilidade alemães (21/08).
Os dados ficam na UE, cada papel vê só o que deve, há cópias de segurança, exportação e eliminação dos dados de
um cliente, e a documentação RGPD acompanha.

**Triagem.** Necessário: proteção que hoje depende de cuidado passa a estar no banco.

**Fica fora deste módulo.** Certificações formais.

#### Premissas

| ID | Premissa | Tipo | Status | Fonte | Atualizada |
|---|---|---|---|---|---|
| P10.01 | Base, ficheiros e funções ficam em Frankfurt | legal | 🟢 | auditoria 21/08; migração a 24/08 | 24/08 |
| P10.02 | O relatório de consultoria pode usar uma IA fora da UE, com contrato de tratamento | legal | 🟡 | auditoria 21/08 (R6); DPA da Anthropic por assinar | 21/08 |
| P10.03 | Registo de quem acedeu e alterou o quê só é preciso quando a plataforma for vendida | legal | 🟡 | auditoria 21/08 (R5b) | 21/08 |
| P10.04 | O aceite dos termos de uso entra com a venda como licença | legal | 🟢 | reunião 10/09 | 10/09 |

#### Funcionalidades

| Ref | Funcionalidade | Pronto quando | Apoia-se em | Estado |
|---|---|---|---|---|
| M10.F1 | Dados em Frankfurt com cópias de segurança diárias | produção e DEV na UE; funções em `fra1` | P10.01 | `em produção` |
| M10.F2 | Ambiente DEV separado | migrações testadas antes da produção, só dados fictícios | P10.01 | `em produção` |
| M10.F3 | Exportação completa dos dados de um cliente | ficheiro estruturado com tudo do cliente (art. 20) | P10.01 | `em produção` |
| M10.F4 | Verificação em dois passos | TOTP opcional por conta | Q6.02 | `em produção` |
| M10.F5 | Permissões por papel no banco | testes por papel no DEV a passar (044, 056 a 064) | PG.02 | `em produção` |
| M10.F6 | Eliminar cliente apaga ficheiros | ficha eliminada leva a pasta do cliente (art. 17) | PG.08 | `em produção` |
| M10.F7 | Pacote RGPD | política de privacidade pública, registo de tratamento, retenção, procedimento de violação e contratos de tratamento | Q10.01 | `a detalhar` |
| M10.F8 | Registo de auditoria | quem acedeu ou alterou o quê, incluindo o "ver como" | P10.03 | `ideia` |
| M10.F9 | Aceite dos termos de uso | registo de quem aceitou, quando e que versão | P10.04 | `ideia` |

#### Perguntas abertas

| ID | Pergunta | Para quem | Bloqueia | Desde |
|---|---|---|---|---|
| Q10.01 | O pacote RGPD com a advogada | Lúcia e advogada | M10.F7, P10.02 | 21/08 |
| Q10.02 | Em nome de quem ficam as contas dos serviços (banco de dados, hospedagem, IA, domínio) | Lúcia e Vinícius | continuidade | 17/11 |
| Q10.03 | O ambiente DEV, em pausa, é reativado antes de expirar ou recriado na retomada? | Vinícius | M10.F2 | 17/11 |

---

## 8. Entregas

Sem Anexo I. As entregas abaixo registam como o trabalho foi entregue de facto e o que fica para o
próximo ciclo.

| Ref | Entrega | Módulos | Critério de aceite | Peso | Situação |
|---|---|---|---|---|---|
| E1 | Primeira versão: contabilidade, ESG, gestão, CRM, consultoria e conciliação | M1, M2, M3, M4, M5, M6, M8, M10 | Lúcia usa com clientes reais; demonstração no evento de abertura (24/07) | sem peso | entregue até 21/08 |
| E2 | Versão final do contrato: portal de clientes, simplificação, identidade da LC Office, domínio e eventos | M3 a M10 | validação visual (15/10) e sessão de entrega | sem peso | entregue a 14/11 |
| E3 | Acertos de fecho: acesso só de consulta, notas internas protegidas, conciliação ligada ao caixa, página por edição | M2, M6, M7, M9, M10 | no ar sem regressões | sem peso | entregue a 25/11 |
| E4 | Próximo ciclo [a combinar]: conciliação com uso real, uma ficha por cliente, modo comercial | M2, M6, M7, M8 | [a definir na proposta] | sem peso | [previsão: março a maio de 2027] |

## 9. Fora do escopo

| Item | Por quê |
|---|---|
| Ligação direta aos bancos | decisão de 13/08: extrato por ficheiro |
| Finanças pessoais | fase 7 do `PLANO_MELHORIAS.md`; nunca voltou a ser pedida |
| Adaptação às regras do Brasil | depende de um contabilista parceiro certificado (27/08) |
| Produto de licença separado, com nome, domínio e banco próprios | decisão de 01/10: só no futuro; melhoria orçável à parte |
| Publicação automática no Instagram | 01/10: a aba de Marketing só organiza |
| Notificações automáticas por WhatsApp | 01/10 e 29/10: texto pronto a copiar (ver P8.05) |
| Site institucional na raiz de lcoffice.pt | serviço à parte (Q9.03) |
| Gravação e transcrição das consultorias | precisa de autorização escrita do cliente (13/08); a Lúcia não usa IA nas reuniões (15/10) |

## 10. Decisões

| ID | Data | Decisão | Quem decidiu | Onde ficou registrada | Afeta |
|---|---|---|---|---|---|
| D.001 | 08/07/2026 | Contabilidade e ESG no mesmo produto, com um login e um banco | Vinícius | commit 710ea4d | PG.01 |
| D.002 | 16/07/2026 | Dados inseridos à mão; plataforma descritiva, análise com a Lúcia | Lúcia e Vinícius | reunião 16/07 | PG.03, PG.04 |
| D.003 | 16/07/2026 | Gestão como área só da administradora; "ver como" em só leitura | Vinícius | commits ae86167 e d2db70b | M6, M7.F5 |
| D.004 | 30/07/2026 | Foco em CRM e consultoria; a contabilidade "está excelente como está" | Lúcia | reunião 30/07 | M4, M8 |
| D.005 | 30/07/2026 | Aviso de valores estimados nas páginas de cálculo | Lúcia | reunião 30/07 | PG.09 |
| D.006 | 06/08/2026 | O país da empresa define as regras fiscais; a língua é separada | Lúcia | reunião 06/08 | PG.05 |
| D.007 | 06/08/2026 | Senha temporária com troca obrigatória no lugar do convite por e-mail | Vinícius | commit fe680e9 | M6.F7 |
| D.008 | 13/08/2026 | Extrato por ficheiro, sem integração bancária | Lúcia | reunião 13/08 | P2.01 |
| D.009 | 13/08/2026 | Cliente de consultoria sem conta; relatório em PDF; SWOT e TOWS | Lúcia | reunião 13/08 | P4.03, M4.F1 |
| D.010 | 24/08/2026 | Banco e funções em Frankfurt, com cópias de segurança diárias | Lúcia (pedido) e Vinícius | auditoria 21/08; `docs/MIGRACAO_FRANKFURT.md` | P10.01 |
| D.011 | 27/08/2026 | Formulário de qualificação na plataforma no lugar do JotForm | Lúcia | reunião 27/08 | P8.02 |
| D.012 | 10/09/2026 | Duas metades: gestão interna e serviços; todos os clientes com acesso básico | Lúcia | reunião 10/09 | PG.01, P7.01 |
| D.013 | 18/09/2026 | ESG é ferramenta interna, com casos por cliente; leads entram no CRM à mão | Lúcia | reunião 18/09 | P5.01, P8.01 |
| D.014 | 25/09/2026 | Portal do cliente só informativo e sem valores; portal de gestão desenhado por elas é o definitivo | Lúcia | reunião 25/09 | P7.02, P6.01 |
| D.015 | 25/09/2026 | O desenvolvimento pausa depois do contrato e retoma no início de 2027 | Lúcia e Vinícius | reuniões 18/09 e 25/09 | PG.14 |
| D.016 | 01/10/2026 | Contabilidade e gestão ficam na mesma plataforma; o produto de licença separado fica para depois | Lúcia e Vinícius | reunião 01/10 | PG.01, §9 |
| D.017 | 01/10/2026 | WhatsApp: a plataforma só gera o texto para copiar | Lúcia e Vinícius | reunião 01/10 | PG.11 |
| D.018 | 08/10/2026 | Simplificar os ecrãs antes de pôr clientes a testar; a Letícia passa a administradora | Letícia, com a Lúcia | reunião 08/10 | PG.07 |
| D.019 | 14/10/2026 | Língua do cliente pelo país; notas internas fora do PDF da consultoria | Vinícius, pela pauta enviada à Lúcia | backlog 14/10 | P7.03, P4.04 |
| D.020 | 15/10/2026 | Identidade visual da LC Office aprovada; passa a única a 19/10 | Lúcia | reunião 15/10; commit df26fd7 | todos |
| D.021 | 15/10/2026 | Calendário de cliente novo a partir de "cliente desde"; reserva de imposto sem IVA | Lúcia | reunião 15/10 | P3.02, P1.03 |
| D.022 | 20/10/2026 | Domínio lcoffice.pt: plataforma em app.lcoffice.pt, evento em /momentos | Lúcia e Vinícius | reunião 20/10 | P9.05 |
| D.023 | 28/10/2026 | A Contabilidade Lite mantém-se; as páginas do cliente ficam como estão | Lúcia | backlog 28/10 | P1.04, P7.04 |
| D.024 | 29/10/2026 | Conciliação com categorias nas entradas, categorias por cliente, comprovativos e ligação ao caixa | Lúcia | reunião 29/10 | M2 |
| D.025 | 29/10/2026 | Trabalhadores independentes ganham acesso básico de consulta | Lúcia | reunião 29/10 | P7.05 |
| D.026 | 29/10/2026 | Acabam as reuniões semanais; pedidos por mensagem | Lúcia | reunião 29/10 | §1 |
| D.027 | 05/11/2026 | E-mail do domínio com Google Workspace, em nome da Lúcia | Lúcia e Vinícius | backlog 05/11 | M9.F9 |
| D.028 | 07/11/2026 | Comercial e marketing veem a ficha básica sem alterar; horas ligadas a quem lança | Vinícius | backlog 07/11; migrações 056 e 059 | P6.02, P6.03 |
| D.029 | 03/12/2026 | O próximo ciclo de desenvolvimento fica para março ou abril, com a conciliação à frente | Lúcia | reunião 03/12 | PG.15, E4 |

## 11. Riscos

| Risco | Efeito se acontecer | O que fazemos |
|---|---|---|
| A conciliação e o acesso só de consulta estão no ar mas ninguém os usa com dados reais | os problemas só aparecem na retomada, já com clientes | combinar um teste real durante a pausa (Q2.03, Q7.03) |
| Regras fiscais alemãs e portuguesas sem validação de especialista | valor errado mostrado a um cliente | aviso de estimativa em todas as páginas; validação pela consultora fiscal (P1.05) |
| Pacote RGPD por fazer, com dados de clientes e de participantes de eventos | exposição legal, mais forte quando a plataforma for vendida | Q10.01 com a advogada; M9.F6 antes da próxima edição |
| O aviso da área de participantes promete apagar os perfis sem data definida | promessa por cumprir | decidir Q9.01 e fechar M9.F6 antes de março |
| Ambiente DEV em pausa pode deixar de poder ser reativado | retomada sem lugar para testar migrações | Q10.03 antes de fevereiro |
| Itens do backlog ainda abertos que já estão no ar | trabalho repetido ou dúvida sobre o que está em produção | conferir no arranque do próximo ciclo (ver §13) |
| Pedidos novos chegam sem ciclo combinado | expectativa de entrega sem prazo | todo pedido novo entra no backlog e vai para a proposta do próximo ciclo |
| Complexidade da plataforma afastar clientes finais | clientes não entram | manter PG.07; simplificar antes de acrescentar |

## 12. Como os agentes trabalham neste projeto

**Antes de começar**

- Todo trabalho tem referência: a funcionalidade (`M2.F3`) ou `base` (trabalho técnico sem
  funcionalidade nova: segurança, build, dependências, dados de teste). O item do backlog e a
  mensagem do commit citam a referência.
- `node .claude/skills/backlog/scripts/plano.mjs ref M2.F3` diz se pode construir: estado,
  premissas e perguntas que travam. `plano.mjs modulo M2` mostra só o módulo.
- Pedido que não está na lista do módulo não vira tarefa: `/backlog criar --fora-do-plano` e espera
  a decisão de escopo.

**Podem fazer sem perguntar**

- Construir funcionalidade `pronta` (hoje: M2.F9, M4.F7, M9.F5) (ou continuar uma `em construção`,
  `em validação` ou `em produção`).
- Corrigir erros (PG.13), dentro das regras do `CLAUDE.md`.
- Premissa 🟡 assumida: construir de um jeito fácil de mudar (regra num só lugar, em `src/lib` ou
  `src/portal/regras.js`) e anotar no histórico.
- Criar migração nova (`supabase/migration_068.sql` em diante), idempotente, e testar no DEV.

**Param e perguntam** (registam a dúvida no backlog como validação, com a referência, e em Perguntas abertas do módulo)

- Funcionalidade em `ideia` ou `a detalhar`, ou apoiada em 🟡 hipótese que ninguém assumiu.
- Contrariar premissa 🟢 ou usar uma 🔴 ou ⚪. Exemplos: mostrar valores no portal (P7.02), integrar
  o WhatsApp sem decisão (PG.11, P8.05), regra fiscal pela língua (PG.05).
- Regra fiscal nova ou alterada: perguntar, nunca inventar.
- Funcionalidade que não está na lista do módulo: é mudança de escopo e vai para o próximo ciclo.
- Dado real, produção, custo novo, integração nova, segredo.
- Correr SQL na produção: só o Vinícius.

**Quem muda o quê**

| Mudança | Quem |
|---|---|
| Funcionalidade nova; `ideia` → `a detalhar` → `pronta` | Vinícius (é abrir escopo) |
| `pronta` → `em construção` → `em validação` | quem constrói, agente inclusive, no mesmo commit do código |
| `em validação` → `em produção` | Vinícius, depois de testar e publicar |
| `em produção` → `aceita` | o cliente; quem registra é o Vinícius |
| Premissa nova 🟡, descoberta no código | quem constrói, com fonte "desenvolvimento dd/mm" |
| Premissa para 🟢, 🔴, ⚪ ou 🟡 assumida | Vinícius, com a fonte (reunião, diagnóstico, WhatsApp, decisão) |

**Ao terminar**

- Mudam o estado da funcionalidade (no máximo até `em validação`) e o Avanço da seção 4.
- Concluem o item no backlog (`/backlog concluir`).
- Registam no Histórico.
- Premissa descoberta no código entra como 🟡 com fonte "desenvolvimento dd/mm".
- Correm `node .claude/skills/backlog/scripts/plano.mjs` e corrigem o que ele apontar.

## 13. Histórico

| Data | O que mudou | Fonte | Quem |
|---|---|---|---|
| 14/12/2026 | v1.0: primeira versão, com a plataforma no ar. 10 módulos, 102 funcionalidades (66 no ar), 15 premissas gerais e 50 de módulo, 32 perguntas abertas, 29 decisões. Nota para a retomada: no backlog continuam abertos itens que o git mostra na produção desde 20/11 (comercial e marketing só a ver, só consulta garantido pelo banco, ligar conta à ficha numa só operação, marca "Ligado ao banco" abre o movimento): conferir e fechar | reuniões 16/07 a 03/12, git até 25/11, backlog de 08/12, `docs/` | Vinícius (com Claude Code) |
| 16/12/2026 | Seção 12: referência obrigatória (funcionalidade ou `base`) no backlog e no commit, quem muda cada estado, premissa 🟡 assumida e o verificador `plano.mjs` | pedido do Vinícius | Vinícius (com Claude Code) |
