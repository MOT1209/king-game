import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import saves, { MAX_SAVE_BYTES, boardNumbers } from '../api/_lib/hotelSave.js'
import { createHotelBridge, fetchHotelBoard } from '../src/lib/hotelCloud.js'

process.env.SUPABASE_JWT_SECRET = 'test-secret'
delete process.env.SUPABASE_URL
delete process.env.VITE_SUPABASE_URL
delete process.env.SUPABASE_SERVICE_ROLE_KEY // in-memory store

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
function tokenFor(sub) {
  const head = `${b64({ alg: 'HS256' })}.${b64({ sub, exp: 9999999999 })}`
  return `${head}.${createHmac('sha256', 'test-secret').update(head).digest('base64url')}`
}
const bearer = (sub) => ({ authorization: `Bearer ${tokenFor(sub)}` })

let ipN = 100
async function call({ method = 'GET', body, headers = {}, query = {} }) {
  const res = {
    code: 200, out: undefined,
    setHeader() {}, status(c) { this.code = c; return this },
    json(o) { this.out = o; return this }, end(o) { this.out = o; return this },
  }
  await saves({ method, body, headers, query, socket: { remoteAddress: `10.1.0.${++ipN}` } }, res)
  return res
}
const save = (play_time, extra = {}) => ({ version: 2, play_time, money: 10, ...extra })

test('hotel saves: guests and bad tokens are refused', async () => {
  assert.equal((await call({})).code, 401)
  assert.equal((await call({ headers: { authorization: 'Bearer nope' } })).code, 401)
  assert.equal((await call({ method: 'PUT', body: { save: save(5) } })).code, 401)
})

test('hotel saves: one private save per account, empty at first', async () => {
  assert.deepEqual((await call({ headers: bearer('u-a') })).out, { save: null, updatedAt: null })
  assert.equal((await call({ method: 'PUT', headers: bearer('u-a'), body: { save: save(50, { money: 99 }) } })).code, 200)
  assert.equal((await call({ headers: bearer('u-a') })).out.save.money, 99)
  assert.equal((await call({ headers: bearer('u-b') })).out.save, null) // another account sees nothing
})

test('hotel saves: validation, size limit and the play-time rule', async () => {
  const put = (s, who = 'u-c') => call({ method: 'PUT', headers: bearer(who), body: { save: s } })
  assert.equal((await put(null)).code, 400)
  assert.equal((await put([1, 2])).code, 400)
  assert.equal((await put({ version: 2 })).code, 400) // no play_time
  assert.equal((await put({ version: 2, play_time: -1 })).code, 400)
  assert.equal((await put({ play_time: 5 })).code, 400) // no version
  assert.equal((await put(save(10, { junk: 'x'.repeat(MAX_SAVE_BYTES) }))).code, 413)
  assert.equal((await put(save(100, { money: 1 }))).code, 200)
  const old = await put(save(40, { money: 2 }))
  assert.equal(old.code, 409) // an older tab cannot overwrite newer progress
  assert.equal(old.out.save.money, 1)
  assert.equal((await put(save(100, { money: 3 }))).code, 200) // equal play time is accepted
  assert.equal((await call({ headers: bearer('u-c') })).out.save.money, 3)
  assert.equal((await call({ method: 'DELETE', headers: bearer('u-c') })).code, 405)
})

// ---- the page <-> iframe bridge ----
function harness({ signedIn = true, token = 'tok', cloud = { ok: true, json: async () => ({ save: save(7) }) } } = {}) {
  const posted = []
  const frame = { postMessage: (m, o) => posted.push([JSON.parse(m), o]) }
  const calls = []
  const deps = {
    origin: 'https://site.test',
    ready: async () => {},
    signedIn: async () => signedIn,
    getToken: async () => token,
    fetchImpl: async (url, opts) => { calls.push([url, opts]); return cloud },
  }
  const onMessage = createHotelBridge(() => frame, deps)
  const send = (data, over = {}) => onMessage({ origin: 'https://site.test', source: frame, data: typeof data === 'string' ? data : JSON.stringify(data), ...over })
  return { send, posted, calls, frame }
}

