// Cloud saves, one per account and game. One function for all games: Vercel's
// free plan allows 12, all in use. /api/saves/hotel keeps its own rules.
//   GET /api/saves/<game>   { save, rev, updatedAt, backup: { updatedAt } | null }
//   PUT /api/saves/<game>   one of
//     { save, baseRev, keepOld? }  replace the save the caller has seen (baseRev);
//                                  keepOld: the replaced one becomes the backup
//     { backup }                   store the copy the player did not choose
//     { restore: true, baseRev }   swap save and backup
// `rev` is counted by the server. A write that is based on another rev than the
// stored one changes nothing and gets 409 with the stored save, so an old tab or
// device can never overwrite newer progress.
import hotel from '../_lib/hotelSave.js'
import { getAuthUser } from '../_lib/auth.js'
import { cors, rateLimited, parseBody } from '../_lib/guard.js'
import { storeGet, storeUpdate } from '../_lib/store.js'
import { saveGame, checkSave, canonical } from '../../shared/saveGames.js'

const keyOf = (game, uid) => `save:${game}:${uid}`

/** The save this game kept before cloud saves existed. Read only; the old row stays. */
async function legacySave(game, uid) {
  const from = saveGame(game).legacy
  if (!from) return null
  const rows = await storeGet(`kg:col:${from[0]}:u:${uid}`)
  const row = (Array.isArray(rows) ? rows : []).find((r) => r && r.id === from[1])
  if (!row) return null
  const save = Object.fromEntries(Object.entries(row).filter(([k]) => k !== 'id' && !k.startsWith('_')))
  return checkSave(game, save) === 'ok' ? { rev: 0, save, updatedAt: row._updatedAt || null, backup: null } : null
}

const EMPTY = { rev: 0, save: null, updatedAt: null, backup: null }
const view = (cur) => ({ save: cur.save, rev: cur.rev, updatedAt: cur.updatedAt, backup: cur.backup ? { updatedAt: cur.backup.updatedAt } : null })

export default async function handler(req, res) {
  const game = String(req.query?.game || '')
  if (game === 'hotel') return hotel(req, res)
  if (cors(req, res, { methods: 'GET, PUT, OPTIONS' })) return
  res.setHeader('Cache-Control', 'no-store')
  if (!saveGame(game)) return res.status(404).json({ error: 'Unknown game' })
  if (req.method !== 'GET' && req.method !== 'PUT') return res.status(405).json({ error: 'Method not allowed' })
  const user = await getAuthUser(req)
  if (!user) return res.status(401).json({ error: 'Unauthorized' })
  // per account: players behind the Worker may share one address
  if (rateLimited(`save:${user.id}`, 60, 60_000)) return res.status(429).json({ error: 'Too many requests' })
  const key = keyOf(game, user.id)

  try {
    const stored = await storeGet(key)
    const old = stored ? null : await legacySave(game, user.id)
    if (req.method === 'GET') return res.status(200).json(view(stored || old || EMPTY))

    const body = parseBody(req)
    const given = body.restore === true ? null : body.backup !== undefined ? body.backup : body.save
    if (body.restore !== true) {
      const verdict = checkSave(game, given)
      if (verdict !== 'ok') return res.status(verdict === 'too_large' ? 413 : 400).json({ error: verdict === 'too_large' ? 'Save too large' : 'Invalid save' })
    }

    let answer
    await storeUpdate(key, (row) => {
      const cur = row || old || EMPTY
      const at = new Date().toISOString()
      const refuse = (code, error) => { answer = [code, { error, ...view(cur) }] }
      if (body.backup !== undefined && body.restore !== true) {
        const next = { ...cur, backup: { save: given, updatedAt: at } }
        answer = [200, { ok: true, ...view(next), save: undefined }]
        return next
      }
      if (body.baseRev !== cur.rev) return refuse(409, 'A newer save exists')
      if (body.restore === true) {
        if (!cur.backup) return refuse(404, 'No backup')
        const next = { rev: cur.rev + 1, save: cur.backup.save, updatedAt: at, backup: cur.save ? { save: cur.save, updatedAt: cur.updatedAt } : null }
        answer = [200, { ok: true, ...view(next) }]
        return next
      }
      // the same content again: nothing to write
      if (row && canonical(cur.save) === canonical(given)) {
        answer = [200, { ok: true, ...view(cur), save: undefined }]
        return undefined
      }
      const next = { rev: cur.rev + 1, save: given, updatedAt: at, backup: body.keepOld === true && cur.save ? { save: cur.save, updatedAt: cur.updatedAt } : cur.backup }
      answer = [200, { ok: true, ...view(next), save: undefined }]
      return next
    })
    return res.status(answer[0]).json(answer[1])
  } catch (e) {
    if (e?.code !== 'STORE_BUSY') console.error('save:', e)
    return res.status(503).json({ error: 'Storage unavailable' })
  }
}
