import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, RotateCcw, Trophy, Gauge, ChevronsUp, Play, Zap, Sparkles, Home,
  ChevronLeft, ChevronRight, Pause, Hand, Flag, Share2, Coins, Shield, Magnet, Hourglass, Target, Swords, Ghost,
} from 'lucide-react'
import GameCanvas3D from '../components/GameCanvas3D'
import { useGameTouch } from '../components/GameTouchPad'
import { createBike3D } from '../game/bike3d'
import { createEngineSound } from '../game/motoAudio'
import { challengeUrl, readChallenge, scoreCard, shareResult } from '../game/motoShare'
import {
  loadLocal, saveProfile, lookOf, buyItem, equipItem, buyUpgrade, finishRun, claimMission,
  dailySeed, todayKey, loadGhost, saveGhost, missionDef,
} from '../game/motoProfile'
import MotoMenu from './moto/MotoMenu'
import { db } from '../lib/db'
import SaveStatus from '../components/SaveStatus'
import { useCloudSave } from '../hooks/useCloudSave'
import { sound, music } from '../lib/sound'
import { bumpPlayCount } from '../lib/backend'
import { scoreNoticeKey } from '../lib/pendingScores'
import { useI18n } from '../i18n'
import { gameCover, gameTitleIn } from '../site'
import { submitScore, ensurePlayerName, getPlayerName } from '../hooks/useLeaderboard'
import { usePageMeta } from '../hooks/usePageMeta'
import useBadgeClearance from '../hooks/useBadgeClearance'

const GAME_ID = 'moto'
const WORLD_ORDER = ['night', 'desert', 'neon', 'ice', 'space']
const musicUrl = (biome) => `${import.meta.env.BASE_URL || '/'}audio/moto/${biome}.mp3`
const MUSIC_VOL = { menu: 0.22, playing: 0.3, paused: 0.09, over: 0.16 }
const DAILY_ID = 'moto-daily'

function vibrate(pattern) {
  try {
    if (navigator.vibrate) navigator.vibrate(pattern)
  } catch {
    /* غير مدعوم */
  }
}

const PAD_DIM = {
  sm: { sm: 'h-[46px] w-[46px]', md: 'h-[56px] w-[56px]', lg: 'h-[72px] w-[72px]' },
  md: { sm: 'h-[52px] w-[52px]', md: 'h-[64px] w-[64px]', lg: 'h-[84px] w-[84px]' },
  lg: { sm: 'h-[60px] w-[60px]', md: 'h-[76px] w-[76px]', lg: 'h-[96px] w-[96px]' },
}

/** زر لمس يلتقط مؤشره الخاص — يعمل مع زر آخر في الوقت نفسه (لمس متعدد) */
function Pad({ label, icon: Icon, size = 'md', scale = 'md', onDown, onUp, tone = 'gold', caption }) {
  const dim = PAD_DIM[scale][size]
  const skin =
    tone === 'cyan'
      ? 'border-cyan-300/45 bg-[#062e38]/85 text-cyan-100'
      : tone === 'red'
        ? 'border-rose-300/40 bg-[#3a0f14]/80 text-rose-100'
        : tone === 'white'
          ? 'border-white/30 bg-[#0b2530]/80 text-white'
          : 'border-amber-300/50 bg-[#3a2a08]/80 text-amber-100'
  const [down, setDown] = useState(false)
  const release = () => {
    if (!down) return
    setDown(false)
    onUp && onUp()
  }
  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        aria-label={label}
        className={`pad-btn pointer-events-auto ${dim} grid touch-none select-none place-items-center rounded-full border-2 ${skin} shadow-[0_10px_26px_-12px_rgba(0,0,0,0.95)] backdrop-blur transition-transform ${down ? 'scale-90 brightness-125' : ''}`}
        onPointerDown={(e) => {
          e.preventDefault()
          try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* ignore */ }
          setDown(true)
          onDown && onDown()
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onContextMenu={(e) => e.preventDefault()}
      >
        <Icon className={size === 'lg' ? 'h-9 w-9' : size === 'sm' ? 'h-5 w-5' : 'h-7 w-7'} strokeWidth={2.3} />
      </button>
      {caption && <span className="pointer-events-none text-[10px] font-bold text-white/75 drop-shadow">{caption}</span>}
    </div>
  )
}

function Key({ children }) {
  return (
    <kbd className="rounded-md border border-white/25 bg-white/10 px-1.5 py-0.5 font-sans text-[11px] font-bold text-white/90">
      {children}
    </kbd>
  )
}

