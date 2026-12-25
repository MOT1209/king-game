import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import data from '../api/app/[id]/data.js'
import upload from '../api/app/[id]/storage/upload.js'
import file from '../api/file.js'
import scores from '../api/scores.js'
import play from '../api/games-play.js'
import { getAuthUser } from '../api/_lib/auth.js'
import { clientIp } from '../api/_lib/guard.js'

let ipN = 0
async function call(handler, { method = 'POST', body, headers = {}, query = {} }) {
  const res = {
    code: 200, out: undefined,
    setHeader() {}, status(c) { this.code = c; return this },
    json(o) { this.out = o; return this }, end(o) { this.out = o; return this }, send(o) { this.out = o; return this },
  }
  // a fresh IP per call keeps the rate limiter out of unrelated assertions
  await handler({ method, body, headers, query, socket: { remoteAddress: `10.0.0.${++ipN}` } }, res)
  return res
}
const d = (body, headers = {}) => call(data, { body, headers })
const A = { 'x-whacka-uid': 'guestAAAAAA' }
const B = { 'x-whacka-uid': 'guestBBBBBB' }
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')

test('guest data is private to the device', async () => {
  await d({ action: 'upsert', collection: 'scores', id: 'moto', data: { best: 5 } }, A)
  assert.equal((await d({ action: 'get', collection: 'scores', id: 'moto' }, A)).out.best, 5)
  assert.equal((await d({ action: 'get', collection: 'scores', id: 'moto' }, B)).out, null)
})

test('writes need an identity; shared writes need a signed-in user', async () => {
  assert.equal((await d({ action: 'insert', collection: 'x', data: {} })).code, 401)
  assert.equal((await d({ action: 'insertShared', collection: 'posts', data: {} }, A)).code, 401)
})

test('bad collection names and client-set _createdBy are rejected', async () => {
  assert.equal((await d({ action: 'select', collection: '../x' }, A)).code, 400)
  const r = await d({ action: 'insert', collection: 'saves', data: { _createdBy: 'evil', n: 1 } }, A)
  assert.equal(r.out.n, 1)
  assert.equal('_createdBy' in r.out, false)
})

test('upload requires sign-in; file ids are validated', async () => {
  assert.equal((await call(upload, {})).code, 401)
  assert.equal((await call(file, { method: 'GET', query: { id: '../../x' } })).code, 400)
})

test('JWT verification fails closed', async () => {
  delete process.env.SUPABASE_JWT_SECRET
  delete process.env.SUPABASE_URL; delete process.env.VITE_SUPABASE_URL
  const payload = { sub: 'u1', exp: 9999999999 }
  const head = `${b64({ alg: 'HS256' })}.${b64(payload)}`
  const bearer = (t) => ({ headers: { authorization: `Bearer ${t}` } })
  assert.equal(await getAuthUser(bearer(`${head}.x`)), null) // nothing configured
  process.env.SUPABASE_JWT_SECRET = 's3cret'
  assert.equal(await getAuthUser(bearer(`${head}.bad`)), null)
  assert.equal(await getAuthUser(bearer(`${b64({ alg: 'none' })}.${b64(payload)}.`)), null)
  const sig = createHmac('sha256', 's3cret').update(head).digest('base64url')
  assert.equal((await getAuthUser(bearer(`${head}.${sig}`))).id, 'u1')
})

test('scores need a signed play session and plausible values', async () => {
  process.env.SUPABASE_URL = 'http://db.test'
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'k'
  const realFetch = globalThis.fetch
  const realNow = Date.now
  globalThis.fetch = async (u) => {
    if (String(u).includes('increment_play')) return { ok: true, json: async () => 7 }
    if (String(u).includes('game_results')) return { ok: true, json: async () => [{ id: '1', created_at: '2026-01-01' }] }
    return { ok: false, text: async () => '', json: async () => ({}) }
  }
  try {
    const p = await call(play, { body: { game: 'moto' } })
    assert.ok(p.out.token)
    const sc = (body) => call(scores, { body })
    assert.equal((await sc({ game: 'moto', score: 100 })).code, 400) // no token
    assert.equal((await sc({ game: 'moto', score: 100, token: p.out.token })).code, 400) // too fast
    Date.now = () => realNow() + 60_000
    assert.equal((await sc({ game: 'moto', score: 5000, token: p.out.token })).code, 200)
    assert.equal((await sc({ game: 'moto', score: 999999, token: p.out.token })).code, 400) // implausible
    assert.equal((await sc({ game: 'star', score: 100, token: p.out.token })).code, 400) // wrong game
    assert.equal((await sc({ game: 'moto', score: 100, token: `${p.out.token.slice(0, -2)}aa` })).code, 400) // tampered
  } finally {
    globalThis.fetch = realFetch
    Date.now = realNow
    delete process.env.SUPABASE_URL
    delete process.env.SUPABASE_SERVICE_ROLE_KEY
  }
})

