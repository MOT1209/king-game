import { useCallback, useEffect, useMemo, useState } from 'react'
import { auth } from '../lib/auth'
import { PERMISSIONS as SHARED_PERMISSIONS, roleCan } from '../../shared/permissions.js'

// Older pages still ask for these names; they map onto the dashboard permissions.
const LEGACY = {
  'stats.view': 'overview.view',
  'games.list': 'studio.manage',
  'games.review': 'studio.manage',
  'games.publish': 'studio.manage',
  'games.upload': 'studio.manage',
  'users.list': 'users.view',
  'users.suspend': 'users.suspend',
  'leaderboard.view': 'scores.view',
  'scores.moderate': 'scores.delete',
  'settings.view': 'overview.view',
  'audit.view': 'audit.view',
}

export const PERMISSIONS = SHARED_PERMISSIONS

export const ROLE_EMOJI = { owner: '👑', admin: '🛡️', user: '🎮', guest: '👤' }

export function useAccount() {
  const [user, setUser] = useState(() => auth.getCurrentUser())
  useEffect(() => auth.onAuthChange((u) => setUser(u)), [])
  const signedIn = !!user && !String(user.id || '').startsWith('guest:')
  // The database role decides. VITE_ADMIN_EMAILS is only an old fallback for the owner.
  let dbRole = signedIn ? user.role || 'user' : 'guest'
  if (signedIn && auth.isAppOwner()) dbRole = 'owner'
  if (user?.suspended && dbRole !== 'owner') dbRole = 'user'
  const isOwner = dbRole === 'owner'
  const isAdmin = isOwner || dbRole === 'admin'
  const perms = useMemo(() => (isOwner ? Object.fromEntries(SHARED_PERMISSIONS.map((p) => [p.key, true])) : user?.permissions || {}), [isOwner, user])
  const can = useCallback((key) => roleCan(dbRole, perms, LEGACY[key] || key), [dbRole, perms])
  return {
    user, role: dbRole, isOwner, isAdmin, isStaff: isAdmin, perms, can,
    suspended: !!user?.suspended,
    checking: false,
    signIn: (opts) => auth.signIn(opts),
    signOut: () => auth.signOut(),
  }
}

export async function recordAudit() {
  return null
}
