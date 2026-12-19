// One cloud save per signed-in account for "The King Hotel": GET reads it, PUT replaces it (max 64 KB).
// Stored in the shared key/value store under save:hotel:<account id>. Guests have no account, so they get 401
// and the game keeps their save on the device only.
import { getAuthUser } from '../_lib/auth.js'
import { cors, clientIp, rateLimited, parseBody } from '../_lib/guard.js'
import { storeGet, storeSet } from '../_lib/store.js'

export const MAX_SAVE_BYTES = 64 * 1024

const keyOf = (id) => `save:hotel:${id}`

/** The game's save is a plain JSON object with a version and the seconds played (what the conflict rule compares). */
function validSave(save) {
  if (!save || typeof save !== 'object' || Array.isArray(save)) return false
  if (!Number.isInteger(save.version) || save.version < 1) return false
  return Number.isFinite(save.play_time) && save.play_time >= 0
}

export default async function handler(req, res) {
  if (cors(req, res, { methods: 'GET, PUT, OPTIONS' })) return
  if (rateLimited(`save-hotel:${clientIp(req)}`, 60, 60_000)) return res.status(429).json({ error: 'Too many requests' })
  if (req.method !== 'GET' && req.method !== 'PUT') return res.status(405).json({ error: 'Method not allowed' })
  const user = await getAuthUser(req)
  if (!user) return res.status(401).json({ error: 'Unauthorized' })

  let stored
  try {
    stored = await storeGet(keyOf(user.id))
  } catch {
    return res.status(503).json({ error: 'Storage unavailable' })
  }

  if (req.method === 'GET') {
    return res.status(200).json({ save: stored?.save ?? null, updatedAt: stored?.updatedAt ?? null })
  }

  const save = parseBody(req).save
  if (!validSave(save)) return res.status(400).json({ error: 'Invalid save' })
  if (Buffer.byteLength(JSON.stringify(save)) > MAX_SAVE_BYTES) return res.status(413).json({ error: 'Save too large' })
  // Same rule as the game: the save with more play time wins, so an old tab can never overwrite newer progress.
  if (stored?.save && Number(stored.save.play_time) > save.play_time) {
    return res.status(409).json({ error: 'A newer save exists', save: stored.save })
  }
  try {
    await storeSet(keyOf(user.id), { save, updatedAt: new Date().toISOString() })
  } catch {
    return res.status(503).json({ error: 'Storage unavailable' })
  }
  return res.status(200).json({ ok: true })
}
