import { createClient } from '@supabase/supabase-js'

const url     = import.meta.env.VITE_SUPABASE_URL
// Chave pública nova (sb_publishable_) com reserva na anon legada
const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  // Helpful console message during setup
  console.error(
    '[Supabase] Variáveis em falta. Cria um ficheiro .env.local com:\n' +
    'VITE_SUPABASE_URL=...\nVITE_SUPABASE_PUBLISHABLE_KEY=...'
  )
}

export const supabase = createClient(url || 'http://localhost', anonKey || 'public-anon-key', {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    storageKey: 'lc-office-auth',
  },
})

export const isSupabaseConfigured = Boolean(url && anonKey)
