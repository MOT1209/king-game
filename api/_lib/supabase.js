// Supabase REST helper for Vercel serverless functions (ESM).
// Uses SUPABASE_URL (or VITE_SUPABASE_URL) + SUPABASE_SERVICE_ROLE_KEY.

function cfg() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY
  return { url, key }
}

export function isSupabaseConfigured() {
  const { url, key } = cfg()
  return !!(url && key)
}

function headers(extra = {}) {
  const { key } = cfg()
  return {
    'apikey': key,
    'Authorization': `Bearer ${key}`,
    'Content-Type': 'application/json',
    ...extra,
  }
}

const BASE = () => (cfg().url || '').replace(/\/$/, '')

export async function sbSelect(collection, { filters = {}, order, limit, offset } = {}) {
  const url = new URL(`${BASE()}/rest/v1/kg_records`)
  url.searchParams.set('collection', `eq.${collection}`)
  url.searchParams.set('select', '*')
  // build filter query params (basic equality pushed down)
  for (const [k, v] of Object.entries(filters || {})) {
    // filters apply to data jsonb fields — handle via PostgREST jsonb filter (data->>k)
    // For simplicity, fetch all and filter in JS (below). Skip server-side filter.
  }
  const res = await fetch(url.toString(), { headers: headers({ 'Prefer': 'count=exact' }) })
  if (!res.ok) throw new Error(`sbSelect ${res.status}: ${await res.text()}`)
  const rows = await res.json()
  // map to app shape
  let out = rows.map((r) => ({ id: r.id, ...(r.data || {}), _createdBy: r.created_by, _createdAt: r.created_at, _updatedAt: r.updated_at, _expiresAt: r.expires_at }))
  // apply filters in JS
  out = applyFilters(out, filters)
  if (order) out = applyOrder(out, order)
  if (limit != null || offset != null) out = applyLimit(out, limit, offset)
  return out
}

export async function sbGet(collection, id) {
  const url = `${BASE()}/rest/v1/kg_records?collection=eq.${encodeURIComponent(collection)}&id=eq.${encodeURIComponent(id)}&select=*`
  const res = await fetch(url, { headers: headers() })
  if (!res.ok) throw new Error(`sbGet ${res.status}: ${await res.text()}`)
  const rows = await res.json()
  if (!rows || !rows.length) return null
  const r = rows[0]
  return { id: r.id, ...(r.data || {}), _createdBy: r.created_by, _createdAt: r.created_at, _updatedAt: r.updated_at, _expiresAt: r.expires_at }
}

export async function sbInsert(collection, record) {
  const body = {
    id: record.id,
    collection,
    data: stripMeta(record),
    created_by: record._createdBy || null,
    created_at: record._createdAt,
    updated_at: record._updatedAt,
    expires_at: record._expiresAt || null,
  }
  const res = await fetch(`${BASE()}/rest/v1/kg_records`, {
    method: 'POST',
    headers: headers({ 'Prefer': 'return=representation' }),
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`sbInsert ${res.status}: ${await res.text()}`)
  const rows = await res.json()
  const r = Array.isArray(rows) ? rows[0] : rows
  return { id: r.id, ...(r.data || {}), _createdBy: r.created_by, _createdAt: r.created_at, _updatedAt: r.updated_at, _expiresAt: r.expires_at }
}

export async function sbUpdate(id, patch) {
  const body = { data: patch, updated_at: new Date().toISOString() }
  const res = await fetch(`${BASE()}/rest/v1/kg_records?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: headers({ 'Prefer': 'return=representation' }),
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`sbUpdate ${res.status}: ${await res.text()}`)
  const rows = await res.json()
  const r = Array.isArray(rows) ? rows[0] : rows
  if (!r) return null
  return { id: r.id, ...(r.data || {}), _createdBy: r.created_by, _createdAt: r.created_at, _updatedAt: r.updated_at, _expiresAt: r.expires_at }
}

export async function sbDelete(id) {
  const res = await fetch(`${BASE()}/rest/v1/kg_records?id=eq.${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: headers(),
  })
  if (!res.ok) throw new Error(`sbDelete ${res.status}: ${await res.text()}`)
  return { deleted: true }
}

export async function sbCount(collection, filters) {
  const url = `${BASE()}/rest/v1/kg_records?collection=eq.${encodeURIComponent(collection)}&select=id`
  const res = await fetch(url, { headers: headers({ 'Prefer': 'count=exact', 'Range': '0-0' }) })
  if (!res.ok) throw new Error(`sbCount ${res.status}: ${await res.text()}`)
  const cr = res.headers.get('content-range') || ''
  const m = cr.match(/\/(\d+)$/)
  const total = m ? Number(m[1]) : 0
  return total
}

export async function sbUploadFile(filename, contentType, base64Data) {
  const path = `${Date.now()}_${filename}`
  const buf = Buffer.from(base64Data, 'base64')
  const res = await fetch(`${BASE()}/storage/v1/object/kg-files/${encodeURIComponent(path)}`, {
    method: 'POST',
    headers: {
      'apikey': cfg().key,
      'Authorization': `Bearer ${cfg().key}`,
      'Content-Type': contentType || 'application/octet-stream',
      'x-upsert': 'true',
    },
    body: buf,
  })
  if (!res.ok) throw new Error(`sbUpload ${res.status}: ${await res.text()}`)
  return `${BASE()}/storage/v1/object/public/kg-files/${path}`
}

// helpers
function stripMeta(record) {
  const out = { ...record }
  delete out.id; delete out._createdBy; delete out._createdAt; delete out._updatedAt; delete out._expiresAt
  return out
}

function applyFilters(rows, filters) {
  if (!filters || typeof filters !== 'object') return rows
  return rows.filter((r) => {
    for (const [k, v] of Object.entries(filters)) {
      if (v === undefined) continue
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        const val = r[k]
        if ('gte' in v && !(val >= v.gte)) return false
        if ('gt' in v && !(val > v.gt)) return false
        if ('lte' in v && !(val <= v.lte)) return false
        if ('lt' in v && !(val < v.lt)) return false
        if ('ne' in v && val === v.ne) return false
        if ('in' in v && !(Array.isArray(v.in) && v.in.includes(val))) return false
        if ('between' in v && !(Array.isArray(v.between) && val >= v.between[0] && val <= v.between[1])) return false
      } else {
        if (r[k] !== v) return false
      }
    }
    return true
  })
}

function applyOrder(rows, order) {
  if (!order) return rows
  const desc = order.startsWith('-')
  const field = desc ? order.slice(1) : order
  const sorted = [...rows].sort((a, b) => {
    const va = a[field], vb = b[field]
    if (va == null && vb == null) return 0
    if (va == null) return 1
    if (vb == null) return -1
    if (va < vb) return -1
    if (va > vb) return 1
    return 0
  })
  return desc ? sorted.reverse() : sorted
}

function applyLimit(rows, limit, offset) {
  const off = Number(offset) || 0
  const lim = limit == null ? rows.length : Number(limit)
  return rows.slice(off, off + lim)
}

export { applyFilters, applyOrder, applyLimit }
