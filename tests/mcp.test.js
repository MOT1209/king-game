import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import games from '../api/games.js'
import data from '../api/app/[id]/data.js'
import admin from '../api/admin.js'
import file from '../api/file.js'
import worker from '../worker/index.js'
import { checkGame, withSdk } from '../api/_lib/gameCheck.js'
import { CONNECT } from '../src/i18n/connect.js'

process.env.SUPABASE_JWT_SECRET = 'mcp-s3cret'
process.env.ADMIN_EMAILS = 'boss@king.test'
delete process.env.SUPABASE_URL
delete process.env.VITE_SUPABASE_URL

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
const token = (sub, extra = {}) => {
  const head = `${b64({ alg: 'HS256' })}.${b64({ sub, exp: 9999999999, ...extra })}`
  return `Bearer ${head}.${createHmac('sha256', 'mcp-s3cret').update(head).digest('base64url')}`
}
let ip = 0
async function call(handler, { method = 'POST', body, headers = {}, query = {} } = {}) {
  const res = {
    code: 200, out: undefined, h: {},
    setHeader(k, v) { this.h[k.toLowerCase()] = v }, status(c) { this.code = c; return this },
    json(o) { this.out = o; return this }, end(o) { this.out = o; return this }, send(o) { this.out = o; return this },
  }
  await handler({ method, body, headers, query, socket: { remoteAddress: `10.9.0.${++ip}` } }, res)
  return res
}
const rpc = (auth, method, params, id = 1) => call(games, { query: { mcp: 'rpc' }, headers: auth ? { authorization: auth } : {}, body: { jsonrpc: '2.0', id, method, params } })
async function tool(auth, name, args = {}) {
  const r = await rpc(auth, 'tools/call', { name, arguments: args })
  const t = r.out.result.content[0].text
  if (r.out.result.isError) return { error: t }
  try { return JSON.parse(t) } catch { return t }
}
const db = (auth, body) => call(data, { body, headers: auth ? { authorization: auth } : {} })
const GAME = '<!doctype html><html><head><meta name="viewport" content="width=device-width"></head><body><canvas></canvas><script>addEventListener("pointerdown",()=>KingGame.gameOver(5))</script></body></html>'
const ai = (sub) => token(sub, { client_id: 'claude-app' })

test('mcp: no token gets 401 and the way to sign in', async () => {
  const r = await rpc(null, 'initialize', {})
  assert.equal(r.code, 401)
  assert.match(r.h['www-authenticate'], /resource_metadata="https:\/\/kinggame\.dpdns\.org\/\.well-known\/oauth-protected-resource\/mcp"/)
  process.env.SUPABASE_URL = 'https://ref.supabase.co'
  const m = await call(games, { method: 'GET', query: { mcp: 'metadata' } })
  delete process.env.SUPABASE_URL
  assert.equal(m.out.resource, 'https://kinggame.dpdns.org/mcp')
  assert.deepEqual(m.out.authorization_servers, ['https://ref.supabase.co/auth/v1'])
})

test('mcp: handshake, tool list, notifications and unknown methods', async () => {
  const a = ai('dev-1')
  const init = await rpc(a, 'initialize', { protocolVersion: '2025-06-18' })
  assert.equal(init.out.result.protocolVersion, '2025-06-18')
  const { tools } = (await rpc(a, 'tools/list')).out.result
  assert.deepEqual(tools.map((t) => t.name), ['get_sdk_guide', 'check_game', 'start_upload', 'submit_game', 'list_my_games', 'get_game_stats'])
  for (const t of tools) assert.equal(t.inputSchema.type, 'object')
  const note = await call(games, { query: { mcp: 'rpc' }, headers: { authorization: a }, body: { jsonrpc: '2.0', method: 'notifications/initialized' } })
  assert.equal(note.code, 202)
  assert.equal((await rpc(a, 'nope')).out.error.code, -32601)
  assert.equal((await rpc(a, 'tools/call', { name: 'constructor' })).out.error.code, -32602)
  assert.equal((await call(games, { method: 'GET', query: { mcp: 'rpc' }, headers: { authorization: a } })).code, 405)
})

