// Cloud save for the Hotel game. The game runs in a same-origin iframe and talks to this page with
// postMessage (JSON strings): kh:ready -> kh:cloud {loggedIn, save}, and kh:save {save} -> PUT /api/saves/hotel.
// Guests (no account) get loggedIn:false, so the game keeps its save on the device only.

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

/**
 * Returns the message listener for one iframe.
 * `getWindow` gives the iframe's contentWindow; `deps` can be replaced in tests.
 */
export function createHotelBridge(getWindow, deps = {}) {
  const origin = deps.origin ?? window.location.origin
  const fetchImpl = deps.fetchImpl ?? ((...a) => fetch(...a))
  const ready = deps.ready ?? (async () => (await account()).authReady())
  const getToken = deps.getToken ?? (async () => (await account()).auth.getToken())
  const signedIn = deps.signedIn ?? (async () => {
    const u = (await account()).auth.getCurrentUser()
    return !!u && !String(u.id || '').startsWith('guest:')
  })

  const call = async (method, body) => {
    const token = await getToken()
    if (!token) throw new Error('no token')
    return fetchImpl(API, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: body ? JSON.stringify(body) : undefined,
    })
  }

  return async function onMessage(e) {
    const target = getWindow()
    if (!target || e.origin !== origin || e.source !== target) return
    const msg = parse(e.data)
    if (!msg) return
    if (msg.type === 'kh:ready') {
      await ready()
      let loggedIn = await signedIn()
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
      target.postMessage(JSON.stringify({ type: 'kh:cloud', loggedIn, save }), origin)
    } else if (msg.type === 'kh:save' && msg.save && typeof msg.save === 'object' && (await signedIn())) {
      try {
        await call('PUT', { save: msg.save })
      } catch {}
    }
  }
}
