import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Coins,
  Droplets,
  Sprout,
  Scissors,
  ShoppingBasket,
  Sun,
  CloudRain,
  Moon,
  Trophy,
  X,
  Check,
  Loader2,
} from 'lucide-react'
import GameCanvas3D from '../components/GameCanvas3D'
import GameTouchPad from '../components/GameTouchPad'
import { createFarm3D } from '../game/farm3d'
import {
  CROPS,
  CROP_KEYS,
  applyTool,
  buySeed,
  cropStage,
  endDay,
  freshFarm,
  FARM_SIZE,
} from '../game/farmLogic'
import { db } from '../lib/db'
import { useI18n } from '../i18n'
import { gameTitleIn } from '../site'
import { submitScore, ensurePlayerName } from '../hooks/useLeaderboard'
import { usePageMeta } from '../hooks/usePageMeta'

const TOOLS = [
  { id: 'plant', icon: Sprout, tone: 'emerald' },
  { id: 'water', icon: Droplets, tone: 'sky' },
  { id: 'harvest', icon: Scissors, tone: 'amber' },
]

const TONE = {
  emerald: 'border-emerald-300/60 bg-emerald-500/25 text-emerald-100',
  sky: 'border-sky-300/60 bg-sky-500/25 text-sky-100',
  amber: 'border-amber-300/60 bg-amber-500/25 text-amber-100',
}