test('an AI app token opens only /mcp, not the admin or data API', async () => {
  const a = token('owner-1', { email: 'boss@king.test', client_id: 'claude-app' })
  assert.equal((await call(admin, { method: 'GET', query: { action: 'me' }, headers: { authorization: a } })).code, 401)
  assert.equal((await db(a, { action: 'insertShared', collection: 'library', data: { name: 'x' } })).code, 401)
})

test('mcp: a game goes to review, never straight to the library', async () => {
  const a = ai('dev-2')
  assert.match((await tool(a, 'submit_game', { name: 'My Game', description: 'Tap the gold coin', html: GAME })).error, /rights/)
  const sent = await tool(a, 'submit_game', { name: 'My Game', description: 'Tap the gold coin', html: GAME, rights_confirmed: true })
  assert.equal(sent.status, 'pending')
  assert.equal(sent.king_sdk_added, true)
  const { games: mine } = await tool(a, 'list_my_games')
  assert.equal(mine.length, 1)
  assert.equal(mine[0].live, false)
  assert.deepEqual((await tool(ai('dev-3'), 'list_my_games')).games, [])
  assert.match((await tool(ai('dev-3'), 'submit_game', { game_id: sent.game_id, name: 'Stolen', rights_confirmed: true })).error, /No game/)
  assert.match((await tool(a, 'get_game_stats', { game_id: sent.game_id })).error, /not published/)

  const boss = token('boss', { email: 'boss@king.test' })
  const row = (await db(boss, { action: 'getShared', collection: 'community', id: sent.game_id })).out
  const saved = await call(file, { method: 'GET', query: { id: row.htmlUrl.split('=')[1] } })
  assert.match(saved.out.toString(), /king-sdk\.js/)
  await db(boss, { action: 'updateShared', collection: 'community', id: row.id, data: { status: 'rejected', reviewNote: 'fix it' } })
  assert.equal((await tool(a, 'list_my_games')).games[0].review_note, 'fix it')
  // an update keeps the id, gets a new file, and waits for review again
  const again = await tool(a, 'submit_game', { game_id: row.id, html: GAME.replace('5', '6'), rights_confirmed: true })
  assert.equal(again.game_id, row.id)
  assert.equal(again.status, 'pending')
  assert.notEqual((await db(boss, { action: 'getShared', collection: 'community', id: row.id })).out.htmlUrl, row.htmlUrl)
})

