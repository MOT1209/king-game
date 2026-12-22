// Cloud save and leaderboard for the Hotel game. The game runs in a same-origin iframe and talks to this page with
// postMessage (JSON strings): kh:ready -> kh:cloud {loggedIn, save}, kh:save {save} -> PUT /api/saves/hotel,
// kh:board -> kh:boards {signedIn, earned, speed, me}. Guests (no account) get loggedIn:false, so the game keeps
// its save on the device only; the leaderboard is public.

const API = `${import.meta.env?.VITE_API_BASE || ''}/api/saves/hotel`

// The account module needs the browser build environment, so it is loaded only when the real one is used.
let authModule
const account = async () => (authModule ??= await import('./auth'))

function parse(data) {
  try {
    const msg = typeof data === 'string' ? JSON.parse(data) : data
    return msg && typeof msg === 'object' && typeof msg.type === 'string' ? msg : null
  } catch {
    return null
  }
}

/** The account helpers, replaceable in tests. */
function makeDeps(deps = {}) {
  return {
    origin: deps.origin ?? (typeof window === 'undefined' ? '' : window.location.origin),
    fetchImpl: deps.fetchImpl ?? ((...a) => fetch(...a)),
    ready: deps.ready ?? (async () => (await account()).authReady()),
    getToken: deps.getToken ?? (async () => (await account()).auth.getToken()),
    signedIn:
      deps.signedIn ??
      (async () => {
        const u = (await account()).auth.getCurrentUser()
        return !!u && !String(u.id || '').startsWith('guest:')
      }),
  }
}

/** The public top 10 of both boards (with the caller's rank when signed in), or null when it cannot be read. */
export async function fetchHotelBoard(deps) {
  const d = makeDeps(deps)
  try {
    await d.ready()
    const token = (await d.signedIn()) ? await d.getToken() : null
    const r = await d.fetchImpl(`${API}?board=1`, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
    if (r.ok) return await r.json()
  } catch {}
  return null
}

/**
 * Returns the message listener for one iframe.
 * `getWindow` gives the iframe's contentWindow; `deps` can be replaced in tests.
 */
export function createHotelBridge(getWindow, deps = {}) {
  const d = makeDeps(deps)

  const call = async (method, body) => {
    const token = await d.getToken()
    if (!token) throw new Error('no token')
    return d.fetchImpl(API, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: body ? JSON.stringify(body) : undefined,
    })
  }

  return async function onMessage(e) {
    const target = getWindow()
    if (!target || e.origin !== d.origin || e.source !== target) return
    const msg = parse(e.data)
    if (!msg) return
    if (msg.type === 'kh:ready') {
      await d.ready()
      let loggedIn = await d.signedIn()
      let save = null
      if (loggedIn) {
        try {
          const r = await call('GET')
          if (r.ok) save = (await r.json()).save ?? null
          else loggedIn = false // the game must not upload when the cloud could not be read
        } catch {
          loggedIn = false
        }
      }
      target.postMessage(JSON.stringify({ type: 'kh:cloud', loggedIn, save }), d.origin)
    } else if (msg.type === 'kh:board') {
      const board = await fetchHotelBoard(deps)
      const reply = board ? { type: 'kh:boards', ...board } : { type: 'kh:boards', error: true, signedIn: false, earned: [], speed: [], me: {} }
      target.postMessage(JSON.stringify(reply), d.origin)
    } else if (msg.type === 'kh:save' && msg.save && typeof msg.save === 'object' && (await d.signedIn())) {
      try {
        await call('PUT', { save: msg.save })
      } catch {}
    }
  }
}
