import { getAuthUser, serviceHeaders } from './_lib/auth.js'
import { cors, clientIp, rateLimited, parseBody, verifyPlayToken, canSign } from './_lib/guard.js'
import { resolveGame, ensureGameRow } from './_lib/games.js'
import { accountName } from './_lib/players.js'

// Upper bound of plausible points per second of play, and an absolute cap, per game.
// Generous on purpose: this stops absurd forged scores, not a determined cheater
// (a score computed in the browser can never be fully trusted).
const LIMITS = {
  moto: { perSec: 1500, max: 1000000 },
  minecraft: { perSec: 1500, max: 1000000 },
  kingcraft: { perSec: 1500, max: 1000000 },
  // المزرعة تبيع بالمعدّل البطيء للاقتصاد: النقاط تأتي من البيع لا من عدد الأيام.
  farm: { perSec: 120, max: 300000 },
  // المطعم: النقاط من الكسب المتراكم بالورديات (‎~٢٠ ذهب/ث كحد واقعي) — حد سخي كالمزرعة.
  restaurant: { perSec: 200, max: 300000 },
  arena: { perSec: 1500, max: 1000000 },
  star: { perSec: 1500, max: 1000000 },
  'moto-daily': { perSec: 1500, max: 1000000 },
  'arena-daily': { perSec: 1500, max: 1000000 },
  // كينغ تيريتوري: النقاط = نسبة الأرض × 10 + قتلات × 20 (جولة عادية أقل من 1500).
  paper2: { perSec: 50, max: 100000 },
  // ثعبان الساحة: النقاط = الكتلة عند الموت (تبدأ من 10 وتنمو بالأكل).
  snake: { perSec: 20, max: 100000 },
  // تخمين الأعلام: النقاط = الإجابات الصحيحة × 10 (من 0 إلى 100).
  flag: { perSec: 5, max: 100 },
  // بلوك بلاست: 10 لكل مكعب و100 لكل خط مع الكومبو — جولة عادية أقل من 10 آلاف.
  blockblast: { perSec: 300, max: 500000 },
  // ركلات الجزاء: حتى 175 للتسديدة (زاوية + حلقة × 5) كل ثلاث ثوانٍ تقريبًا.
  penalty: { perSec: 100, max: 100000 },
}
// Developer games score in their own way: a looser rate, the same absolute cap.
const COMMUNITY_LIMIT = { perSec: 5000, max: 1000000 }
const MIN_PLAY_MS = 5_000
const TOKEN_TTL_MS = 3 * 60 * 60 * 1000
const MAX_SUBMITS_PER_TOKEN = 30
const USED = globalThis.__KG_TOKENS || (globalThis.__KG_TOKENS = new Map())

export default async function handler(req, res) {
  if (cors(req, res, { methods: 'POST, OPTIONS' })) return
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const body = parseBody(req)
  const game = String(body.game || '').slice(0, 80)
  const score = Math.round(Number(body.score) || 0)
  // eslint-disable-next-line no-control-regex
  const playerName = String(body.playerName || 'Player').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 18) || 'Player'
  const limit = LIMITS[game] || (/^g:[A-Za-z0-9_-]{1,64}$/.test(game) ? COMMUNITY_LIMIT : null)
  if (!limit) return res.status(400).json({ error: 'Invalid game id' })
  if (!Number.isFinite(score) || score <= 0 || score > limit.max) return res.status(400).json({ error: 'Invalid score' })

  const ip = clientIp(req)
  if (rateLimited(`score:${ip}`, 10, 60_000)) return res.status(429).json({ error: 'Too many requests' })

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
  if (score > Math.ceil((elapsed / 1000) * limit.perSec) + 100) return res.status(400).json({ error: 'Score not plausible' })
  const used = (USED.get(session.id) || 0) + 1
  USED.set(session.id, used)
  if (USED.size > 5000) USED.clear()
  if (used > MAX_SUBMITS_PER_TOKEN) return res.status(429).json({ error: 'Too many scores for this session' })

  const user = await getAuthUser(req)
  let name = playerName
  if (user) {
    // A suspended account keeps playing but its scores are not recorded.
    // A signed-in player's score is saved under the account name, not a typed one.
    try {
      const p = await fetch(`${url.replace(/\/$/, '')}/rest/v1/profiles?id=eq.${user.id}&select=suspended,display_name,username`, { headers })
      const prof = p.ok ? (await p.json())?.[0] : null
      if (prof?.suspended) return res.status(403).json({ error: 'This account is suspended' })
      name = accountName(prof) || String(user.email || '').split('@')[0].slice(0, 18) || playerName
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
  const row = { game_id: game, score, player_name: name, user_id: user?.id || null, duration_seconds: duration, metadata }
  const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/game_results`, {
    method: 'POST',
    headers: { ...headers, Prefer: 'return=representation' },
    body: JSON.stringify(row),
  })
  if (!r.ok) {
    console.error('score insert failed', r.status, (await r.text()).slice(0, 200))
    return res.status(500).json({ error: 'Could not save score' })
  }
  const rows = await r.json()
  const saved = Array.isArray(rows) ? rows[0] : rows
  res.status(200).json({ id: saved.id, game, name, score, at: (saved.created_at || '').slice(0, 10) })
}