test('guests may only +1 the shared "plays" counter, nothing else shared', async () => {
  const jwt = (sub, email) => {
    const head = `${b64({ alg: 'HS256' })}.${b64({ sub, email, exp: 9999999999 })}`
    return `${head}.${createHmac('sha256', 's3cret').update(head).digest('base64url')}`
  }
  process.env.SUPABASE_JWT_SECRET = 's3cret'
  process.env.ADMIN_EMAILS = 'boss@king.test'
  const owner = { authorization: `Bearer ${jwt('creator-1', 'boss@king.test')}` }
  const row = await d({ action: 'insertShared', collection: 'library', id: 'g1', data: { plays: 0, name: 'x' } }, owner)
  assert.equal(row.code, 200)
  const inc = await d({ action: 'incrementShared', collection: 'library', id: 'g1', field: 'plays', by: 1 }, A)
  assert.equal(inc.code, 200)
  assert.equal(inc.out.plays, 1)
  assert.equal((await d({ action: 'incrementShared', collection: 'library', id: 'g1', field: 'plays', by: 1000 }, A)).code, 401)
  assert.equal((await d({ action: 'incrementShared', collection: 'library', id: 'g1', field: 'name', by: 1 }, A)).code, 401)
  assert.equal((await d({ action: 'updateShared', collection: 'library', id: 'g1', data: { name: 'hacked' } }, A)).code, 401)
  assert.equal((await d({ action: 'updateShared', collection: 'library', id: 'g1', data: { name: 'hacked' } }, { authorization: `Bearer ${jwt('someone-else')}` })).code, 403)
})

test('clientIp trusts the Worker header only with the matching PROXY_KEY', () => {
  const prev = process.env.PROXY_KEY
  const req = (h) => ({ headers: { 'x-forwarded-for': '1.1.1.1', ...h }, socket: { remoteAddress: '9.9.9.9' } })
  try {
    process.env.PROXY_KEY = 'secret-key'
    assert.equal(clientIp(req({ 'x-kg-client-ip': '2.2.2.2', 'x-kg-proxy-key': 'secret-key' })), '2.2.2.2')
    assert.equal(clientIp(req({ 'x-kg-client-ip': '2.2.2.2', 'x-kg-proxy-key': 'wrong-key!' })), '1.1.1.1')
    assert.equal(clientIp(req({ 'x-kg-client-ip': '2.2.2.2' })), '1.1.1.1')
    delete process.env.PROXY_KEY
    assert.equal(clientIp(req({ 'x-kg-client-ip': '2.2.2.2', 'x-kg-proxy-key': 'secret-key' })), '1.1.1.1')
  } finally {
    if (prev === undefined) delete process.env.PROXY_KEY; else process.env.PROXY_KEY = prev
  }
})

test('shared writes honour expect, and update writes only data', async () => {
  const jwt = (sub) => {
    const head = `${b64({ alg: 'HS256' })}.${b64({ sub, email: 'boss@king.test', exp: 9999999999 })}`
    return `${head}.${createHmac('sha256', 's3cret').update(head).digest('base64url')}`
  }
  process.env.SUPABASE_JWT_SECRET = 's3cret'
  process.env.ADMIN_EMAILS = 'boss@king.test' // the library is written by its staff only
  const me = { authorization: `Bearer ${jwt('slot-owner')}` }
  await d({ action: 'insertShared', collection: 'library', id: 's1', data: { takenBy: null, seats: 2 } }, me)
  const ok = await d({ action: 'updateShared', collection: 'library', id: 's1', data: { takenBy: 'a' }, expect: { takenBy: null } }, me)
  assert.equal(ok.code, 200)
  assert.equal(ok.out.action, undefined, 'request fields must not leak into the record')
  const late = await d({ action: 'updateShared', collection: 'library', id: 's1', data: { takenBy: 'b' }, expect: { takenBy: null } }, me)
  assert.equal(late.code, 409)
  assert.equal((await d({ action: 'incrementShared', collection: 'library', id: 's1', field: 'seats', by: -1, expect: { takenBy: 'b' } }, me)).code, 409)
  assert.equal((await d({ action: 'deleteShared', collection: 'library', id: 's1', expect: { takenBy: 'a' } }, me)).code, 200)
})

