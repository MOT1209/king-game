import test from 'node:test'
import assert from 'node:assert/strict'
import leaderboard from '../api/leaderboard.js'

const USER = '11111111-2222-3333-4444-555555555555'

test('leaderboard shows the account name and photo of signed-in players', async () => {
  process.env.SUPABASE_URL = 'http://db.test'
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'k'
  const realFetch = globalThis.fetch
  globalThis.fetch = async (u) => {
    const url = new URL(u)
    const ok = (body) => ({ ok: true, status: 200, json: async () => body })
    if (url.pathname === '/rest/v1/game_results') {
      return ok([
        { id: 'a', game_id: 'moto', score: 900, player_name: 'لاعب-B655', user_id: USER, created_at: '2026-12-10T10:00:00Z' },
        { id: 'b', game_id: 'moto', score: 500, player_name: 'Zed', user_id: null, created_at: '2026-12-10T11:00:00Z' },
      ])
    }
    if (url.pathname === '/rest/v1/profiles') {
      assert.match(url.search, new RegExp(USER))
      return ok([{ id: USER, display_name: 'Rashid Alali', username: null, avatar_url: 'https://img.test/r.png', role: 'owner' }])
    }
    throw new Error('unexpected ' + u)
  }
  let out
  const res = { setHeader() {}, status() { return this }, json(b) { out = b }, end() {} }
  try {
    await leaderboard({ method: 'GET', query: { game: 'moto' } }, res)
  } finally {
    globalThis.fetch = realFetch
    delete process.env.SUPABASE_URL
    delete process.env.SUPABASE_SERVICE_ROLE_KEY
  }
  assert.equal(out.rows[0].name, 'Rashid Alali')
  assert.equal(out.rows[0].avatar, 'https://img.test/r.png')
  assert.equal(out.rows[0].account, true)
  assert.equal(out.rows[1].name, 'Zed')
  assert.equal(out.rows[1].account, false)
})

test('a profile without a photo falls back to the sign-in account picture', async () => {
  const U2 = '99999999-2222-3333-4444-555555555555'
  process.env.SUPABASE_URL = 'http://db.test'
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'k'
  const realFetch = globalThis.fetch
  globalThis.fetch = async (u) => {
    const url = new URL(u)
    const ok = (body) => ({ ok: true, status: 200, json: async () => body })
    if (url.pathname === '/rest/v1/game_results') return ok([{ id: 'c', game_id: 'farm', score: 50, player_name: 'x', user_id: U2, created_at: '2026-12-10T10:00:00Z' }])
    if (url.pathname === '/rest/v1/profiles') return ok([{ id: U2, display_name: 'Ahmoud Alali', avatar_url: null, role: 'user' }])
    if (url.pathname === `/auth/v1/admin/users/${U2}`) return ok({ id: U2, user_metadata: { picture: 'https://lh3.googleusercontent.com/a/pic' } })
    throw new Error('unexpected ' + u)
  }
  let out
  const res = { setHeader() {}, status() { return this }, json(b) { out = b }, end() {} }
  try {
    await leaderboard({ method: 'GET', query: { game: 'farm' } }, res)
  } finally {
    globalThis.fetch = realFetch
    delete process.env.SUPABASE_URL
    delete process.env.SUPABASE_SERVICE_ROLE_KEY
  }
  assert.equal(out.rows[0].name, 'Ahmoud Alali')
  assert.equal(out.rows[0].avatar, 'https://lh3.googleusercontent.com/a/pic')
})
