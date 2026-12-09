import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import admin from '../api/admin.js'
import { roleCan, cleanPermissions } from '../shared/permissions.js'

const SECRET = 'test-secret'
const OWNER = '11111111-1111-4111-8111-111111111111'
const ADMIN = '22222222-2222-4222-8222-222222222222'
const PLAYER = '33333333-3333-4333-8333-333333333333'
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
function token(sub, email) {
  const head = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub, email, exp: 9999999999 })}`
  return `${head}.${createHmac('sha256', SECRET).update(head).digest('base64url')}`
}

// A tiny in-memory stand-in for Supabase REST.
let profiles, writes
function resetDb() {
  profiles = {
    [OWNER]: { id: OWNER, role: 'owner', permissions: {}, suspended: false, display_name: 'Owner' },
    [ADMIN]: { id: ADMIN, role: 'admin', permissions: { 'users.view': true }, suspended: false, display_name: 'Admin' },
    [PLAYER]: { id: PLAYER, role: 'user', permissions: {}, suspended: false, display_name: 'Player' },
  }
  writes = []
}
globalThis.fetch = async (url, opts = {}) => {
  const u = new URL(url)
  const ok = (body, extra = {}) => ({ ok: true, status: 200, headers: new Map(Object.entries(extra)), text: async () => JSON.stringify(body) })
  const idm = /id=eq\.([0-9a-f-]+)/.exec(u.search)
  if (u.pathname === '/rest/v1/profiles' && opts.method === 'PATCH') {
    writes.push({ id: idm[1], ...JSON.parse(opts.body) })
    Object.assign(profiles[idm[1]], JSON.parse(opts.body))
    return { ok: true, status: 204, headers: new Map(), text: async () => '' }
  }
  if (u.pathname === '/rest/v1/profiles') return ok(idm ? [profiles[idm[1]]].filter(Boolean) : Object.values(profiles))
  if (u.pathname === '/auth/v1/admin/users') return ok({ users: [{ id: PLAYER, email: 'p@x.com' }] })
  if (u.pathname === '/rest/v1/admin_audit' && opts.method === 'POST') { writes.push({ audit: JSON.parse(opts.body).action }); return ok([]) }
  return ok([])
}
process.env.SUPABASE_JWT_SECRET = SECRET
process.env.SUPABASE_URL = 'https://db.example'
process.env.SUPABASE_SERVICE_ROLE_KEY = 'service'
delete process.env.ADMIN_EMAILS

let ip = 0
async function call(action, who, { method = 'GET', body } = {}) {
  const res = { code: 200, out: null, setHeader() {}, status(c) { this.code = c; return this }, json(o) { this.out = o; return this }, end() { return this } }
  const headers = who ? { authorization: `Bearer ${token(who, who === OWNER ? 'owner@x.com' : 'a@x.com')}` } : {}
  await admin({ method, query: { action }, body, headers, socket: { remoteAddress: `10.9.0.${++ip}` } }, res)
  return res
}

test('one rule: owner everything, admin only what is granted, user nothing', () => {
  assert.equal(roleCan('owner', {}, 'scores.delete'), true)
  assert.equal(roleCan('admin', { 'scores.delete': true }, 'scores.delete'), true)
  assert.equal(roleCan('admin', { 'scores.delete': false }, 'scores.delete'), false)
  assert.equal(roleCan('admin', { 'made.up': true }, 'made.up'), false)
  assert.equal(roleCan('user', { 'scores.delete': true }, 'scores.delete'), false)
  assert.deepEqual(cleanPermissions({ 'users.view': true, evil: true, 'audit.view': 'yes' }), { 'users.view': true })
})

test('players and visitors get no dashboard', async () => {
  resetDb()
  assert.equal((await call('users')).code, 401)
  assert.equal((await call('users', PLAYER)).code, 403)
})

test('an admin can use granted tools only', async () => {
  resetDb()
  assert.equal((await call('users', ADMIN)).code, 200)
  assert.equal((await call('audit', ADMIN)).code, 403)
  assert.equal((await call('suspend', ADMIN, { method: 'POST', body: { userId: PLAYER, suspended: true } })).code, 403)
})

test('only the owner changes roles and permissions', async () => {
  resetDb()
  assert.equal((await call('setRole', ADMIN, { method: 'POST', body: { userId: PLAYER, role: 'admin' } })).code, 403)
  const r = await call('setRole', OWNER, { method: 'POST', body: { userId: PLAYER, role: 'admin' } })
  assert.equal(r.code, 200)
  assert.equal(profiles[PLAYER].role, 'admin')
  assert.ok(writes.some((w) => w.audit === 'user.role'))
  assert.equal((await call('setRole', OWNER, { method: 'POST', body: { userId: PLAYER, role: 'owner' } })).code, 400)
  const p = await call('setPermissions', OWNER, { method: 'POST', body: { userId: ADMIN, permissions: { 'audit.view': true, hack: true } } })
  assert.deepEqual(p.out.permissions, { 'audit.view': true })
  assert.equal((await call('audit', ADMIN)).code, 200)
})

test('the owner cannot be demoted or suspended, and suspended admins lose access', async () => {
  resetDb()
  assert.equal((await call('setRole', OWNER, { method: 'POST', body: { userId: OWNER, role: 'user' } })).code, 400)
  profiles[ADMIN].permissions['users.suspend'] = true
  assert.equal((await call('suspend', ADMIN, { method: 'POST', body: { userId: OWNER, suspended: true } })).code, 400)
  assert.equal((await call('suspend', OWNER, { method: 'POST', body: { userId: ADMIN, suspended: true } })).code, 200)
  assert.equal((await call('users', ADMIN)).code, 403)
})

test('writes need POST and bad input is refused', async () => {
  resetDb()
  assert.equal((await call('setRole', OWNER, { body: { userId: PLAYER, role: 'admin' } })).code, 405)
  assert.equal((await call('setRole', OWNER, { method: 'POST', body: { userId: 'x', role: 'admin' } })).code, 400)
  assert.equal((await call('nope', OWNER)).code, 404)
})
