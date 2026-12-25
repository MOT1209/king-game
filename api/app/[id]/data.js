// Generic collection API used by the client db SDK.
//
// Security model:
//  - Private actions (select/insert/update/...) are scoped to the caller:
//    a verified user id, or the anonymous device id for guests. One caller can
//    never read or touch another caller's rows.
//  - Shared collections are the ones in SHARED below, each with its own rule;
//    any other name is refused. Writes need a verified, not suspended user.
//    _createdBy is always set by the server, never taken from the request.
//  - 'site' (name and status of the platform) is written by the owner only.
//  - 'reports' are sent by players and read by their sender and the reviewers.
//  - 'library' (public developer games) is written by reviewers only, and a
//    'community' submission is seen by its creator and the reviewers only.
//    A creator's write always puts the submission back to 'pending', and the
//    review agent (_lib/reviewAgent.js) then decides on it.
//  - Collection names, body size, batch size, rows per collection and request
//    rate are bounded.
import { storeGet as kvGet, storeUpdate } from '../../_lib/store.js'
import { autoReview } from '../../_lib/reviewAgent.js'
import { getAuthUser, isOwnerUser, isSuspended, canReviewGames } from '../../_lib/auth.js'
import { cors, clientIp, rateLimited, parseBody } from '../../_lib/guard.js'

const NAME_RE = /^[A-Za-z0-9_.-]{1,64}$/
const UID_RE = /^[A-Za-z0-9:_-]{6,128}$/
const MAX_ROWS = 2000
const MAX_RECORD_BYTES = 64 * 1024
// King SDK promises developer games 200 KB (src/pages/Play.jsx), plus the wrapper around it
const MAX_SDK_SAVE_BYTES = 210 * 1024
const MAX_BATCH = 50
const MAX_LIMIT = 1000
// The shared collections. staff: who may change every row. members: what any
// signed-in account may do. private: rows are seen by their creator and staff only.
// A new shared collection has to be added here first.
const SHARED = {
  site: { staff: isOwnerUser, members: [] },
  library: { staff: canReviewGames, members: [] },
  community: { staff: canReviewGames, members: ['insert', 'update', 'delete'], private: true },
  reports: { staff: canReviewGames, members: ['insert'], private: true },
}
// Private collections the site writes. A game that needs its own must be added here.
const PRIVATE = new Set(['scores', 'saves', 'achievements', 'moto', 'arena', 'star', 'farm', 'restaurant'])
const MAX_ROWS_PER_MEMBER = 100
const MAX_GUEST_BYTES = 1024 * 1024
const MAX_USER_BYTES = 4 * 1024 * 1024
const GUEST_BYTES_PER_IP = 30 * 1024 * 1024 // in 10 minutes
// fields of a submission that only the server or a reviewer may set
const REVIEW_FIELDS = ['agent', 'manual', 'reviewedAt']
const DANGEROUS = new Set(['__proto__', 'constructor', 'prototype'])

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status }
}

// Serialises read-modify-write cycles per key inside one instance so two
// concurrent writes cannot overwrite each other. (Across instances the store is
// still last-write-wins; a row-per-record table is the long-term fix.)
const LOCKS = globalThis.__KG_LOCKS || (globalThis.__KG_LOCKS = new Map())
async function withLock(key, fn) {
  const prev = LOCKS.get(key) || Promise.resolve()
  let release
  const next = new Promise((r) => { release = r })
  const chain = prev.then(() => next)
  LOCKS.set(key, chain)
  await prev
  try { return await fn() } finally {
    release()
    if (LOCKS.get(key) === chain) LOCKS.delete(key)
  }
}

const colKey = (name, owner) => (owner ? `kg:col:${name}:${owner}` : `kg:col:${name}`)

async function readCol(key) {
  const v = await kvGet(key)
  return Array.isArray(v) ? v : []
}

function now() { return new Date().toISOString() }
function genId() { return 'r_' + globalThis.crypto.randomUUID().replace(/-/g, '') }

function clean(data, max = MAX_RECORD_BYTES) {
  const out = {}
  if (!data || typeof data !== 'object' || Array.isArray(data)) return out
  for (const [k, v] of Object.entries(data)) {
    if (DANGEROUS.has(k) || k.startsWith('_') || k === 'id') continue
    out[k] = v
  }
  if (JSON.stringify(out).length > max) throw new HttpError(413, 'Record too large')
  return out
}

