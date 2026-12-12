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
  Timer,
  Star,
  Heart,
  Package,
  Store,
  Map,
  ScrollText,
  Award,
  Lock,
  Menu,
  Play,
  BookOpen,
  Settings,
  Home,
} from 'lucide-react'
import GameCanvas3D from '../components/GameCanvas3D'
import GameTouchPad from '../components/GameTouchPad'
import { createFarm3D } from '../game/farm3d'
import { sfx } from '../lib/game3d'
import {
  ACHIEVEMENTS,
  ANIMALS,
  ANIMAL_KEYS,
  BUILDINGS,
  BUILDING_KEYS,
  CROPS,
  CROP_KEYS,
  LAND_STEPS,
  MAX_ROWS,
  QUESTS,
  applyTool,
  buyAnimal,
  buyBuilding,
  buyLand,
  buySeed,
  canEndDay,
  catchUp,
  claimQuest,
  cropStage,
  dayPrice,
  dayProgress,
  dayRemainingMs,
  deliverContract,
  endDay,
  farmScore,
  feedAnimals,
  freshFarm,
  levelInfo,
  migrateFarm,
  nextLand,
  questValue,
  scoreMeta,
  seasonOf,
  sellAll,
  sellCrop,
  storeCap,
  storeCount,
} from '../game/farmLogic'
import { db } from '../lib/db'
import { useI18n } from '../i18n'
import { gameTitleIn } from '../site'
import { submitScore } from '../hooks/useLeaderboard'
import { usePageMeta } from '../hooks/usePageMeta'
import useBadgeClearance from '../hooks/useBadgeClearance'

const TOOLS = [
  { id: 'plant', icon: Sprout, tone: 'emerald', key: '1' },
  { id: 'water', icon: Droplets, tone: 'sky', key: '2' },
  { id: 'harvest', icon: Scissors, tone: 'amber', key: '3' },
]

const TONE = {
  emerald: 'border-emerald-300/60 bg-emerald-500/25 text-emerald-100',
  sky: 'border-sky-300/60 bg-sky-500/25 text-sky-100',
  amber: 'border-amber-300/60 bg-amber-500/25 text-amber-100',
}

const SHOP_TABS = [
  { id: 'seeds', icon: Sprout },
  { id: 'sell', icon: Store },
  { id: 'animals', icon: Heart },
  { id: 'builds', icon: Package },
  { id: 'land', icon: Map },
]

const ONBOARD_KEY = 'king:farm:onboard'
const SETTINGS_KEY = 'king:farm:settings'
const BACKUP_KEY = 'king:farm:save'

const DEFAULT_SETTINGS = { controls: 'joystick', look: 1, sound: true, hints: true }
const CONTROL_MODES = ['joystick', 'buttons', 'keys']

function readSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null')
    if (!raw || typeof raw !== 'object') return { ...DEFAULT_SETTINGS }
    return {
      controls: CONTROL_MODES.includes(raw.controls) ? raw.controls : DEFAULT_SETTINGS.controls,
      look: Number.isFinite(Number(raw.look)) ? Math.min(2, Math.max(0.5, Number(raw.look))) : DEFAULT_SETTINGS.look,
      sound: raw.sound !== false,
      hints: raw.hints !== false,
    }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

/** نسخة احتياطية على الجهاز: تعمل بلا خادم وتُنجي الحفظ من فشل الشبكة. */
function readBackup() {
  try {
    const raw = JSON.parse(localStorage.getItem(BACKUP_KEY) || 'null')
    return raw && typeof raw === 'object' ? raw : null
  } catch {
    return null
  }
}

function writeBackup(farm) {
  try {
    localStorage.setItem(BACKUP_KEY, JSON.stringify(farm))
  } catch {
    /* ignore */
  }
}

/** صف في القائمة الرئيسية */
function MenuRow({ icon: Icon, label, onClick, primary }) {
  const cls = primary
    ? 'border-lime-300/50 bg-lime-400/20 text-lime-100'
    : 'border-white/10 bg-white/5 text-white/75'
  return (
    <button onClick={onClick} className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-[12px] ${cls}`}>
      <Icon className="h-4 w-4" />
      {label}
    </button>
  )
}

/** مفتاح تشغيل/إيقاف في الإعدادات */
function ToggleRow({ label, value, onChange }) {
  return (
    <button onClick={onChange} className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
      <span className="text-[12px] text-white/75">{label}</span>
      <span className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${value ? 'bg-lime-400/25 text-lime-200' : 'bg-white/10 text-white/40'}`}>
        {value ? 'ON' : 'OFF'}
      </span>
    </button>
  )
}

/** زر اتجاه بديل للعصا: يكتب في حالة الإدخال المشتركة نفسها */
function DirButton({ input, action, label, aria }) {
  const set = (down) => {
    try {
      input.press(action, down)
    } catch {
      /* ignore */
    }
  }
  return (
    <button
      type="button"
      aria-label={aria}
      onPointerDown={(e) => {
        e.preventDefault()
        e.stopPropagation()
        set(true)
      }}
      onPointerUp={(e) => {
        e.preventDefault()
        set(false)
      }}
      onPointerCancel={() => set(false)}
      onPointerLeave={(e) => {
        if (e.buttons === 0) set(false)
      }}
      onContextMenu={(e) => e.preventDefault()}
      className="pad-btn grid h-11 w-11 place-items-center rounded-xl border border-white/20 bg-black/50 text-lg text-white/75 backdrop-blur-md active:bg-emerald-400/25"
    >
      {label}
    </button>
  )
}

const clock = (ms) => {
  const total = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}

