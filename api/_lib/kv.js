// Shared storage helper for Vercel serverless functions (CommonJS).
const MEM = globalThis.__KG_MEM || (globalThis.__KG_MEM = new Map())

function kvConfigured() {
  return !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN)
}

async function kvCmd(...args) {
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

async function kvGet(key) {
  if (!kvConfigured()) {
    const v = MEM.get(key)
    return v === undefined ? null : v
  }
  const r = await kvCmd('GET', key)
  if (r === null || r === undefined) return null
  try { return JSON.parse(r) } catch { return r }
}

async function kvSet(key, value) {
  if (!kvConfigured()) {
    MEM.set(key, value)
    return 'OK'
  }
  return kvCmd('SET', key, JSON.stringify(value))
}

async function kvDel(key) {
  if (!kvConfigured()) {
    MEM.delete(key)
    return 1
  }
  return kvCmd('DEL', key)
}

function isKvConfigured() {
  return kvConfigured()
}

module.exports = { kvGet, kvSet, kvDel, isKvConfigured }
