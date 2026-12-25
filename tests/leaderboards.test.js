// Phase 4: scores, ranked boards and achievements, against a small in-memory copy of the database API.
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import scores from '../api/scores.js'
import play from '../api/games-play.js'
import leaderboard from '../api/leaderboard.js'
import profile from '../api/profile.js'
import admin from '../api/admin.js'
import { rankPlayers } from '../api/_lib/boards.js'
import { ACHIEVEMENTS, longestStreak } from '../shared/achievements.js'
import { DICT } from '../src/i18n/dict.js'

const S = 'test-secret'
const A = 'aaaaaaaa-0000-4000-8000-00000000000a'
const B = 'bbbbbbbb-0000-4000-8000-00000000000b'
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
const bearer = (sub) => {
  const head = `${b64({ alg: 'HS256' })}.${b64({ sub, exp: 9999999999 })}`
  return { authorization: `Bearer ${head}.${createHmac('sha256', S).update(head).digest('base64url')}` }
}

let db
const realFetch = globalThis.fetch
const realNow = Date.now
const eq = (q, k) => (q.get(k) || '').replace(/^eq\./, '')

async function fakeDb(u, opts = {}) {
  const url = new URL(u)
  const q = url.searchParams
  const table = url.pathname.replace('/rest/v1/', '')
  const body = opts.body ? JSON.parse(opts.body) : null
  const ok = (x, status = 200) => ({ ok: status < 400, status, json: async () => x, text: async () => JSON.stringify(x) })
  const method = opts.method || 'GET'
  if (table === 'rpc/increment_play') return ok(1)
  if (table === 'rpc/kg_best_scores') return ok({}, 404)
  if (table === 'admin_audit') return ok([])
  if (table === 'games') return ok(method === 'GET' ? db.hidden.map((id) => ({ id, status: 'draft' })).filter((g) => !q.get('id') || eq(q, 'id') === g.id) : [])
  if (table === 'profiles') {
    if (q.get('suspended')) return ok(db.profiles.filter((p) => p.suspended))
    const ids = (q.get('id') || '').replace(/^(eq|in)\./, '').replace(/[()]/g, '').split(',')
    return ok(db.profiles.filter((p) => ids.includes(p.id)))
  }
  if (table === 'kg_store') {
    const key = eq(q, 'key') || body?.key
    const row = db.store.get(key)
    if (method === 'GET') return ok(row ? [row] : [])
    if (method === 'PATCH' && row?.updated_at !== eq(q, 'updated_at')) return ok([])
    if (method === 'POST' && row) return ok([])
    db.store.set(key, { key, ...body })
    return ok([{ key }])
  }
  if (table === 'game_results') {
    if (method === 'POST') {
      if (db.results.some((r) => r.id === body.id)) return ok([])
      const row = { ...body, created_at: new Date(Date.now()).toISOString() }
      db.results.push(row)
      return ok([row])
    }
    const id = eq(q, 'id')
    if (method === 'DELETE') {
      const gone = db.results.filter((r) => r.id === id)
      db.results = db.results.filter((r) => r.id !== id)
      return ok(gone)
    }
    let list = db.results.filter((r) => (!q.get('game_id') || r.game_id === eq(q, 'game_id')) && (!q.get('user_id') || r.user_id === eq(q, 'user_id')))
    if (q.get('created_at')) list = list.filter((r) => Date.parse(r.created_at) >= Date.parse(q.get('created_at').slice(4)))
    list = [...list].sort(q.get('order').startsWith('score') ? (a, b) => b.score - a.score || a.created_at.localeCompare(b.created_at) : (a, b) => b.created_at.localeCompare(a.created_at))
    const from = Number(q.get('offset')) || 0
    return ok(list.slice(from, from + Number(q.get('limit'))))
  }
  if (url.pathname.startsWith('/auth/')) return ok({}, 404)
  throw new Error('unexpected ' + u)
}

let ip = 0
async function call(handler, { method = 'POST', body, query = {}, as = null }) {
  const res = { code: 200, setHeader() {}, status(c) { this.code = c; return this }, json(o) { this.out = o; return this }, end() { return this } }
  ip++
  await handler({ method, body, query, headers: as ? bearer(as) : {}, socket: { remoteAddress: `10.9.${ip >> 8}.${ip & 255}` } }, res)
  return res
}
const board = async (query, as) => (await call(leaderboard, { method: 'GET', query: { best: '1', ...query }, as })).out
const progress = async (as) => (await call(profile, { method: 'GET', query: { view: 'progress' }, as })).out
const row = (game_id, score, owner, at = '2026-12-01T10:00:00Z', id = `r${db.results.length}`) =>
  db.results.push({ id, game_id, score, user_id: owner.length === 36 ? owner : null, player_name: owner, created_at: at })

/** Opens a game, waits, and returns a function that sends results of that visit. */
async function visit(game, as, seconds = 120) {
  const { token } = (await call(play, { body: { game }, as })).out
  const at = Date.now() + seconds * 1000
  Date.now = () => at
  return (score, more = {}, who = as) => call(scores, { body: { game, score, token, playerName: 'Guest', ...more }, as: who })
}