export default function GameFarm() {
  const { t, lang } = useI18n()
  const farmTitle = gameTitleIn('farm', lang)
  const [farm, setFarm] = useState(() => freshFarm())
  const [tool, setTool] = useState('plant')
  const [crop, setCrop] = useState('radish')
  const [selected, setSelected] = useState(-1)
  const [shop, setShop] = useState(false)
  const [tab, setTab] = useState('seeds')
  const [panel, setPanel] = useState(null)
  const [toast, setToast] = useState('')
  const [ready, setReady] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [padInput, setPadInput] = useState(null)
  const [confirmEnd, setConfirmEnd] = useState(false)
  const [onboard, setOnboard] = useState(0)
  const [menu, setMenu] = useState(false)
  const [menuView, setMenuView] = useState('main')
  const [settings, setSettings] = useState(readSettings)
  const [, setTick] = useState(0)

  usePageMeta({ title: `${farmTitle} | King Game`, description: t('game.farm.sub'), full: true })

  const farmRef = useRef(farm)
  const gameRef = useRef(null)
  const saveTimer = useRef(null)
  const toastTimer = useRef(null)
  const bestRef = useRef(0)
  const ending = useRef(false)
  // لحظة فتح أي نافذة: يُجمَّد وقت اليوم هذا القدر عند إغلاقها
  const pausedAt = useRef(0)
  const overlayRef = useRef(false)
  const badgeLift = useBadgeClearance(62)

  const level = levelInfo(farm.xp)
  const points = farmScore(farm)
  const season = seasonOf(farm.day)

  /* أفضل نتيجة مزرعة مسجّلة */
  useEffect(() => {
    db.get('scores', 'farm')
      .then((row) => {
        bestRef.current = row ? Number(row.best) || 0 : 0
      })
      .catch(() => {})
  }, [])

  /* درس أول مرة واحدة */
  useEffect(() => {
    try {
      if (!localStorage.getItem(ONBOARD_KEY)) setOnboard(1)
    } catch {
      /* ignore */
    }
  }, [])

  const flash = useCallback((msg) => {
    if (!msg) return
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2000)
  }, [])

  const apply = useCallback((next) => {
    if (!next) return
    farmRef.current = next
    setFarm(next)
  }, [])

  /* التحميل: ترحيل الحفظ القديم ثم تعويض الأيام الغائبة — مرة واحدة فقط،
     وإلا أعاد تغيير اللغة قراءة الحفظ فوق حالة اللاعب الحالية */
  const tRef = useRef(t)
  useEffect(() => {
    tRef.current = t
  }, [t])

  useEffect(() => {
    let alive = true
    const now = Date.now()
    const local = readBackup()
    db.get('farm', 'main')
      .then((row) => {
        if (!alive) return
        let source = migrateFarm(row, now)
        // نسخة الجهاز أحدث (حفظ فشل سابقًا/لعب بلا خادم) → نأخذها بدل ضياع التقدّم
        if (local) {
          const backup = migrateFarm(local, now)
          if (Number(backup.dayStartedAt) > Number(source.dayStartedAt)) source = backup
        }
        const caught = catchUp(source, now)
        apply(caught.farm)
        setLoaded(true)
        if (caught.days > 0) window.setTimeout(() => flash(tRef.current('farm.msg.offline', { n: caught.days })), 900)
      })
      .catch(() => {
        if (!alive) return
        // فشل الخادم لا يمسح الحفظ: نكمل من النسخة المحلية بدل حالة جديدة
        const caught = catchUp(migrateFarm(local, now), now)
        apply(caught.farm)
        setLoaded(true)
        if (caught.days > 0) window.setTimeout(() => flash(tRef.current('farm.msg.offline', { n: caught.days })), 900)
      })
    return () => {
      alive = false
    }
  }, [apply, flash])

  /* حفظ تلقائي + حفظ فوري عند مغادرة الصفحة */
  const saveNow = useCallback(() => {
    if (!loaded) return
    writeBackup(farmRef.current)
    db.upsert('farm', farmRef.current, 'main').catch(() => {})
  }, [loaded])

  useEffect(() => {
    if (!loaded) return
    window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(saveNow, 700)
    return () => window.clearTimeout(saveTimer.current)
  }, [farm, loaded, saveNow])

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

  /* دفع الحالة إلى المشهد */
  useEffect(() => {
    gameRef.current?.setFarm(farm)
  }, [farm, ready])

  /* الإعدادات: تُحفظ على الجهاز وتُدفع إلى المشهد */
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    } catch {
      /* ignore */
    }
    gameRef.current?.setOptions?.({ look: settings.look, sound: settings.sound })
  }, [settings])

  /* كل نافذة مفتوحة توقف حركة المشهد — وإلا تحرّك المزارع خلفها.
     وقت اليوم يتجمد أيضًا: نفتح النافذة فنسجّل اللحظة، وعند الإغلاق نُزحزح
     بداية اليوم بالقدر نفسه حتى لا ينتهي اليوم واللاعب داخل الدكان. */
  const overlay = menu || shop || panel !== null || confirmEnd || onboard > 0
  useEffect(() => {
    gameRef.current?.setPaused?.(overlay)
    if (overlay && !overlayRef.current) {
      pausedAt.current = Date.now()
    } else if (!overlay && overlayRef.current && pausedAt.current) {
      const shift = Date.now() - pausedAt.current
      pausedAt.current = 0
      if (shift > 0) {
        const cur = farmRef.current
        if (cur && Number.isFinite(Number(cur.dayStartedAt))) {
          apply({ ...cur, dayStartedAt: Number(cur.dayStartedAt) + shift })
        }
      }
    }
    overlayRef.current = overlay
  }, [overlay, apply])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  /* احتياطي: لا شاشة تحميل أبدية */
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 8000)
    return () => window.clearTimeout(timer)
  }, [])

  const msgText = useCallback(
    (res) => {
      if (!res || !res.code) return ''
      return t('farm.msg.' + res.code, {
        crop: res.crop ? t('crop.' + res.crop) : '',
        animal: res.animal ? t('animal.' + res.animal) : '',
        build: res.build ? t('build.' + res.build) : '',
        gold: res.gold ?? '',
        n: res.n ?? '',
      })
    },
    [t],
  )

  /* صوت قصير لكل فعل: نجاح بنغمة، وفشل بنغمة أخفض */
  const playSfx = useCallback(
    (res) => {
      if (!settings.sound) return
      try {
        if (!res || !res.ok) sfx.beep({ freq: 200, dur: 0.08, gain: 0.04, type: 'square' })
        else {
          const freq = { planted: 520, watered: 660, harvested: 880, sold: 760, soldAll: 820, built: 440, contractDone: 980, questDone: 940 }[res.code] || 600
          sfx.beep({ freq, dur: 0.07, gain: 0.05 })
        }
      } catch {
        /* لا صوت */
      }
    },
    [settings.sound],
  )

  const commit = useCallback(
    (res) => {
      if (!res) return
      playSfx(res)
      if (res.farm) apply(res.farm)
      flash(msgText(res))
    },
    [apply, flash, msgText, playSfx],
  )

  /* إنهاء اليوم — يدويًا أو تلقائيًا عند انتهاء الوقت */
  const finishDay = useCallback(
    (auto = false) => {
      if (ending.current) return
      // الإنهاء اليدوي قبل منتصف اليوم ممنوع حتى لو نُقر التأكيد متأخرًا
      if (!auto && !canEndDay(farmRef.current)) return
      ending.current = true
      pausedAt.current = 0
      const res = endDay(farmRef.current, Date.now(), { auto })
      apply(res.farm)
      flash(msgText(res))
      const pts = farmScore(res.farm)
      if (pts > bestRef.current) {
        bestRef.current = pts
        db.upsert('scores', { best: pts, game: 'farm' }, 'farm').catch(() => {})
        submitScore('farm', pts, undefined, scoreMeta(res.farm))
      }
      window.setTimeout(() => {
        ending.current = false
      }, 400)
    },
    [apply, flash, msgText, t],
  )

  /* مؤقّت اليوم: كل ثانية، وإن انتهى الوقت يبدأ يوم جديد تلقائيًا.
     لا ينتهي اليوم أبدًا واللاعب داخل نافذة (الوقت مجمّد أصلًا، وهذا حارس ثانٍ). */
  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((n) => n + 1)
      if (overlayRef.current || pausedAt.current) return
      const progress = dayProgress(farmRef.current)
      if (progress >= 1 && !ending.current) finishDay(true)
    }, 1000)
    return () => window.clearInterval(id)
  }, [finishDay])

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

  /* اختصارات لوحة المفاتيح: 1/2/3 للأدوات وEsc للإغلاق.
     الأسهم يملكها مشهد اللعب (input المشترك) — لا نكرّرها هنا لتجنّب القفز المزدوج. */
  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat) return
      if (e.target && /input|textarea|select/i.test(e.target.tagName || '')) return
      if (e.key === 'Escape') {
        setShop(false)
        setPanel(null)
        setConfirmEnd(false)
        if (menu && menuView !== 'main') setMenuView('main')
        else setMenu(false)
        return
      }
      if (menu || shop || panel || confirmEnd || onboard) return
      if (e.key === '1' || e.key === '2' || e.key === '3') {
        const id = TOOLS[Number(e.key) - 1].id
        selectTool(id)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [confirmEnd, menu, menuView, onboard, panel, selectTool, shop])

  const tile = selected >= 0 ? farm.tiles[selected] : null
  const stage = tile ? cropStage(tile) : null
  const WeatherIcon = farm.weather === 'rain' ? CloudRain : Sun
  const remaining = dayRemainingMs(farm)
  const progress = dayProgress(farm)
  const canEnd = canEndDay(farm)
  const store = farm.store || {}
  const cap = storeCap(farm)
  const used = storeCount(farm)
  const contract = farm.contract

  const hint = !tile
    ? t('farm.hint.noTile')
    : stage?.ready
      ? t('farm.hint.ready', { crop: t('crop.' + tile.crop) })
      : tile.type === 'planted'
        ? t('farm.hint.growing', {
            crop: t('crop.' + tile.crop),
            growth: Math.floor(stage?.growth || 0),
            days: stage?.days ?? 0,
            water: tile.watered ? t('farm.hint.watered') : t('farm.hint.needsWater'),
          })
        : t('farm.hint.empty')

  const cropName = (key) => t('crop.' + key)
  const price = (key) => dayPrice(farm, key)

  const closeOnboard = () => {
    setOnboard(0)
    try {
      localStorage.setItem(ONBOARD_KEY, '1')
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#0c1410]">
      <GameCanvas3D
        setup={createFarm3D}
        onReady={(game) => {
          gameRef.current = game
          setPadInput(game.input || null)
          game.setFarm(farmRef.current)
          game.setOptions?.({ look: settings.look, sound: settings.sound })
          game.onSelect((idx) => setSelected(idx))
          setReady(true)
        }}
      />

      {/* تحكّم اللمس: عصا أو أزرار اتجاهات حسب الإعدادات، ويختفي خلف النوافذ */}
      <GameTouchPad
        input={padInput}
        joystick={settings.controls === 'joystick'}
        active={!menu && !shop && !panel && !confirmEnd && !onboard}
      />
      {settings.controls === 'buttons' && padInput && !menu && !shop && !panel && !confirmEnd && !onboard && (
        <div className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)_+_16px)] left-3 z-20 grid grid-cols-3 gap-1">
          <span />
          <DirButton input={padInput} action="up" label="▲" aria={t('farm.pad.up')} />
          <span />
          <DirButton input={padInput} action="left" label="◀" aria={t('farm.pad.left')} />
          <DirButton input={padInput} action="down" label="▼" aria={t('farm.pad.down')} />
          <DirButton input={padInput} action="right" label="▶" aria={t('farm.pad.right')} />
        </div>
      )}

      {/* الشريط العلوي */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 px-2.5 pt-[calc(env(safe-area-inset-top,0px)_+_0.4rem)]">
        <div className="pointer-events-auto mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#0a110d]/90 px-2 py-1.5 backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <Link
              to="/"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.12] bg-white/5 text-white/80"
              aria-label={t('farm.back')}
            >
              <ArrowRight className="h-4 w-4 ltr:rotate-180" />
            </Link>
            <div className="min-w-0 flex-1 text-center">
              <div className="truncate font-display text-[14px] leading-tight text-lime-200">{t('farm.title')}</div>
              <div className="truncate text-[9px] text-white/35">
                {t('farm.day', { n: farm.day })} · {t('season.' + season)} · {t('farm.level', { n: level.level })}
              </div>
            </div>
            <button
              onClick={() => {
                setMenuView('main')
                setMenu(true)
              }}
              className="pad-btn grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/5 text-white/75"
              aria-label={t('farm.menu.title')}
            >
              <Menu className="h-4 w-4" />
            </button>
            <button
              onClick={() => setShop(true)}
              className="pad-btn grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-amber-300/40 bg-amber-400/15 text-amber-200"
              aria-label={t('farm.shop')}
            >
              <ShoppingBasket className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPanel(panel === 'quests' ? null : 'quests')}
              className={`pad-btn relative grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${
                panel === 'quests' ? 'border-lime-300/60 bg-lime-400/20 text-lime-200' : 'border-white/15 bg-white/5 text-white/70'
              }`}
              aria-label={t('farm.quests.title')}
            >
              <ScrollText className="h-4 w-4" />
              {contract && !contract.done && (
                <span className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full bg-sky-300 ring-1 ring-black/60" />
              )}
            </button>
          </div>

          {/* وقت اليوم */}
          <div className="mt-1 flex items-center gap-1.5">
            <Timer className="h-3 w-3 shrink-0 text-white/40" />
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/50">
              <div
                className={`h-full rounded-full transition-[width] duration-500 ${canEnd ? 'bg-amber-400' : 'bg-lime-400/70'}`}
                style={{ width: `${Math.min(100, progress * 100)}%` }}
              />
            </div>
            <span className="w-9 shrink-0 text-end text-[9px] tabular-nums text-white/45">{clock(remaining)}</span>
            <button
              onClick={() => (canEnd ? setConfirmEnd(true) : flash(t('farm.endDayWait', { t: clock(remaining) })))}
              className={`pad-btn flex h-6 shrink-0 items-center gap-1 rounded-md border px-1.5 text-[9px] ${
                canEnd ? 'border-amber-300/50 bg-amber-400/15 text-amber-200' : 'border-white/10 bg-white/5 text-white/35'
              }`}
            >
              <Moon className="h-3 w-3" />
              {t('farm.endDay')}
            </button>
          </div>

          {/* الموارد + الخبرة في سطر واحد مضغوط */}
          <div className="mt-1 flex flex-nowrap items-center gap-1 text-[9px]">
            <span className="flex shrink-0 items-center gap-0.5 rounded-md border border-amber-300/25 bg-amber-400/10 px-1 py-0.5 text-amber-200">
              <Coins className="h-3 w-3" />{farm.money}
            </span>
            <span className="flex shrink-0 items-center gap-0.5 rounded-md border border-white/[0.12] bg-white/5 px-1 py-0.5 text-white/60">
              <WeatherIcon className="h-3 w-3" />
              {farm.weather === 'rain' ? t('farm.weather.rain') : t('farm.weather.sun')}
            </span>
            <span className="flex shrink-0 items-center gap-0.5 rounded-md border border-white/[0.12] bg-white/5 px-1 py-0.5 text-white/60">
              <Package className="h-3 w-3" />{used}/{cap}
            </span>
            <span className="flex shrink-0 items-center gap-0.5 rounded-md border border-rose-300/25 bg-rose-400/10 px-1 py-0.5 text-rose-200">
              <Star className="h-3 w-3" />{t('farm.streak', { n: farm.streak })}
            </span>
            <span className="flex shrink-0 items-center gap-0.5 rounded-md border border-amber-300/30 bg-amber-400/10 px-1 py-0.5 text-amber-200">
              <Trophy className="h-3 w-3" />{points}
            </span>
            <span className="flex min-w-0 flex-1 items-center gap-1">
              <span className="shrink-0 text-[8px] text-white/35">{t('farm.xp', { a: level.into, b: level.need })}</span>
              <span className="h-1 min-w-6 flex-1 overflow-hidden rounded-full bg-black/50">
                <span className="block h-full rounded-full bg-sky-400/70" style={{ width: `${level.progress * 100}%` }} />
              </span>
            </span>
          </div>

        </div>
      </header>

      {/* تلميح أسفل الشريط العلوي مباشرة فلا يحجز ارتفاعًا داخله */}
      {settings.hints && (
        <div className="pointer-events-none fixed inset-x-2.5 top-[calc(env(safe-area-inset-top,0px)_+_104px)] z-20">
          <div className="mx-auto max-w-3xl truncate rounded-lg bg-black/45 px-2 py-1 text-center text-[10px] text-white/70 backdrop-blur-md">
            {hint}
          </div>
        </div>
      )}

      {/* الأدوات يمينًا دائمًا (فيزيائيًا) فوق شارة المنصة، والبذور فوقها عند الزرع */}
      <div
        dir="ltr"
        className="fixed right-2.5 z-20 flex flex-col items-end gap-1.5"
        style={{ bottom: `calc(env(safe-area-inset-bottom,0px) + ${badgeLift}px)` }}
      >
        {tool === 'plant' && (
          <div className="flex max-w-[230px] gap-1 overflow-x-auto pb-0.5" dir="ltr">
            {CROP_KEYS.map((key) => {
              const conf = CROPS[key]
              const locked = conf.level > level.level
              const active = crop === key
              return (
                <button
                  key={key}
                  onClick={() => {
                    if (locked) {
                      flash(t('farm.msg.locked', { n: conf.level }))
                      return
                    }
                    setCrop(key)
                  }}
                  aria-label={cropName(key)}
                  className={`pad-btn flex shrink-0 items-center gap-1 rounded-lg border px-1.5 py-1 text-[10px] backdrop-blur-md transition ${
                    active
                      ? 'border-amber-300/70 bg-amber-400/25 text-amber-100'
                      : locked
                        ? 'border-white/5 bg-black/45 text-white/25'
                        : 'border-white/15 bg-black/45 text-white/70'
                  }`}
                >
                  <span className={locked ? 'opacity-40' : ''}>{conf.emoji}</span>
                  {locked ? <Lock className="h-2.5 w-2.5" /> : <span className="rounded bg-black/40 px-1 text-[9px] tabular-nums">{farm.seeds[key] || 0}</span>}
                </button>
              )
            })}
          </div>
        )}
        {TOOLS.map(({ id, icon: Icon, tone }) => {
          const active = tool === id
          return (
            <button
              key={id}
              onClick={() => selectTool(id)}
              className={`pad-btn flex flex-col items-center justify-center gap-0.5 rounded-xl border backdrop-blur-md transition ${
                active ? TONE[tone] : 'border-white/15 bg-black/45 text-white/70'
              }`}
              style={{ height: 52, width: 52 }}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[8px] font-bold">{t('farm.tool.' + id)}</span>
            </button>
          )
        })}
        {(farm.animals || []).length > 0 && (
          <button
            onClick={() => commit(feedAnimals(farmRef.current))}
            className="pad-btn flex flex-col items-center justify-center gap-0.5 rounded-xl border border-amber-300/40 bg-black/50 text-amber-200 backdrop-blur-md"
            style={{ height: 44, width: 52 }}
          >
            <Heart className="h-4 w-4" />
            <span className="text-[8px] font-bold">{t('farm.tool.feed')}</span>
          </button>
        )}
      </div>

      {toast && (
        <div className="pointer-events-none fixed inset-x-4 top-[calc(env(safe-area-inset-top,0px)_+_140px)] z-30 mx-auto max-w-xs rounded-xl border border-lime-300/25 bg-[#0a110d]/95 px-3 py-2 text-center text-[12px] text-lime-100 shadow-xl">
          {toast}
        </div>
      )}

      {/* الدكان */}
      {shop && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm md:items-center"
          style={{ height: 'var(--visual-height, 100dvh)' }}
          onClick={() => setShop(false)}
        >
          <div className="panel flex max-h-[84vh] w-full max-w-md flex-col rounded-3xl p-4" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-display text-lg text-white/95">{t('farm.shop.title')}</h3>
              <button onClick={() => setShop(false)} className="text-white/50" aria-label={t('farm.close')}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mb-2 flex items-center justify-between gap-2 rounded-xl border border-amber-300/25 bg-amber-400/10 px-3 py-1.5 text-[12px] text-amber-200">
              <span className="flex items-center gap-1">
                <Coins className="h-4 w-4" />
                {farm.money}
              </span>
              <span className="flex items-center gap-1 text-[10px] text-amber-100/70">
                <Package className="h-3 w-3" />{used}/{cap}
              </span>
            </div>

            <div className="mb-2 flex gap-1 overflow-x-auto">
              {SHOP_TABS.map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1 text-[11px] ${
                    tab === id ? 'border-lime-300/60 bg-lime-400/15 text-lime-200' : 'border-white/10 bg-white/5 text-white/55'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t('farm.shop.tab.' + id)}
                </button>
              ))}
            </div>

            <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto pe-0.5">
              {tab === 'seeds' &&
                CROP_KEYS.map((key) => {
                  const conf = CROPS[key]
                  const locked = conf.level > level.level
                  return (
                    <div key={key} className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/25 px-2.5 py-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className={`text-lg ${locked ? 'opacity-40' : ''}`}>{conf.emoji}</span>
                        <div className="min-w-0">
                          <div className="truncate text-[12px] text-white/85">{cropName(key)}</div>
                          <div className="truncate text-[9px] text-white/40">
                            {locked
                              ? t('farm.shop.locked', { n: conf.level })
                              : t('farm.shop.seedLine', { cost: conf.cost, sell: conf.sell, days: conf.days })}
                          </div>
                        </div>
                      </div>
                      <div className="flex shrink-0 gap-1">
                        {[1, 5].map((n) => (
                          <button
                            key={n}
                            onClick={() => commit(buySeed(farmRef.current, key, n))}
                            disabled={locked || farm.money < conf.cost * n}
                            className="pad-btn rounded-lg bg-amber-400/20 px-2 py-1 text-[11px] font-bold text-amber-200 disabled:opacity-35"
                          >
                            ×{n}
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                })}

              {tab === 'sell' && (
                <>
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-2.5 py-1.5 text-[10px] text-white/45">
                    <span>{t('farm.store.title')}</span>
                    <span>{used}/{cap}</span>
                  </div>
                  {CROP_KEYS.filter((k) => (store[k] || 0) > 0).length === 0 && (
                    <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-6 text-center text-[11px] text-white/40">
                      {t('farm.store.empty')}
                    </div>
                  )}
                  {CROP_KEYS.filter((k) => (store[k] || 0) > 0).map((key) => (
                    <div key={key} className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/25 px-2.5 py-2">
                      <div className="min-w-0">
                        <div className="truncate text-[12px] text-white/85">
                          {CROPS[key].emoji} {cropName(key)} × {store[key]}
                        </div>
                        <div className="truncate text-[9px] text-white/40">{t('farm.shop.sellLine', { n: store[key], price: price(key) })}</div>
                      </div>
                      <div className="flex shrink-0 gap-1">
                        <button
                          onClick={() => commit(sellCrop(farmRef.current, key, 1))}
                          className="pad-btn rounded-lg bg-lime-400/20 px-2 py-1 text-[11px] font-bold text-lime-200"
                        >
                          1
                        </button>
                        <button
                          onClick={() => commit(sellCrop(farmRef.current, key, store[key]))}
                          className="pad-btn rounded-lg bg-lime-400/25 px-2 py-1 text-[11px] font-bold text-lime-100"
                        >
                          {t('farm.shop.sellAll')}
                        </button>
                      </div>
                    </div>
                  ))}
                  {used > 0 && (
                    <button
                      onClick={() => commit(sellAll(farmRef.current))}
                      className="mt-1 flex w-full items-center justify-center gap-1 rounded-xl bg-lime-400/25 py-2 text-[12px] font-bold text-lime-100"
                    >
                      <Coins className="h-3.5 w-3.5" />
                      {t('farm.shop.sellAllCrops')}
                    </button>
                  )}
                </>
              )}

              {tab === 'animals' && (
                <>
                  {!farm.buildings.barn && (
                    <div className="rounded-xl border border-rose-300/25 bg-rose-400/10 px-3 py-2 text-[10px] text-rose-200">
                      {t('farm.shop.needBarn')}
                    </div>
                  )}
                  {ANIMAL_KEYS.map((kind) => {
                    const conf = ANIMALS[kind]
                    const locked = conf.level > level.level
                    const have = farm.animals.filter((a) => a.kind === kind).length
                    return (
                      <div key={kind} className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/25 px-2.5 py-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <span className={`text-lg ${locked ? 'opacity-40' : ''}`}>{conf.emoji}</span>
                          <div className="min-w-0">
                            <div className="truncate text-[12px] text-white/85">
                              {t('animal.' + kind)} · {have}/{conf.limit}
                            </div>
                            <div className="truncate text-[9px] text-white/40">
                              {locked ? t('farm.shop.locked', { n: conf.level }) : t('farm.shop.animalLine', { price: conf.price, feed: conf.feed })}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => commit(buyAnimal(farmRef.current, kind))}
                          disabled={locked || !farm.buildings.barn || farm.money < conf.cost || have >= conf.limit}
                          className="pad-btn shrink-0 rounded-lg bg-amber-400/20 px-2.5 py-1 text-[11px] font-bold text-amber-200 disabled:opacity-35"
                        >
                          {conf.cost}
                        </button>
                      </div>
                    )
                  })}
                  {farm.buildings.barn && farm.animals.length === 0 && (
                    <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-[10px] text-white/45">
                      {t('farm.shop.noAnimals')}
                    </div>
                  )}
                  {farm.animals.length > 0 && (
                    <button
                      onClick={() => commit(feedAnimals(farmRef.current))}
                      className="mt-1 flex w-full items-center justify-center gap-1 rounded-xl bg-amber-400/20 py-2 text-[12px] font-bold text-amber-200"
                    >
                      <Heart className="h-3.5 w-3.5" />
                      {t('farm.tool.feed')}
                    </button>
                  )}
                </>
              )}

              {tab === 'builds' &&
                BUILDING_KEYS.map((id) => {
                  const conf = BUILDINGS[id]
                  const owned = !!farm.buildings[id]
                  const locked = conf.level > level.level
                  return (
                    <div key={id} className="flex items-start justify-between gap-2 rounded-xl border border-white/10 bg-black/25 px-2.5 py-2">
                      <div className="flex min-w-0 items-start gap-2">
                        <span className={`text-lg ${locked && !owned ? 'opacity-40' : ''}`}>{conf.emoji}</span>
                        <div className="min-w-0">
                          <div className="truncate text-[12px] text-white/85">{t('build.' + id)}</div>
                          <div className="text-[9px] leading-snug text-white/40">{t('build.' + id + '.desc')}</div>
                          {locked && !owned && (
                            <div className="mt-0.5 flex items-center gap-1 text-[9px] text-rose-200/80">
                              <Lock className="h-2.5 w-2.5" />
                              {t('farm.shop.locked', { n: conf.level })}
                            </div>
                          )}
                        </div>
                      </div>
                      {owned ? (
                        <span className="shrink-0 rounded-lg bg-lime-400/15 px-2 py-1 text-[10px] text-lime-200">{t('farm.shop.owned')}</span>
                      ) : (
                        <button
                          onClick={() => commit(buyBuilding(farmRef.current, id))}
                          disabled={locked || farm.money < conf.cost}
                          className="pad-btn shrink-0 rounded-lg bg-amber-400/20 px-2.5 py-1 text-[11px] font-bold text-amber-200 disabled:opacity-35"
                        >
                          {conf.cost}
                        </button>
                      )}
                    </div>
                  )
                })}

              {tab === 'land' && (
                <>
                  <div className="rounded-xl border border-white/10 bg-black/25 px-3 py-2 text-[11px] text-white/60">
                    {t('farm.land.size', { n: farm.rows })} · {t('farm.land.max', { n: MAX_ROWS })}
                  </div>
                  {nextLand(farm) ? (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/25 px-2.5 py-2">
                      <div className="min-w-0">
                        <div className="text-[12px] text-white/85">{t('farm.shop.landLine', { n: nextLand(farm).rows })}</div>
                        <div className="text-[9px] text-white/40">{t('farm.shop.landNeed', { n: nextLand(farm).level })}</div>
                      </div>
                      <button
                        onClick={() => commit(buyLand(farmRef.current))}
                        disabled={nextLand(farm).level > level.level || farm.money < nextLand(farm).cost}
                        className="pad-btn shrink-0 rounded-lg bg-amber-400/20 px-2.5 py-1 text-[11px] font-bold text-amber-200 disabled:opacity-35"
                      >
                        {nextLand(farm).cost}
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-lime-300/25 bg-lime-400/10 px-3 py-3 text-center text-[11px] text-lime-200">
                      {t('farm.shop.landDone')}
                    </div>
                  )}
                  <div className="text-[9px] text-white/30">
                    {LAND_STEPS.map((s) => `${s.rows}×${s.rows}`).join(' · ')}
                  </div>
                </>
              )}
            </div>

            <button
              onClick={() => setShop(false)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-white/10 py-2.5 text-sm text-white/80"
            >
              <Check className="h-4 w-4" />
              {t('farm.shop.done')}
            </button>
          </div>
        </div>
      )}

      {/* المهام والعقد والإنجازات */}
      {panel === 'quests' && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm md:items-center"
          style={{ height: 'var(--visual-height, 100dvh)' }}
          onClick={() => setPanel(null)}
        >
          <div className="panel flex max-h-[84vh] w-full max-w-md flex-col rounded-3xl p-4" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-display text-lg text-white/95">{t('farm.today.title')}</h3>
              <button onClick={() => setPanel(null)} className="text-white/50" aria-label={t('farm.close')}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pe-0.5">
              {contract && !contract.done && (
                <div className="rounded-2xl border border-sky-300/30 bg-sky-400/10 p-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-[11px] font-bold text-sky-200">{t('farm.contract.title')}</div>
                    <span className="text-[10px] text-sky-100/70">
                      {contract.qty} {cropName(contract.crop)} → {contract.gold}
                    </span>
                  </div>
                  <div className="mt-1 text-[9px] text-sky-100/60">
                    {t('farm.contract.have', { n: store[contract.crop] || 0, qty: contract.qty })}
                  </div>
                  <button
                    onClick={() => commit(deliverContract(farmRef.current))}
                    disabled={(store[contract.crop] || 0) < contract.qty}
                    className="mt-1.5 w-full rounded-lg bg-sky-400/25 py-1.5 text-[11px] font-bold text-sky-100 disabled:opacity-35"
                  >
                    {t('farm.contract.deliver')}
                  </button>
                </div>
              )}

              <div>
                <div className="mb-1 text-[10px] font-bold uppercase tracking-wide text-white/35">{t('farm.quests.title')}</div>
                <div className="space-y-1.5">
                  {QUESTS.map((q) => {
                    const value = questValue(farm, q.id)
                    const done = value >= q.goal
                    const claimed = (farm.questClaimed || []).includes(q.id)
                    return (
                      <div key={q.id} className="rounded-xl border border-white/10 bg-black/25 px-2.5 py-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="truncate text-[11px] text-white/80">{t('farm.quest.' + q.id, { n: q.goal })}</div>
                            <div className="text-[9px] text-white/40">
                              {Math.min(value, q.goal)}/{q.goal} · +{q.gold} · +{q.xp}xp
                            </div>
                          </div>
                          <button
                            onClick={() => commit(claimQuest(farmRef.current, q.id))}
                            disabled={!done || claimed}
                            className="pad-btn shrink-0 rounded-lg bg-lime-400/20 px-2 py-1 text-[10px] font-bold text-lime-200 disabled:opacity-35"
                          >
                            {claimed ? t('farm.quest.claimed') : t('farm.quest.claim')}
                          </button>
                        </div>
                        <div className="mt-1 h-1 overflow-hidden rounded-full bg-black/50">
                          <div className="h-full rounded-full bg-lime-400/70" style={{ width: `${Math.min(100, (value / q.goal) * 100)}%` }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-white/35">
                  <Award className="h-3 w-3" />
                  {t('farm.ach.title')}
                  <span className="text-white/20">
                    {(farm.achievements || []).length}/{ACHIEVEMENTS.length}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {ACHIEVEMENTS.map((a) => {
                    const done = (farm.achievements || []).includes(a.id)
                    return (
                      <div
                        key={a.id}
                        className={`rounded-xl border px-2 py-1.5 text-[10px] ${
                          done ? 'border-amber-300/40 bg-amber-400/10 text-amber-100' : 'border-white/8 bg-black/20 text-white/35'
                        }`}
                      >
                        <div className="truncate">{t('ach.' + a.id)}</div>
                        <div className="text-[9px] opacity-60">+{a.gold}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* تأكيد إنهاء اليوم */}
      {confirmEnd && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5 backdrop-blur-sm" onClick={() => setConfirmEnd(false)}>
          <div className="panel w-full max-w-xs rounded-2xl p-4 text-center" onClick={(e) => e.stopPropagation()}>
            <Moon className="mx-auto mb-2 h-7 w-7 text-amber-200" />
            <div className="text-[13px] font-bold text-white/90">{t('farm.confirm.endTitle', { n: farm.day })}</div>
            <div className="mt-1 text-[10px] leading-relaxed text-white/50">{t('farm.confirm.endText')}</div>
            <div className="mt-3 flex gap-2">
              <button onClick={() => setConfirmEnd(false)} className="flex-1 rounded-xl bg-white/10 py-2 text-[12px] text-white/70">
                {t('farm.confirm.cancel')}
              </button>
              <button
                onClick={() => {
                  setConfirmEnd(false)
                  finishDay(false)
                }}
                className="flex-1 rounded-xl bg-amber-400/25 py-2 text-[12px] font-bold text-amber-100"
              >
                {t('farm.confirm.ok')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* الدرس الأول */}
      {onboard > 0 && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-5 backdrop-blur-sm">
          <div className="panel w-full max-w-sm rounded-3xl p-5 text-center">
            <div className="mx-auto mb-2 text-3xl">{onboard === 1 ? '🌱' : onboard === 2 ? '💧' : '🌙'}</div>
            <div className="font-display text-lg text-lime-200">{t('farm.onboard.' + onboard + '.title')}</div>
            <div className="mt-1.5 text-[11px] leading-relaxed text-white/60">{t('farm.onboard.' + onboard + '.text')}</div>
            <div className="mt-3 flex items-center justify-center gap-1.5">
              {[1, 2, 3].map((n) => (
                <span key={n} className={`h-1.5 w-1.5 rounded-full ${n === onboard ? 'bg-lime-300' : 'bg-white/20'}`} />
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={closeOnboard} className="flex-1 rounded-xl bg-white/10 py-2 text-[12px] text-white/60">
                {t('farm.onboard.skip')}
              </button>
              <button
                onClick={() => (onboard >= 3 ? closeOnboard() : setOnboard(onboard + 1))}
                className="flex-1 rounded-xl bg-lime-400/25 py-2 text-[12px] font-bold text-lime-100"
              >
                {onboard >= 3 ? t('farm.onboard.start') : t('farm.onboard.next')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* القائمة الرئيسية: استئناف، كيف تلعب، الإعدادات، الرجوع للمكتبة */}
      {menu && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm md:items-center"
          style={{ height: 'var(--visual-height, 100dvh)' }}
          onClick={() => setMenu(false)}
        >
          <div className="panel flex max-h-[86vh] w-full max-w-md flex-col rounded-3xl p-4" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="font-display text-lg text-lime-200">
                {menuView === 'about' ? t('farm.about.title') : menuView === 'settings' ? t('farm.settings.title') : t('farm.menu.title')}
              </h3>
              <button
                onClick={() => (menuView === 'main' ? setMenu(false) : setMenuView('main'))}
                className="text-white/50"
                aria-label={t('farm.close')}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {menuView === 'main' && (
              <div className="space-y-2">
                <div className="rounded-xl border border-white/10 bg-black/25 px-3 py-2 text-[10px] text-white/50">
                  {t('farm.day', { n: farm.day })} · {t('season.' + season)} · {t('farm.level', { n: level.level })} ·{' '}
                  {t('farm.gold', { n: farm.money })} · {t('farm.streak', { n: farm.streak })}
                </div>
                <MenuRow icon={Play} label={t('farm.menu.resume')} onClick={() => setMenu(false)} primary />
                <MenuRow icon={BookOpen} label={t('farm.menu.how')} onClick={() => setMenuView('about')} />
                <MenuRow icon={Settings} label={t('farm.menu.settings')} onClick={() => setMenuView('settings')} />
                <Link
                  to="/"
                  className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-[12px] text-white/75"
                >
                  <Home className="h-4 w-4" />
                  {t('farm.menu.home')}
                </Link>
              </div>
            )}

            {menuView === 'about' && (
              <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pe-0.5 text-[11px] leading-relaxed text-white/60">
                <div className="rounded-xl border border-lime-300/20 bg-lime-400/[0.07] px-3 py-2">
                  <div className="text-[11px] font-bold text-lime-200">{t('farm.about.goal')}</div>
                  <div>{t('farm.about.goalText')}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/25 px-3 py-2">
                  <div className="text-[11px] font-bold text-white/80">{t('farm.about.loop')}</div>
                  <div>{t('farm.about.loopText')}</div>
                </div>
                <div className="rounded-xl border border-sky-300/25 bg-sky-400/[0.08] px-3 py-2">
                  <div className="text-[11px] font-bold text-sky-200">{t('farm.about.controls')}</div>
                  <div>🎮 {t('farm.about.controlsTouch')}</div>
                  <div className="mt-1">⌨️ {t('farm.about.controlsKeys')}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/25 px-3 py-2">
                  <div className="text-[11px] font-bold text-white/80">{t('farm.about.seasons')}</div>
                  <div>{t('farm.about.seasonsText')}</div>
                </div>
                <div className="rounded-xl border border-amber-300/20 bg-amber-400/[0.07] px-3 py-2">
                  <div className="text-[11px] font-bold text-amber-200">{t('farm.about.points')}</div>
                  <div>{t('farm.about.pointsText')}</div>
                </div>
                <button onClick={() => setMenuView('main')} className="w-full rounded-xl bg-white/10 py-2 text-[12px] text-white/70">
                  {t('farm.menu.back')}
                </button>
              </div>
            )}

            {menuView === 'settings' && (
              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pe-0.5">
                <div>
                  <div className="mb-1 text-[10px] font-bold uppercase tracking-wide text-white/35">{t('farm.settings.controls')}</div>
                  <div className="grid grid-cols-3 gap-1">
                    {CONTROL_MODES.map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setSettings((s) => ({ ...s, controls: mode }))}
                        className={`rounded-lg border px-1 py-1.5 text-[10px] ${
                          settings.controls === mode
                            ? 'border-lime-300/60 bg-lime-400/20 text-lime-200'
                            : 'border-white/10 bg-white/5 text-white/55'
                        }`}
                      >
                        {t('farm.settings.control.' + mode)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-[10px] text-white/55">
                    <span>{t('farm.settings.look')}</span>
                    <span className="tabular-nums text-white/35">×{Number(settings.look).toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.25"
                    value={settings.look}
                    onChange={(e) => setSettings((s) => ({ ...s, look: Number(e.target.value) }))}
                    className="w-full accent-lime-400"
                  />
                </div>

                <ToggleRow
                  label={t('farm.settings.sound')}
                  value={settings.sound}
                  onChange={() => setSettings((s) => ({ ...s, sound: !s.sound }))}
                />
                <ToggleRow
                  label={t('farm.settings.hints')}
                  value={settings.hints}
                  onChange={() => setSettings((s) => ({ ...s, hints: !s.hints }))}
                />
                <div className="text-[9px] leading-relaxed text-white/30">{t('farm.settings.note')}</div>

                <button onClick={() => setMenuView('main')} className="w-full rounded-xl bg-white/10 py-2 text-[12px] text-white/70">
                  {t('farm.menu.back')}
                </button>
              </div>
            )}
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
