// Phase 2: who may read and write what through the API, and writes from several
// server instances at once. The database rules are tested in supabase/tests.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createHmac } from 'node:crypto'
import data from '../api/app/[id]/data.js'
import upload from '../api/app/[id]/storage/upload.js'
import leaderboard from '../api/leaderboard.js'
import { storeGet, storeUpdate } from '../api/_lib/store.js'
import { bookUpload, MAX_DAY_BYTES } from '../api/_lib/fileQuota.js'
import { neutralName } from '../api/_lib/players.js'

const SECRET = 'access-secret'
process.env.SUPABASE_JWT_SECRET = SECRET
process.env.ADMIN_EMAILS = 'boss@king.test'
const NO_DB = () => { delete process.env.SUPABASE_URL; delete process.env.VITE_SUPABASE_URL; delete process.env.SUPABASE_SERVICE_ROLE_KEY }
NO_DB()

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
const as = (sub, email = '') => {
  const head = `${b64({ alg: 'HS256' })}.${b64({ sub, email, exp: 9999999999 })}`
  return { authorization: `Bearer ${head}.${createHmac('sha256', SECRET).update(head).digest('base64url')}` }
}
let ip = 0
async function call(handler, { method = 'POST', body, headers = {}, query = {}, addr } = {}) {
  const res = {
    code: 200, out: undefined, setHeader() {}, status(c) { this.code = c; return this },
    json(o) { this.out = o; return this }, end(o) { this.out = o; return this },
  }
  await handler({ method, body, headers, query, socket: { remoteAddress: addr || `10.7.0.${++ip}` } }, res)
  return res
}
const db = (headers, body, addr) => call(data, { headers, body, addr })
const BOSS = as('boss', 'boss@king.test')

/** A stand-in for Supabase REST: profiles, and kg_store with the filters the store uses. */
function fakeSupabase({ profiles = {}, beforeWrite } = {}) {
  const store = new Map()
  const real = globalThis.fetch
  process.env.SUPABASE_URL = 'https://db.example'
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'service'
  globalThis.fetch = async (url, opts = {}) => {
    const u = new URL(url)
    const q = (k) => (u.searchParams.get(k) || '').replace(/^eq\./, '')
    const json = (v) => new Response(JSON.stringify(v), { status: 200 })
    if (u.pathname === '/rest/v1/profiles') return json([profiles[q('id')]].filter(Boolean))
    assert.equal(u.pathname, '/rest/v1/kg_store')
    const method = opts.method || 'GET'
    if (method === 'GET') return json(store.has(q('key')) ? [structuredClone(store.get(q('key')))] : [])
    const body = JSON.parse(opts.body)
    beforeWrite?.(store)
    if (method === 'PATCH') {
      const row = store.get(q('key'))
      if (!row || row.updated_at !== q('updated_at')) return json([])
      store.set(q('key'), { ...row, ...body })
      return json([{ key: q('key') }])
    }
    if (store.has(body.key)) return json([])
    store.set(body.key, body)
    return json([{ key: body.key }])
  }
  return { store, stop() { globalThis.fetch = real; NO_DB() } }
}

test('KG-001: only the owner writes the site settings; everyone reads them', async () => {
  for (const action of ['insertShared', 'upsertShared', 'updateShared', 'insertManyShared', 'deleteShared', 'incrementShared']) {
    const r = await db(as('player-1'), { action, collection: 'site', id: 'site', field: 'x', data: { siteName: 'HACKED' }, rows: [{ siteName: 'HACKED' }] })
    assert.equal(r.code, 403, action)
  }
  assert.equal((await db({ 'x-whacka-uid': 'guest-site-1' }, { action: 'incrementShared', collection: 'site', id: 'site', field: 'plays' })).code, 403)
  assert.equal((await db(BOSS, { action: 'upsertShared', collection: 'site', id: 'site', data: { siteName: 'King' } })).code, 200)
  assert.equal((await db({}, { action: 'getShared', collection: 'site', id: 'site' })).out.siteName, 'King')
})

test('KG-001: shared collections nobody declared are refused, also for the owner', async () => {
  for (const collection of ['anything', 'constructor', '__proto__']) {
    assert.equal((await db(as('player-1'), { action: 'insertShared', collection, data: { a: 1 } })).code, 403, collection)
    assert.equal((await db(BOSS, { action: 'insertShared', collection, data: { a: 1 } })).code, 403, collection)
    assert.deepEqual((await db({}, { action: 'selectShared', collection })).out, [])
  }
})