function applyFilters(rows, filters) {
  if (!filters || typeof filters !== 'object') return rows
  return rows.filter((r) => {
    for (const [k, v] of Object.entries(filters)) {
      if (v === undefined || DANGEROUS.has(k)) continue
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        const val = r[k]
        if ('gte' in v && !(val >= v.gte)) return false
        if ('gt' in v && !(val > v.gt)) return false
        if ('lte' in v && !(val <= v.lte)) return false
        if ('lt' in v && !(val < v.lt)) return false
        if ('ne' in v && val === v.ne) return false
        if ('in' in v && !(Array.isArray(v.in) && v.in.includes(val))) return false
        if ('between' in v && !(Array.isArray(v.between) && val >= v.between[0] && val <= v.between[1])) return false
      } else if (r[k] !== v) return false
    }
    return true
  })
}

function applyOrder(rows, order) {
  if (!order || typeof order !== 'string') return rows
  const desc = order.startsWith('-')
  const field = desc ? order.slice(1) : order
  if (DANGEROUS.has(field)) return rows
  const sorted = [...rows].sort((a, b) => {
    const va = a[field], vb = b[field]
    if (va == null && vb == null) return 0
    if (va == null) return 1
    if (vb == null) return -1
    return va < vb ? -1 : va > vb ? 1 : 0
  })
  return desc ? sorted.reverse() : sorted
}

function applyLimit(rows, limit, offset) {
  const off = Math.max(0, Number(offset) || 0)
  const lim = Math.min(MAX_LIMIT, limit == null ? MAX_LIMIT : Math.max(0, Number(limit) || 0))
  return rows.slice(off, off + lim)
}

// `expect` (updateShared / deleteShared / incrementShared): write only while the
// row still has these field values, so two people cannot both take the same slot.
function meetsExpect(row, expect) {
  if (!expect || typeof expect !== 'object' || Array.isArray(expect)) return true
  for (const [k, v] of Object.entries(expect)) {
    if (DANGEROUS.has(k)) continue
    const have = row[k] === undefined ? null : row[k]
    if (have !== v) return false
  }
  return true
}

function visible(rows) {
  const t = Date.now()
  return rows.filter((r) => !r._expiresAt || Date.parse(r._expiresAt) > t)
}

const sharedRule = (name) => (Object.hasOwn(SHARED, name) ? SHARED[name] : null)

/** Guests need no account, so what they can store is also limited per address. */
function chargeGuest(req, body) {
  const bytes = Buffer.byteLength(JSON.stringify(body) || '')
  if (rateLimited(`guest-bytes:${clientIp(req)}`, GUEST_BYTES_PER_IP, 600_000, bytes)) throw new HttpError(429, 'Too much data')
}

