import { getAuthUser, serviceHeaders } from './_lib/auth.js'
import { cors, clientIp, rateLimited, parseBody, signPlayToken, canSign } from './_lib/guard.js'
import { isGameIdShape, resolveGame, ensureGameRow } from './_lib/games.js'

// Called when a game opens. Counts the play and hands back a signed play token
// that /api/scores requires, so a score can only follow a real game start.
export default async function handler(req, res) {
  if (cors(req, res, { methods: 'POST, OPTIONS' })) return
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const game = String(parseBody(req).game || '').slice(0, 80)
  if (!isGameIdShape(game)) return res.status(400).json({ error: 'Invalid game id' })
  const info = await resolveGame(game)
  if (!info) return res.status(400).json({ error: 'Invalid game id' })

  const ip = clientIp(req)
  const limited = rateLimited(`play:${ip}`, 30, 60_000)
  const token = canSign() ? signPlayToken(game, (await getAuthUser(req))?.id) : null
  if (limited) return res.status(200).json({ ok: true, counted: false, token })

  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return res.status(200).json({ ok: true, offline: true, token })
  const base = url.replace(/\/$/, '')
  await ensureGameRow(base, headers, info)

  // Atomic increment through the SQL function (migration 0002).
  let plays = null
  try {
    const r = await fetch(`${base}/rest/v1/rpc/increment_play`, { method: 'POST', headers, body: JSON.stringify({ p_game: game }) })
    if (r.ok) plays = Number(await r.json())
  } catch {}
  return res.status(200).json({ ok: true, counted: plays != null, plays, token })
}