export default function GameFarm() {
  const { t, lang } = useI18n()
  const farmTitle = gameTitleIn('farm', lang)
  const [farm, setFarm] = useState(freshFarm)
  const [tool, setTool] = useState('plant')
  const [crop, setCrop] = useState('radish')
  const [shop, setShop] = useState(false)
  const [toast, setToast] = useState('')
  const [ready, setReady] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [selected, setSelected] = useState(-1)
  const [padInput, setPadInput] = useState(null)
  usePageMeta({
    title: `${farmTitle} | King Game`,
    description: t('game.farm.sub'),
    full: true,
  })
  const farmRef = useRef(farm)
  const gameRef = useRef(null)
  const saveTimer = useRef(null)
  const toastTimer = useRef(null)
  const bestRef = useRef(0)

  /* أفضل نتيجة مزرعة مسجّلة — حتى لا يتكرر إرسال نفس النقاط كل يوم */
  useEffect(() => {
    db.get('scores', 'farm')
      .then((row) => {
        bestRef.current = row ? Number(row.best) || 0 : 0
      })
      .catch(() => {})
  }, [])
  /* تحميل المزرعة المحفوظة */
  useEffect(() => {
    let alive = true
    db.get('farm', 'main')
      .then((row) => {
        if (!alive) return
        if (row && Array.isArray(row.tiles) && row.tiles.length === FARM_SIZE) {
          const next = {
            day: Number(row.day) || 1,
            money: Number(row.money) || 0,
            weather: row.weather === 'rain' ? 'rain' : 'sun',
            seeds: { ...freshFarm().seeds, ...(row.seeds || {}) },
            tiles: row.tiles,
            totalHarvested: Number(row.totalHarvested) || 0,
          }
          farmRef.current = next
          setFarm(next)
        }
        setLoaded(true)
      })
      .catch(() => setLoaded(true))
    return () => {
      alive = false
    }
  }, [])

  /* حفظ تلقائي */
  useEffect(() => {
    if (!loaded) return
    window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      db.upsert('farm', farmRef.current, 'main').catch(() => {})
    }, 700)
    return () => window.clearTimeout(saveTimer.current)
  }, [farm, loaded])

  /* دفع الحالة إلى المشهد */
  useEffect(() => {
    gameRef.current?.setFarm(farm)
  }, [farm, ready])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  // لو تعذّر تشغيل 3D يظهر سبب المشكلة بدل شاشة تحميل أبدية
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 8000)
    return () => window.clearTimeout(timer)
  }, [])

  const flash = useCallback((msg) => {
    if (!msg) return
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 1700)
  }, [])

  const msgText = useCallback(
    (res) => {
      if (!res || !res.code) return ''
      return t('farm.msg.' + res.code, {
        crop: res.crop ? t('crop.' + res.crop) : '',
        gold: res.gold,
        n: res.days,
      })
    },
    [t],
  )

  const commit = useCallback(
    (res) => {
      if (!res) return
      if (res.farm) {
        farmRef.current = res.farm
        setFarm(res.farm)
      }
      flash(msgText(res))
    },
    [flash, msgText],
  )
  const selectTool = useCallback(
    (id) => {
      setTool(id)
      const idx = gameRef.current ? gameRef.current.getSelected() : selected
      if (idx < 0) {
        flash(t('farm.hint.noTile'))
        return
      }
      commit(applyTool(farmRef.current, idx, id, crop))
    },
    [commit, crop, flash, selected, t],
  )

  const tile = selected >= 0 ? farm.tiles[selected] : null
  const stage = tile ? cropStage(tile) : null
  const WeatherIcon = farm.weather === 'rain' ? CloudRain : Sun

  /**
   * نقاط المزرعة: المحصول × ٢٠ + الأيام × ٥.
   * نفس الرقم يظهر في الشريط ويُرسل إلى لوحة الصدارة عند نهاية اليوم،
   * ولا يُرسل إلا عند تحقيق أفضل نتيجة — فلا تتكدّس صفوف مكررة.
   */
  const farmPoints = (f) =>
    Math.round((Number(f && f.totalHarvested) || 0) * 20 + (Number(f && f.day) || 1) * 5)

  const finishDay = () => {
    const res = endDay(farmRef.current)
    commit(res)
    const next = res && res.farm ? res.farm : farmRef.current
    const pts = farmPoints(next)
    if (pts > bestRef.current) {
      bestRef.current = pts
      db.upsert('scores', { best: pts, game: 'farm' }, 'farm').catch(() => {})
      ensurePlayerName()
      submitScore('farm', pts)
      flash(t('farm.points.newBest', { n: pts }))
    } else {
      flash(t('farm.points.same', { n: pts }))
    }
  }

  const myPoints = farmPoints(farm)

  const hint = !tile
    ? t('farm.hint.noTile')
    : stage?.ready
      ? t('farm.hint.ready', { crop: tile.crop ? t('crop.' + tile.crop) : '' })
      : tile.type === 'planted'
        ? t('farm.hint.growing', {
            crop: tile.crop ? t('crop.' + tile.crop) : '',
            growth: tile.growth,
            days: CROPS[tile.crop]?.days ?? 0,
            water: tile.watered ? t('farm.hint.watered') : t('farm.hint.needsWater'),
          })
        : t('farm.hint.empty')

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#0c1410]">
      <GameCanvas3D
        setup={createFarm3D}
        onReady={(game) => {
          gameRef.current = game
          setPadInput(game.input || null)
          game.setFarm(farmRef.current)
          game.onSelect((idx) => setSelected(idx))
          setReady(true)
        }}
      />

      {/* عصا التحكّم — تُرسم دائماً على أجهزة اللمس، أسفل اليسار بعيداً عن الشارة */}
      <GameTouchPad input={padInput} joystick />

      {/* الشريط العلوي */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 px-3 pt-[calc(env(safe-area-inset-top,0px)_+_0.5rem)]">
        <div className="pointer-events-auto mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#0a110d]/85 px-2.5 py-2 backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <Link
              to="/"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.12] bg-white/5 text-white/80"
              aria-label={t('farm.back')}
            >
              <ArrowRight className="h-4 w-4 ltr:rotate-180" />
            </Link>
            <div className="min-w-0 text-center">
              <div className="font-display text-[15px] leading-tight text-lime-200">{t('farm.title')}</div>
              <div className="text-[9px] text-white/35">{t('farm.sub')}</div>
            </div>
            <div className="flex shrink-0 gap-1.5">
              <button
                onClick={() => finishDay()}
                className="pad-btn flex h-9 items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2 text-[11px] text-white/80"
              >
                <Moon className="h-3.5 w-3.5" />
                {t('farm.endDay')}
              </button>
              <button
                onClick={() => setShop(true)}
                className="pad-btn grid h-9 w-9 place-items-center rounded-xl border border-amber-300/40 bg-amber-400/15 text-amber-200"
                aria-label={t('farm.shop')}
              >
                <ShoppingBasket className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="flex items-center gap-1 rounded-lg border border-amber-300/25 bg-amber-400/10 px-2 py-0.5 text-amber-200">
              <Coins className="h-3 w-3" />
              {farm.money}
            </span>
            <span className="flex items-center gap-1 rounded-lg border border-white/[0.12] bg-white/5 px-2 py-0.5 text-white/60">
              <Moon className="h-3 w-3" />
              {t('farm.day', { n: farm.day })}
            </span>
            <span className="flex items-center gap-1 rounded-lg border border-white/[0.12] bg-white/5 px-2 py-0.5 text-white/60">
              <WeatherIcon className="h-3 w-3" />
              {farm.weather === 'rain' ? t('farm.weather.rain') : t('farm.weather.sun')}
            </span>
            <span className="flex items-center gap-1 rounded-lg border border-white/[0.12] bg-white/5 px-2 py-0.5 text-white/60">
              <Scissors className="h-3 w-3" />
              {farm.totalHarvested}
            </span>
            <span className="flex items-center gap-1 rounded-lg border border-amber-300/30 bg-amber-400/10 px-2 py-0.5 text-amber-200">
              <Trophy className="h-3 w-3" />
              {t('farm.points.chip', { n: myPoints })}
            </span>          </div>

          <div className="mt-1.5 flex gap-1.5">
            {CROP_KEYS.map((key) => {
              const conf = CROPS[key]
              const active = crop === key
              return (
                <button
                  key={key}
                  onClick={() => {
                    setCrop(key)
                    setTool('plant')
                  }}
                  className={`flex flex-1 items-center justify-center gap-1 rounded-lg border px-1 py-1 text-[11px] transition ${
                    active
                      ? 'border-amber-300/70 bg-amber-400/20 text-amber-100'
                      : 'border-white/10 bg-white/5 text-white/55'
                  }`}
                >
                  <span>{conf.emoji}</span>
                  <span className="truncate">{t('crop.' + key)}</span>
                  <span className="rounded bg-black/40 px-1 text-[10px]">{farm.seeds[key] || 0}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-1.5 truncate rounded-lg bg-black/35 px-2 py-1 text-center text-[10px] text-white/55">
            {hint}
          </div>
          <div className="mt-1 text-[9px] leading-relaxed text-white/30">{t('farm.points.note')}</div>
        </div>
      </header>

      {/* أدوات على يمين الشاشة */}
      <div className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)_+_150px)] end-3 z-20 flex flex-col gap-2">
        {TOOLS.map(({ id, icon: Icon, tone }) => {
          const active = tool === id
          return (
            <button
              key={id}
              onClick={() => selectTool(id)}
              className={`pad-btn flex h-14 w-14 flex-col items-center justify-center gap-0.5 rounded-2xl border backdrop-blur-md transition ${
                active ? TONE[tone] : 'border-white/15 bg-black/45 text-white/70'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[9px] font-bold">{t('farm.tool.' + id)}</span>
            </button>
          )
        })}
      </div>

      {toast && (
        <div className="pointer-events-none fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom,0px)_+_170px)] z-30 mx-auto max-w-xs rounded-xl border border-lime-300/25 bg-[#0a110d]/95 px-3 py-2 text-center text-[12px] text-lime-100 shadow-xl">
          {toast}
        </div>
      )}

      {/* الدكان */}
      {shop && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm md:items-center"
          style={{ height: 'var(--visual-height, 100dvh)' }}
          onClick={() => setShop(false)}
        >
          <div
            className="panel max-h-[80vh] w-full max-w-md overflow-y-auto rounded-3xl p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg text-white/95">{t('farm.shop.title')}</h3>
              <button onClick={() => setShop(false)} className="text-white/50" aria-label={t('farm.close')}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mb-3 flex items-center gap-1.5 rounded-xl border border-amber-300/25 bg-amber-400/10 px-3 py-2 text-[12px] text-amber-200">
              <Coins className="h-4 w-4" />
              {t('farm.shop.balance', { n: farm.money })}
            </div>
            <div className="space-y-2">
              {CROP_KEYS.map((key) => {
                const conf = CROPS[key]
                return (
                  <div
                    key={key}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/25 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{conf.emoji}</span>
                      <div>
                        <div className="text-[13px] text-white/85">{t('crop.' + key)}</div>
                        <div className="text-[10px] text-white/40">
                          {t('farm.shop.seedLine', { cost: conf.cost, sell: conf.sell, days: conf.days })}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => commit(buySeed(farmRef.current, key))}
                      disabled={farm.money < conf.cost}
                      className="pad-btn rounded-xl bg-amber-400/20 px-3 py-1.5 text-[12px] font-bold text-amber-200 disabled:opacity-35"
                    >
                      {t('farm.shop.buy')}
                    </button>
                  </div>
                )
              })}
            </div>
            <button
              onClick={() => setShop(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-white/10 py-3 text-sm text-white/80"
            >
              <Check className="h-4 w-4" />
              {t('farm.shop.done')}
            </button>
          </div>
        </div>
      )}

      {!ready && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-[#0c1410]">
          <div className="flex flex-col items-center gap-3 text-white/70">
            <Loader2 className="h-7 w-7 animate-spin text-lime-300" />
            <div className="font-display text-lg text-lime-200">{t('farm.loading.title')}</div>
            <div className="text-[11px] text-white/40">{t('farm.loading.sub')}</div>
          </div>
        </div>
      )}
    </div>
  )
}
