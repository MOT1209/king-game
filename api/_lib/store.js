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
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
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
    // Errors propagate: a failed read must not look like an empty value, or the
    // caller's next write (read-modify-write of a whole collection) wipes it.
    const rows = await supaReq(`/rest/v1/kg_store?key=eq.${encodeURIComponent(key)}&select=value`)
    if (Array.isArray(rows) && rows.length) {
      const v = rows[0].value
      return v === undefined ? null : v
    }
    return null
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

const MAX_TRIES = 15
const pause = (ms) => new Promise((r) => setTimeout(r, ms))

/** One attempt: false when another instance wrote the row since we read it. */
async function supaCas(key, seenAt, value) {
  if (!seenAt) {
    const made = await supaReq('/rest/v1/kg_store?on_conflict=key&select=key', {
      method: 'POST',
      headers: { 'Prefer': 'resolution=ignore-duplicates,return=representation' },
      body: JSON.stringify({ key, value, updated_at: new Date().toISOString() }),
    })
    return Array.isArray(made) && made.length > 0
  }
  // always later than the stamp we read, so every write changes it
  const stamp = new Date(Math.max(Date.now(), Date.parse(seenAt) + 1)).toISOString()
  const done = await supaReq(`/rest/v1/kg_store?key=eq.${encodeURIComponent(key)}&updated_at=eq.${encodeURIComponent(seenAt)}&select=key`, {
    method: 'PATCH',
    headers: { 'Prefer': 'return=representation' },
    body: JSON.stringify({ value, updated_at: stamp }),
  })
  return Array.isArray(done) && done.length > 0
}

/**
 * Read, change, write, without losing a write made meanwhile by another server
 * instance: the row is only replaced while its updated_at is the one that was
 * read; otherwise `change` runs again on the new value.
 * `change(value)` is synchronous, may run several times, and returns the new
 * value, or undefined to write nothing.
 */
async function storeUpdate(key, change) {
  if (!isSupa()) {
    // a copy: a change that is refused half-way must not alter the stored value
    const next = change(structuredClone(await storeGet(key)))
    if (next !== undefined) await storeSet(key, next)
    return
  }
  for (let i = 0; i < MAX_TRIES; i++) {
    const rows = await supaReq(`/rest/v1/kg_store?key=eq.${encodeURIComponent(key)}&select=value,updated_at`)
    const row = Array.isArray(rows) ? rows[0] : null
    const next = change(row ? row.value ?? null : null)
    if (next === undefined) return
    if (await supaCas(key, row ? row.updated_at : null, next)) return
    await pause(Math.random() * 25 * (i + 1))
  }
  throw Object.assign(new Error('store is busy'), { code: 'STORE_BUSY' })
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

export { storeGet, storeSet, storeUpdate, storeDel, isStoreConfigured }
export function isKvConfigured() { return kvCfg() }
export function isSupabaseConfigured() { return isSupa() }