test.beforeEach(() => {
  Object.assign(process.env, { SUPABASE_URL: 'http://db.test', SUPABASE_SERVICE_ROLE_KEY: 'k', SUPABASE_JWT_SECRET: S })
  globalThis.fetch = fakeDb
  Date.now = realNow
  delete globalThis.__KG_BOARD_FN.missingAt
  globalThis.__KG_BOARD_FN.missingAt = 0
  globalThis.__KG_RL.clear()
  db = { results: [], store: new Map(), hidden: [], profiles: [{ id: A, display_name: 'Ali' }, { id: B, display_name: 'Badr' }] }
})
test.after(() => {
  globalThis.fetch = realFetch
  Date.now = realNow
  for (const k of ['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY', 'SUPABASE_JWT_SECRET']) delete process.env[k]
})

test('a valid score is saved under the account, the owner is never taken from the request', async () => {
  const send = await visit('moto', A)
  const r = await send(4000, { user_id: B, userId: B, playerName: 'Badr' })
  assert.equal(r.code, 200)
  assert.equal(db.results.length, 1)
  assert.deepEqual([db.results[0].user_id, db.results[0].player_name, db.results[0].score], [A, 'Ali', 4000])
})

test('invalid scores are refused', async () => {
  const send = await visit('flag', null)
  for (const bad of [0, -5, 'x', 1e9, 55, 130]) assert.equal((await send(bad)).code, 400, String(bad))
  assert.equal((await send(120)).code, 200, 'the hard level has 12 questions')
  const quick = await visit('flag', null, 8)
  assert.equal((await quick(100)).code, 400, '10 questions need at least 15 seconds')
  assert.equal(db.results.length, 1)
})

test('the same round sent twice is recorded once, two rounds are two results', async () => {
  const send = await visit('snake', A)
  const first = await send(300, { runId: 'round-0001' })
  const again = await send(300, { runId: 'round-0001' })
  assert.equal(again.code, 200)
  assert.equal(again.out.duplicate, true)
  assert.equal(again.out.id, first.out.id)
  // a lost answer: the browser sends the round again in a later visit, with a new play token
  const later = await visit('snake', A)
  assert.equal((await later(300, { runId: 'round-0001' })).out.duplicate, true)
  assert.equal(db.results.length, 1)
  await later(300, { runId: 'round-0002' })
  assert.equal(db.results.length, 2)
  // a page from before this version sends no round id
  await later(80)
  assert.equal((await later(80)).out.duplicate, true)
  assert.equal(db.results.length, 3)
})

test('a play session of one account cannot be used by another account or a guest', async () => {
  const send = await visit('snake', A)
  assert.equal((await send(100, {}, B)).code, 400)
  assert.equal((await send(100, {}, null)).code, 400)
  assert.equal((await send(100)).code, 200)
  const guest = await visit('snake', null)
  assert.equal((await guest(100, {}, B)).code, 200, 'a guest who signs in keeps the round')
})

test('a suspended account records nothing and is not ranked', async () => {
  row('snake', 900, A)
  row('snake', 500, B)
  db.profiles[0].suspended = true
  assert.equal((await (await visit('snake', A))(100)).code, 403)
  const b = await board({ game: 'snake' })
  assert.deepEqual(b.rows.map((r) => [r.rank, r.name]), [[1, 'Badr']])
  assert.equal(b.total, 1)
})

test('one row per player: many results of one player do not push others out', async () => {
  for (let i = 0; i < 1200; i++) row('snake', 1000 + i, A)
  row('snake', 7, 'Zed')
  row('snake', 5, ' ZED ')
  const b = await board({ game: 'snake', limit: '10' })
  assert.deepEqual(b.rows.map((r) => [r.rank, r.name, r.score]), [[1, 'Ali', 2199], [2, 'Zed', 7]])
  assert.equal(b.total, 2)
})

test('equal scores: who reached it first is ahead, always in the same order', () => {
  const r = (id, score, user_id, created_at) => ({ id, score, user_id, created_at })
  const rows = [r('c', 50, 'z', '2026-12-03T00:00:00Z'), r('b', 50, 'y', '2026-12-02T00:00:00Z'), r('a', 50, 'x', '2026-12-02T00:00:00+00:00'), r('d', 60, 'w', '2026-12-09T00:00:00Z'), r('e', 50, 'x', '2026-12-01T00:00:00Z')]
  const order = (list) => rankPlayers(list).map((x) => x.rank + x.id).join()
  assert.equal(order(rows), '1d,2e,3b,4c')
  assert.equal(order([...rows].reverse()), '1d,2e,3b,4c')
})