test('bridge: a signed-in player gets the cloud save', async () => {
  const h = harness()
  await h.send({ type: 'kh:ready' })
  assert.deepEqual(h.posted[0][0], { type: 'kh:cloud', loggedIn: true, save: save(7) })
  assert.equal(h.posted[0][1], 'https://site.test')
  assert.equal(h.calls[0][1].headers.Authorization, 'Bearer tok')
})

test('bridge: guests are told loggedIn:false and nothing is fetched or uploaded', async () => {
  const h = harness({ signedIn: false })
  await h.send({ type: 'kh:ready' })
  assert.deepEqual(h.posted[0][0], { type: 'kh:cloud', loggedIn: false, save: null })
  await h.send({ type: 'kh:save', save: save(9) })
  assert.equal(h.calls.length, 0)
})

test('bridge: when the cloud cannot be read the game is told not to upload', async () => {
  const h = harness({ cloud: { ok: false, json: async () => ({}) } })
  await h.send({ type: 'kh:ready' })
  assert.equal(h.posted[0][0].loggedIn, false)
  const none = harness({ token: null })
  await none.send({ type: 'kh:ready' })
  assert.equal(none.posted[0][0].loggedIn, false)
})

test('bridge: kh:save is uploaded with the token; foreign senders and junk are ignored', async () => {
  const h = harness()
  await h.send({ type: 'kh:save', save: save(9) })
  assert.equal(h.calls.length, 1)
  assert.equal(h.calls[0][1].method, 'PUT')
  assert.deepEqual(JSON.parse(h.calls[0][1].body), { save: save(9) })
  await h.send({ type: 'kh:save', save: save(9) }, { origin: 'https://evil.test' })
  await h.send({ type: 'kh:save', save: save(9) }, { source: {} })
  await h.send('not json')
  await h.send({ type: 'kh:save', save: 'string' })
  await h.send({ type: 'other' })
  assert.equal(h.calls.length, 1)
  assert.equal(h.posted.length, 0)
})

// ---- leaderboard ----
const put = (who, s) => call({ method: 'PUT', headers: bearer(who), body: { save: s } })
const board = (who) => call({ query: { board: '1' }, headers: who ? bearer(who) : {} })

test('board numbers: implausible or missing values are dropped', () => {
  assert.deepEqual(boardNumbers({ play_time: 600, total_earned: 5000, floor1_time: 420 }), { earned: 5000, speed: 420 })
  assert.deepEqual(boardNumbers({ play_time: 600 }), { earned: 0, speed: 0 })
  assert.equal(boardNumbers({ play_time: 100, total_earned: 1e9 }).earned, 0) // faster than 5000 $/s
  assert.equal(boardNumbers({ play_time: 600, total_earned: -5 }).earned, 0)
  assert.equal(boardNumbers({ play_time: 600, floor1_time: 10 }).speed, 0) // under a minute
  assert.equal(boardNumbers({ play_time: 300, floor1_time: 400 }).speed, 0) // longer than the whole play time
  assert.equal(boardNumbers({ play_time: 600, total_earned: 'x', floor1_time: NaN }).earned, 0)
})

