// Account name + photo for score rows.
// A signed-in player's row shows the name and photo of their account (profiles),
// not whatever name the browser sent. Guests keep the name they typed.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function accountName(p) {
  if (!p) return ''
  return String(p.display_name || p.username || '').trim().slice(0, 40)
}

/** Map user_id -> { name, avatar, role } for the ids in `rows`. Never throws. */
export async function profilesFor(base, headers, rows) {
  const ids = [...new Set((rows || []).map((r) => r && r.user_id).filter((id) => UUID.test(String(id || ''))))]
  if (!ids.length) return {}
  try {
    const r = await fetch(`${base}/rest/v1/profiles?id=in.(${ids.join(',')})&select=id,display_name,username,avatar_url,role`, { headers })
    if (!r.ok) return {}
    const list = await r.json()
    const map = {}
    for (const p of Array.isArray(list) ? list : []) {
      map[p.id] = { name: accountName(p), avatar: p.avatar_url || '', role: p.role || 'user' }
    }
    return map
  } catch {
    return {}
  }
}
