/**
 * Identity bridge for /api calls: returns the signed-in user's Supabase access
 * token (read from the session supabase-js keeps in localStorage under
 * "king-auth"), or null for guests. _headers.js sends it as the Bearer token,
 * and the server verifies it - nothing here is trusted on its own.
 */
const STORAGE_KEY = 'king-auth'

export function getPlatformToken() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const s = JSON.parse(raw)
    return (s && (s.access_token || (s.currentSession && s.currentSession.access_token))) || null
  } catch {
    return null
  }
}
