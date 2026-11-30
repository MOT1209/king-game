import { useCallback, useEffect, useMemo, useState } from 'react'
import { auth } from '../lib/auth'

export const PERMISSIONS = [
  { key: 'stats.view', def: true, ownerOnly: true },
  { key: 'games.list', def: true },
  { key: 'games.review', def: true },
  { key: 'games.publish', def: true, danger: true },
  { key: 'games.upload', def: false, danger: true },
  { key: 'users.list', def: true },
  { key: 'users.suspend', def: false, danger: true, ownerOnly: true },
  { key: 'users.changeRole', def: false, danger: true, ownerOnly: true },
  { key: 'leaderboard.view', def: true },
  { key: 'scores.moderate', def: false, danger: true, ownerOnly: true },
  { key: 'settings.view', def: true },
  { key: 'settings.editBasic', def: false, danger: true, ownerOnly: true },
  { key: 'settings.editAll', def: false, danger: true, ownerOnly: true },
  { key: 'audit.view', def: false, danger: true },
]

export const DEFAULT_PERMS = PERMISSIONS.reduce((acc, p) => {
  acc[p.key] = p.def
  return acc
}, {})

export const ROLE_EMOJI = { owner: '👑', admin: '🛡️', user: '🎮', guest: '👤' }

export function readPerms() {
  return { ...DEFAULT_PERMS }
}

export function allowedFor({ isOwner, isAdmin, perms }, key) {
  if (isOwner) return true
  if (!isAdmin) return false
  return perms[key] === true
}

export function useAccount() {
  const perms = useMemo(() => readPerms(), [])
  const [user, setUser] = useState(() => auth.getCurrentUser())
  useEffect(() => auth.onAuthChange((u) => setUser(u)), [])
  const isOwner = auth.isAppOwner() || user?.role === 'admin'
  const isAdmin = isOwner || user?.role === 'admin'
  const role = isOwner ? 'owner' : isAdmin ? 'admin' : user && !String(user.id || '').startsWith('guest:') ? 'user' : 'guest'
  const can = useCallback((key) => allowedFor({ isOwner, isAdmin, perms }, key), [isOwner, isAdmin, perms])
  return {
    user, role, isOwner, isAdmin, isStaff: isAdmin, perms, can,
    checking: false,
    signIn: (opts) => auth.signIn(opts),
    signOut: () => auth.signOut(),
  }
}

export async function recordAudit() {
  return null
}