test('KG-006: a report is seen by its sender and the reviewers only', async () => {
  const sent = await db(as('player-1'), { action: 'insertShared', collection: 'reports', data: { gameId: 'g1', reason: 'broken', status: 'resolved' } })
  assert.equal(sent.code, 200)
  assert.equal(sent.out.status, 'open', 'the sender cannot close it')
  const count = async (who) => (await db(who, { action: 'selectShared', collection: 'reports' })).out.length
  assert.deepEqual([await count({}), await count(as('player-2')), await count(as('player-1')), await count(BOSS)], [0, 0, 1, 1])
  assert.equal((await db({}, { action: 'getShared', collection: 'reports', id: sent.out.id })).out, null)
  assert.deepEqual((await db({}, { action: 'searchShared', collection: 'reports', query: 'broken' })).out, [])
  const close = (who) => db(who, { action: 'updateShared', collection: 'reports', id: sent.out.id, data: { status: 'resolved' } })
  assert.equal((await close(as('player-1'))).code, 403)
  assert.equal((await close(BOSS)).code, 200)
  // sending the same id again must not replace the row
  assert.equal((await db(as('player-1'), { action: 'insertShared', collection: 'reports', id: sent.out.id, data: {} })).code, 403)
})

test('private data stays with its account', async () => {
  await db(as('p-a'), { action: 'upsert', collection: 'farm', id: 'main', data: { gold: 7 } })
  assert.equal((await db(as('p-a'), { action: 'get', collection: 'farm', id: 'main' })).out.gold, 7)
  assert.equal((await db(as('p-b'), { action: 'get', collection: 'farm', id: 'main' })).out, null)
  // a signed-in account cannot be reached by claiming its id as a guest
  assert.equal((await db({ 'x-whacka-uid': 'u:p-a:x' }, { action: 'get', collection: 'farm', id: 'main' })).out, null)
})

