// Who can do what in the admin dashboard. Shared by the browser and the API,
// but only the API's answer counts: the browser uses it to hide what you can't do.
//
//   owner : everything, always.
//   admin : only the permissions the owner turned on for that admin.
//   user  : a regular player, no dashboard.

export const ROLES = ['owner', 'admin', 'user']

/** Permissions the owner can grant to an admin, in the order the dashboard shows them. */
export const PERMISSIONS = [
  { key: 'overview.view', group: 'overview' },
  { key: 'users.view', group: 'users' },
  { key: 'users.suspend', group: 'users', danger: true },
  { key: 'scores.view', group: 'scores' },
  { key: 'scores.delete', group: 'scores', danger: true },
  { key: 'games.manage', group: 'games', danger: true },
  { key: 'studio.manage', group: 'games' },
  { key: 'audit.view', group: 'audit' },
]

export const PERMISSION_KEYS = PERMISSIONS.map((p) => p.key)

/** What a new admin can do until the owner changes it. */
export const DEFAULT_ADMIN_PERMISSIONS = { 'overview.view': true, 'users.view': true, 'scores.view': true }

/** Keeps only known keys with true/false values. */
export function cleanPermissions(input) {
  const out = {}
  if (!input || typeof input !== 'object') return out
  for (const k of PERMISSION_KEYS) if (typeof input[k] === 'boolean') out[k] = input[k]
  return out
}

/** The single rule for every check. */
export function roleCan(role, permissions, key) {
  if (role === 'owner') return true
  if (role !== 'admin') return false
  return cleanPermissions(permissions)[key] === true
}
