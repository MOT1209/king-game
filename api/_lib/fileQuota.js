// How much one account may upload. Files live in the database (kg_store), so a
// single account must not be able to fill it. Only uploads made since this rule
// exists are counted; nothing already stored is touched.
import { storeUpdate } from './store.js'
import { isOwnerUser } from './auth.js'

const DAY_MS = 864e5
export const MAX_DAY_BYTES = 60 * 1024 * 1024
export const MAX_TOTAL_BYTES = 200 * 1024 * 1024

/** Books `bytes` for this account. False when it is over its share; the owner has no limit. */
export async function bookUpload(user, bytes) {
  if (await isOwnerUser(user)) return true
  const now = Date.now()
  let ok = true
  await storeUpdate(`kg:uploads:${user.id}`, (value) => {
    const total = Number(value?.total) || 0
    const recent = (Array.isArray(value?.recent) ? value.recent : []).filter((r) => r && now - r.at < DAY_MS)
    const today = recent.reduce((n, r) => n + r.bytes, 0)
    ok = today + bytes <= MAX_DAY_BYTES && total + bytes <= MAX_TOTAL_BYTES
    return ok ? { total: total + bytes, recent: [...recent, { at: now, bytes }] } : undefined
  })
  return ok
}
