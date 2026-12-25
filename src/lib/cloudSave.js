// Cloud Save: keeps one game's progress in the player's account and on this device.
//
// The game keeps saving on the device as it always did ("live" storage, read and
// written through its adapter). This service compares that with the account:
//   - `meta` remembers whose progress is on the device, the revision it came from
//     and a fingerprint of the last state the server confirmed. A different
//     fingerprint means there is something to upload.
//   - an upload names the revision it is based on. The server refuses it when
//     another device saved meanwhile, and the player chooses; the other copy is kept.
//   - progress of another account on the same device is put aside, never shown
//     or uploaded.
// No browser globals at import time, so the rules can be tested in Node.
import { canonical } from '../../shared/saveGames.js'

export const GUEST = 'guest'
export const RETRY_MS = [5_000, 15_000, 30_000, 60_000, 120_000, 300_000]
const DEBOUNCE_MS = 1_500
const OPEN_TIMEOUT_MS = 8_000
const KEEPALIVE_BYTES = 60_000 // browsers allow 64 KB for a request that outlives the page

/** The open games: at most one service per game. */
export const running = new Map()
/** A game saved on the device. `now` at the end of a run, after a purchase or a new level. */
export function cloudChanged(game, opts) {
  running.get(game)?.changed(opts)
}

/** Short fingerprint of a save (cyrb53); the order of keys does not matter. */
export function fingerprint(save) {
  if (save === null || save === undefined) return null
  const s = canonical(save)
  let a = 0xdeadbeef
  let b = 0x41c6ce57
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i)
    a = Math.imul(a ^ c, 2654435761)
    b = Math.imul(b ^ c, 1597334677)
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909)
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36)
}

/**
 * What to do with the device copy and the account copy when a game opens.
 *   'none'     nothing anywhere: a new player
 *   'same'     both are equal
 *   'cloud'    take the account's copy
 *   'upload'   send the device's copy
 *   'conflict' both have progress the other does not know: the player chooses
 * local: { save, rev, synced }; rev is null when this copy was never in the account.
 */
export function decide(local, cloud, isEmpty) {
  const hasLocal = !!local.save && !isEmpty(local.save)
  if (!cloud.save) return hasLocal ? 'upload' : 'none'
  const mine = fingerprint(local.save)
  if (mine === fingerprint(cloud.save)) return 'same'
  if (!hasLocal) return 'cloud'
  if (local.rev === null) return 'conflict'
  if (mine === local.synced) return 'cloud'
  return cloud.rev === local.rev ? 'upload' : 'conflict'
}

/**
 * adapter: { read(), write(save|null), isEmpty(save), prefer?(local, cloud), minGap?, max }
 *   read/write may be async. prefer decides between two copies from before cloud
 *   saves existed ('local' | 'cloud'); without it the player is asked.
 * deps: { api(method, body, opts), storage, stash, replace(fn), legacy?(), delays?, on?, online? }
 */