test('board: a save publishes the player; ranks, order and "you" are right', async () => {
  assert.deepEqual((await board()).out, { signedIn: false, me: { earned: null, speed: null }, earned: [], speed: [] })
  await put('b-1', save(1000, { total_earned: 9000, floor1_time: 500 }))
  await put('b-2', save(1000, { total_earned: 20000, floor1_time: 300 }))
  await put('b-3', save(1000, { total_earned: 100 })) // no floor-1 time: only on the earnings board
  const anon = (await board()).out
  assert.equal(anon.signedIn, false)
  assert.deepEqual(anon.earned.map((r) => r.value), [20000, 9000, 100])
  assert.deepEqual(anon.speed.map((r) => r.value), [300, 500]) // fastest first
  assert.ok(anon.earned.every((r) => r.you === false && r.name && !('id' in r)))
  const mine = (await board('b-1')).out
  assert.equal(mine.signedIn, true)
  assert.deepEqual(mine.me, { earned: 2, speed: 2 })
  assert.equal(mine.earned.find((r) => r.you).rank, 2)
  assert.equal((await board('b-3')).out.me.speed, null) // not on that board
})

test('board: forged values are not published, bests are kept, 409 does not publish', async () => {
  await put('c-1', save(1000, { total_earned: 50000, floor1_time: 400 }))
  await put('c-1', save(2000, { total_earned: 80000, floor1_time: 700 })) // slower floor 1: the best is kept
  let b = (await board('c-1')).out
  assert.equal(b.earned.find((r) => r.you).value, 80000)
  assert.equal(b.speed.find((r) => r.you).value, 400)
  await put('c-1', save(2100, { total_earned: 90000_000_000, floor1_time: 61 })) // forged earnings, plausible time
  b = (await board('c-1')).out
  assert.equal(b.earned.find((r) => r.you).value, 80000)
  assert.equal(b.speed.find((r) => r.you).value, 61)
  const old = await put('c-1', save(5, { total_earned: 1, floor1_time: 60 })) // older save: refused, nothing published
  assert.equal(old.code, 409)
  assert.equal((await board('c-1')).out.speed.find((r) => r.you).value, 61)
})

test('board: guests cannot publish, and the board answers GET without a token', async () => {
  assert.equal((await call({ method: 'PUT', body: { save: save(100, { total_earned: 999999 }) } })).code, 401)
  assert.equal((await board()).code, 200)
})

test('board: the page bridge fetches it with or without a token', async () => {
  const seen = []
  const fetchImpl = async (url, opts) => {
    seen.push([url, opts.headers])
    return { ok: true, json: async () => ({ signedIn: true, earned: [{ rank: 1, name: 'A', value: 5, you: true }], speed: [], me: { earned: 1, speed: null } }) }
  }
  const base = { ready: async () => {}, getToken: async () => 'tok', fetchImpl }
  const signed = await fetchHotelBoard({ ...base, signedIn: async () => true })
  assert.equal(signed.earned[0].value, 5)
  assert.equal(seen[0][0].endsWith('/api/saves/hotel?board=1'), true)
  assert.equal(seen[0][1].Authorization, 'Bearer tok')
  await fetchHotelBoard({ ...base, signedIn: async () => false })
  assert.deepEqual(seen[1][1], {})
  assert.equal(await fetchHotelBoard({ ...base, signedIn: async () => false, fetchImpl: async () => ({ ok: false }) }), null)
  assert.equal(await fetchHotelBoard({ ...base, signedIn: async () => false, fetchImpl: async () => { throw new Error('x') } }), null)
  // the iframe is answered with a kh:boards message, an error marker when the board cannot be read
  const posted = []
  const frame = { postMessage: (m) => posted.push(JSON.parse(m)) }
  const h = createHotelBridge(() => frame, { ...base, origin: 'https://site.test', signedIn: async () => false })
  await h({ origin: 'https://site.test', source: frame, data: JSON.stringify({ type: 'kh:board' }) })
  assert.equal(posted[0].type, 'kh:boards')
  assert.equal(posted[0].earned[0].name, 'A')
  const bad = createHotelBridge(() => frame, { ...base, origin: 'https://site.test', signedIn: async () => false, fetchImpl: async () => ({ ok: false }) })
  await bad({ origin: 'https://site.test', source: frame, data: JSON.stringify({ type: 'kh:board' }) })
  assert.equal(posted[1].error, true)
})
