import { auth } from './auth'

const BASE = import.meta.env.VITE_API_BASE || ''

/** Calls /api/admin with the signed-in user's token. Throws Error(message) with .status on failure. */
export async function adminApi(action, { body, query } = {}) {
  const token = await auth.getToken()
  const qs = new URLSearchParams({ action, ...(query || {}) }).toString()
  const res = await fetch(`${BASE}/api/admin?${qs}`, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  })
  let data = null
  try { data = await res.json() } catch {}
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`)
    err.status = res.status
    throw err
  }
  return data
}