export function createCloudSave({ game, owner, adapter, deps }) {
  const metaKey = `king:cloud:${game}`
  const signedIn = owner !== GUEST
  const retry = deps.delays || RETRY_MS
  const minGap = deps.delays ? 0 : adapter.minGap || 10_000
  const debounce = deps.delays ? 1 : DEBOUNCE_MS
  let meta = { owner, rev: null, synced: null }
  let state = { status: signedIn ? 'loading' : 'device', at: null, conflict: null, backup: null, error: '' }
  let opened = false // the account was asked at least once: before that nothing may be uploaded
  let closed = false
  let timer = null
  let tries = 0
  let lastPut = 0
  let busy = null
  let guestCopy = null // fingerprint of guest progress that is moving into this account
  const listeners = new Set()

  const set = (patch) => {
    state = { ...state, ...patch }
    for (const fn of listeners) fn(state)
  }
  const readMeta = () => {
    try {
      const m = JSON.parse(deps.storage.getItem(metaKey) || 'null')
      return m && typeof m === 'object' && m.owner ? m : null
    } catch {
      return null
    }
  }
  const writeMeta = () => {
    try { deps.storage.setItem(metaKey, JSON.stringify(meta)) } catch { /* storage blocked */ }
  }
  const slot = (who) => `${game}:${who}`

  function accept(save, rev, answer) {
    meta = { ...meta, rev, synced: fingerprint(save) }
    writeMeta()
    tries = 0
    set({ status: 'saved', at: answer.updatedAt || null, conflict: null, backup: answer.backup || null, error: '' })
  }

  /** Puts a copy into the game: storage first, then the running game (deps.replace). */
  async function install(save) {
    await deps.replace(async () => { await adapter.write(save) })
  }

  /** The progress on this device may belong to someone else: sort that out first. */
  async function claimDevice() {
    const before = readMeta()
    const live = await adapter.read()
    if (!before) return { save: live, rev: null, synced: null, source: 'legacy' }
    if (before.owner === owner) return { save: live, rev: before.rev ?? null, synced: before.synced ?? null, taken: before.taken, source: 'own' }

    if (live) await deps.stash.put(slot(before.owner), { save: live, meta: before })
    const mine = await deps.stash.get(slot(owner))
    const unsent = !!mine?.save && !adapter.isEmpty(mine.save) && fingerprint(mine.save) !== mine.meta?.synced
    const guest = signedIn && before.owner === GUEST && live && !adapter.isEmpty(live) && before.taken !== fingerprint(live)
    if (guest && !unsent) {
      guestCopy = fingerprint(live)
      return { save: live, rev: null, synced: null, source: 'guest' }
    }
    await install(mine?.save ?? null)
    return { save: mine?.save ?? null, rev: mine?.meta?.rev ?? null, synced: mine?.meta?.synced ?? null, taken: mine?.meta?.taken, source: 'own' }
  }

  async function open() {
    let local
    try {
      local = await claimDevice()
    } catch {
      local = { save: null, rev: null, synced: null, source: 'own' }
    }
    if (!signedIn) {
      if (!local.save && deps.legacy) {
        const old = await Promise.resolve().then(deps.legacy).catch(() => null)
        if (old && !(await adapter.read())) await install(old)
      }
      meta = { owner, rev: null, synced: null, taken: local.taken } // taken: already moved into an account
      writeMeta()
      set({ status: 'device' })
      return
    }
    meta = { owner, rev: local.rev, synced: local.synced }
    writeMeta()
    await reconcile(local.source)
  }

  /** Asks the account for its copy and settles the difference. */
  async function reconcile(source = 'own') {
    let cloud
    try {
      cloud = await deps.api('GET', null, { timeoutMs: OPEN_TIMEOUT_MS })
    } catch (e) {
      return fail(e, () => reconcile(source))
    }
    opened = true
    tries = 0
    const save = await adapter.read()
    let what = decide({ save, rev: meta.rev, synced: meta.synced }, cloud, adapter.isEmpty)
    let keepOld = false
    if (what === 'conflict' && source === 'legacy' && adapter.prefer) {
      // both are from before revisions existed: the game's own old rule, and the other copy is kept
      keepOld = true
      what = adapter.prefer(save, cloud.save) === 'cloud' ? 'cloud' : 'upload'
      if (what === 'cloud') await deps.api('PUT', { backup: save }).then((r) => { cloud.backup = r.backup }).catch(() => { what = 'conflict' })
    }
    if (what === 'none') return set({ status: 'saved', at: null, error: '' })
    if (what === 'same') return finish(save, cloud.rev, cloud)
    if (what === 'cloud') {
      await install(cloud.save)
      return finish(cloud.save, cloud.rev, cloud)
    }
    if (what === 'conflict') return conflictWith(save, cloud)
    meta.rev = cloud.rev
    return push({ keepOld })
  }

  async function finish(save, rev, answer) {
    accept(save, rev, answer)
    if (!guestCopy) return
    // this guest progress now lives in the account: do not offer it again
    const g = await deps.stash.get(slot(GUEST))
    if (g) await deps.stash.put(slot(GUEST), { ...g, meta: { ...g.meta, taken: guestCopy } })
    guestCopy = null
  }

  function conflictWith(save, cloud) {
    clearTimeout(timer)
    set({ status: 'conflict', conflict: { device: save, cloud: cloud.save, rev: cloud.rev, cloudAt: cloud.updatedAt }, backup: cloud.backup || null })
  }

  function fail(e, again) {
    const status = Number(e?.status) || 0
    const passing = !status || status === 408 || status === 429 || status >= 500
    if (!passing) return set({ status: 'failed', error: status === 401 ? 'signin' : status === 413 ? 'too_large' : 'refused' })
    set({ status: 'pending', error: '' })
    if (closed) return undefined // still marked as unsent: goes out the next time the game opens
    clearTimeout(timer)
    timer = setTimeout(again, retry[Math.min(tries, retry.length - 1)])
    tries += 1
    return undefined
  }

  /** Uploads the device copy if the account does not have it yet. One at a time. */
  async function push({ keepOld = false, keepalive = false } = {}) {
    if (!signedIn || !opened || state.status === 'conflict') return undefined
    if (busy) return busy.then(() => push({ keepOld, keepalive }))
    let done
    busy = new Promise((r) => { done = r })
    try {
      const save = await adapter.read()
      if (!save || adapter.isEmpty(save)) return undefined
      if (fingerprint(save) === meta.synced) {
        if (state.status !== 'saved') set({ status: 'saved', error: '' })
        return undefined
      }
      set({ status: 'saving', error: '' })
      lastPut = Date.now()
      const body = { save, baseRev: meta.rev ?? 0, ...(keepOld ? { keepOld: true } : {}) }
      try {
        const r = await deps.api('PUT', body, { keepalive: keepalive && JSON.stringify(body).length < KEEPALIVE_BYTES })
        await finish(save, r.rev, r)
      } catch (e) {
        if (e?.status !== 409 || !e.body?.save) fail(e, () => push({ keepOld }))
        else if (fingerprint(e.body.save) === fingerprint(save)) await finish(save, e.body.rev, e.body)
        else conflictWith(save, e.body)
      }
    } finally {
      busy = null
      done()
    }
    return undefined
  }

  /** The game saved on the device. `now`: a level, a purchase or the end of a run. */
  function changed({ now = false } = {}) {
    if (closed || !signedIn || !opened || state.status === 'conflict') return
    const wait = now ? debounce : Math.max(debounce, lastPut + minGap - Date.now())
    if (state.status === 'pending') return // the retry sends the newest state
    clearTimeout(timer)
    timer = setTimeout(push, wait)
  }

  return {
    owner,
    get state() { return state },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) },
    open,
    changed,
    /** Right now: the page is being hidden, or the player pressed "save now". */
    async flush(opts) {
      if (closed || !signedIn) return
      clearTimeout(timer)
      await (opened ? push(opts) : reconcile())
    },
    /** The connection is back: do not wait for the next try. */
    online() {
      if (closed || state.status !== 'pending') return
      tries = 0
      clearTimeout(timer)
      timer = setTimeout(() => (opened ? push() : reconcile()), debounce)
    },
    /** The player chose a copy; the other one becomes the backup in the account. */
    async resolve(choice) {
      const c = state.conflict
      if (!c) return
      if (choice === 'cloud') {
        try {
          const mine = await adapter.read()
          const r = await deps.api('PUT', { backup: mine })
          await install(c.cloud)
          await finish(c.cloud, c.rev, { updatedAt: c.cloudAt, backup: r.backup })
        } catch { set({ error: 'offline' }) } // nothing was replaced: the choice stays open
        return
      }
      meta.rev = c.rev
      set({ status: 'saving', conflict: null })
      await push({ keepOld: true })
    },
    /** Swaps the current progress with the backup (and back, if pressed again). */
    async restore() {
      if (busy) await busy
      await push()
      if (state.status !== 'saved') return
      try {
        const r = await deps.api('PUT', { restore: true, baseRev: meta.rev })
        await install(r.save)
        accept(r.save, r.rev, r)
      } catch (e) {
        if (e?.status === 409 && e.body?.save) conflictWith(await adapter.read(), e.body)
        else set({ error: 'offline' })
      }
    },
    /** Leaving the game: a last upload, then no more timers. */
    async close() {
      if (closed) return
      clearTimeout(timer)
      closed = true
      listeners.clear()
      if (signedIn && opened) await push({ keepalive: true })
    },
  }
}
