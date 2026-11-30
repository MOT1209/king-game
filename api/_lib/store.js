// Unified storage helper for Vercel serverless functions (ESM).
// Backends (in priority order):
//   1. Supabase (kg_store table)  -> persistent, if SUPABASE_URL + service key set
//   2. Vercel KV (Upstash Redis) -> persistent, if KV_REST_API_URL + token set
//   3. In-memory Map               -> dev only (not persistent across cold starts)
//
// Same interface as the old kv.js: storeGet(key), storeSet(key, value), storeDel(key).

const MEM = globalThis.__KG_MEM || (globalThis.__KG_MEM = new Map())

function supaCfg() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY
  return { url, key }
}
function isSupa() { const { url, key } = supaCfg(); return !!(url && key) }

function kvCfg() { return !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) }

async function supaReq(path, opts = {}) {
  const { url, key } = supaCfg()
  const res = await fetch(`${url.replace(/\/$/, '')}${path}`, {
    ...opts,
    headers: { 'apikey': key, 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json', ...(opts.headers || {}) },
  })
  if (!res.ok) {
    const t = await res.text()
    throw new Error(`supa ${res.status}: ${t}`)
  }
  const text = await res.text()
  if (!text) return null
  try { return JSON.parse(text) } catch { return text }
}

async function storeGet(key) {
  if (isSupa()) {
    try {
      const rows = await supaReq(`/rest/v1/kg_store?key=eq.${encodeURIComponent(key)}&select=value`)
      if (Array.isArray(rows) && rows.length) {
        const v = rows[0].value
        return v === undefined ? null : v
      }
      return null
    } catch (e) { console.error('supa get err', e.message); return null }
  }
  if (kvCfg()) {
    const r = await kvRaw('GET', key)
    if (r === null || r === undefined) return null
    try { return JSON.parse(r) } catch { return r }
  }
  const v = MEM.get(key)
  return v === undefined ? null : v
}

async function storeSet(key, value) {
  if (isSupa()) {
    // upsert
    await supaReq('/rest/v1/kg_store', {
      method: 'POST',
      headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ key, value, updated_at: new Date().toISOString() }),
    })
    return 'OK'
  }
  if (kvCfg()) {
    return kvRaw('SET', key, JSON.stringify(value))
  }
  MEM.set(key, value)
  return 'OK'
}

async function storeDel(key) {
  if (isSupa()) {
    await supaReq(`/rest/v1/kg_store?key=eq.${encodeURIComponent(key)}`, { method: 'DELETE' })
    return 1
  }
  if (kvCfg()) {
    return kvRaw('DEL', key)
  }
  MEM.delete(key)
  return 1
}

// KV raw helper
async function kvRaw(...args) {
  const url = process.env.KV_REST_API_URL
  const token = process.env.KV_REST_API_TOKEN
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  })
  const json = await res.json()
  if (json.error) throw new Error(json.error)
  return json.result
}

function isStoreConfigured() {
  return isSupa() || kvCfg()
}

export { storeGet, storeSet, storeDel, isStoreConfigured }
export function isKvConfigured() { return kvCfg() }
export function isSupabaseConfigured() { return isSupa() }