const EMPTY_HUD = {
  score: 0, speed: 0, coins: 0, trick: 0, trickKind: '', boost: 0, tilt: 0, air: false, hint: '', distance: 0,
  combo: 1, comboT: 0, near: 0, power: '', shield: false, magnet: 0, slow: 0, biome: 'night', biomeFlash: 0, wheelie: false, wind: 0, ghostGap: null,
}

export default function GameMoto() {
  const { t, lang } = useI18n()
  const motoTitle = gameTitleIn('moto', lang)
  const touch = useGameTouch()
  const rtl = lang === 'ar'
  const gameRef = useRef(null)
  const phaseRef = useRef('menu')
  const bestRef = useRef(0)
  const lastTrick = useRef(0)
  const lastBoost = useRef(0)
  const lastNear = useRef(0)
  const lastAir = useRef(false)
  const prefetched = useRef('')
  const engineRef = useRef(null)
  const modeRef = useRef('endless')
  // يوم مسار الجولة الحالية: تحدّي صديق قد يحمل يومًا سابقًا، فلا نلعب مسار اليوم بالخطأ
  const runDayRef = useRef(todayKey())
  const profileRef = useRef(null)

  const [phase, setPhase] = useState('menu') // menu | playing | paused | over
  const [screen, setScreen] = useState('home')
  const [ready, setReady] = useState(false)
  const [waited, setWaited] = useState(false)
  const [best, setBest] = useState(0)
  const [profile, setProfileState] = useState(() => loadLocal())
  const [mode, setMode] = useState('endless')
  const [hasGhost, setHasGhost] = useState(false)
  const [result, setResult] = useState(null)
  const [notice, setNotice] = useState('')
  const [hud, setHud] = useState(EMPTY_HUD)
  const [legend, setLegend] = useState(true)
  const [muted, setMuted] = useState(() => sound.muted)
  const [coinBump, setCoinBump] = useState(false)
  const [shareState, setShareState] = useState('')
  const [challenge] = useState(() => readChallenge())
  const padLift = useBadgeClearance(72)

  usePageMeta({
    title: `${motoTitle} | King Game`,
    description: t('game.moto.sub'),
    full: true,
  })

  const setProfile = useCallback((p, opts) => {
    if (!p) return
    profileRef.current = p
    setProfileState(p)
    saveProfile(p, opts)
  }, [])

  const cloud = useCloudSave(GAME_ID, {
    onLoaded: () => {
      const p = loadLocal()
      profileRef.current = p
      setProfileState(p)
    },
  })

  useEffect(() => {
    profileRef.current = profile
  }, [profile])

  useEffect(() => {
    db.get('scores', GAME_ID)
      .then((row) => {
        const b = row ? Number(row.best) || 0 : 0
        bestRef.current = b
        setBest(b)
      })
      .catch(() => {})
    const offMute = sound.onMute((m) => setMuted(m))
    engineRef.current = createEngineSound()
    return () => {
      offMute()
      engineRef.current?.dispose()
    }
  }, [])

  useEffect(() => {
    engineRef.current?.setEnabled(profile.settings.engine)
  }, [profile.settings.engine])

  // الموسيقى: مقطع لكل عالم، وصوت أخفض في الإيقاف المؤقت ونهاية الجولة
  const musicOn = profile.settings.music !== false
  const musicWorld = phase === 'menu' ? 'night' : hud.biome || 'night'
  useEffect(() => {
    if (!musicOn) {
      music.stop()
      return
    }
    music.play(musicUrl(musicWorld), { volume: MUSIC_VOL[phase] ?? 0.25, loop: true })
  }, [musicOn, musicWorld, phase])
  useEffect(() => () => music.stop(), [])

  // المظهر الحالي يظهر على الدراجة فوراً (معاينة الكراج حيّة)
  useEffect(() => {
    if (ready) gameRef.current?.setLook(lookOf(profile))
  }, [ready, profile])

  // إزاحة الدراجة في القائمة لتظهر بجانب الأزرار على الشاشات العريضة
  useEffect(() => {
    if (!ready) return
    const wide = typeof window !== 'undefined' && window.innerWidth >= 768
    const shift = phase !== 'menu' ? 0 : wide ? (rtl ? 0.85 : -0.85) : 0
    gameRef.current?.setMenuShift(shift)
  }, [ready, phase, screen, rtl])

  useEffect(() => {
    const id = window.setTimeout(() => setWaited(true), 9000)
    return () => window.clearTimeout(id)
  }, [])

  const goPhase = (p) => {
    phaseRef.current = p
    setPhase(p)
  }

  const endRun = (s) => {
    const sc = Number(s.score) || 0
    const runMode = modeRef.current
    const runDay = runMode === 'daily' ? runDayRef.current : ''
    const today = todayKey()
    const isToday = runMode === 'daily' && runDay === today
    const run = {
      mode: runMode, day: runDay, score: sc, distance: s.distance || 0, coins: s.coins || 0, flips: s.flips || 0, frontFlips: s.frontFlips || 0,
      nearMiss: s.nearMiss || 0, maxCombo: s.maxCombo || 1, wheelieTime: s.wheelieTime || 0, powerups: s.powerups || 0, brakeUsed: !!s.brakeUsed,
    }
    const prevDaily = (profileRef.current || loadLocal()).daily.best
    const { profile: next, earned, completed } = finishRun(profileRef.current || loadLocal(), run)
    setProfile(next, { now: true })
    let isBest = false
    if (runMode === 'endless' && sc > bestRef.current) {
      isBest = true
      bestRef.current = sc
      setBest(sc)
      db.upsert('scores', { best: sc, game: GAME_ID }, GAME_ID).catch(() => {})
    }
    let ghostSaved = false
    if (isToday) {
      isBest = sc > prevDaily
      ghostSaved = saveGhost(sc, gameRef.current?.recording() || [])
    }
    const name = ensurePlayerName() || getPlayerName()
    // لوحة «مسار اليوم» لليوم الحالي فقط؛ جولة تحدٍّ قديم تبقى مقارنة محلية
    if (runMode !== 'daily' || isToday) {
      submitScore(runMode === 'daily' ? DAILY_ID : GAME_ID, sc, name, { reason: s.reason, distance: s.distance, mode: runMode })
        .then((row) => setNotice(row ? scoreNoticeKey(row) : ''))
    }
    setResult({ ...run, reason: s.reason || '', earned, completed, isBest, ghostSaved, name })
    setShareState('')
    goPhase('over')
    vibrate([40, 30, 70])
  }

  const onFrame = (s) => {
    if (!s) return
    setHud({
      score: s.score || 0, speed: s.speed || 0, coins: s.coins || 0, trick: s.trick || 0, trickKind: s.trickKind || '', boost: s.boost || 0,
      tilt: s.tilt || 0, air: !!s.airborne, hint: s.hint || '', distance: s.distance || 0, combo: s.combo || 1, comboT: s.comboT || 0,
      near: s.near || 0, power: s.power || '', shield: !!s.shield, magnet: s.magnet || 0, slow: s.slow || 0, biome: s.biome || 'night',
      biomeFlash: s.biomeFlash || 0, wheelie: !!s.wheelie, wind: s.wind || 0, ghostGap: s.ghostGap ?? null,
    })
    engineRef.current?.update(s.speed || 0, !!s.throttle, s.running && !s.paused, !!s.airborne)
    // تحميل موسيقى العالم التالي قبل الوصول إليه بقليل
    const nextWorld = WORLD_ORDER[(WORLD_ORDER.indexOf(s.biome || 'night') + 1) % WORLD_ORDER.length]
    if ((s.distance || 0) % 1000 > 700 && prefetched.current !== nextWorld) {
      prefetched.current = nextWorld
      music.prepare(musicUrl(nextWorld))
    }
    // هبوط قوي = نبضة اهتزاز
    if (lastAir.current && !s.airborne && s.landing > 0.5) vibrate(Math.round(10 + s.landing * 14))
    lastAir.current = !!s.airborne
    if (s.trick > 0 && lastTrick.current <= 0) vibrate(18)
    if (s.boost > 0 && lastBoost.current <= 0) vibrate(10)
    if (s.near > 0 && lastNear.current <= 0) vibrate(8)
    lastTrick.current = s.trick
    lastBoost.current = s.boost
    lastNear.current = s.near
    if (s.gameOver && (phaseRef.current === 'playing' || phaseRef.current === 'paused')) endRun(s)
  }

  const startRun = useCallback((runMode) => {
    const g = gameRef.current
    if (!g) return
    const p = profileRef.current || loadLocal()
    const today = todayKey()
    // تحدّي صديق: نلعب مسار اليوم المذكور في الرابط (لا نتجاوز اليوم)
    const linked = challenge?.day
    const challengeDay = /^\d{4}-\d{2}-\d{2}$/.test(linked || '') && linked <= today ? linked : ''
    const day = runMode === 'daily' ? (challengeDay || today) : today
    runDayRef.current = day
    modeRef.current = runMode
    setMode(runMode)
    const ghost = runMode === 'daily' ? loadGhost(day) : null
    setHasGhost(!!ghost)
    g.configure({
      mode: runMode,
      seed: runMode === 'daily' ? dailySeed(day) : (Math.random() * 2 ** 31) >>> 0,
      upgrades: p.upgrades,
      look: lookOf(p),
      ghost: ghost ? ghost.frames : null,
      quality: p.settings.quality,
      autoGas: p.settings.autoGas,
    })
    // رمز جلسة لعب منفصل لمسار اليوم (لوحته مستقلة)
    if (runMode === 'daily') bumpPlayCount(DAILY_ID).catch(() => {})
    setHud(EMPTY_HUD)
    setLegend(true)
    setResult(null)
    setNotice('')
    goPhase('playing')
    g.start()
  }, [])

  const setPaused = useCallback((v) => {
    const g = gameRef.current
    if (!g) return
    if (v && phaseRef.current === 'playing') {
      g.setPaused(true)
      goPhase('paused')
      engineRef.current?.stop()
    } else if (!v && phaseRef.current === 'paused') {
      g.setPaused(false)
      goPhase('playing')
    }
  }, [])

  const toMenu = useCallback(() => {
    gameRef.current?.setPaused(false)
    engineRef.current?.stop()
    setScreen('home')
    goPhase('menu')
  }, [])

  // مفاتيح الكمبيوتر خارج اللعب
  useEffect(() => {
    const onKey = (e) => {
      const el = e.target
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName || ''))) return
      if (!ready || e.repeat) return
      const p = phaseRef.current
      if ((e.code === 'KeyP' || e.code === 'Escape') && (p === 'playing' || p === 'paused')) {
        e.preventDefault()
        setPaused(p === 'playing')
      } else if (e.code === 'Escape' && p === 'menu' && screen !== 'home') {
        setScreen('home')
      } else if ((e.code === 'Enter' || e.code === 'Space') && p === 'menu' && screen === 'home') {
        e.preventDefault()
        startRun('endless')
      } else if ((e.code === 'KeyR' || e.code === 'Enter') && (p === 'over' || p === 'paused')) {
        e.preventDefault()
        if (p === 'paused') gameRef.current?.setPaused(false)
        startRun(modeRef.current)
      } else if (e.code === 'KeyM' && p === 'over') {
        toMenu()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ready, screen, startRun, setPaused, toMenu])

  useEffect(() => {
    if (phase !== 'playing' || !legend) return
    const id = window.setTimeout(() => setLegend(false), 7000)
    return () => window.clearTimeout(id)
  }, [phase, legend])

  useEffect(() => {
    const onVis = () => {
      if (document.hidden) setPaused(true)
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [setPaused])

  // التوجيه بإمالة الهاتف
  useEffect(() => {
    if (phase !== 'playing' || !profile.settings.tilt || !touch) return
    const onTilt = (e) => {
      const angle = window.screen?.orientation?.angle ?? window.orientation ?? 0
      let v = 0
      if (angle === 90) v = e.beta
      else if (angle === -90 || angle === 270) v = -e.beta
      else v = e.gamma
      const x = Math.max(-1, Math.min(1, (Number(v) || 0) / 22))
      gameRef.current?.setTiltAxis(Math.abs(x) < 0.08 ? 0 : x)
    }
    window.addEventListener('deviceorientation', onTilt)
    return () => {
      window.removeEventListener('deviceorientation', onTilt)
      gameRef.current?.setTiltAxis(0)
    }
  }, [phase, profile.settings.tilt, touch])

  const changeSettings = async (next) => {
    // iOS يطلب إذناً صريحاً لحساس الإمالة
    if (next.tilt && !profile.settings.tilt && typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        const r = await DeviceOrientationEvent.requestPermission()
        if (r !== 'granted') next = { ...next, tilt: false }
      } catch {
        next = { ...next, tilt: false }
      }
    }
    setProfile({ ...profileRef.current, settings: next })
  }

  const bumpCoins = () => {
    setCoinBump(true)
    setTimeout(() => setCoinBump(false), 260)
  }

  const share = async () => {
    if (!result) return
    setShareState('busy')
    const day = todayKey()
    const url = challengeUrl({ name: result.name, score: result.score, mode: result.mode, day })
    let blob = null
    try {
      blob = await scoreCard({
        score: result.score, distance: result.distance, coins: result.coins, flips: result.flips + result.frontFlips,
        maxCombo: result.maxCombo, name: result.name, rtl,
        shot: gameCover('moto'),
        labels: {
          title: result.mode === 'daily' ? t('moto.share.titleDaily') : t('moto.share.title'),
          score: t('moto.over.score'), distance: t('moto.stat.distance'), coins: t('moto.stat.coins'), flips: t('moto.stat.flips'),
          combo: t('moto.stat.combo'), cta: t('moto.share.cta'),
        },
      })
    } catch {
      blob = null
    }
    const r = await shareResult({ blob, url, text: t('moto.share.text', { score: result.score }) })
    setShareState(r)
  }

  const hold = (action, down) => gameRef.current?.setInput(action, down)
  const playing = ready && phase === 'playing'
  const s = profile.settings
  const padScale = s.padSize || 'md'

  const hintText =
    hud.hint === 'jump' ? t('moto.hint.jump') : hud.hint === 'steerLeft' ? t('moto.hint.left') : hud.hint === 'steerRight' ? t('moto.hint.right') : ''

  const steerPads = (
    <div className="flex flex-col items-start gap-2">
      <Pad label={t('moto.control.brake')} caption={t('moto.control.brakeFront')} icon={Hand} size="sm" scale={padScale} tone="red" onDown={() => hold('down', true)} onUp={() => hold('down', false)} />
      {!s.tilt && (
        <div className="flex items-end gap-2">
          <Pad label={t('moto.control.left')} icon={ChevronLeft} scale={padScale} tone="white" onDown={() => hold('left', true)} onUp={() => hold('left', false)} />
          <Pad label={t('moto.control.right')} icon={ChevronRight} scale={padScale} tone="white" onDown={() => hold('right', true)} onUp={() => hold('right', false)} />
        </div>
      )}
    </div>
  )
  const actionPads = (
    <div className="flex items-end gap-2">
      <div className="flex flex-col items-center gap-2">
        <Pad label={t('moto.control.flip')} caption={t('moto.control.flipWheelie')} icon={RotateCcw} size="sm" scale={padScale} tone="cyan" onDown={() => hold('dash', true)} onUp={() => hold('dash', false)} />
        <Pad label={t('moto.control.jump')} caption={t('moto.control.jump')} icon={ChevronsUp} scale={padScale} tone="cyan" onDown={() => hold('jump', true)} onUp={() => hold('jump', false)} />
      </div>
      {!s.autoGas && (
        <Pad label={t('moto.control.gas')} caption={t('moto.control.gas')} icon={Zap} size="lg" scale={padScale} onDown={() => hold('up', true)} onUp={() => hold('up', false)} />
      )}
    </div>
  )

  const beatChallenge = challenge && result && result.score > challenge.score

  return (
    <div className="fixed inset-0 bg-[#05161d]">
      <GameCanvas3D
        setup={createBike3D}
        onReady={(game) => {
          gameRef.current = game
          setReady(true)
        }}
        onFrame={onFrame}
      >
        {!ready && !waited && (
          <div className="pointer-events-auto absolute inset-0 z-40 grid place-items-center bg-[#05161d]">
            <div className="flex flex-col items-center gap-3">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-cyan-300/25 border-t-amber-300" />
              <div className="font-display text-lg text-amber-200">{t('moto.loading.title')}</div>
              <div className="text-[11px] text-white/40">{t('moto.loading.sub')}</div>
            </div>
          </div>
        )}

        {/* القائمة الرئيسية وشاشاتها */}
        {ready && phase === 'menu' && (
          <MotoMenu
            t={t}
            profile={profile}
            screen={screen}
            setScreen={setScreen}
            best={best}
            touch={touch}
            muted={muted}
            onMute={(m) => sound.setMuted(m)}
            challenge={challenge}
            coinBump={coinBump}
            onPlay={() => startRun('endless')}
            onDaily={() => startRun('daily')}
            onBuy={(kind, item) => {
              const next = buyItem(profileRef.current, kind, item)
              if (next) {
                setProfile(next)
                bumpCoins()
                vibrate(12)
              } else {
                vibrate([20, 40, 20])
              }
            }}
            onEquip={(kind, id) => setProfile(equipItem(profileRef.current, kind, id))}
            onUpgrade={(id) => {
              const next = buyUpgrade(profileRef.current, id)
              if (next) {
                setProfile(next)
                bumpCoins()
              }
            }}
            onClaim={(id) => {
              setProfile(claimMission(profileRef.current, id))
              bumpCoins()
              vibrate(20)
            }}
            onSettings={changeSettings}
          />
        )}

        <SaveStatus cloud={cloud} hidden={phase !== 'menu' && phase !== 'over'} className="absolute left-1/2 top-[calc(env(safe-area-inset-top,0px)+0.75rem)] z-[45] -translate-x-1/2" />

        {/* شريط المعلومات */}
        {ready && (phase === 'playing' || phase === 'paused') && (
          <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-2 p-3 pt-[calc(env(safe-area-inset-top,0px)+0.6rem)]">
            <div className="flex items-center gap-2">
              <div className="rounded-xl border border-amber-300/30 bg-black/55 px-3 py-1.5 text-center backdrop-blur">
                <div className="text-[9px] tracking-widest text-amber-300/70">{t('moto.score')}</div>
                <div className="font-display text-xl leading-none text-amber-100 tabular-nums">{hud.score}</div>
              </div>
              {hud.combo > 1 && (
                <div key={hud.combo} className="moto-pop relative rounded-xl border border-fuchsia-300/50 bg-fuchsia-500/20 px-2.5 py-1.5 text-center backdrop-blur">
                  <div className="text-[9px] tracking-widest text-fuchsia-200/80">{t('moto.hud.combo')}</div>
                  <div className="font-display text-xl leading-none text-white" dir="ltr">×{hud.combo}</div>
                  <div className="absolute inset-x-1 bottom-0.5 h-0.5 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full bg-fuchsia-300" style={{ width: `${Math.min(100, (hud.comboT / 5) * 100)}%` }} />
                  </div>
                </div>
              )}
              <div className="hidden rounded-xl border border-cyan-300/25 bg-black/50 px-2.5 py-1.5 text-[11px] text-cyan-100/90 backdrop-blur sm:block">
                <div className="flex items-center gap-1 tabular-nums">
                  <Gauge className="h-3 w-3" /> {hud.speed}
                  <span className="ms-2 flex items-center gap-1 text-white/70"><Flag className="h-3 w-3" /> {hud.distance}m</span>
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-[10px] text-amber-200/80 tabular-nums">
                  <Sparkles className="h-3 w-3" /> {hud.coins}
                </div>
              </div>
              <div className="flex gap-1">
                {hud.shield && <span className="grid h-9 w-9 place-items-center rounded-xl border border-cyan-300/50 bg-cyan-400/20 text-cyan-100"><Shield className="h-4 w-4" /></span>}
                {hud.magnet > 0 && <span className="grid h-9 w-9 place-items-center rounded-xl border border-pink-300/50 bg-pink-400/20 text-pink-100"><Magnet className="h-4 w-4" /></span>}
                {hud.slow > 0 && <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/40 bg-white/15 text-white"><Hourglass className="h-4 w-4" /></span>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {mode === 'daily' ? (
                <span className="rounded-xl border border-cyan-300/40 bg-cyan-500/15 px-2.5 py-2 text-[11.5px] font-bold text-cyan-100 backdrop-blur">
                  {t('moto.hud.daily')}
                </span>
              ) : (
                <div className="flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-black/50 px-2.5 py-2 text-[12px] text-white/75 backdrop-blur tabular-nums">
                  <Trophy className="h-3.5 w-3.5 text-amber-300/80" />
                  {best}
                </div>
              )}
              <button
                type="button"
                onClick={() => setPaused(phase === 'playing')}
                aria-label={t('moto.pause')}
                className="pointer-events-auto grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-black/50 text-white/85 backdrop-blur"
              >
                <Pause className="h-4 w-4" />
              </button>
            </div>
          </header>
        )}

        {/* التنبيهات */}
        {playing && (
          <div className="pointer-events-none absolute inset-x-0 top-[calc(env(safe-area-inset-top,0px)+4.6rem)] z-20 flex flex-col items-center gap-1.5">
            {hud.biomeFlash > 0 && (
              <span className="moto-pop flex flex-col items-center rounded-2xl border border-white/25 bg-black/50 px-5 py-2 text-white backdrop-blur">
                <span className="font-display text-2xl">{t('moto.biome.' + hud.biome)}</span>
                {['desert', 'ice', 'space'].includes(hud.biome) && (
                  <span className="mt-0.5 text-[12px] text-white/80">{t('moto.biomeTip.' + hud.biome)}</span>
                )}
              </span>
            )}
            {hud.wind !== 0 && hud.biomeFlash <= 0 && (
              <span className="rounded-full border border-amber-200/40 bg-amber-900/30 px-3 py-1 text-[12px] text-amber-100">
                {t('moto.hud.wind')} {hud.wind > 0 ? '→' : '←'}
              </span>
            )}
            {hud.trick > 0 && (
              <span className="moto-pop rounded-full border border-amber-300/50 bg-amber-400/20 px-3 py-1 font-display text-sm text-amber-100">
                {t('moto.trick.' + (hud.trickKind || 'back'))}
              </span>
            )}
            {hud.near > 0 && (
              <span className="moto-pop rounded-full border border-fuchsia-300/50 bg-fuchsia-500/20 px-3 py-1 font-display text-sm text-fuchsia-50">
                {t('moto.hud.near')}
              </span>
            )}
            {hud.wheelie && (
              <span className="rounded-full border border-amber-300/40 bg-black/45 px-3 py-1 text-[13px] font-bold text-amber-100">{t('moto.hud.wheelie')}</span>
            )}
            {hud.power && (
              <span className="moto-pop rounded-full border border-cyan-300/50 bg-cyan-400/15 px-3 py-1 font-display text-sm text-cyan-50">
                {t('moto.power.' + hud.power)}
              </span>
            )}
            {hud.boost > 0 && (
              <span className="rounded-full border border-cyan-300/50 bg-cyan-400/15 px-3 py-1 font-display text-sm text-cyan-100">
                ⚡ {t('moto.boost')}
              </span>
            )}
            {hud.trick <= 0 && hud.air && Math.abs(hud.tilt) > 0.85 && (
              <span className="animate-pulse rounded-full border border-rose-300/50 bg-rose-500/25 px-3 py-1 font-display text-sm text-rose-100">
                {t('moto.tiltWarn')}
              </span>
            )}
            {hintText && (
              <span className="rounded-full border border-white/25 bg-black/55 px-3.5 py-1 text-[13px] font-bold text-white backdrop-blur">
                {hintText}
              </span>
            )}
          </div>
        )}

        {playing && mode === 'daily' && hasGhost && (
          <div className="pointer-events-none absolute end-3 top-[calc(env(safe-area-inset-top,0px)+4.2rem)] z-20 flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-[11px] text-cyan-100/90 backdrop-blur">
            <Ghost className="h-3.5 w-3.5" /> {t('moto.hud.ghost')}
            {hud.ghostGap !== null && hud.ghostGap !== undefined && (
              <span className={`ms-1 font-semibold tabular-nums ${hud.ghostGap > 0 ? 'text-rose-200' : 'text-emerald-200'}`}>
                {hud.ghostGap > 0 ? t('moto.hud.ghostAhead', { n: hud.ghostGap }) : t('moto.hud.ghostBehind', { n: -hud.ghostGap })}
              </span>
            )}
          </div>
        )}

        {/* دليل مفاتيح الكمبيوتر */}
        {playing && !touch && legend && (
          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center px-4">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border border-white/15 bg-black/55 px-4 py-2.5 text-[12px] text-white/80 backdrop-blur" dir="ltr">
              <span className="flex items-center gap-1.5"><Key>↑</Key><Key>W</Key> {t('moto.control.gas')}</span>
              <span className="flex items-center gap-1.5"><Key>↓</Key><Key>S</Key> {t('moto.control.brakeFront')}</span>
              <span className="flex items-center gap-1.5"><Key>←</Key><Key>→</Key> {t('moto.control.steer')}</span>
              <span className="flex items-center gap-1.5"><Key>Space</Key> {t('moto.control.jump')}</span>
              <span className="flex items-center gap-1.5"><Key>Shift</Key> {t('moto.control.flipWheelie')}</span>
              <span className="flex items-center gap-1.5"><Key>P</Key> {t('moto.pause')}</span>
            </div>
          </div>
        )}

        {/* أزرار اللمس */}
        {playing && touch && (
          <div
            dir="ltr"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 px-3"
            style={{ paddingBottom: `calc(${padLift}px + env(safe-area-inset-bottom, 0px))` }}
          >
            {s.leftHand ? actionPads : steerPads}
            {s.leftHand ? steerPads : actionPads}
          </div>
        )}

        {/* إيقاف مؤقت */}
        {ready && phase === 'paused' && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-[#05161d]/75 p-6 backdrop-blur-sm">
            <div className="panel reveal w-full max-w-xs rounded-3xl p-6 text-center">
              <h2 className="font-display text-2xl text-white/95">{t('moto.paused')}</h2>
              <button
                onClick={() => setPaused(false)}
                className="pad-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a]"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                {t('moto.resume')}
              </button>
              <button
                onClick={() => {
                  gameRef.current?.setPaused(false)
                  startRun(modeRef.current)
                }}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 py-3 text-sm text-white/80 hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                {t('moto.restart')}
              </button>
              <button onClick={toMenu} className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/[0.12] py-3 text-sm text-white/65 hover:bg-white/5">
                <Home className="h-4 w-4" />
                {t('moto.over.menu')}
              </button>
              {!touch && <p className="mt-3 text-[11px] text-white/45">{t('moto.keys.pause')}</p>}
            </div>
          </div>
        )}

        {/* شاشة النهاية */}
        {ready && phase === 'over' && result && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center overflow-y-auto bg-[#05161d]/80 p-4 backdrop-blur-sm">
            <div className="panel moto-rise my-auto w-full max-w-sm rounded-3xl p-5 text-center">
              <div className="text-[11px] tracking-[0.3em] text-amber-300/70">{result.mode === 'daily' ? t('moto.hud.daily') : 'GAME OVER'}</div>
              <h2 className="mt-1 font-display text-2xl text-white/95">{t('moto.over.title')}</h2>
              {result.reason && <p className="mt-1 text-[12.5px] text-rose-200/90">{t('moto.reason.' + result.reason)}</p>}

              <div className="mt-4 rounded-2xl border border-amber-300/30 bg-amber-400/10 p-3">
                <div className="text-[11px] text-amber-200/80">{t('moto.over.score')}</div>
                <div className="font-display text-5xl leading-tight text-amber-100 tabular-nums">{result.score}</div>
                {result.isBest && <div className="moto-pop mt-0.5 text-[12px] font-bold text-amber-300">{t('moto.newBest')}</div>}
              </div>

              <div className="mt-2 grid grid-cols-4 gap-1.5 text-[11px] text-white/70">
                <div className="rounded-xl bg-white/[0.05] py-1.5"><Flag className="mx-auto mb-0.5 h-3.5 w-3.5 text-cyan-300/80" />{result.distance}m</div>
                <div className="rounded-xl bg-white/[0.05] py-1.5"><Sparkles className="mx-auto mb-0.5 h-3.5 w-3.5 text-amber-300/80" />{result.coins}</div>
                <div className="rounded-xl bg-white/[0.05] py-1.5"><RotateCcw className="mx-auto mb-0.5 h-3.5 w-3.5 text-cyan-300/80" />{result.flips + result.frontFlips}</div>
                <div className="rounded-xl bg-white/[0.05] py-1.5"><span className="block font-bold text-fuchsia-200" dir="ltr">×{result.maxCombo}</span>{t('moto.stat.combo')}</div>
              </div>

              <div className="mt-2 flex items-center justify-center gap-1.5 text-[13px] font-bold text-amber-200">
                <Coins className="h-4 w-4" /> {t('moto.over.coins', { n: result.earned })}
              </div>
              {result.completed.length > 0 && (
                <div className="mt-2 rounded-xl border border-amber-300/40 bg-amber-400/10 px-3 py-2 text-[12px] text-amber-50">
                  <Target className="me-1 inline h-4 w-4 text-amber-300" />
                  {t('moto.over.missions', { n: result.completed.length })}
                  <div className="mt-1 text-[11px] text-amber-100/80">{result.completed.map((id) => t('moto.mission.' + id, { goal: missionDef(id)?.goal })).join(' · ')}</div>
                </div>
              )}
              {challenge && (
                <div className={`mt-2 rounded-xl px-3 py-2 text-[12.5px] ${beatChallenge ? 'bg-emerald-500/15 text-emerald-100' : 'bg-rose-500/10 text-rose-100'}`}>
                  <Swords className="me-1 inline h-4 w-4" />
                  {beatChallenge ? t('moto.over.beat', { name: challenge.by || '?' }) : t('moto.over.notBeat', { name: challenge.by || '?', score: challenge.score })}
                </div>
              )}
              {result.ghostSaved && <p className="mt-2 text-[11.5px] text-cyan-200/80"><Ghost className="me-1 inline h-3.5 w-3.5" />{t('moto.over.ghost')}</p>}
              {result.name && notice && <p className="mt-2 text-[11px] text-white/50">{notice === 'play.scoreSaved' ? t('lb.submittedAs', { name: result.name }) : t(notice)}</p>}

              <button
                onClick={() => startRun(result.mode)}
                className="pad-btn mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a]"
              >
                <RotateCcw className="h-4 w-4" />
                {t('moto.retry')}
                {!touch && <span className="ms-1 text-[11px] font-bold opacity-70">(R)</span>}
              </button>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  onClick={share}
                  disabled={shareState === 'busy'}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-cyan-300/40 bg-cyan-400/10 py-3 text-[13px] font-bold text-cyan-100 hover:bg-cyan-400/20"
                >
                  <Share2 className="h-4 w-4" />
                  {shareState === 'copied' ? t('moto.over.copied') : shareState === 'shared' ? t('moto.over.shared') : t('moto.over.share')}
                </button>
                <button onClick={toMenu} className="flex items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-white/5 py-3 text-[13px] text-white/80 hover:bg-white/10">
                  <Home className="h-4 w-4" />
                  {t('moto.over.menu')}
                  {!touch && <span className="text-[10px] opacity-60">(M)</span>}
                </button>
              </div>
              <Link to="/" className="mt-2 flex items-center justify-center gap-1 py-2 text-[12px] text-white/50 hover:text-white/80">
                <ArrowRight className="h-3.5 w-3.5 ltr:rotate-180" />
                {t('moto.back')}
              </Link>
            </div>
          </div>
        )}
      </GameCanvas3D>
    </div>
  )
}
