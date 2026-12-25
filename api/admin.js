// Admin dashboard API: /api/admin?action=…
// Owner: everything. Admin: only the permissions the owner granted. Players: nothing.
// Every change is written to public.admin_audit.
import { revokeUnlocks } from './_lib/progress.js'
import { getAuthUser, serviceHeaders } from './_lib/auth.js'
import { cors, clientIp, rateLimited, parseBody } from './_lib/guard.js'
import { profilesFor } from './_lib/players.js'
import { medianByGame, isSuspicious } from './_lib/scoreCheck.js'
import { roleCan, cleanPermissions, DEFAULT_ADMIN_PERMISSIONS, PERMISSIONS } from '../shared/permissions.js'
import { autoReviewOn, setAutoReview } from './_lib/reviewAgent.js'
import { BUILTIN_TITLES, SITE_GAMES, isGameIdShape } from './_lib/games.js'

const GAME_STATUSES = ['published', 'draft', 'archived']
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

class HttpError extends Error {
  constructor(code, message) { super(message); this.code = code }
}

function db() {
  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) throw new HttpError(503, 'Backend not configured')
  const base = url.replace(/\/$/, '')
  async function req(path, { method = 'GET', body, prefer } = {}) {
    const r = await fetch(`${base}${path}`, {
      method,
      headers: prefer ? { ...headers, Prefer: prefer } : headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    if (!r.ok) throw new HttpError(502, `Database error (${r.status})`)
    if (r.status === 204) return { rows: null, r }
    const text = await r.text()
    return { rows: text ? JSON.parse(text) : null, r }
  }
  async function count(table, filter = '') {
    const { r } = await req(`/rest/v1/${table}?select=*${filter}&limit=1`, { prefer: 'count=exact' })
    const m = /\/(\d+)$/.exec(r.headers.get('content-range') || '')
    return m ? Number(m[1]) : 0
  }
  return { req, count, base, headers }
}

/** Score rows + the account name/photo of signed-in players. */
async function withPlayers(d, rows) {
  const people = await profilesFor(d.base, d.headers, rows)
  return (rows || []).map((r) => ({ ...r, account_name: people[r.user_id]?.name || '', avatar_url: people[r.user_id]?.avatar || '' }))
}

/** The caller's role and permissions, read from the database (never from the request). */
async function whoIs(d, user) {
  const { rows } = await d.req(`/rest/v1/profiles?id=eq.${user.id}&select=role,permissions,suspended,display_name`)
  const p = rows?.[0] || {}
  const ownerEmails = String(process.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
  let role = p.role || 'user'
  if (user.email && ownerEmails.includes(user.email.toLowerCase())) role = 'owner'
  if (p.suspended && role !== 'owner') role = 'user'
  return { id: user.id, email: user.email, role, permissions: p.permissions || {}, name: p.display_name || '' }
}

function need(me, key) {
  if (!roleCan(me.role, me.permissions, key)) throw new HttpError(403, 'Not allowed')
}
function ownerOnly(me) {
  if (me.role !== 'owner') throw new HttpError(403, 'Owner only')
}

async function audit(d, me, action, target, details = {}) {
  try {
    await d.req('/rest/v1/admin_audit', {
      method: 'POST',
      prefer: 'return=minimal',
      body: { actor_id: me.id, actor_email: me.email, action, target: String(target || ''), details },
    })
  } catch {}
}

/** Emails live in auth.users; the dashboard needs them next to profiles. */
async function authEmails(d) {
  try {
    const { rows } = await d.req('/auth/v1/admin/users?per_page=1000')
    const map = {}
    for (const u of rows?.users || []) map[u.id] = { email: u.email || '', lastSignIn: u.last_sign_in_at || null, provider: u.app_metadata?.provider || 'email' }
    return map
  } catch {
    return {}
  }
}

async function loadTarget(d, id) {
  if (!UUID.test(String(id || ''))) throw new HttpError(400, 'Invalid user id')
  const { rows } = await d.req(`/rest/v1/profiles?id=eq.${id}&select=id,role,permissions,suspended,display_name`)
  if (!rows?.[0]) throw new HttpError(404, 'User not found')
  return rows[0]
}

const actions = {
  async me(d, me) {
    return { role: me.role, permissions: me.role === 'owner' ? Object.fromEntries(PERMISSIONS.map((p) => [p.key, true])) : cleanPermissions(me.permissions) }
  },

  async overview(d, me) {
    need(me, 'overview.view')
    const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString()
    const DAYS = 14
    const dayStart = new Date(Date.now() - (DAYS - 1) * 864e5)
    dayStart.setUTCHours(0, 0, 0, 0)
    const since = dayStart.toISOString()
    const [dailyScores, dailyUsers] = await Promise.all([
      d.req(`/rest/v1/game_results?select=created_at,user_id,player_name&created_at=gte.${since}&order=created_at.desc&limit=5000`).then((x) => x.rows || []).catch(() => []),
      d.req(`/rest/v1/profiles?select=created_at&created_at=gte.${since}&limit=5000`).then((x) => x.rows || []).catch(() => []),
    ])
    const daily = Array.from({ length: DAYS }, (_, i) => ({ day: new Date(dayStart.getTime() + i * 864e5).toISOString().slice(0, 10), scores: 0, players: 0, newUsers: 0 }))
    const dayIndex = Object.fromEntries(daily.map((x, i) => [x.day, i]))
    const seenPlayer = daily.map(() => new Set())
    for (const r of dailyScores) {
      const i = dayIndex[String(r.created_at || '').slice(0, 10)]
      if (i === undefined) continue
      daily[i].scores += 1
      seenPlayer[i].add(r.user_id || 'n:' + String(r.player_name || '').toLowerCase())
    }
    daily.forEach((x, i) => { x.players = seenPlayer[i].size })
    for (const r of dailyUsers) {
      const i = dayIndex[String(r.created_at || '').slice(0, 10)]
      if (i !== undefined) daily[i].newUsers += 1
    }
    const [users, admins, suspended, newUsers, results, resultsWeek, playRows, recentUsers, recentScores, motoRows, gameRows, topRows] = await Promise.all([
      d.count('profiles'),
      d.count('profiles', '&role=in.(admin,owner)'),
      d.count('profiles', '&suspended=is.true'),
      d.count('profiles', `&created_at=gte.${weekAgo}`),
      d.count('game_results'),
      d.count('game_results', `&created_at=gte.${weekAgo}`),
      d.req('/rest/v1/game_plays?select=game_id,plays&order=plays.desc').then((x) => x.rows || []),
      d.req('/rest/v1/profiles?select=id,display_name,avatar_url,role,created_at&order=created_at.desc&limit=6').then((x) => x.rows || []),
      d.req('/rest/v1/game_results?select=id,game_id,score,player_name,user_id,duration_seconds,created_at&order=created_at.desc&limit=8').then((x) => withPlayers(d, x.rows)),
      d.req('/rest/v1/game_results?select=metadata&game_id=in.(moto,moto-daily)&order=created_at.desc&limit=500').then((x) => x.rows || []).catch(() => []),
      d.req('/rest/v1/games?select=id,status&order=created_at.asc').then((x) => x.rows || []).catch(() => []),
      d.req('/rest/v1/game_results?select=id,game_id,score,player_name,user_id,created_at&order=score.desc,created_at.asc&limit=500').then((x) => x.rows || []).catch(() => []),
    ])
    // Every game appears in "plays by game", also the ones nobody has played yet
    const byGame = Object.fromEntries(playRows.map((p) => [p.game_id, Number(p.plays || 0)]))
    // A game hidden or archived in the "Games" tab stays in the list (marked), but is
    // not counted in the total, so the total matches the public home page.
    const statusOf = Object.fromEntries(gameRows.map((g) => [g.id, g.status || 'published']))
    const plays = [...new Set([...gameRows.map((g) => g.id), ...playRows.map((p) => p.game_id)])]
      .map((id) => ({ game_id: id, plays: byGame[id] || 0, hidden: (statusOf[id] || 'published') !== 'published' }))
      .sort((a, b) => Number(a.hidden) - Number(b.hidden) || b.plays - a.plays)
    const totalPlays = plays.reduce((s, p) => s + (p.hidden ? 0 : p.plays), 0)
    // The leader of each game (highest score) with the account photo
    const leaders = []
    const seen = new Set()
    for (const r of topRows) {
      if (seen.has(r.game_id) || (statusOf[r.game_id] || 'published') !== 'published') continue
      seen.add(r.game_id)
      leaders.push(r)
    }
    const champions = await withPlayers(d, leaders)
    // Bike game: where runs end (latest 500 runs that reported a reason)
    const moto = { runs: 0, pit: 0, wall: 0, barrier: 0, landing: 0, avgDistance: 0 }
    let distSum = 0
    for (const r of motoRows) {
      const m = r?.metadata || {}
      if (!m.reason) continue
      moto.runs += 1
      moto[m.reason] = (moto[m.reason] || 0) + 1
      distSum += Number(m.distance) || 0
    }
    moto.avgDistance = moto.runs ? Math.round(distSum / moto.runs) : 0
    return { users, admins, suspended, newUsers, results, resultsWeek, totalPlays, plays, recentUsers, recentScores, moto, champions, daily }
  },

  async users(d, me, q) {
    need(me, 'users.view')
    const term = String(q.q || '').trim().slice(0, 60)
    const { rows } = await d.req('/rest/v1/profiles?select=id,display_name,username,avatar_url,role,permissions,suspended,created_at,last_seen_at&order=created_at.desc&limit=500')
    const emails = await authEmails(d)
    let list = (rows || []).map((p) => ({ ...p, ...(emails[p.id] || { email: '' }), permissions: p.role === 'admin' ? cleanPermissions(p.permissions) : {} }))
    if (term) {
      const t = term.toLowerCase()
      list = list.filter((u) => [u.display_name, u.username, u.email].some((v) => String(v || '').toLowerCase().includes(t)))
    }
    return { users: list }
  },

  async setRole(d, me, q, body) {
    ownerOnly(me)
    const target = await loadTarget(d, body.userId)
    const role = String(body.role || '')
    if (!['admin', 'user'].includes(role)) throw new HttpError(400, 'Role must be admin or user')
    if (target.id === me.id || target.role === 'owner') throw new HttpError(400, 'The owner role cannot be changed here')
    const patch = { role, updated_at: new Date().toISOString() }
    if (role === 'admin' && target.role !== 'admin') patch.permissions = DEFAULT_ADMIN_PERMISSIONS
    if (role === 'user') patch.permissions = {}
    await d.req(`/rest/v1/profiles?id=eq.${target.id}`, { method: 'PATCH', body: patch, prefer: 'return=minimal' })
    await audit(d, me, 'user.role', target.id, { from: target.role, to: role, name: target.display_name })
    return { ok: true }
  },

  async setPermissions(d, me, q, body) {
    ownerOnly(me)
    const target = await loadTarget(d, body.userId)
    if (target.role !== 'admin') throw new HttpError(400, 'Permissions apply to admins only')
    const permissions = cleanPermissions(body.permissions)
    await d.req(`/rest/v1/profiles?id=eq.${target.id}`, { method: 'PATCH', body: { permissions, updated_at: new Date().toISOString() }, prefer: 'return=minimal' })
    await audit(d, me, 'user.permissions', target.id, { name: target.display_name, permissions })
    return { ok: true, permissions }
  },

  async suspend(d, me, q, body) {
    need(me, 'users.suspend')
    const target = await loadTarget(d, body.userId)
    const suspended = body.suspended === true
    if (target.id === me.id || target.role === 'owner') throw new HttpError(400, 'This account cannot be suspended')
    if (target.role === 'admin' && me.role !== 'owner') throw new HttpError(403, 'Only the owner can suspend an admin')
    await d.req(`/rest/v1/profiles?id=eq.${target.id}`, { method: 'PATCH', body: { suspended, updated_at: new Date().toISOString() }, prefer: 'return=minimal' })
    await audit(d, me, suspended ? 'user.suspend' : 'user.unsuspend', target.id, { name: target.display_name })
    return { ok: true }
  },

  async scores(d, me, q) {
    need(me, 'scores.view')
    const game = String(q.game || '')
    const filter = /^(g:)?[a-z0-9_-]{1,64}$/i.test(game) ? `&game_id=eq.${game}` : ''
    const order = q.sort === 'top' ? 'score.desc,created_at.asc' : 'created_at.desc'
    const [{ rows }, sample] = await Promise.all([
      d.req(`/rest/v1/game_results?select=id,game_id,score,duration_seconds,player_name,user_id,created_at${filter}&order=${order}&limit=200`),
      d.req(`/rest/v1/game_results?select=game_id,score${filter}&order=created_at.desc&limit=2000`).then((x) => x.rows || []).catch(() => []),
    ])
    const medians = medianByGame(sample)
    const scores = (await withPlayers(d, rows)).map((r) => ({ ...r, suspicious: isSuspicious(r, medians) }))
    return { scores }
  },

  async deleteScore(d, me, q, body) {
    need(me, 'scores.delete')
    if (!UUID.test(String(body.id || ''))) throw new HttpError(400, 'Invalid score id')
    const { rows } = await d.req(`/rest/v1/game_results?id=eq.${body.id}`, { method: 'DELETE', prefer: 'return=representation' })
    const s = rows?.[0]
    if (!s) throw new HttpError(404, 'Score not found')
    if (s.user_id) await revokeUnlocks(s.user_id, s.id).catch((e) => console.error('revoke:', e))
    await audit(d, me, 'score.delete', s.id, { game: s.game_id, score: s.score, player: s.player_name })
    return { ok: true }
  },

  async games(d, me) {
    need(me, 'games.manage')
    const [{ rows: games }, { rows: plays }] = await Promise.all([
      d.req('/rest/v1/games?select=id,title,slug,category,status,created_at,updated_at&order=created_at.asc'),
      d.req('/rest/v1/game_plays?select=game_id,plays'),
    ])
    const byId = Object.fromEntries((plays || []).map((p) => [p.game_id, Number(p.plays || 0)]))
    const known = new Map((games || []).map((g) => [g.id, g]))
    // A built-in game with no row yet (never played) is still listed: otherwise the
    // owner cannot hide a game that nobody has opened.
    const list = SITE_GAMES.map((id) => known.get(id) || {
      id,
      title: BUILTIN_TITLES[id] || id,
      slug: id,
      category: 'arcade',
      status: 'published',
      created_at: null,
      updated_at: null,
      missing: true,
    })
    for (const g of games || []) if (!SITE_GAMES.includes(g.id)) list.push(g)
    return { games: list.map((g) => ({ ...g, plays: byId[g.id] || 0 })) }
  },

  async setGameStatus(d, me, q, body) {
    need(me, 'games.manage')
    const id = String(body.id || '')
    const status = String(body.status || '')
    // Built-in ids and community games ('g:<library id>') can both be hidden.
    if (!isGameIdShape(id) && !/^[a-z0-9_-]{1,40}$/i.test(id)) throw new HttpError(400, 'Invalid game id')
    if (!GAME_STATUSES.includes(status)) throw new HttpError(400, 'Invalid status')
    const { rows } = await d.req(`/rest/v1/games?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: { status, updated_at: new Date().toISOString() }, prefer: 'return=representation' })
    if (!rows?.[0]) {
      // Never played means no row yet: create it so the game can be hidden.
      const title = BUILTIN_TITLES[id]
      if (!title) throw new HttpError(404, 'Game not found')
      await d.req('/rest/v1/games', {
        method: 'POST',
        prefer: 'resolution=ignore-duplicates,return=minimal',
        body: { id, title, slug: id, category: 'arcade', status },
      })
    }
    await audit(d, me, 'game.status', id, { status })
    return { ok: true }
  },

  // Developer-game reviews happen in the shared library (browser), so the
  // dashboard records each decision here to keep one change log.
  async logReview(d, me, q, body) {
    need(me, 'studio.manage')
    const DECISIONS = ['approved', 'needs_changes', 'rejected', 'hidden', 'shown', 'report_resolved']
    const id = String(body.id || '').slice(0, 80)
    const decision = String(body.decision || '')
    if (!id || !DECISIONS.includes(decision)) throw new HttpError(400, 'Invalid review')
    await audit(d, me, 'dev.' + decision, id, { name: String(body.name || '').slice(0, 80), note: String(body.note || '').slice(0, 240) })
    return { ok: true }
  },

  async reviewAgent(d, me) {
    need(me, 'studio.manage')
    return { auto: await autoReviewOn() }
  },

  async setReviewAgent(d, me, q, body) {
    ownerOnly(me)
    const auto = body.auto === true
    await setAutoReview(auto)
    await audit(d, me, auto ? 'agent.on' : 'agent.off', 'King Agent')
    return { auto }
  },

  async audit(d, me) {
    need(me, 'audit.view')
    const { rows } = await d.req('/rest/v1/admin_audit?select=*&order=created_at.desc&limit=200')
    return { entries: rows || [] }
  },
}

const WRITES = new Set(['setRole', 'setPermissions', 'suspend', 'deleteScore', 'setGameStatus', 'logReview', 'setReviewAgent'])

export default async function handler(req, res) {
  if (cors(req, res, { methods: 'GET, POST, OPTIONS', headers: 'Content-Type, Authorization' })) return
  if (rateLimited(`admin:${clientIp(req)}`, 120, 60_000)) return res.status(429).json({ error: 'Too many requests' })
  const q = req.query || {}
  const name = String(q.action || '')
  const fn = Object.prototype.hasOwnProperty.call(actions, name) ? actions[name] : null
  if (!fn) return res.status(404).json({ error: 'Unknown action' })
  if (WRITES.has(name) ? req.method !== 'POST' : req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })
  try {
    const user = await getAuthUser(req)
    if (!user) throw new HttpError(401, 'Sign in first')
    const d = db()
    const me = await whoIs(d, user)
    if (me.role !== 'owner' && me.role !== 'admin') throw new HttpError(403, 'Admins only')
    res.setHeader('Cache-Control', 'no-store')
    return res.status(200).json(await fn(d, me, q, parseBody(req)))
  } catch (e) {
    const code = e instanceof HttpError ? e.code : 500
    return res.status(code).json({ error: code === 500 ? 'Server error' : e.message })
  }
}
