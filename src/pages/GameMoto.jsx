import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight, RotateCcw, Trophy, Gauge, ChevronsUp, Play, Zap, Sparkles, ListOrdered,
  ChevronLeft, ChevronRight, Pause, Hand, Flag,
} from 'lucide-react'
import GameCanvas3D from '../components/GameCanvas3D'
import { useGameTouch } from '../components/GameTouchPad'
import { createBike3D } from '../game/bike3d'
import { db } from '../lib/db'
import { useI18n } from '../i18n'
import { submitScore, ensurePlayerName, getPlayerName } from '../hooks/useLeaderboard'
import { usePageMeta } from '../hooks/usePageMeta'
import useBadgeClearance from '../hooks/useBadgeClearance'

const GAME_ID = 'moto'

function vibrate(pattern) {
  try {
    if (navigator.vibrate) navigator.vibrate(pattern)
  } catch {
    /* غير مدعوم */
  }
}

/** زر لمس يلتقط مؤشره الخاص — يعمل مع زر آخر في الوقت نفسه (لمس متعدد) */
function Pad({ label, icon: Icon, size = 'md', onDown, onUp, tone = 'gold', caption }) {
  const dim = size === 'lg' ? 'h-[84px] w-[84px]' : size === 'sm' ? 'h-[52px] w-[52px]' : 'h-[64px] w-[64px]'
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
        <Icon className={size === 'lg' ? 'h-10 w-10' : size === 'sm' ? 'h-5 w-5' : 'h-7 w-7'} strokeWidth={2.3} />
      </button>
      {caption && <span className="pointer-events-none text-[10px] font-bold text-white/70 drop-shadow">{caption}</span>}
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

export default function GameMoto() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const touch = useGameTouch()
  const gameRef = useRef(null)
  const phaseRef = useRef('menu')
  const bestRef = useRef(0)
  const lastTrick = useRef(0)
  const lastBoost = useRef(0)

  const [phase, setPhase] = useState('menu') // menu | playing | paused | over
  const [ready, setReady] = useState(false)
  const [waited, setWaited] = useState(false)
  const [best, setBest] = useState(0)
  const [result, setResult] = useState({ score: 0, distance: 0, coins: 0, flips: 0, reason: '' })
  const [newBest, setNewBest] = useState(false)
  const [savedName, setSavedName] = useState('')
  const [hud, setHud] = useState({ score: 0, speed: 0, coins: 0, trick: 0, boost: 0, tilt: 0, air: false, hint: '', distance: 0 })
  const [legend, setLegend] = useState(true)
  const padLift = useBadgeClearance(72)

  usePageMeta({
    title: `${t('game.moto.title')} | King Game`,
    description: t('game.moto.sub'),
    full: true,
  })

  const goPhase = (p) => {
    phaseRef.current = p
    setPhase(p)
  }

  useEffect(() => {
    db.get('scores', GAME_ID)
      .then((row) => {
        const b = row ? Number(row.best) || 0 : 0
        bestRef.current = b
        setBest(b)
      })
      .catch(() => {})
  }, [])

  // لا تبقَ شاشة التحضير أبدية إن تعذّر تشغيل الرسوم ثلاثية الأبعاد
  useEffect(() => {
    const id = window.setTimeout(() => setWaited(true), 9000)
    return () => window.clearTimeout(id)
  }, [])

  const onFrame = (s) => {
    if (!s) return
    setHud({
      score: s.score || 0, speed: s.speed || 0, coins: s.coins || 0, trick: s.trick || 0, boost: s.boost || 0,
      tilt: s.tilt || 0, air: !!s.airborne, hint: s.hint || '', distance: s.distance || 0,
    })
    if (s.trick > 0 && lastTrick.current <= 0) vibrate(18)
    if (s.boost > 0 && lastBoost.current <= 0) vibrate(10)
    lastTrick.current = s.trick
    lastBoost.current = s.boost
    if (s.gameOver && (phaseRef.current === 'playing' || phaseRef.current === 'paused')) {
      const sc = Number(s.score) || 0
      setResult({ score: sc, distance: s.distance || 0, coins: s.coins || 0, flips: s.flips || 0, reason: s.reason || '' })
      goPhase('over')
      vibrate([40, 30, 70])
      const isBest = sc > bestRef.current
      setNewBest(isBest)
      if (isBest) {
        bestRef.current = sc
        setBest(sc)
        db.upsert('scores', { best: sc, game: GAME_ID }, GAME_ID).catch(() => {})
      }
      // الاسم نفسه الظاهر في اللوحة يُرسل مع النتيجة — لا صفوف بلا اسم
      setSavedName(ensurePlayerName() || getPlayerName())
      submitScore(GAME_ID, sc)
    }
  }

  const start = useCallback(() => {
    setHud({ score: 0, speed: 0, coins: 0, trick: 0, boost: 0, tilt: 0, air: false, hint: '', distance: 0 })
    setLegend(true)
    goPhase('playing')
    if (gameRef.current) gameRef.current.start()
  }, [])

  const setPaused = useCallback((v) => {
    const g = gameRef.current
    if (!g) return
    if (v && phaseRef.current === 'playing') {
      g.setPaused(true)
      goPhase('paused')
    } else if (!v && phaseRef.current === 'paused') {
      g.setPaused(false)
      goPhase('playing')
    }
  }, [])

  // مفاتيح الكمبيوتر خارج اللعب: Enter/Space يبدأ، R يعيد، P/Esc إيقاف مؤقت
  useEffect(() => {
    const onKey = (e) => {
      const el = e.target
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName || ''))) return
      if (!ready || e.repeat) return
      const p = phaseRef.current
      if ((e.code === 'KeyP' || e.code === 'Escape') && (p === 'playing' || p === 'paused')) {
        e.preventDefault()
        setPaused(p === 'playing')
      } else if ((e.code === 'Enter' || e.code === 'Space') && (p === 'menu' || p === 'over')) {
        e.preventDefault()
        start()
      } else if (e.code === 'KeyR' && (p === 'over' || p === 'paused')) {
        e.preventDefault()
        if (p === 'paused') gameRef.current?.setPaused(false)
        start()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ready, start, setPaused])

  // إخفاء دليل المفاتيح بعد ثوانٍ من بدء الجولة
  useEffect(() => {
    if (phase !== 'playing' || !legend) return
    const id = window.setTimeout(() => setLegend(false), 7000)
    return () => window.clearTimeout(id)
  }, [phase, legend])

  // إيقاف مؤقت تلقائي عند مغادرة التبويب
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) setPaused(true)
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [setPaused])

  const hold = (action, down) => gameRef.current?.setInput(action, down)
  const playing = ready && phase === 'playing'

  const hintText =
    hud.hint === 'jump' ? t('moto.hint.jump') : hud.hint === 'steerLeft' ? t('moto.hint.left') : hud.hint === 'steerRight' ? t('moto.hint.right') : ''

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
        {/* شاشة التحضير */}
        {!ready && !waited && (
          <div className="pointer-events-auto absolute inset-0 z-30 grid place-items-center bg-[#05161d]">
            <div className="flex flex-col items-center gap-3">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-cyan-300/25 border-t-amber-300" />
              <div className="font-display text-lg text-amber-200">{t('moto.loading.title')}</div>
              <div className="text-[11px] text-white/40">{t('moto.loading.sub')}</div>
            </div>
          </div>
        )}

        {/* شريط المعلومات */}
        {ready && (phase === 'playing' || phase === 'paused') && (
          <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-2 p-3 pt-[calc(env(safe-area-inset-top,0px)+0.6rem)]">
            <div className="flex items-center gap-2">
              <Link
                to="/"
                className="pointer-events-auto grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-black/50 text-white/80 backdrop-blur"
                aria-label={t('moto.back')}
              >
                <ArrowRight className="h-4 w-4 ltr:rotate-180" />
              </Link>
              <div className="rounded-xl border border-amber-300/30 bg-black/55 px-3 py-1.5 text-center backdrop-blur">
                <div className="text-[9px] tracking-widest text-amber-300/70">{t('moto.score')}</div>
                <div className="font-display text-xl leading-none text-amber-100 tabular-nums">{hud.score}</div>
              </div>
              <div className="hidden rounded-xl border border-cyan-300/25 bg-black/50 px-2.5 py-1.5 text-[11px] text-cyan-100/90 backdrop-blur sm:block">
                <div className="flex items-center gap-1 tabular-nums">
                  <Gauge className="h-3 w-3" /> {hud.speed}
                  <span className="ms-2 flex items-center gap-1 text-white/70"><Flag className="h-3 w-3" /> {hud.distance}m</span>
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-[10px] text-amber-200/80 tabular-nums">
                  <Sparkles className="h-3 w-3" /> {hud.coins}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-black/50 px-2.5 py-2 text-[12px] text-white/75 backdrop-blur tabular-nums">
                <Trophy className="h-3.5 w-3.5 text-amber-300/80" />
                {best}
              </div>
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

        {/* تنبيهات وسط أعلى الشاشة: شقلبة، تعزيز، ميلان خطر، تلميح */}
        {playing && (
          <div className="pointer-events-none absolute inset-x-0 top-[calc(env(safe-area-inset-top,0px)+4.4rem)] z-20 flex flex-col items-center gap-1.5">
            {hud.trick > 0 && (
              <span className="animate-pulse rounded-full border border-amber-300/50 bg-amber-400/20 px-3 py-1 font-display text-sm text-amber-100">
                {t('moto.flipOk')}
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

        {/* دليل مفاتيح الكمبيوتر — يظهر أول الجولة ثم يختفي */}
        {playing && !touch && legend && (
          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center px-4">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border border-white/15 bg-black/55 px-4 py-2.5 text-[12px] text-white/80 backdrop-blur" dir="ltr">
              <span className="flex items-center gap-1.5"><Key>↑</Key><Key>W</Key> {t('moto.control.gas')}</span>
              <span className="flex items-center gap-1.5"><Key>↓</Key><Key>S</Key> {t('moto.control.brake')}</span>
              <span className="flex items-center gap-1.5"><Key>←</Key><Key>→</Key> {t('moto.control.steer')}</span>
              <span className="flex items-center gap-1.5"><Key>Space</Key> {t('moto.control.jump')}</span>
              <span className="flex items-center gap-1.5"><Key>Shift</Key> {t('moto.control.flip')}</span>
              <span className="flex items-center gap-1.5"><Key>P</Key> {t('moto.pause')}</span>
            </div>
          </div>
        )}

        {/* أزرار اللمس: التوجيه والفرامل يساراً، الغاز والقفز والشقلبة يميناً */}
        {playing && touch && (
          <div
            dir="ltr"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 px-3"
            style={{ paddingBottom: `calc(${padLift}px + env(safe-area-inset-bottom, 0px))` }}
          >
            <div className="flex flex-col items-start gap-2">
              <Pad
                label={t('moto.control.brake')}
                caption={t('moto.control.brake')}
                icon={Hand}
                size="sm"
                tone="red"
                onDown={() => hold('down', true)}
                onUp={() => hold('down', false)}
              />
              <div className="flex items-end gap-2">
                <Pad
                  label={t('moto.control.left')}
                  icon={ChevronLeft}
                  tone="white"
                  onDown={() => hold('left', true)}
                  onUp={() => hold('left', false)}
                />
                <Pad
                  label={t('moto.control.right')}
                  icon={ChevronRight}
                  tone="white"
                  onDown={() => hold('right', true)}
                  onUp={() => hold('right', false)}
                />
              </div>
            </div>
            <div className="flex items-end gap-2">
              <div className="flex flex-col items-center gap-2">
                <Pad
                  label={t('moto.control.flip')}
                  caption={t('moto.control.flip')}
                  icon={RotateCcw}
                  size="sm"
                  tone="cyan"
                  onDown={() => hold('dash', true)}
                  onUp={() => hold('dash', false)}
                />
                <Pad
                  label={t('moto.control.jump')}
                  caption={t('moto.control.jump')}
                  icon={ChevronsUp}
                  tone="cyan"
                  onDown={() => hold('jump', true)}
                  onUp={() => hold('jump', false)}
                />
              </div>
              <Pad
                label={t('moto.control.gas')}
                caption={t('moto.control.gas')}
                icon={Zap}
                size="lg"
                onDown={() => hold('up', true)}
                onUp={() => hold('up', false)}
              />
            </div>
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
                  start()
                }}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 py-3 text-sm text-white/80 hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                {t('moto.restart')}
              </button>
              <Link to="/" className="mt-2 block rounded-2xl border border-white/[0.12] py-3 text-sm text-white/60 hover:bg-white/5">
                {t('moto.back')}
              </Link>
              {!touch && <p className="mt-3 text-[11px] text-white/45">{t('moto.keys.pause')}</p>}
            </div>
          </div>
        )}

        {/* شاشة البداية */}
        {ready && phase === 'menu' && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center overflow-y-auto bg-gradient-to-t from-[#05161d]/90 via-[#05161d]/30 to-transparent p-6 md:items-end md:pb-10">
            <div className="panel reveal w-full max-w-sm rounded-3xl p-6 text-center">
              <h1 className="font-display text-2xl gold-leaf">{t('game.moto.title')}</h1>
              <p className="mt-2 text-[13px] leading-relaxed text-white/70">{t('moto.menu.desc')}</p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-white/70">
                <div className="rounded-xl border border-white/10 bg-black/30 p-2">
                  <div className="text-base">🕳️</div>
                  {t('moto.menu.pits')}
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-2">
                  <div className="text-base">🚧</div>
                  {t('moto.menu.barriers')}
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-2">
                  <div className="text-base">⚡</div>
                  {t('moto.menu.boost')}
                </div>
              </div>
              <button
                onClick={start}
                className="pad-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a] shadow-lg shadow-amber-900/40"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                {t('moto.start')}
              </button>
              <p className="mt-3 text-[11px] leading-relaxed text-white/50">{touch ? t('moto.touchKeys') : t('moto.keys')}</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-amber-200/60">{t('moto.scoreNote')}</p>
            </div>
          </div>
        )}

        {/* شاشة النهاية */}
        {ready && phase === 'over' && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-[#05161d]/80 p-6 backdrop-blur-sm">
            <div className="panel reveal w-full max-w-sm rounded-3xl p-6 text-center">
              <div className="text-[11px] tracking-[0.3em] text-amber-300/70">GAME OVER</div>
              <h2 className="mt-1 font-display text-2xl text-white/95">{t('moto.over.title')}</h2>
              {result.reason && <p className="mt-1 text-[12.5px] text-rose-200/90">{t('moto.reason.' + result.reason)}</p>}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-amber-300/25 bg-amber-400/10 p-3">
                  <div className="text-[11px] text-amber-200/80">{t('moto.over.score')}</div>
                  <div className="font-display text-2xl text-amber-100 tabular-nums">{result.score}</div>
                  {newBest && <div className="mt-0.5 text-[10px] font-bold text-amber-300">{t('moto.newBest')}</div>}
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
                  <div className="text-[11px] text-white/55">{t('moto.over.best')}</div>
                  <div className="font-display text-2xl text-white/85 tabular-nums">{best}</div>
                </div>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 text-[11px] text-white/65">
                <div className="rounded-xl bg-white/[0.04] py-1.5"><Flag className="mx-auto mb-0.5 h-3.5 w-3.5 text-cyan-300/80" />{result.distance}m</div>
                <div className="rounded-xl bg-white/[0.04] py-1.5"><Sparkles className="mx-auto mb-0.5 h-3.5 w-3.5 text-amber-300/80" />{result.coins}</div>
                <div className="rounded-xl bg-white/[0.04] py-1.5"><RotateCcw className="mx-auto mb-0.5 h-3.5 w-3.5 text-cyan-300/80" />{result.flips}</div>
              </div>
              {savedName && <p className="mt-3 text-[11px] text-white/50">{t('lb.submittedAs', { name: savedName })}</p>}
              <button
                onClick={start}
                className="pad-btn mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a]"
              >
                <RotateCcw className="h-4 w-4" />
                {t('moto.retry')}
                {!touch && <span className="ms-1 text-[11px] font-bold opacity-70">(R)</span>}
              </button>
              <button
                onClick={() => navigate('/', { state: { lbTab: GAME_ID } })}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-400/35 bg-amber-400/10 py-3 text-sm font-bold text-amber-200 transition hover:bg-amber-400/20"
              >
                <ListOrdered className="h-4 w-4" />
                {t('lb.openTab', { tab: t('game.moto.tag') })}
              </button>
              <Link
                to="/"
                className="mt-2 block rounded-2xl border border-white/[0.12] bg-white/5 py-3 text-sm text-white/70 transition hover:bg-white/10"
              >
                {t('moto.back')}
              </Link>
            </div>
          </div>
        )}
      </GameCanvas3D>
    </div>
  )
}
