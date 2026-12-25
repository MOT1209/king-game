// Account name + photo for score rows.
// A signed-in player's row shows the name and photo of their account (profiles),
// not whatever name the browser sent. Guests keep the name they typed.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function accountName(p) {
  if (!p) return ''
  return String(p.display_name || p.username || '').trim().slice(0, 40)
}

/** Shown when an account has no name. Never made from the e-mail address. */
export const neutralName = (id) => `لاعب-${String(id || '').replace(/[^a-z0-9]/gi, '').slice(-4).toUpperCase()}`

/** Map user_id -> { name, avatar, role, suspended } for the ids in `rows`. Never throws. */
export async function profilesFor(base, headers, rows) {
  const ids = [...new Set((rows || []).map((r) => r && r.user_id).filter((id) => UUID.test(String(id || ''))))]
  if (!ids.length) return {}
  try {
    // 100 ids per request: a longer list does not fit in an address
    const parts = []
    for (let i = 0; i < ids.length; i += 100) parts.push(ids.slice(i, i + 100))
    const lists = await Promise.all(parts.map(async (part) => {
      const r = await fetch(`${base}/rest/v1/profiles?id=in.(${part.join(',')})&select=id,display_name,username,avatar_url,role,suspended`, { headers })
      return r.ok ? r.json() : []
    }))
    const map = {}
    for (const p of lists.flat()) {
      map[p.id] = { name: accountName(p), avatar: p.avatar_url || '', role: p.role || 'user', suspended: p.suspended === true }
    }
    // Like the site itself (src/lib/auth.js): when the profile has no photo or name,
    // use the sign-in account's (Google/GitHub picture, full name).
    const missing = ids.filter((id) => !map[id] || !map[id].avatar || !map[id].name).slice(0, 25)
    await Promise.all(missing.map(async (id) => {
      const meta = await authMeta(base, headers, id)
      if (!meta) return
      const cur = map[id] || { name: '', avatar: '', role: 'user' }
      map[id] = { ...cur, name: cur.name || meta.name, avatar: cur.avatar || meta.avatar }
    }))
    return map
  } catch {
    return {}
  }
}

/** Name + photo kept by the sign-in provider in auth.users metadata. Cached for 10 minutes. */
const META = globalThis.__KG_AUTH_META || (globalThis.__KG_AUTH_META = new Map())
async function authMeta(base, headers, id) {
  const hit = META.get(id)
  if (hit && Date.now() - hit.at < 600_000) return hit.value
  let value = null
  try {
    const r = await fetch(`${base}/auth/v1/admin/users/${id}`, { headers })
    if (r.ok) {
      const u = await r.json()
      const m = u?.user_metadata || {}
      const avatar = String(m.avatar_url || m.picture || '').trim()
      value = {
        avatar: /^https:\/\//i.test(avatar) || avatar.startsWith('/api/file?id=') ? avatar.slice(0, 500) : '',
        name: String(m.display_name || m.full_name || m.name || m.user_name || '').trim().slice(0, 40),
      }
    }
  } catch {}
  if (META.size > 2000) META.clear()
  META.set(id, { at: Date.now(), value })
  return value
}