test('mcp: an uploaded file belongs to its owner and its address works once', async () => {
  const a = ai('dev-4')
  const up = await tool(a, 'start_upload', { kind: 'game' })
  const ticket = /ticket=([^"]+)/.exec(up.command)[1]
  const put = (t, body) => call(games, { query: { mcp: 'upload', ticket: t }, body })
  assert.equal((await put(ticket + 'x', Buffer.from(GAME))).code, 403)
  assert.equal((await put(ticket, Buffer.from('not a game'))).code, 415)
  assert.equal((await put(ticket, Buffer.alloc(4 * 1024 * 1024 + 1))).code, 413)
  assert.equal((await put(ticket, Buffer.from(GAME))).code, 200)
  assert.equal((await put(ticket, Buffer.from(GAME))).code, 409)
  assert.equal((await tool(a, 'check_game', { game_upload_id: up.upload_id })).ok, true)
  assert.match((await tool(ai('dev-5'), 'check_game', { game_upload_id: up.upload_id })).error, /No uploaded file/)
  assert.equal((await tool(a, 'submit_game', { name: 'Uploaded', description: 'A game from a file', game_upload_id: up.upload_id, rights_confirmed: true })).status, 'pending')
})

test('mcp: links must be public https on another host', async () => {
  const send = (play_url) => tool(ai('dev-6'), 'submit_game', { name: 'Linked', description: 'Hosted elsewhere', play_url, rights_confirmed: true })
  for (const bad of ['http://a.example', 'javascript:alert(1)', 'https://localhost/x', 'https://kinggame.dpdns.org/x']) assert.ok((await send(bad)).error, bad)
  assert.equal((await send('https://games.example/x')).status, 'pending')
})

test('only reviewers write the library; submissions stay private to their creator', async () => {
  const dev = token('web-1')
  const boss = token('boss', { email: 'boss@king.test' })
  for (const action of ['insertShared', 'upsertShared', 'insertManyShared']) {
    assert.equal((await db(dev, { action, collection: 'library', id: 'lib-hack', data: { name: 'x' }, rows: [{ name: 'x' }] })).code, 403, action)
  }
  const mine = await db(dev, { action: 'insertShared', collection: 'community', data: { name: 'Mine', status: 'approved' } })
  assert.equal(mine.out.status, 'pending')
  const up = await db(dev, { action: 'updateShared', collection: 'community', id: mine.out.id, data: { status: 'approved' } })
  assert.equal(up.out.status, 'pending')
  const seen = async (auth) => (await db(auth, { action: 'selectShared', collection: 'community' })).out.some((r) => r.id === mine.out.id)
  assert.equal(await seen(dev), true)
  assert.equal(await seen(boss), true)
  assert.equal(await seen(token('web-2')), false)
  assert.equal(await seen(null), false)
  assert.equal((await db(boss, { action: 'upsertShared', collection: 'library', id: 'lib-' + mine.out.id, data: { name: 'Mine' } })).code, 200)
})

test('game check finds missing files, and the SDK line keeps the doctype first', () => {
  assert.match(checkGame('<html><script src="js/a.js"></script></html>').errors.join(), /js\/a\.js/)
  assert.equal(checkGame(GAME).ok, true)
  assert.equal(checkGame('hello').ok, false)
  // calling KingGame is not the same as including it
  assert.equal(withSdk(GAME).added, true)
  assert.equal(withSdk(withSdk(GAME).html).added, false)
  assert.match(withSdk('<!doctype html><canvas></canvas>').html, /^<!doctype html>\n<script/)
})

test('worker: MCP addresses reach the API, app pages get their # route', async () => {
  const real = globalThis.fetch
  const seen = []
  globalThis.fetch = async (u) => { seen.push(String(u)); return new Response('{}') }
  const env = { API_ORIGIN: 'https://api.test', PROXY_KEY: 'k', ASSETS: { fetch: async () => new Response('index') } }
  const get = (p) => worker.fetch(new Request('https://kinggame.dpdns.org' + p), env)
  try {
    await get('/mcp')
    await get('/.well-known/oauth-protected-resource/mcp')
    await get('/mcp/upload?ticket=abc&mcp=rpc')
    assert.deepEqual(seen, ['https://api.test/api/games?mcp=rpc', 'https://api.test/api/games?mcp=metadata', 'https://api.test/api/games?ticket=abc&mcp=upload'])
    assert.equal((await get('/connect')).headers.get('location'), 'https://kinggame.dpdns.org/#/connect')
    assert.equal((await get('/oauth/consent?authorization_id=a1')).headers.get('location'), 'https://kinggame.dpdns.org/#/oauth/consent?authorization_id=a1')
    assert.equal((await get('/.well-known/oauth-authorization-server')).status, 404)
  } finally {
    globalThis.fetch = real
  }
})

test('connect page: the three languages have the same texts', () => {
  const shape = (o) => (Array.isArray(o) ? o.map(shape) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, shape(v)])) : typeof o)
  assert.deepEqual(shape(CONNECT.de), shape(CONNECT.ar))
  assert.deepEqual(shape(CONNECT.en), shape(CONNECT.ar))
})
