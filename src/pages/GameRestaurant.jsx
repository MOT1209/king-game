import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChefHat,
  Coins,
  Flame,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Store,
  Timer,
  Trophy,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import GameCanvas3D from '../components/GameCanvas3D'
import { createRestaurant3D } from '../game/restaurant3d'
import { sfx } from '../lib/game3d'
import {
  DISHES,
  DISH_KEYS,
  MAX_TABLES,
  SHIFT_MS,
  UPGRADE_KEYS,
  applyLeave,
  applyServe,
  buyUpgrade,
  checkAchievements,
  cookSecondsFor,
  endShift,
  freshRestaurant,
  hasUpgrade,
  isUnlocked,
  levelInfo,
  migrateRestaurant,
  patienceFor,
  pickOrder,
  restaurantLevel,
  restaurantScore,
  scoreMeta,
  stationSlots,
  tableCount,
  upgradeCost,
} from '../game/restaurantLogic'
import { db } from '../lib/db'
import { useI18n } from '../i18n'
import { gameTitleIn } from '../site'
import { submitScore } from '../hooks/useLeaderboard'
import { usePageMeta } from '../hooks/usePageMeta'

const GAME_ID = 'restaurant'
const BACKUP_KEY = 'king:restaurant:save'
const CUSTOMER_MODELS = ['customer_a', 'customer_b', 'customer_c']
const CUSTOMER_EMOJI = { customer_a: '🧑', customer_b: '👩', customer_c: '🧔' }
const TICK_MS = 200

const clock = (ms) => {
  const total = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}
let uid = 1

function readBackup() {
  try {
    const raw = JSON.parse(localStorage.getItem(BACKUP_KEY) || 'null')
    return raw && typeof raw === 'object' ? migrateRestaurant(raw) : null
  } catch {
    return null
  }
}

