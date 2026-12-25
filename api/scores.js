import { createHash } from 'node:crypto'
import { getAuthUser, serviceHeaders } from './_lib/auth.js'
import { cors, clientIp, rateLimited, parseBody, verifyPlayToken, canSign } from './_lib/guard.js'
import { resolveGame, ensureGameRow } from './_lib/games.js'
import { accountName, neutralName } from './_lib/players.js'
import { playerProgress } from './_lib/progress.js'
import { scoreRule, validScore, plausibleScore } from '../shared/scoreRules.js'

const MIN_PLAY_MS = 5_000
const TOKEN_TTL_MS = 3 * 60 * 60 * 1000
const MAX_SUBMITS_PER_TOKEN = 30
const RUN_ID = /^[A-Za-z0-9-]{8,64}$/
const USED = globalThis.__KG_TOKENS || (globalThis.__KG_TOKENS = new Map())

/**
 * The row id of a result, made from the round it belongs to: sending the same round
 * again (a lost answer, a double click) hits the same primary key and adds nothing.
 */
function resultId(owner, game, runId, session, score) {
  const h = createHash('sha256').update(JSON.stringify([owner, game, runId || [session, score]])).digest('hex')
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-8${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`
}

export default async function handler(req, res) {
  if (cors(req, res, { methods: 'POST, OPTIONS' })) return
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const body = parseBody(req)
  const game = String(body.game || '').slice(0, 80)
  const score = Math.round(Number(body.score) || 0)
  const runId = RUN_ID.test(String(body.runId || '')) ? String(body.runId) : ''
  // eslint-disable-next-line no-control-regex
  const playerName = String(body.playerName || 'Player').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 18) || 'Player'
  const rule = scoreRule(game)
  if (!rule) return res.status(400).json({ error: 'Invalid game id' })
  if (!validScore(rule, score)) return res.status(400).json({ error: 'Invalid score' })

  // Without PROXY_KEY every player behind the Worker shares one address.
  if (rateLimited(`score:${clientIp(req)}`, process.env.PROXY_KEY ? 10 : 60, 60_000)) return res.status(429).json({ error: 'Too many requests' })

  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) {
    return res.status(200).json({ id: `local-${Date.now()}`, game, name: playerName, score, at: new Date().toISOString().slice(0, 10), offline: true })
  }

  // The score must follow a real game start (signed token from /api/games-play).
  if (!canSign()) return res.status(503).json({ error: 'Scores unavailable' })
  const session = verifyPlayToken(body.token)
  if (!session || session.game !== game) return res.status(400).json({ error: 'Invalid play session' })
  const elapsed = Date.now() - session.startedAt
  if (elapsed < MIN_PLAY_MS || elapsed > TOKEN_TTL_MS) return res.status(400).json({ error: 'Play session expired' })
  if (!plausibleScore(rule, score, elapsed)) return res.status(400).json({ error: 'Score not plausible' })
  const user = await getAuthUser(req)
  // A round started by an account counts for that account only.
  if (session.uid && session.uid !== user?.id) return res.status(400).json({ error: 'Invalid play session' })
  if (rateLimited(`score:${user?.id || session.id}`, 10, 60_000)) return res.status(429).json({ error: 'Too many requests' })
  const used = (USED.get(session.id) || 0) + 1
  USED.set(session.id, used)
  if (USED.size > 5000) USED.clear()
  if (used > MAX_SUBMITS_PER_TOKEN) return res.status(429).json({ error: 'Too many scores for this session' })

  let name = playerName
  if (user) {
    // A suspended account keeps playing but its scores are not recorded.
    // A signed-in player's score is saved under the account name, not a typed one.
    try {
      const p = await fetch(`${url.replace(/\/$/, '')}/rest/v1/profiles?id=eq.${user.id}&select=suspended,display_name,username`, { headers })
      const prof = p.ok ? (await p.json())?.[0] : null
      if (prof?.suspended) return res.status(403).json({ error: 'This account is suspended' })
      name = accountName(prof) || neutralName(user.id)
    } catch {}
  }
  const info = await resolveGame(game)
  if (!info) return res.status(400).json({ error: 'Invalid game id' }) // e.g. unpublished meanwhile
  await ensureGameRow(url.replace(/\/$/, ''), headers, info)
  const duration = Math.round(elapsed / 1000) // measured by the server, not claimed by the client
  // Optional run details for the admin stats (whitelisted, never trusted for the score itself)
  const m = body.meta && typeof body.meta === 'object' ? body.meta : {}
  const metadata = {}
  if (['pit', 'wall', 'barrier', 'landing'].includes(m.reason)) metadata.reason = m.reason
  if (Number.isFinite(Number(m.distance))) metadata.distance = Math.max(0, Math.min(1e6, Math.round(Number(m.distance))))
  if (['endless', 'daily'].includes(m.mode)) metadata.mode = m.mode
  const base = url.replace(/\/$/, '')
  const id = resultId(user?.id || 'guest', game, runId, session.id, score)
  const row = { id, game_id: game, score, player_name: name, user_id: user?.id || null, duration_seconds: duration, metadata }
  const r = await fetch(`${base}/rest/v1/game_results?on_conflict=id`, {
    method: 'POST',
    headers: { ...headers, Prefer: 'resolution=ignore-duplicates,return=representation' },
    body: JSON.stringify(row),
  })
  if (!r.ok) {
    console.error('score insert failed', r.status, (await r.text()).slice(0, 200))
    return res.status(500).json({ error: 'Could not save score' })
  }
  const saved = (await r.json())?.[0]
  // No row back: this round is already recorded.
  if (!saved) return res.status(200).json({ id, game, name, score, at: new Date().toISOString().slice(0, 10), duplicate: true })
  let unlocked = []
  if (user) {
    try {
      unlocked = (await playerProgress(base, headers, user.id, saved.id)).unlocked
    } catch (e) {
      // The score is saved; the achievements are checked again on the next score or profile visit.
      console.error('achievements:', e)
    }
  }
  res.status(200).json({ id: saved.id, game, name, score, at: (saved.created_at || '').slice(0, 10), unlocked })
}