test('pages do not overlap, and the caller gets the own place from any page', async () => {
  for (let i = 0; i < 25; i++) row('snake', 100 - (i >> 1), `p${i}`)
  row('snake', 1, A)
  const pages = await Promise.all([0, 10, 20].map((offset) => board({ game: 'snake', limit: '10', offset: String(offset) }, A)))
  const ranks = pages.flatMap((p) => p.rows.map((r) => r.rank))
  assert.deepEqual(ranks, Array.from({ length: 26 }, (_, i) => i + 1))
  assert.equal(new Set(pages.flatMap((p) => p.rows.map((r) => r.id))).size, 26)
  for (const p of pages) assert.deepEqual([p.me.rank, p.me.score, p.total], [26, 1, 26])
  assert.equal((await board({ game: 'snake' })).me, null, 'a guest has no own place')
})

test('boards per game, several games in one request, periods and hidden games', async () => {
  row('snake', 10, A, '2026-11-01T00:00:00Z')
  row('snake', 5, B, '2026-12-02T00:00:00Z')
  row('moto', 999, B)
  const { boards } = await board({ games: 'snake,moto,penalty' })
  assert.deepEqual([boards.snake.rows[0].score, boards.moto.rows[0].score, boards.penalty.rows.length], [10, 999, 0])
  assert.deepEqual((await board({ game: 'snake', since: '2026-12-01' })).rows.map((r) => r.score), [5])
  db.hidden = ['moto']
  assert.equal((await board({ game: 'moto' })).rows.length, 0)
  for (const query of [{ games: '' }, { games: 'snake,../x' }, { games: Array.from({ length: 61 }, (_, i) => 'g:' + i).join() }]) {
    assert.equal((await call(leaderboard, { method: 'GET', query: { best: '1', ...query } })).code, 400)
  }
})

test('achievements unlock once, for the player of the result only', async () => {
  const send = await visit('snake', A)
  assert.deepEqual((await send(300)).out.unlocked, ['first', 'podium', 'crown'])
  assert.deepEqual((await send(301)).out.unlocked, [])
  assert.equal(db.store.has(`ach:${B}`), false)
  const p = await progress(A)
  assert.equal(p.stats.rounds, 2)
  assert.deepEqual(p.recent.map((r) => r.score).sort(), [300, 301])
  assert.deepEqual(p.unlocked, [])
})

test('two requests at the same time report an unlock once', async () => {
  row('snake', 50, A)
  const both = await Promise.all([progress(A), progress(A)])
  assert.equal(both.flatMap((p) => p.unlocked).filter((k) => k === 'first').length, 1)
})

test('an earned achievement stays when somebody takes the lead', async () => {
  await (await visit('snake', A))(300)
  await (await visit('snake', B))(400)
  const p = await progress(A)
  assert.equal(p.standing.snake.rank, 2)
  assert.equal(p.stats.crowns, 0)
  assert.ok(p.achievements.find((a) => a.key === 'crown').at)
})

test('nobody can unlock for another account, or by asking', async () => {
  assert.equal((await call(profile, { method: 'GET', query: { view: 'progress' } })).code, 401)
  const p = (await call(profile, { method: 'GET', query: { view: 'progress', user: A, id: A, unlocked: 'crown' }, body: { got: { crown: 1 } }, as: B })).out
  assert.ok(p.achievements.every((a) => a.at === null))
  assert.equal(db.store.size, 0)
})

test('history achievements: rounds, days in a row, ten flags', async () => {
  for (let d = 1; d <= 7; d++) row('snake', d, A, `2026-12-0${d}T23:30:00Z`)
  for (let i = 0; i < 3; i++) row('flag', 100, A, '2026-11-01T00:00:00Z')
  const got = (await progress(A)).unlocked
  for (const k of ['rounds10', 'streak3', 'streak7', 'flags10']) assert.ok(got.includes(k), k)
  assert.equal(got.includes('rounds100'), false)
  assert.equal(longestStreak(['2026-12-31', '2027-01-01', '2027-01-01', '2027-01-03']), 2)
  assert.equal(longestStreak([]), 0)
})

test('the badge for all games can be reached: games without scores do not count', async () => {
  const p = await progress(A)
  assert.equal(p.stats.total, 12)
  for (const g of 'moto,minecraft,kingcraft,farm,arena,star,restaurant,snake,flag,paper2,blockblast,penalty'.split(',')) row(g, 10, A)
  assert.ok((await progress(A)).unlocked.includes('allrounder'))
})

test('removing a forged result takes back what it unlocked', async () => {
  db.profiles.push({ id: 'cccccccc-0000-4000-8000-00000000000c', role: 'owner' })
  const { id } = (await (await visit('snake', A))(300)).out
  const r = await call(admin, { body: { id }, query: { action: 'deleteScore' }, as: 'cccccccc-0000-4000-8000-00000000000c' })
  assert.equal(r.code, 200)
  assert.ok((await progress(A)).achievements.every((a) => a.at === null))
})

test('every achievement has its texts in all languages', () => {
  for (const [lang, d] of Object.entries(DICT)) {
    for (const a of ACHIEVEMENTS) for (const k of [`badges.${a.key}`, `badges.${a.key}.how`]) assert.ok(d[k], `${lang} ${k}`)
  }
})