async function handler(req, res) {
  if (cors(req, res, { methods: 'POST, OPTIONS', headers: 'Content-Type, Authorization, X-Whacka-UID, X-Whacka-RT, X-Whacka-Live' })) return
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  if (rateLimited(`data:${clientIp(req)}`, 240, 60_000)) return res.status(429).json({ error: 'Too many requests' })

  const body = parseBody(req)
  const action = String(body.action || '')
  const collection = body.collection
  const shared = action.endsWith('Shared')
  const base = shared ? action.slice(0, -6) : action

  try {
    const noCollection = ['liveChannels', 'history', 'checkSecret', 'readSecret', 'setSecret', 'clearSecret', 'migrateSharedToGroup', 'batch']
    if (!noCollection.includes(action) && !NAME_RE.test(String(collection || ''))) {
      throw new HttpError(400, 'Invalid collection')
    }

    // Identity: verified user, else the anonymous device id (private data only).
    const user = await getAuthUser(req)
    const uidHeader = String(req.headers['x-whacka-uid'] || '')
    const guest = UID_RE.test(uidHeader) ? `g:${uidHeader}` : null
    const owner = user ? `u:${user.id}` : guest

    if (action === 'liveChannels' || action === 'history') return res.status(200).json([])
    if (action === 'checkSecret' || action === 'readSecret') return res.status(200).json(null)
    if (['setSecret', 'clearSecret', 'migrateSharedToGroup'].includes(action)) return res.status(403).json({ error: 'Not supported' })

    if (action === 'batch') {
      if (!owner) throw new HttpError(401, 'Identity required')
      const ops = Array.isArray(body.ops) ? body.ops.slice(0, MAX_BATCH) : []
      const results = []
      if (!user) chargeGuest(req, ops)
      for (const op of ops) {
        try {
          if (!op || !NAME_RE.test(String(op.collection || ''))) { results.push(null); continue }
          results.push(await mutate(String(op.op || op.action || ''), { ...op }, { owner, user, shared: false }))
        } catch (e) { results.push({ error: e.message }) }
      }
      return res.status(200).json(results)
    }

    const readOnly = ['select', 'get', 'count', 'sum', 'avg', 'search']
    if (readOnly.includes(base)) {
      if (!shared && !owner) return res.status(200).json(base === 'get' ? null : base === 'count' ? { count: 0 } : [])
      const key = colKey(collection, shared ? null : owner)
      let rows = visible(await readCol(key))
      const rule = shared ? sharedRule(collection) : null
      if (shared && !rule) rows = []
      if (rule?.private) {
        if (!(await rule.staff(user))) rows = rows.filter((r) => user && r._createdBy === user.id)
      }
      const filtered = applyFilters(rows, body.filters || {})
      if (base === 'select') return res.status(200).json(applyLimit(applyOrder(filtered, body.order), body.limit, body.offset))
      if (base === 'get') return res.status(200).json(rows.find((r) => r.id === body.id) || null)
      if (base === 'count') return res.status(200).json({ count: filtered.length })
      if (base === 'sum' || base === 'avg') {
        const total = filtered.reduce((a, r) => a + (Number(r[body.field]) || 0), 0)
        const v = base === 'sum' ? total : filtered.length ? total / filtered.length : 0
        return res.status(200).json(base === 'sum' ? { sum: v, value: v } : { avg: v, value: v })
      }
      const q = String(body.query || '').toLowerCase().slice(0, 200)
      return res.status(200).json(applyLimit(applyOrder(filtered.filter((r) => JSON.stringify(r).toLowerCase().includes(q)), body.order), body.limit, body.offset))
    }

    const writes = ['insert', 'insertMany', 'update', 'delete', 'upsert', 'increment']
    if (writes.includes(base)) {
      // A play counter is the one shared write open to guests: +1 on 'plays' only.
      const isPlayCount = shared && base === 'increment' && body.field === 'plays' && Math.abs(Number(body.by ?? 1)) === 1
      if (shared && !user && !(isPlayCount && owner)) throw new HttpError(401, 'Sign in required')
      if (!shared && !owner) throw new HttpError(401, 'Identity required')
      if (isPlayCount && rateLimited(`plays:${clientIp(req)}`, 60, 60_000)) throw new HttpError(429, 'Too many requests')
      if (shared && user && !isPlayCount && (await isSuspended(user.id))) throw new HttpError(403, 'This account is suspended')
      if (!user) chargeGuest(req, body)
      let out = await mutate(base, body, { owner, user, shared, anyone: isPlayCount })
      if (shared && collection === 'community' && ['insert', 'update'].includes(base) && out?.status === 'pending') {
        out = await autoReview(out, { source: 'web', user })
      }
      return res.status(200).json(out)
    }

    return res.status(200).json(null)
  } catch (e) {
    if (e instanceof HttpError) return res.status(e.status).json({ error: e.message })
    if (e?.code === 'STORE_BUSY') return res.status(503).json({ error: 'Busy, try again' })
    console.error('data handler error:', e)
    return res.status(500).json({ error: 'Internal error' })
  }
}