test('every private collection the site uses may be written', async () => {
  const used = new Set()
  for (const dir of ['src/pages', 'src/components', 'src/hooks', 'src/game']) {
    for (const f of fs.readdirSync(dir, { recursive: true })) {
      if (!/\.jsx?$/.test(f)) continue
      const src = fs.readFileSync(`${dir}/${f}`, 'utf8')
      for (const m of src.matchAll(/db\.(?:insert|upsert|update|increment)\(\s*(?:'([^']+)'|(\w+))/g)) {
        used.add(m[1] || new RegExp(`const ${m[2]} = '([^']+)'`).exec(src)?.[1] || `${f}: ${m[2]}`)
      }
    }
  }
  assert.ok(used.size >= 3, [...used].join())
  for (const collection of used) {
    assert.equal((await db({ 'x-whacka-uid': 'guest-all-1' }, { action: 'upsert', collection, id: 'x', data: { n: 1 } })).code, 200, collection)
  }
})

test('KG-004: a guest cannot fill the database', async () => {
  const me = { 'x-whacka-uid': 'guest-big-01' }
  const big = { x: 'y'.repeat(60_000) }
  assert.equal((await db(me, { action: 'insert', collection: 'junk', data: big })).code, 403)
  let last
  for (let i = 0; i < 20; i++) last = await db(me, { action: 'insert', collection: 'saves', data: big })
  assert.equal(last.code, 413)
  const kept = (await db(me, { action: 'select', collection: 'saves' })).out
  assert.ok(kept.length > 10 && JSON.stringify(kept).length <= 1024 * 1024)
  assert.equal((await db(me, { action: 'delete', collection: 'saves', id: kept[0].id })).code, 200, 'making room still works')
  // new device ids from one address share one budget
  let code = 200
  for (let i = 0; i < 40 && code !== 429; i++) {
    code = (await db({ 'x-whacka-uid': `guest-many-${i}` }, { action: 'insertMany', collection: 'saves', rows: Array(16).fill(big) }, '10.8.8.8')).code
  }
  assert.equal(code, 429)
})

test('KG-004: uploads are booked per account, the owner is not limited', async () => {
  const dev = { id: 'dev-quota' }
  assert.equal(await bookUpload(dev, MAX_DAY_BYTES - 10), true)
  assert.equal(await bookUpload(dev, 11), false)
  assert.equal(await bookUpload(dev, 10), true, 'a refused upload is not booked')
  assert.equal(await bookUpload({ id: 'dev-other' }, 11), true)
  assert.equal(await bookUpload({ id: 'boss', email: 'boss@king.test' }, MAX_DAY_BYTES * 9), true)
})

test('KG-013: suspension and permissions are checked on every shared write', async () => {
  const P = {
    gone: { role: 'user', suspended: true },
    'admin-gone': { role: 'admin', permissions: { 'studio.manage': true }, suspended: true },
    'admin-plain': { role: 'admin', permissions: {}, suspended: false },
    'admin-studio': { role: 'admin', permissions: { 'studio.manage': true }, suspended: false },
    chief: { role: 'owner', permissions: {}, suspended: false },
  }
  const fake = fakeSupabase({ profiles: P })
  try {
    const lib = (who) => db(as(who), { action: 'upsertShared', collection: 'library', id: 'g', data: { name: who } }).then((r) => r.code)
    const site = (who) => db(as(who), { action: 'upsertShared', collection: 'site', id: 'site', data: { siteName: who } }).then((r) => r.code)
    assert.deepEqual([await lib('gone'), await lib('admin-gone'), await lib('admin-plain'), await lib('admin-studio'), await lib('chief')], [403, 403, 403, 200, 200])
    assert.deepEqual([await site('admin-gone'), await site('admin-studio'), await site('chief')], [403, 403, 200])
    assert.equal((await db(as('gone'), { action: 'insertShared', collection: 'reports', data: {} })).code, 403)
    assert.equal((await call(upload, { headers: as('gone') })).code, 403)
    // the public interface variable gives no rights on the server
    process.env.VITE_ADMIN_EMAILS = 'fake@king.test'
    assert.equal((await db(as('nobody', 'fake@king.test'), { action: 'upsertShared', collection: 'site', id: 'site', data: {} })).code, 403)
  } finally {
    delete process.env.VITE_ADMIN_EMAILS
    fake.stop()
  }
})

test('KG-003: a write made meanwhile by another instance is kept', async () => {
  let intruder = 3
  const fake = fakeSupabase({
    beforeWrite(store) {
      const row = store.get('kg:t')
      if (!row || !intruder) return
      intruder -= 1
      store.set('kg:t', { ...row, value: [...row.value, `other-${intruder}`], updated_at: new Date(Date.parse(row.updated_at) + 1).toISOString() })
    },
  })
  try {
    await storeUpdate('kg:t', () => ['first'])
    await storeUpdate('kg:t', (rows) => [...rows, 'mine'])
    assert.deepEqual(await storeGet('kg:t'), ['first', 'other-2', 'other-1', 'other-0', 'mine'])
    const stamp = fake.store.get('kg:t').updated_at
    await storeUpdate('kg:t', (rows) => rows)
    assert.ok(fake.store.get('kg:t').updated_at > stamp, 'every write gets a later stamp')
    await storeUpdate('kg:t', () => undefined)
    assert.equal((await storeGet('kg:t')).length, 5)
  } finally {
    fake.stop()
  }
})

test('KG-009: public names never come from the e-mail address', () => {
  assert.equal(neutralName('aaaaaaaa-0000-4000-8000-00000000beef'), 'لاعب-BEEF')
  for (const f of ['src/lib/auth.js', 'src/pages/Play.jsx', 'api/scores.js', 'api/_lib/hotelSave.js']) {
    assert.doesNotMatch(fs.readFileSync(f, 'utf8'), /email[^\n]*split\('@'\)|displayName \|\| user\.email/, f)
  }
})

test('KG-012: the leaderboard is limited per player once PROXY_KEY is set', async () => {
  const hit = async (n) => { let r; for (let i = 0; i < n; i++) r = await call(leaderboard, { method: 'GET', addr: '10.6.6.6' }); return r.code }
  assert.equal(await hit(260), 200, 'without the key all players share one address: no limit')
  process.env.PROXY_KEY = 'k'
  try { assert.equal(await hit(260), 429) } finally { delete process.env.PROXY_KEY }
})
