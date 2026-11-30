import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL || ''
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

let client = null

export function supabaseConfigured() {
  return Boolean(url && anon)
}

export function getSupabase() {
  if (client) return client
  if (!supabaseConfigured()) return null
  client = createClient(url, anon, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storageKey: 'king-auth',
    },
  })
  return client
}

export { url as SUPABASE_URL }