export async function mutate(base, body, { owner, user, shared, anyone = false, agent = false }) {
  const collection = String(body.collection)
  const key = colKey(collection, shared ? null : owner)
  const rule = shared ? sharedRule(collection) : null
  if (shared ? !rule : !PRIVATE.has(collection)) throw new HttpError(403, 'Unknown collection')
  if (anyone && collection !== 'library') throw new HttpError(403, 'Not allowed')
  const admin = agent || (shared && user && !anyone ? await rule.staff(user) : false)
  const member = shared && !admin && !anyone
  if (member && !rule.members.includes(base)) throw new HttpError(403, 'Not allowed')
  if (member && collection === 'reports' && body.data) body = { ...body, data: { ...body.data, status: 'open' } }
  if (member && collection === 'community') {
    if (body.data) {
      const data = { ...body.data, status: 'pending' }
      for (const k of REVIEW_FIELDS) delete data[k]
      body = { ...body, data }
    }
  }
  const canTouch = (row) => !shared || anyone || admin || (row && row._createdBy === user.id && rule.members.includes('update'))

  const limit = !shared && collection === 'saves' ? MAX_SDK_SAVE_BYTES : MAX_RECORD_BYTES
  // Runs again on fresh rows when another instance wrote the collection meanwhile.
  const change = (rows, save) => {
    const stamp = (extra = {}) => ({ ...extra, ...(shared ? { _createdBy: user.id } : {}) })
    const expires = body.expiresAt ? { _expiresAt: String(body.expiresAt).slice(0, 40) } : {}

    if (base === 'insert') {
      const id = String(body.id || genId()).slice(0, 128)
      const idx = rows.findIndex((r) => r.id === id)
      if (idx >= 0 && !canTouch(rows[idx])) throw new HttpError(403, 'Forbidden')
      const record = { id, ...clean(body.data, limit), ...stamp(), ...expires, _createdAt: now(), _updatedAt: now() }
      if (idx >= 0) rows[idx] = record; else rows.push(record)
      save(rows)
      return record
    }

    if (base === 'insertMany') {
      const input = (Array.isArray(body.rows) ? body.rows : []).slice(0, MAX_BATCH * 10)
      const idField = typeof body.idField === 'string' && !DANGEROUS.has(body.idField) ? body.idField : null
      const inserted = []
      for (const r of input) {
        const id = String(idField && r?.[idField] != null ? r[idField] : genId()).slice(0, 128)
        const idx = rows.findIndex((x) => x.id === id)
        if (idx >= 0 && !canTouch(rows[idx])) continue
        const record = { id, ...clean(r, limit), ...stamp(), ...expires, _createdAt: now(), _updatedAt: now() }
        if (idx >= 0) rows[idx] = record; else rows.push(record)
        inserted.push(record)
      }
      save(rows)
      return inserted
    }

    if (base === 'update') {
      const idx = rows.findIndex((r) => r.id === body.id)
      if (idx < 0) return { updated: false }
      if (!canTouch(rows[idx])) throw new HttpError(403, 'Forbidden')
      if (!meetsExpect(rows[idx], body.expect)) throw new HttpError(409, 'EXPECT_FAILED')
      const prev = rows[idx]
      const data = clean(body.data, limit)
      if (shared && collection === 'community' && !agent && data.status) {
        // A reviewer said no (the agent never rejects): a new version goes to a person again.
        if (data.status === 'pending' && (prev.status === 'rejected' || (prev.status === 'needs_changes' && !prev.agent))) data.manual = true
        if (data.status === 'approved') data.manual = false
        data.agent = null
      }
      rows[idx] = { ...prev, ...data, _updatedAt: now() }
      save(rows)
      return rows[idx]
    }

    if (base === 'delete') {
      const idx = rows.findIndex((r) => r.id === body.id)
      if (idx < 0) return { deleted: false }
      if (!canTouch(rows[idx])) throw new HttpError(403, 'Forbidden')
      if (!meetsExpect(rows[idx], body.expect)) throw new HttpError(409, 'EXPECT_FAILED')
      rows.splice(idx, 1)
      save(rows)
      return { deleted: true }
    }

    if (base === 'upsert') {
      const id = String(body.id || '').slice(0, 128)
      if (!id) throw new HttpError(400, 'id required')
      const idx = rows.findIndex((r) => r.id === id)
      if (idx >= 0 && !canTouch(rows[idx])) throw new HttpError(403, 'Forbidden')
      const prev = idx >= 0 ? rows[idx] : {}
      const record = { ...prev, ...clean(body.data, limit), id, ...expires, _updatedAt: now() }
      if (idx < 0) { record._createdAt = now(); if (shared) record._createdBy = user.id }
      if (idx >= 0) rows[idx] = record; else rows.push(record)
      save(rows)
      return record
    }

    if (base === 'increment') {
      const idx = rows.findIndex((r) => r.id === body.id)
      const field = String(body.field || '')
      if (idx < 0) return { updated: false }
      if (!field || DANGEROUS.has(field) || field.startsWith('_')) throw new HttpError(400, 'Invalid field')
      if (!canTouch(rows[idx])) throw new HttpError(403, 'Forbidden')
      if (!meetsExpect(rows[idx], body.expect)) throw new HttpError(409, 'EXPECT_FAILED')
      rows[idx][field] = (Number(rows[idx][field]) || 0) + (anyone ? 1 : Number(body.by ?? 1) || 0)
      rows[idx]._updatedAt = now()
      save(rows)
      return rows[idx]
    }
    return null
  }

  return withLock(key, async () => {
    let out
    await storeUpdate(key, (value) => {
      const rows = Array.isArray(value) ? value : []
      const before = shared ? 0 : Buffer.byteLength(JSON.stringify(rows))
      let next
      out = change(rows, (changed) => { next = changed })
      if (!next) return undefined
      if (next.length > MAX_ROWS) throw new HttpError(413, 'Collection is full')
      if (!shared) {
        const size = Buffer.byteLength(JSON.stringify(next))
        // a collection that is already larger may shrink, never grow
        if (size > (user ? MAX_USER_BYTES : MAX_GUEST_BYTES) && size > before) throw new HttpError(413, 'Storage is full')
      } else if (member && base === 'insert' && next.filter((r) => r._createdBy === user.id).length > MAX_ROWS_PER_MEMBER) {
        throw new HttpError(429, 'Too many entries')
      }
      return next
    })
    return out
  })
}

export default handler