export default function GameRestaurant() {
  const { t, lang } = useI18n()
  const restTitle = gameTitleIn(GAME_ID, lang)
  const [rest, setRest] = useState(() => freshRestaurant())
  const [phase, setPhase] = useState('menu') // menu | playing | over
  const [ready, setReady] = useState(false)
  const [shopOpen, setShopOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [best, setBest] = useState(0)
  const [finalScore, setFinalScore] = useState(0)
  const [, setTickN] = useState(0)

  const restRef = useRef(rest)
  const phaseRef = useRef(phase)
  const pausedRef = useRef(false)
  const loadedRef = useRef(false)
  const gameRef = useRef(null)
  const toastTimer = useRef(null)
  const bestRef = useRef(0)
  const runtime = useRef({
    customers: [],
    stations: [],
    ready: [],
    combo: 0,
    shiftLeftMs: SHIFT_MS,
    nextSpawnMs: 2500,
    carry: null, // { dish, table, until }
  })
  const shiftStats = useRef({ served: 0, earned: 0, tips: 0 })

  usePageMeta({ title: `${restTitle} | King Game`, description: t('game.restaurant.sub'), full: true })

  useEffect(() => {
    phaseRef.current = phase
  }, [phase])
  useEffect(() => {
    pausedRef.current = shopOpen || helpOpen || phase !== 'playing'
  }, [shopOpen, helpOpen, phase])

  const flash = useCallback((msg) => {
    if (!msg) return
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2200)
  }, [])

  const beep = useCallback((ok, freq) => {
    try {
      sfx.beep({ freq: freq || (ok ? 760 : 200), dur: 0.08, gain: 0.05, type: ok ? 'sine' : 'square' })
    } catch {
      /* لا صوت */
    }
  }, [])

  const applyRest = useCallback((next) => {
    restRef.current = next
    setRest(next)
  }, [])

  const saveNow = useCallback(() => {
    if (!loadedRef.current) return
    try {
      localStorage.setItem(BACKUP_KEY, JSON.stringify(restRef.current))
    } catch {
      /* ignore */
    }
    db.upsert(GAME_ID, restRef.current, 'main').catch(() => {})
  }, [])

  /* التحميل: نسخة الجهاز + السحابة، نأخذ الأحدث تقدّمًا (مجموع الخدمة + الكسب) */
  useEffect(() => {
    let alive = true
    const local = readBackup()
    if (local) applyRest(local)
    db.get(GAME_ID, 'main')
      .then((row) => {
        if (!alive) return
        const cloud = migrateRestaurant(row)
        const score = (s) => (s.stats.served || 0) * 1000 + (s.stats.earned || 0)
        applyRest(local && score(local) >= score(cloud) ? local : cloud)
        loadedRef.current = true
      })
      .catch(() => {
        if (alive) loadedRef.current = true
      })
    db.get('scores', GAME_ID)
      .then((row) => {
        const b = row ? Number(row.best) || 0 : 0
        bestRef.current = b
        if (alive) setBest(b)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [applyRest])

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === 'hidden') saveNow()
    }
    window.addEventListener('pagehide', saveNow)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.removeEventListener('pagehide', saveNow)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [saveNow])

  /* دفع الحالة إلى المشهد ثلاثي الأبعاد */
  useEffect(() => {
    if (!ready || !gameRef.current || typeof gameRef.current.setView !== 'function') return
    const rt = runtime.current
    gameRef.current.setView({
      tables: tableCount(rest),
      slots: stationSlots(rest),
      oven: hasUpgrade(rest, 'oven'),
      customers: rt.customers.map((c) => ({ table: c.table, model: c.model, dish: c.dish, eating: c.eating })),
      ready: rt.ready.map((r) => r.dish),
      carrying: rt.carry ? rt.carry.dish : null,
      chefTable: rt.carry ? rt.carry.table : null,
      score: restaurantScore(rest),
    })
  })

  const spawnCustomer = useCallback(() => {
    const rt = runtime.current
    const s = restRef.current
    const busy = new Set(rt.customers.map((c) => c.table))
    const free = Array.from({ length: tableCount(s) }, (_, i) => i).filter((i) => !busy.has(i))
    if (!free.length) return
    const table = free[Math.floor(Math.random() * free.length)]
    const dish = pickOrder(s, Math.random())
    const total = patienceFor(s, dish, Math.random()) * 1000
    rt.customers.push({
      id: uid++,
      table,
      model: CUSTOMER_MODELS[Math.floor(Math.random() * CUSTOMER_MODELS.length)],
      dish,
      totalMs: total,
      leftMs: total,
      eating: false,
      eatLeftMs: 0,
    })
  }, [])

  const finishShift = useCallback(() => {
    const ended = endShift(restRef.current)
    applyRest(ended)
    saveNow()
    const sc = restaurantScore(ended)
    setFinalScore(sc)
    if (sc > bestRef.current) {
      bestRef.current = sc
      setBest(sc)
      db.upsert('scores', { best: sc, game: GAME_ID }, GAME_ID).catch(() => {})
      submitScore(GAME_ID, sc, undefined, scoreMeta(ended))
    }
    setPhase('over')
    beep(true, 880)
  }, [applyRest, beep, saveNow])

  /* نبضة اللعبة: صبر الزبائن، تقدّم الطبخ، التوليد، انتهاء الوردية */
  useEffect(() => {
    let last = Date.now()
    const id = window.setInterval(() => {
      const now = Date.now()
      const dt = now - last
      last = now
      if (pausedRef.current || phaseRef.current !== 'playing') return
      const rt = runtime.current
      rt.shiftLeftMs -= dt
      if (rt.shiftLeftMs <= 0) {
        rt.shiftLeftMs = 0
        finishShift()
        return
      }
      // الطبخ
      rt.stations = rt.stations.map((st) => {
        if (!st) return null
        const leftMs = st.leftMs - dt
        if (leftMs <= 0) {
          rt.ready.push({ id: uid++, dish: st.dish })
          beep(true, 980)
          return null
        }
        return { ...st, leftMs }
      })
      // الصبر والأكل
      const survivors = []
      for (const c of rt.customers) {
        if (c.eating) {
          c.eatLeftMs -= dt
          if (c.eatLeftMs > 0) survivors.push(c)
          continue
        }
        c.leftMs -= dt
        if (c.leftMs <= 0) {
          rt.combo = 0
          applyRest(applyLeave(restRef.current).state)
          saveNow()
          flash(t('rest.msg.left'))
          beep(false)
          continue
        }
        survivors.push(c)
      }
      rt.customers = survivors
      if (rt.carry && now > rt.carry.until) rt.carry = null
      // توليد زبائن جدد (لا جديد في آخر ٨ ثوانٍ)
      rt.nextSpawnMs -= dt
      if (rt.nextSpawnMs <= 0) {
        if (rt.shiftLeftMs > 8000) spawnCustomer()
        const elapsed = SHIFT_MS - rt.shiftLeftMs
        const base = Math.max(2600, 6200 - elapsed * 0.008)
        rt.nextSpawnMs = base + Math.random() * 1800
      }
      setTickN((n) => n + 1)
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [applyRest, beep, finishShift, flash, saveNow, spawnCustomer, t])

  const startShift = useCallback(() => {
    const s = restRef.current
    runtime.current = {
      customers: [],
      stations: Array.from({ length: stationSlots(s) }, () => null),
      ready: [],
      combo: 0,
      shiftLeftMs: SHIFT_MS,
      nextSpawnMs: 3800,
      carry: null,
    }
    shiftStats.current = { served: 0, earned: 0, tips: 0 }
    setShopOpen(false)
    setHelpOpen(false)
    setPhase('playing')
    spawnCustomer()
    beep(true, 660)
    setTickN((n) => n + 1)
  }, [beep, spawnCustomer])

  const startCooking = useCallback(
    (dish) => {
      const rt = runtime.current
      const s = restRef.current
      if (phaseRef.current !== 'playing' || pausedRef.current) return
      if (!isUnlocked(s, dish)) return
      const slots = stationSlots(s)
      while (rt.stations.length < slots) rt.stations.push(null)
      const idx = rt.stations.findIndex((st) => !st)
      if (idx < 0) {
        flash(t('rest.msg.noStation'))
        beep(false)
        return
      }
      const totalMs = cookSecondsFor(s, dish) * 1000
      rt.stations[idx] = { dish, totalMs, leftMs: totalMs }
      beep(true, 540)
      setTickN((n) => n + 1)
    },
    [beep, flash, t],
  )

  const serveCustomer = useCallback(
    (customer) => {
      const rt = runtime.current
      if (phaseRef.current !== 'playing' || pausedRef.current || customer.eating) return
      const idx = rt.ready.findIndex((r) => r.dish === customer.dish)
      if (idx < 0) {
        rt.combo = 0
        flash(t('rest.msg.noDish'))
        beep(false)
        setTickN((n) => n + 1)
        return
      }
      rt.ready.splice(idx, 1)
      const newCombo = rt.combo + 1
      rt.combo = newCombo
      const ratio = customer.totalMs > 0 ? customer.leftMs / customer.totalMs : 0
      const res = applyServe(restRef.current, customer.dish, ratio, newCombo)
      if (!res.ok) return
      let next = res.state
      const ach = checkAchievements(next)
      next = ach.state
      applyRest(next)
      saveNow()
      shiftStats.current.served += 1
      shiftStats.current.earned += res.reward.total
      shiftStats.current.tips += res.reward.tip
      customer.eating = true
      customer.eatLeftMs = 1600
      rt.carry = { dish: customer.dish, table: customer.table, until: Date.now() + 1500 }
      beep(true, res.reward.tip > 0 ? 1040 : 820)
      flash(
        ach.gained.length
          ? t('rest.msg.achievement', { name: t('rest.ach.' + ach.gained[0]) })
          : t('rest.msg.served', { gold: res.reward.total, tip: res.reward.tip }),
      )
      setTickN((n) => n + 1)
    },
    [applyRest, beep, flash, saveNow, t],
  )

  const buy = useCallback(
    (key) => {
      const res = buyUpgrade(restRef.current, key)
      if (!res.ok) {
        flash(t('rest.msg.' + res.code, { cost: res.cost ?? '' }))
        beep(false)
        return
      }
      applyRest(res.state)
      saveNow()
      // محطات جديدة تظهر فورًا بالوردية الحالية
      const rt = runtime.current
      while (rt.stations.length < stationSlots(res.state)) rt.stations.push(null)
      flash(t('rest.msg.bought'))
      beep(true, 700)
      setTickN((n) => n + 1)
    },
    [applyRest, beep, flash, saveNow, t],
  )

  const level = levelInfo(rest.xp)
  const rt = runtime.current
  const readyDishes = new Set(rt.ready.map((r) => r.dish))
  const freeStations = Math.max(0, stationSlots(rest) - rt.stations.filter(Boolean).length)
  const shiftRatio = Math.max(0, rt.shiftLeftMs / SHIFT_MS)

  return (
    <div className="fixed inset-0 bg-[#f7c873]">
      <GameCanvas3D
        setup={createRestaurant3D}
        onReady={(game) => {
          gameRef.current = game
          setReady(true)
        }}
      >
        {/* ── الشريط العلوي ── */}
        <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start gap-2 p-3 pt-[calc(env(safe-area-inset-top,0px)+0.6rem)]">
          <Link
            to="/"
            className="pointer-events-auto flex items-center gap-1 rounded-xl border border-white/15 bg-black/55 px-2.5 py-2 text-[12px] font-bold text-white backdrop-blur"
          >
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            {t('rest.hud.back')}
          </Link>
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
            <span className="flex items-center gap-1 rounded-xl border border-amber-300/30 bg-black/55 px-2.5 py-1.5 text-[12px] font-bold text-amber-200 backdrop-blur">
              <Coins className="h-3.5 w-3.5" />
              {rest.money}
            </span>
            <span className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-black/55 px-2.5 py-1.5 text-[12px] font-bold text-white backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-rose-300" />
              {t('rest.hud.level', { n: level.level })}
              <span className="h-1.5 w-14 overflow-hidden rounded-full bg-white/15">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-rose-400 to-amber-300"
                  style={{ width: `${Math.round(level.progress * 100)}%` }}
                />
              </span>
            </span>
            <span className="flex items-center gap-1 rounded-xl border border-white/15 bg-black/55 px-2.5 py-1.5 text-[12px] font-bold text-white backdrop-blur">
              <Timer className="h-3.5 w-3.5 text-sky-300" />
              {clock(rt.shiftLeftMs)}
            </span>
            {rt.combo >= 2 && (
              <span className="flex animate-pulse items-center gap-1 rounded-xl border border-orange-300/40 bg-orange-500/40 px-2.5 py-1.5 text-[12px] font-black text-orange-100 backdrop-blur">
                <Flame className="h-3.5 w-3.5" />×{rt.combo}
              </span>
            )}
          </div>
          <div className="pointer-events-auto flex gap-1.5">
            <button
              type="button"
              onClick={() => setShopOpen(true)}
              className="flex items-center gap-1 rounded-xl border border-emerald-300/40 bg-emerald-500/50 px-2.5 py-2 text-[12px] font-bold text-white backdrop-blur"
            >
              <Store className="h-4 w-4" />
              <span className="hidden sm:inline">{t('rest.hud.upgrades')}</span>
            </button>
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="rounded-xl border border-white/15 bg-black/55 px-2.5 py-2 text-[13px] font-black text-white backdrop-blur"
              aria-label={t('rest.hud.help')}
            >
              ?
            </button>
          </div>
        </header>

        {/* ── شريط شريط الوقت ── */}
        <div className="pointer-events-none absolute inset-x-3 top-[64px] z-10 h-1 overflow-hidden rounded-full bg-black/25">
          <div className="h-full bg-gradient-to-r from-amber-300 to-orange-400" style={{ width: `${Math.round(shiftRatio * 100)}%` }} />
        </div>

        {/* ── الزبائن وطلباتهم ── */}
        {phase === 'playing' && (
          <div className="absolute inset-x-0 top-[76px] z-10 flex flex-wrap justify-center gap-2 px-2">
            {rt.customers.map((c) => {
              const ratio = c.totalMs > 0 ? Math.max(0, c.leftMs / c.totalMs) : 0
              const readyHit = !c.eating && readyDishes.has(c.dish)
              const barColor = ratio > 0.5 ? 'bg-emerald-400' : ratio > 0.25 ? 'bg-amber-400' : 'bg-red-500'
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => serveCustomer(c)}
                  className={`pointer-events-auto w-[86px] rounded-2xl border bg-black/60 px-2 py-1.5 text-center backdrop-blur transition active:scale-95 ${
                    readyHit ? 'border-amber-300 shadow-[0_0_18px_rgba(251,191,36,.55)]' : 'border-white/15'
                  } ${c.eating ? 'opacity-70' : ''}`}
                >
                  <div className="flex items-center justify-center gap-1 text-lg leading-none">
                    <span>{CUSTOMER_EMOJI[c.model] || '🧑'}</span>
                    <span className="text-2xl">{DISHES[c.dish].emoji}</span>
                  </div>
                  <div className="mt-1 text-[10px] font-bold text-white/85">{t('dish.' + c.dish)}</div>
                  {c.eating ? (
                    <div className="mt-0.5 text-[10px] font-bold text-emerald-300">😋 {t('rest.customer.eating')}</div>
                  ) : (
                    <>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/15">
                        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${Math.round(ratio * 100)}%` }} />
                      </div>
                      <div className="mt-0.5 text-[10px] leading-none" aria-hidden>
                        {'❤️'.repeat(Math.max(0, Math.ceil(ratio * 3)))}
                        {'🖤'.repeat(Math.max(0, 3 - Math.ceil(ratio * 3)))}
                      </div>
                    </>
                  )}
                </button>
              )
            })}
          </div>
        )}

        {/* ── التوست ── */}
        {toast && (
          <div className="pointer-events-none absolute inset-x-0 top-[150px] z-30 flex justify-center px-4">
            <div className="rounded-full border border-amber-300/40 bg-black/70 px-4 py-1.5 text-center text-[12px] font-bold text-amber-100 backdrop-blur">
              {toast}
            </div>
          </div>
        )}

        {/* ── محطات الطبخ (يمين فيزيائيًا في اتجاهي RTL/LTR) ── */}
        {phase === 'playing' && (
          <div dir="ltr" className="absolute inset-x-0 bottom-0 z-20 flex justify-end p-2.5 pb-[calc(env(safe-area-inset-bottom,0px)+0.6rem)]">
            <div className="pointer-events-auto w-[min(340px,92vw)] rounded-3xl border border-white/15 bg-black/60 p-2 backdrop-blur">
              {/* المحطات */}
              <div className="mb-1.5 flex gap-1.5">
                {Array.from({ length: stationSlots(rest) }, (_, i) => {
                  const st = rt.stations[i]
                  const pct = st ? Math.round((1 - st.leftMs / Math.max(1, st.totalMs)) * 100) : 0
                  return (
                    <div key={i} className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                      {st && <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-300" style={{ width: `${pct}%` }} />}
                    </div>
                  )
                })}
              </div>
              {/* الأطباق الجاهزة على الصينية */}
              {rt.ready.length > 0 && (
                <div className="mb-1.5 flex flex-wrap gap-1">
                  {rt.ready.map((r) => (
                    <span key={r.id} className="rounded-full border border-amber-300/50 bg-amber-400/25 px-2 py-0.5 text-[12px] font-bold text-amber-100">
                      {DISHES[r.dish].emoji} {t('dish.' + r.dish)}
                    </span>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-4 gap-1.5">
                {DISH_KEYS.map((key) => {
                  const dish = DISHES[key]
                  const locked = !isUnlocked(rest, key)
                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={locked || freeStations <= 0}
                      onClick={() => startCooking(key)}
                      className={`relative rounded-2xl border px-1 py-1.5 text-center transition active:scale-95 ${
                        locked
                          ? 'border-white/10 bg-white/5 opacity-50'
                          : freeStations > 0
                            ? 'border-amber-300/40 bg-amber-400/20 hover:bg-amber-400/35'
                            : 'border-white/10 bg-white/10 opacity-60'
                      }`}
                    >
                      <div className="text-xl leading-none">{dish.emoji}</div>
                      <div className="mt-0.5 truncate text-[10px] font-bold text-white">{t('dish.' + key)}</div>
                      <div className="text-[9px] text-white/60">
                        {cookSecondsFor(rest, key)}ث · {dish.price}🪙
                      </div>
                      {locked && (
                        <span className="absolute inset-0 grid place-items-center rounded-2xl bg-black/45 text-white">
                          <Lock className="h-4 w-4" />
                          <span className="text-[9px] font-bold">{level.level < dish.level ? dish.level : ''}</span>
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── القائمة الرئيسية ── */}
        {phase === 'menu' && (
          <div className="pointer-events-auto absolute inset-0 z-30 grid place-items-center bg-black/45 p-4 backdrop-blur-[2px]">
            <div className="w-full max-w-sm rounded-3xl border border-amber-300/30 bg-[#1d130b]/90 p-5 text-center shadow-2xl">
              <div className="text-5xl">🍽️</div>
              <h1 className="mt-2 font-display text-2xl text-amber-200">{restTitle}</h1>
              <p className="mt-1 text-[13px] leading-relaxed text-white/70">{t('game.restaurant.sub')}</p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-white/5 px-2 py-2">
                  <Coins className="mx-auto h-4 w-4 text-amber-300" />
                  <div className="mt-1 text-sm font-black text-white">{rest.money}</div>
                  <div className="text-[10px] text-white/50">{t('rest.hud.level', { n: level.level })}</div>
                </div>
                <div className="rounded-2xl bg-white/5 px-2 py-2">
                  <Trophy className="mx-auto h-4 w-4 text-amber-300" />
                  <div className="mt-1 text-sm font-black text-white">{best}</div>
                  <div className="text-[10px] text-white/50">{t('rest.menu.best')}</div>
                </div>
                <div className="rounded-2xl bg-white/5 px-2 py-2">
                  <UtensilsCrossed className="mx-auto h-4 w-4 text-amber-300" />
                  <div className="mt-1 text-sm font-black text-white">{rest.stats.served}</div>
                  <div className="text-[10px] text-white/50">{t('rest.menu.served')}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={startShift}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-amber-400 to-orange-500 px-4 py-3 font-display text-lg font-black text-[#20160a] shadow-lg transition hover:brightness-110 active:scale-[0.98]"
              >
                <Play className="h-5 w-5" />
                {t('rest.menu.start')}
              </button>
              <button
                type="button"
                onClick={() => setShopOpen(true)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-bold text-white"
              >
                <Store className="h-4 w-4 text-emerald-300" />
                {t('rest.hud.upgrades')}
              </button>
              <p className="mt-3 text-[11px] leading-relaxed text-white/45">{t('rest.menu.how')}</p>
            </div>
          </div>
        )}

        {/* ── نهاية الوردية ── */}
        {phase === 'over' && (
          <div className="pointer-events-auto absolute inset-0 z-30 grid place-items-center bg-black/50 p-4 backdrop-blur-[2px]">
            <div className="w-full max-w-sm rounded-3xl border border-amber-300/30 bg-[#1d130b]/90 p-5 text-center shadow-2xl">
              <Trophy className="mx-auto h-9 w-9 text-amber-300" />
              <h2 className="mt-1 font-display text-xl text-amber-200">{t('rest.over.title')}</h2>
              <div className="mt-2 text-4xl font-black text-white">{finalScore}</div>
              <div className="text-[11px] text-white/50">{t('rest.over.score')}</div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-[12px]">
                <div className="rounded-2xl bg-white/5 px-2 py-2">
                  <div className="font-black text-white">{shiftStats.current.served}</div>
                  <div className="text-[10px] text-white/50">{t('rest.menu.served')}</div>
                </div>
                <div className="rounded-2xl bg-white/5 px-2 py-2">
                  <div className="font-black text-white">{shiftStats.current.earned}🪙</div>
                  <div className="text-[10px] text-white/50">{t('rest.over.earned')}</div>
                </div>
                <div className="rounded-2xl bg-white/5 px-2 py-2">
                  <div className="font-black text-white">{shiftStats.current.tips}🪙</div>
                  <div className="text-[10px] text-white/50">{t('rest.over.tips')}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={startShift}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-amber-400 to-orange-500 px-4 py-3 font-display text-lg font-black text-[#20160a] shadow-lg transition hover:brightness-110 active:scale-[0.98]"
              >
                <RotateCcw className="h-5 w-5" />
                {t('rest.over.again')}
              </button>
              <Link
                to="/"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-bold text-white"
              >
                {t('rest.hud.back')}
              </Link>
            </div>
          </div>
        )}

        {/* ── نافذة الترقيات ── */}
        {shopOpen && (
          <div className="pointer-events-auto absolute inset-0 z-40 grid place-items-end bg-black/55 p-3 backdrop-blur-[2px] sm:place-items-center">
            <div className="max-h-[86vh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/15 bg-[#14100c]/95 p-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 font-display text-lg text-amber-200">
                  <Store className="h-5 w-5 text-emerald-300" />
                  {t('rest.shop.title')}
                </h2>
                <span className="flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-1 text-[12px] font-black text-amber-200">
                  <Coins className="h-3.5 w-3.5" />
                  {rest.money}
                </span>
                <button type="button" onClick={() => setShopOpen(false)} className="rounded-full bg-white/10 p-1.5 text-white" aria-label="close">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 space-y-2">
                {UPGRADE_KEYS.map((key) => {
                  const owned = key !== 'table' && hasUpgrade(rest, key)
                  const maxed = key === 'table' && tableCount(rest) >= MAX_TABLES
                  const cost = upgradeCost(rest, key)
                  const afford = rest.money >= cost
                  return (
                    <div key={key} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5">
                      <ChefHat className="h-5 w-5 shrink-0 text-amber-300" />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-white">
                          {t('rest.upg.' + key)}
                          {key === 'table' && <span className="text-white/50"> ({tableCount(rest)}/{MAX_TABLES})</span>}
                        </div>
                        <div className="truncate text-[11px] text-white/55">{t('rest.upg.' + key + 'Desc')}</div>
                      </div>
                      {owned || maxed ? (
                        <span className="rounded-xl bg-emerald-500/25 px-3 py-1.5 text-[12px] font-black text-emerald-200">
                          {t('rest.shop.owned')}
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={!afford}
                          onClick={() => buy(key)}
                          className={`rounded-xl px-3 py-1.5 text-[12px] font-black ${
                            afford ? 'bg-amber-400 text-[#20160a]' : 'bg-white/10 text-white/40'
                          }`}
                        >
                          {cost} 🪙
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── نافذة المساعدة ── */}
        {helpOpen && (
          <div className="pointer-events-auto absolute inset-0 z-40 grid place-items-center bg-black/55 p-4 backdrop-blur-[2px]">
            <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-[#14100c]/95 p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg text-amber-200">{t('rest.help.title')}</h2>
                <button type="button" onClick={() => setHelpOpen(false)} className="rounded-full bg-white/10 p-1.5 text-white" aria-label="close">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ol className="mt-3 list-decimal space-y-2 ps-5 text-[13px] leading-relaxed text-white/75">
                <li>{t('rest.help.step1')}</li>
                <li>{t('rest.help.step2')}</li>
                <li>{t('rest.help.step3')}</li>
                <li>{t('rest.help.step4')}</li>
              </ol>
            </div>
          </div>
        )}

        {!ready && (
          <div className="pointer-events-none absolute inset-0 z-10 grid place-items-end p-6">
            <div className="flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-[12px] font-bold text-white backdrop-blur">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/25 border-t-amber-300" />
              {t('rest.loading')}
            </div>
          </div>
        )}
      </GameCanvas3D>
    </div>
  )
}
