const { kvGet, kvSet } = require('../../_lib/kv.js')

const COLLECTIONS_KEY = (name) => `kg:col:${name}`

async function readCol(name) {
  const v = await kvGet(COLLECTIONS_KEY(name))
  return Array.isArray(v) ? v : []
}

async function writeCol(name, rows) {
  await kvSet(COLLECTIONS_KEY(name), rows)
}

function now() { return new Date().toISOString() }
function genId() { return 'r_' + Math.random().toString(36).slice(2) + Date.now().toString(36) }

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

async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Whacka-RT, X-Whacka-Live')
  if (req.method === 'OPTIONS') { res.status(204).end(); return }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  let body = req.body
  if (typeof body === 'string') { try { body = JSON.parse(body) } catch { body = {} } }
  body = body || {}
  const { action } = body
  const collection = body.collection

  try {
    if (action === 'select' || action === 'selectShared') {
      let rows = await readCol(collection)
      rows = applyFilters(rows, body.filters || {})
      rows = applyOrder(rows, body.order)
      rows = applyLimit(rows, body.limit, body.offset)
      res.status(200).json(rows)
      return
    }

    if (action === 'get' || action === 'getShared') {
      const rows = await readCol(collection)
      const row = rows.find((r) => r.id === body.id) || null
      res.status(200).json(row)
      return
    }

    if (action === 'insert' || action === 'insertShared') {
      const rows = await readCol(collection)
      const id = body.id || genId()
      const record = { id, ...(body.data || {}), _createdAt: now(), _updatedAt: now() }
      if (body.expiresAt) record._expiresAt = body.expiresAt
      if (action.endsWith('Shared')) record._createdBy = body._createdBy || null
      const idx = rows.findIndex((r) => r.id === id)
      if (idx >= 0) rows[idx] = record; else rows.push(record)
      await writeCol(collection, rows)
      res.status(200).json(record)
      return
    }

    if (action === 'insertMany' || action === 'insertManyShared') {
      const rows = await readCol(collection)
      const input = Array.isArray(body.rows) ? body.rows : []
      const idField = body.idField
      const inserted = []
      for (const r of input) {
        const id = idField && r[idField] != null ? String(r[idField]) : genId()
        const record = { id, ...r, _createdAt: now(), _updatedAt: now() }
        if (body.expiresAt) record._expiresAt = body.expiresAt
        if (action.endsWith('Shared')) record._createdBy = body._createdBy || null
        const idx = rows.findIndex((x) => x.id === id)
        if (idx >= 0) rows[idx] = record; else rows.push(record)
        inserted.push(record)
      }
      await writeCol(collection, rows)
      res.status(200).json(inserted)
      return
    }

    if (action === 'update' || action === 'updateShared') {
      const rows = await readCol(collection)
      const idx = rows.findIndex((r) => r.id === body.id)
      if (idx < 0) { res.status(200).json({ updated: false }); return }
      rows[idx] = { ...rows[idx], ...(body.data || {}), _updatedAt: now() }
      await writeCol(collection, rows)
      res.status(200).json(rows[idx])
      return
    }

    if (action === 'delete' || action === 'deleteShared') {
      const rows = await readCol(collection)
      const idx = rows.findIndex((r) => r.id === body.id)
      if (idx < 0) { res.status(200).json({ deleted: false }); return }
      rows.splice(idx, 1)
      await writeCol(collection, rows)
      res.status(200).json({ deleted: true })
      return
    }

    if (action === 'upsert' || action === 'upsertShared') {
      const rows = await readCol(collection)
      const id = body.id
      if (!id) { res.status(400).json({ error: 'id required' }); return }
      const idx = rows.findIndex((r) => r.id === id)
      const record = { ...(idx >= 0 ? rows[idx] : {}), ...(body.data || {}), id, _updatedAt: now() }
      if (idx < 0) record._createdAt = now()
      if (body.expiresAt) record._expiresAt = body.expiresAt
      if (action.endsWith('Shared') && !record._createdBy) record._createdBy = body._createdBy || null
      if (idx >= 0) rows[idx] = record; else rows.push(record)
      await writeCol(collection, rows)
      res.status(200).json(record)
      return
    }

    if (action === 'count' || action === 'countShared') {
      const rows = await readCol(collection)
      const filtered = applyFilters(rows, body.filters || {})
      res.status(200).json({ count: filtered.length })
      return
    }

    if (action === 'sum' || action === 'sumShared') {
      const rows = await readCol(collection)
      const filtered = applyFilters(rows, body.filters || {})
      const field = body.field
      const total = filtered.reduce((acc, r) => acc + (Number(r[field]) || 0), 0)
      res.status(200).json({ sum: total, value: total })
      return
    }

    if (action === 'avg' || action === 'avgShared') {
      const rows = await readCol(collection)
      const filtered = applyFilters(rows, body.filters || {})
      const field = body.field
      const total = filtered.reduce((acc, r) => acc + (Number(r[field]) || 0), 0)
      const avg = filtered.length ? total / filtered.length : 0
      res.status(200).json({ avg, value: avg })
      return
    }

    if (action === 'search' || action === 'searchShared') {
      const rows = await readCol(collection)
      const q = String(body.query || '').toLowerCase()
      const filtered = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q))
      const limited = applyLimit(applyOrder(filtered, body.order), body.limit, body.offset)
      res.status(200).json(limited)
      return
    }

    if (action === 'batch') {
      const ops = Array.isArray(body.ops) ? body.ops : []
      const results = []
      for (const op of ops) {
        try {
          const o = op.op || op.action
          const coll = op.collection || collection
          if (o === 'insert' || o === 'create') {
            const rows = await readCol(coll)
            const id = op.id || genId()
            const record = { id, ...(op.data || {}), _createdAt: now(), _updatedAt: now() }
            const idx = rows.findIndex((r) => r.id === id)
            if (idx >= 0) rows[idx] = record; else rows.push(record)
            await writeCol(coll, rows)
            results.push(record)
          } else if (o === 'update') {
            const rows = await readCol(coll)
            const idx = rows.findIndex((r) => r.id === op.id)
            if (idx >= 0) { rows[idx] = { ...rows[idx], ...(op.data || {}), _updatedAt: now() }; await writeCol(coll, rows); results.push(rows[idx]) }
            else results.push(null)
          } else if (o === 'delete') {
            const rows = await readCol(coll)
            const idx = rows.findIndex((r) => r.id === op.id)
            if (idx >= 0) { rows.splice(idx, 1); await writeCol(coll, rows) }
            results.push({ deleted: idx >= 0 })
          } else {
            results.push(null)
          }
        } catch (e) { results.push({ error: e.message }) }
      }
      res.status(200).json(results)
      return
    }

    if (action === 'increment' || action === 'incrementShared') {
      const rows = await readCol(collection)
      const idx = rows.findIndex((r) => r.id === body.id)
      if (idx < 0) { res.status(200).json({ updated: false }); return }
      const by = Number(body.by ?? 1)
      const field = body.field
      rows[idx][field] = (Number(rows[idx][field]) || 0) + by
      rows[idx]._updatedAt = now()
      await writeCol(collection, rows)
      res.status(200).json(rows[idx])
      return
    }

    if (action === 'liveChannels') { res.status(200).json([]); return }
    if (action === 'history') { res.status(200).json([]); return }
    if (action === 'checkSecret' || action === 'readSecret') { res.status(200).json(null); return }
    if (action === 'setSecret' || action === 'clearSecret') { res.status(200).json({ ok: true }); return }
    if (action === 'migrateSharedToGroup') { res.status(200).json({ ok: true }); return }

    res.status(200).json(null)
  } catch (e) {
    console.error('data handler error:', e)
    res.status(500).json({ error: e.message })
  }
}

module.exports = handler
module.exports.default = handler