test('ES256 tokens are verified with the project public key', async () => {
  const { generateKeyPairSync, sign } = await import('node:crypto')
  const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' })
  const jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'k1', alg: 'ES256' }
  process.env.SUPABASE_URL = 'https://proj.test'
  process.env.SUPABASE_JWT_SECRET = 'legacy-secret' // set on Vercel; must not block ES256
  delete process.env.SUPABASE_ANON_KEY; delete process.env.VITE_SUPABASE_ANON_KEY
  const realFetch = globalThis.fetch
  globalThis.fetch = async (u) => {
    assert.equal(String(u), 'https://proj.test/auth/v1/.well-known/jwks.json')
    return { ok: true, json: async () => ({ keys: [jwk] }) }
  }
  try {
    const b = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
    const head = `${b({ alg: 'ES256', kid: 'k1', typ: 'JWT' })}.${b({ sub: 'u9', email: 'o@x.com', exp: 9999999999 })}`
    const sig = sign('sha256', Buffer.from(head), { key: privateKey, dsaEncoding: 'ieee-p1363' }).toString('base64url')
    const bearer = (t) => ({ headers: { authorization: `Bearer ${t}` } })
    assert.deepEqual(await getAuthUser(bearer(`${head}.${sig}`)), { id: 'u9', email: 'o@x.com' })
    const forged = `${head.split('.')[0]}.${b({ sub: 'evil', exp: 9999999999 })}.${sig}`
    assert.equal(await getAuthUser(bearer(forged)), null)
  } finally {
    globalThis.fetch = realFetch
  }
})

test('community games: published ones get play sessions and scores, others are refused', async () => {
  process.env.SUPABASE_URL = 'http://db.test'
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'k'
  const realFetch = globalThis.fetch
  const realNow = Date.now
  const seen = []
  globalThis.fetch = async (u, opts = {}) => {
    const url = String(u)
    seen.push(`${opts.method || 'GET'} ${url}`)
    if (url.includes('/kg_store')) {
      const body = JSON.stringify([{ value: [{ id: 'lib-abc', name: 'My Game' }] }])
      return { ok: true, text: async () => body, json: async () => JSON.parse(body) }
    }
    if (url.includes('/rest/v1/games')) return { ok: true, text: async () => '', json: async () => null }
    if (url.includes('increment_play')) return { ok: true, json: async () => 3 }
    if (url.includes('game_results')) return { ok: true, json: async () => [{ id: '9', created_at: '2026-12-10' }] }
    return { ok: false, text: async () => '', json: async () => ({}) }
  }
  try {
    assert.equal((await call(play, { body: { game: 'g:nope' } })).code, 400) // not published
    assert.equal((await call(play, { body: { game: 'g:../x' } })).code, 400) // bad shape
    const p = await call(play, { body: { game: 'g:lib-abc' } })
    assert.equal(p.code, 200)
    assert.ok(p.out.token)
    assert.ok(seen.some((s) => s.startsWith('POST http://db.test/rest/v1/games')), 'games row ensured')
    Date.now = () => realNow() + 60_000
    const ok = await call(scores, { body: { game: 'g:lib-abc', score: 4200, token: p.out.token } })
    assert.equal(ok.code, 200)
    assert.equal(ok.out.game, 'g:lib-abc')
    // a token for one community game cannot post to another
    assert.equal((await call(scores, { body: { game: 'g:lib-zzz', score: 10, token: p.out.token } })).code, 400)
  } finally {
    globalThis.fetch = realFetch
    Date.now = realNow
    delete process.env.SUPABASE_URL
    delete process.env.SUPABASE_SERVICE_ROLE_KEY
  }
})

test('daily bike track: own game id with its games row, run metadata whitelisted', async () => {
  process.env.SUPABASE_URL = 'http://db.test'
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'k'
  const realFetch = globalThis.fetch
  const realNow = Date.now
  const sent = []
  globalThis.fetch = async (u, opts = {}) => {
    const url = String(u)
    sent.push({ url, method: opts.method || 'GET', body: opts.body })
    if (url.includes('/rest/v1/games')) return { ok: true, text: async () => '', json: async () => null }
    if (url.includes('increment_play')) return { ok: true, json: async () => 1 }
    if (url.includes('game_results')) return { ok: true, json: async () => [{ id: '5', created_at: '2026-12-10' }] }
    return { ok: false, text: async () => '', json: async () => ({}) }
  }
  try {
    const p = await call(play, { body: { game: 'moto-daily' } })
    assert.equal(p.code, 200)
    assert.ok(sent.some((s) => s.method === 'POST' && s.url.includes('/rest/v1/games')), 'moto-daily row ensured')
    Date.now = () => realNow() + 60_000
    const r = await call(scores, { body: { game: 'moto-daily', score: 900, token: p.out.token, meta: { reason: 'pit', distance: 812.4, mode: 'daily', evil: 'x' } } })
    assert.equal(r.code, 200)
    const insert = sent.find((s) => s.method === 'POST' && s.url.endsWith('/rest/v1/game_results'))
    assert.deepEqual(JSON.parse(insert.body).metadata, { reason: 'pit', distance: 812, mode: 'daily' })
  } finally {
    globalThis.fetch = realFetch
    Date.now = realNow
    delete process.env.SUPABASE_URL
    delete process.env.SUPABASE_SERVICE_ROLE_KEY
  }
})
