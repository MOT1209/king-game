import { useCallback, useEffect, useRef, useState } from 'react'
import { auth, authReady } from '../lib/auth'
import { db } from '../lib/db'
import { cloudChanged, createCloudSave, GUEST, running } from '../lib/cloudSave'
import { SAVE_ADAPTERS, deviceStash } from '../lib/saveAdapters'
import { SAVE_GAMES } from '../../shared/saveGames.js'

const API = `${import.meta.env.VITE_API_BASE || ''}/api/saves/`
const POLL_MS = 20_000
const FRAME_CLOSE_MS = 700 // a game in a frame writes its last state while it closes

const ownerOf = (user) => (user && user.id && !String(user.id).startsWith('guest:') ? 'u-' + user.id : GUEST)

async function api(game, method, body, { keepalive = false, timeoutMs = 20_000 } = {}) {
  const token = await auth.getToken()
  if (!token) throw Object.assign(new Error('signed out'), { status: 401 })
  const res = await fetch(API + game, {
    method,
    keepalive,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(timeoutMs),
  })
  const out = await res.json().catch(() => null)
  if (!res.ok || !out) throw Object.assign(new Error(`save ${res.status}`), { status: res.ok ? 502 : res.status, body: out })
  return out
}

/** Guests of the five oldest games: a save from before the device kept its own copy. */
function legacyOf(game) {
  const from = SAVE_GAMES[game].legacy
  return from ? () => db.get(from[0], from[1]) : undefined
}

/**
 * Cloud save of one game page.
 *   onLoaded()  the device copy is ready or was replaced: read it again
 *   replace(fn) optional: how to swap the save under a running game (frames)
 * Returns { state, ready, flush, resolve, restore } for <SaveStatus>.
 */
export function useCloudSave(game, { onLoaded, replace, closeDelay = 0 } = {}) {
  const [state, setState] = useState({ status: 'loading' })
  const [ready, setReady] = useState(false)
  const service = useRef(null)
  const cb = useRef({})
  cb.current = { onLoaded, replace }

  useEffect(() => {
    let alive = true
    let current = null

    const start = async (owner) => {
      const old = service.current
      const s = createCloudSave({
        game,
        owner,
        adapter: SAVE_ADAPTERS[game],
        deps: {
          api: (method, body, opts) => api(game, method, body, opts),
          storage: localStorage,
          stash: deviceStash,
          legacy: legacyOf(game),
          replace: async (write) => {
            if (!alive || service.current !== s) return
            if (cb.current.replace) await cb.current.replace(write)
            else await write()
            if (alive) cb.current.onLoaded?.()
          },
        },
      })
      service.current = s
      running.set(game, s)
      s.subscribe((next) => alive && service.current === s && setState(next))
      if (old) await old.close()
      await s.open()
      if (!alive || service.current !== s) return
      setState(s.state)
      setReady(true)
      cb.current.onLoaded?.()
    }

    const follow = (user) => {
      const owner = ownerOf(user)
      if (!alive || owner === current) return
      current = owner
      start(owner).catch((e) => {
        // storage or IndexedDB blocked: the game must still open
        console.error('cloud save:', e)
        if (alive) setReady(true)
      })
    }
    let off = () => {}
    authReady().then((user) => {
      if (!alive) return
      follow(user)
      off = auth.onAuthChange(follow)
    })

    // on window: runs after the game's own listener on document has saved
    const onHide = () => {
      if (document.visibilityState === 'hidden') setTimeout(() => service.current?.flush({ keepalive: true }), closeDelay)
    }
    const onOnline = () => service.current?.online()
    window.addEventListener('visibilitychange', onHide)
    window.addEventListener('online', onOnline)
    return () => {
      alive = false
      off()
      window.removeEventListener('visibilitychange', onHide)
      window.removeEventListener('online', onOnline)
      const s = service.current
      service.current = null
      if (running.get(game) === s) running.delete(game)
      setTimeout(() => s?.close(), closeDelay)
    }
  }, [game, closeDelay])

  return {
    state,
    ready,
    flush: useCallback(() => service.current?.flush(), []),
    resolve: useCallback((choice) => service.current?.resolve(choice), []),
    restore: useCallback(() => service.current?.restore(), []),
    summary: SAVE_ADAPTERS[game].summary,
  }
}

/** The same for a game in a frame: it may only be on the page while its save is in place. */
export function useFrameSave(game) {
  const [swapping, setSwapping] = useState(false)
  const shown = useRef(false)
  const adapter = SAVE_ADAPTERS[game]
  const cloud = useCloudSave(game, {
    closeDelay: FRAME_CLOSE_MS,
    replace: async (write) => {
      if (!shown.current) return write()
      setSwapping(true)
      await new Promise((r) => setTimeout(r, FRAME_CLOSE_MS))
      try { await write() } finally { setSwapping(false) }
      return undefined
    },
  })
  const mounted = cloud.ready && !swapping
  useEffect(() => {
    shown.current = mounted
  }, [mounted])

  useEffect(() => {
    if (!mounted) return
    // writes made inside the frame reach this page as storage events
    const onStorage = (e) => {
      if (adapter.keys?.includes(e.key)) cloudChanged(game)
    }
    window.addEventListener('storage', onStorage)
    const timer = adapter.poll ? setInterval(() => cloudChanged(game), POLL_MS) : 0
    return () => {
      window.removeEventListener('storage', onStorage)
      clearInterval(timer)
    }
  }, [game, adapter, mounted])
  return { ...cloud, mounted }
}
