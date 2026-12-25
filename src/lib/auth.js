/**
 * KING GAME auth — independent Supabase Auth implementation.
 * No Whacka dependency. Preserves the previous `auth` API surface
 * used across the app: signIn / signUp / signOut / getCurrentUser /
 * isAuthenticated / onAuthChange / isAppOwner / getToken.
 */
import { getSupabase, supabaseConfigured } from './supabaseClient'
import { getAppUserId } from './user'
import { takeReturnTo } from './returnTo'

const listeners = new Set()
let currentUser = null
let initialized = false
// Password-recovery state. The reset email links back to "<site>/?recovery=1#access_token=…&type=recovery";
// supabase-js turns that hash into a session while it boots, then we send the person to the new-password page.
let recovering = false
function noteRecoveryFromUrl() {
  try {
    const q = new URLSearchParams(window.location.search)
    if (q.get('recovery') === '1' || /[#&]type=recovery\b/.test(window.location.hash)) recovering = true
  } catch {}
}
noteRecoveryFromUrl()
// Google / GitHub sign-in comes back to "<site>/?signin=1#access_token=…"; supabase-js
// reads the hash while booting, then we open the profile and tidy the address bar.
let oauthReturn = false
let oauthError = ''
try {
  oauthReturn = new URLSearchParams(window.location.search).get('signin') === '1'
  if (oauthReturn) {
    // A refused or failed sign-in comes back as "#error=…&error_description=…".
    const h = new URLSearchParams(window.location.hash.replace(/^#/, ''))
    let raw = String(h.get('error_description') || h.get('error') || '')
    // Supabase encodes the text twice ("code%3A …"), so decode once more when that is safe.
    try { raw = decodeURIComponent(raw.replace(/\+/g, ' ')) } catch {}
    oauthError = raw.slice(0, 200)
  }
} catch {}
function finishOAuthReturn(signedIn) {
  if (!oauthReturn) return
  oauthReturn = false
  try {
    window.history.replaceState(null, '', `${window.location.pathname}#${signedIn ? takeReturnTo() : '/login'}`)
    window.dispatchEvent(new PopStateEvent('popstate'))
  } catch {}
}
export const OAUTH_PROVIDERS = ['google', 'github']
function goToResetPage() {
  try {
    window.history.replaceState(null, '', `${window.location.pathname}#/reset-password`)
    window.dispatchEvent(new PopStateEvent('popstate'))  // HashRouter listens to popstate
  } catch {}
}

/** Shown when an account has no name. Never made from the e-mail: names are public. */
const neutralName = (id) => 'لاعب-' + String(id || '').replace(/[^a-z0-9]/gi, '').slice(-4).toUpperCase()

function toUser(sbUser, profile = null) {
  if (!sbUser) return null
  return {
    id: sbUser.id,
    email: sbUser.email || '',
    displayName:
      (profile && (profile.display_name || profile.username)) ||
      sbUser.user_metadata?.display_name ||
      sbUser.user_metadata?.full_name ||
      sbUser.user_metadata?.username ||
      neutralName(sbUser.id),
    avatarUrl: profile?.avatar_url || sbUser.user_metadata?.avatar_url || null,
    role: profile?.role || 'user',
    permissions: (profile && profile.permissions) || {},
    suspended: !!profile?.suspended,
  }
}

async function fetchProfile(sb, userId) {
  try {
    const { data } = await sb.from('profiles').select('*').eq('id', userId).single()
    return data || null
  } catch {
    return null
  }
}

async function ensureProfile(sb, sbUser) {
  try {
    const existing = await fetchProfile(sb, sbUser.id)
    if (existing) return existing
    const meta = sbUser.user_metadata || {}
    const display =
      meta.display_name || meta.full_name || meta.name || meta.user_name || neutralName(sbUser.id)
    const avatar = typeof meta.avatar_url === 'string' && /^https:\/\//i.test(meta.avatar_url) ? meta.avatar_url.slice(0, 500) : null
    // The database creates this row itself (handle_new_user); this is only for an account that has none.
    // An existing row is never overwritten: changes go through the server (migration 0005).
    await sb
      .from('profiles')
      .upsert(
        { id: sbUser.id, display_name: String(display).slice(0, 40), username: null, avatar_url: avatar },
        { onConflict: 'id', ignoreDuplicates: true },
      )
    return await fetchProfile(sb, sbUser.id)
  } catch {
    return null
  }
}

function notify(user) {
  for (const fn of listeners) {
    try {
      fn(user)
    } catch (err) {
      console.error('[auth] listener error:', err)
    }
  }
}

function guestUser() {
  const id = getAppUserId()
  try {
    const raw = localStorage.getItem('king:playerName') || ''
    if (raw) return { id: `guest:${id}`, email: '', displayName: raw.slice(0, 40), avatarUrl: null }
  } catch {}
  return { id: `guest:${id}`, email: '', displayName: 'Player', avatarUrl: null }
}

// Boot: restore Supabase session; fall back to guest (never blocks UI).
async function boot() {
  if (initialized) return
  initialized = true
  const sb = getSupabase()
  if (!sb) {
    currentUser = guestUser()
    return
  }
  try {
    const { data } = await sb.auth.getSession()
    const sbUser = data?.session?.user || null
    if (sbUser) {
      const profile = await ensureProfile(sb, sbUser)
      currentUser = toUser(sbUser, profile)
      if (recovering) goToResetPage()
      else finishOAuthReturn(true)
    } else {
      currentUser = null
      recovering = false
      finishOAuthReturn(false)
    }
    sb.auth.onAuthStateChange(async (event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        recovering = true
        goToResetPage()
      }
      const u = session?.user || null
      if (!u) {
        currentUser = null
        notify(null)
        return
      }
      const profile = await ensureProfile(sb, u)
      currentUser = toUser(u, profile)
      notify(currentUser)
    })
  } catch {
    currentUser = null
  }
}

try {
  void boot()
} catch {}

export const auth = {
  async signUp({ email, password, displayName }) {
    const sb = getSupabase()
    if (!sb) throw new Error('Supabase is not configured (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY)')
    const { data, error } = await sb.auth.signUp({
      email: String(email || '').trim(),
      password: String(password || ''),
      options: { data: { display_name: String(displayName || '').slice(0, 40) || 'Player' } },
    })
    if (error) throw error
    const sbUser = data?.user || null
    // With email confirmation on, Supabase returns a user but no session: the
    // person is NOT signed in until they open the link. Don't pretend otherwise.
    if (sbUser && !data?.session) return { pendingConfirmation: true }
    if (sbUser) {
      const profile = await ensureProfile(sb, sbUser)
      currentUser = toUser(sbUser, profile)
      notify(currentUser)
    }
    return currentUser
  },

  async signIn(options = {}) {
    // Back-compat: auth.signIn({ displayName }) from the old guest flow.
    const sb = getSupabase()
    const email = options?.email ? String(options.email).trim() : ''
    const password = options?.password ? String(options.password) : ''
    if (!sb || !supabaseConfigured()) {
      // Offline/guest fallback — local player only.
      const name = String(options?.displayName || '').trim().slice(0, 40) || 'Player'
      try {
        localStorage.setItem('king:playerName', name)
      } catch {}
      currentUser = { ...guestUser(), displayName: name }
      notify(currentUser)
      return currentUser
    }
    if (!email || !password) {
      throw new Error('Email and password are required')
    }
    const { data, error } = await sb.auth.signInWithPassword({ email, password })
    if (error) throw error
    const sbUser = data?.user || null
    const profile = sbUser ? await ensureProfile(sb, sbUser) : null
    currentUser = toUser(sbUser, profile)
    notify(currentUser)
    return currentUser
  },

  /** Full-page redirect to Google or GitHub; the session is picked up on return (see finishOAuthReturn). */
  async signInWithProvider(provider) {
    const sb = getSupabase()
    if (!sb) throw new Error('Supabase is not configured (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY)')
    if (!OAUTH_PROVIDERS.includes(provider)) throw new Error('Unsupported sign-in provider')
    const redirectTo = `${window.location.origin}${window.location.pathname}?signin=1`
    const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo } })
    if (error) throw error
  },

  /** The error from a failed Google/GitHub return, once. */
  takeOAuthError() {
    const e = oauthError
    oauthError = ''
    return e
  },

  async signOut() {
    try {
      await getSupabase()?.auth.signOut()
    } catch {}
    currentUser = null
    recovering = false
    notify(null)
  },

  /** Emails a reset link. Always resolves the same way so it never reveals whether an address has an account. */
  async resetPassword(email) {
    const sb = getSupabase()
    if (!sb) throw new Error('Supabase is not configured (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY)')
    const address = String(email || '').trim()
    if (!address) throw new Error('Email is required')
    const redirectTo = `${window.location.origin}${window.location.pathname}?recovery=1`
    const { error } = await sb.auth.resetPasswordForEmail(address, { redirectTo })
    // Rate-limit errors are worth showing; everything else stays generic.
    if (error && /rate|too many|seconds/i.test(error.message || '')) throw error
    return true
  },

  /** True only while the person arrived through a reset link and has not chosen a new password yet. */
  isRecovery() {
    return recovering && !!currentUser
  },

  async updatePassword(password) {
    const sb = getSupabase()
    if (!sb) throw new Error('Supabase is not configured (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY)')
    const pw = String(password || '')
    if (pw.length < 8) throw new Error('Password must be at least 8 characters')
    const { error } = await sb.auth.updateUser({ password: pw })
    if (error) throw error
    recovering = false
    return true
  },

  getCurrentUser() {
    return currentUser
  },

  isAuthenticated() {
    return !!currentUser && !String(currentUser.id || '').startsWith('guest:')
  },

  onAuthChange(callback) {
    listeners.add(callback)
    // Ensure boot ran, then emit current (may still be null until session loads).
    void boot().then(() => {
      try {
        callback(currentUser)
      } catch (err) {
        console.error('[auth] onAuthChange callback error:', err)
      }
    })
    return () => listeners.delete(callback)
  },

  isAppOwner() {
    // The profile role is the source of truth (the server checks the same).
    // VITE_ADMIN_EMAILS is a legacy fallback: once the owner's profile has
    // role 'owner', remove it so admin emails stop shipping in the bundle.
    if (currentUser?.role === 'owner') return true
    const admins = String(import.meta.env.VITE_ADMIN_EMAILS || '')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
    if (!currentUser?.email) return false
    return admins.includes(String(currentUser.email).toLowerCase())
  },

  async getToken() {
    try {
      const sb = getSupabase()
      if (!sb) return null
      const { data } = await sb.auth.getSession()
      return data?.session?.access_token || null
    } catch {
      return null
    }
  },
}

export async function adoptSession(user) {
  currentUser = user || null
  notify(currentUser)
}

export function authReady() {
  return boot().then(() => currentUser)
}
