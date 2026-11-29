import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, RotateCcw, Trophy, Gauge, ChevronsUp, Play, Zap, Sparkles, ListOrdered } from 'lucide-react'
import GameCanvas3D from '../components/GameCanvas3D'
import { createBike3D } from '../game/bike3d'
import { db } from '../lib/db'
import { useI18n } from '../i18n'
import { submitScore, ensurePlayerName, getPlayerName } from '../hooks/useLeaderboard'
import { usePageMeta } from '../hooks/usePageMeta'
import useBadgeClearance from '../hooks/useBadgeClearance'

const GAME_ID = 'moto'

function Pad({ label, icon: Icon, size = 'md', onDown, onUp, tone = 'gold' }) {
  const dim = size === 'lg' ? 'h-[76px] w-[76px]' : 'h-[60px] w-[60px]'
  const skin = tone === 'cyan'
    ? 'border-cyan-300/40 bg-[#062e38]/90 text-cyan-200'
    : 'border-amber-300/40 bg-[#082731]/90 text-amber-200'
  return (
    <button
      type="button"
      aria-label={label}
      className={`pad-btn pointer-events-auto ${dim} grid place-items-center rounded-full border ${skin} shadow-[0_10px_26px_-12px_rgba(0,0,0,0.95)] backdrop-blur active:scale-95`}
      onPointerDown={(e) => {
        e.preventDefault()
        onDown && onDown()
      }}
      onPointerUp={() => onUp && onUp()}
      onPointerLeave={() => onUp && onUp()}
      onPointerCancel={() => onUp && onUp()}
      onContextMenu={(e) => e.preventDefault()}
    >
      <Icon className={size === 'lg' ? 'h-9 w-9' : 'h-6 w-6'} strokeWidth={2.2} />
    </button>
  )
}

export default function GameMoto() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const gameRef = useRef(null)
  const phaseRef = useRef('menu')
  const bestRef = useRef(0)

  const [phase, setPhase] = useState('menu')
  const [ready, setReady] = useState(false)
  const [waited, setWaited] = useState(false)
  const [best, setBest] = useState(0)
  const [finalScore, setFinalScore] = useState(0)
  const [savedName, setSavedName] = useState('')
  const [hud, setHud] = useState({ score: 0, speed: 0, coins: 0, trick: 0, tilt: 0, air: false })
  // أزرار التحكم ترتفع فوق شارة المنصة (أسفل اليمين) بقياس فعلي لمستطيلها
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
    setHud({ score: s.score || 0, speed: s.speed || 0, coins: s.coins || 0, trick: s.trick || 0, tilt: s.tilt || 0, air: !!s.airborne })
    if (s.gameOver && phaseRef.current === 'playing') {
      const sc = Number(s.score) || 0
      setFinalScore(sc)
      goPhase('over')
      if (sc > bestRef.current) {
        bestRef.current = sc
        setBest(sc)
        db.upsert('scores', { best: sc, game: GAME_ID }, GAME_ID).catch(() => {})
      }
      // الاسم نفسه الظاهر في اللوحة يُرسل مع النتيجة — لا صفوف بلا اسم
      setSavedName(ensurePlayerName() || getPlayerName())
      submitScore(GAME_ID, sc)
    }
  }

  const start = () => {
    setFinalScore(0)
    setHud({ score: 0, speed: 0, coins: 0, trick: 0, tilt: 0, air: false })
    goPhase('playing')
    if (gameRef.current) gameRef.current.start()
  }

  const hold = (action, down) => gameRef.current?.setInput(action, down)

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
        {ready && phase === 'playing' && (
          <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-2 p-3 pt-[calc(env(safe-area-inset-top,0px)+0.6rem)]">
            <div className="flex items-center gap-2">
              <div className="rounded-xl border border-amber-300/30 bg-black/55 px-3 py-1.5 text-center backdrop-blur">
                <div className="text-[9px] tracking-widest text-amber-300/60">{t('moto.score')}</div>
                <div className="font-display text-lg leading-none text-amber-100">{hud.score}</div>
              </div>
              <div className="rounded-xl border border-cyan-300/25 bg-black/50 px-2.5 py-2 text-center text-[11px] text-cyan-200/80 backdrop-blur">
                <div className="flex items-center gap-1">
                  <Gauge className="h-3 w-3" /> {hud.speed}
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-[10px] text-amber-200/70">
                  <Sparkles className="h-3 w-3" /> {hud.coins}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-black/50 px-2.5 py-2 text-[11px] text-white/65 backdrop-blur">
              <Trophy className="h-3.5 w-3.5 text-amber-300/80" />
              {best}
            </div>
          </header>
        )}

        {/* تنبيه الشقلبة */}
        {ready && phase === 'playing' && hud.trick > 0 && (
          <div className="pointer-events-none absolute inset-x-0 top-[4.6rem] z-20 text-center">
            <span className="animate-pulse rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 font-display text-sm text-amber-200">
              {t('moto.flipOk')}
            </span>
          </div>
        )}

        {/* تنبيه الهبوط المائل: اللاعب يعرف متى يستقيم قبل الأرض */}
        {ready && phase === 'playing' && hud.trick <= 0 && hud.air && Math.abs(hud.tilt) > 0.85 && (
          <div className="pointer-events-none absolute inset-x-0 top-[4.6rem] z-20 text-center">
            <span className="animate-pulse rounded-full border border-rose-300/50 bg-rose-500/20 px-3 py-1 font-display text-sm text-rose-100">
              {t('moto.tiltWarn')}
            </span>
          </div>
        )}

        {/* زر الرجوع — أعلى الشاشة، بعيداً عن أدوات الإبهام وشارة المنصة */}
        {ready && phase === 'playing' && (
          <Link
            to="/"
            className="pointer-events-auto absolute start-3 top-[calc(env(safe-area-inset-top,0px)+4.6rem)] z-20 grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-black/50 text-white/80 backdrop-blur"
            aria-label={t('moto.back')}
          >
            <ArrowRight className="h-4 w-4 ltr:rotate-180" />
          </Link>
        )}

        {/* أزرار التحكم — مرفوعة فوق منطقة شارة المنصة (أسفل اليمين) */}
        {ready && phase === 'playing' && (
          <div
            dir="ltr"
            className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 px-4"
            style={{ paddingBottom: padLift }}
          >
            <Pad
              label={t('moto.control.brake')}
              icon={Gauge}
              onDown={() => hold('down', true)}
              onUp={() => hold('down', false)}
            />
            <div className="flex items-end gap-2.5">
              <Pad
                label={t('moto.control.flip')}
                icon={RotateCcw}
                tone="cyan"
                onDown={() => hold('dash', true)}
                onUp={() => hold('dash', false)}
              />
              <Pad
                label={t('moto.control.jump')}
                icon={ChevronsUp}
                tone="cyan"
                onDown={() => hold('jump', true)}
                onUp={() => hold('jump', false)}
              />
              <Pad
                label={t('moto.control.gas')}
                icon={Zap}
                size="lg"
                onDown={() => hold('up', true)}
                onUp={() => hold('up', false)}
              />
            </div>
          </div>
        )}

        {/* شاشة البداية */}
        {ready && phase === 'menu' && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-[#05161d]/70 p-6 backdrop-blur-sm">
            <div className="panel reveal w-full max-w-sm rounded-3xl p-6 text-center">
              <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl border border-amber-300/30 bg-amber-400/10 text-3xl">
                🏍️
              </div>
              <h1 className="font-display text-2xl gold-leaf">{t('game.moto.title')}</h1>
              <p className="mt-2 text-[13px] leading-relaxed text-white/60">{t('moto.menu.desc')}</p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-white/55">
                <div className="rounded-xl border border-white/10 bg-black/30 p-2">
                  <div className="text-base">⚡</div>
                  {t('moto.control.gas')}
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-2">
                  <div className="text-base">🛑</div>
                  {t('moto.control.brake')}
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-2">
                  <div className="text-base">🔄</div>
                  {t('moto.control.flip')}
                </div>
              </div>
              <button
                onClick={start}
                className="pad-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a] shadow-lg shadow-amber-900/40"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                {t('moto.start')}
              </button>
              <p className="mt-3 text-[10px] leading-relaxed text-white/35">{t('moto.keys')}</p>
              <p className="mt-1.5 text-[10px] leading-relaxed text-amber-200/50">{t('moto.scoreNote')}</p>
            </div>
          </div>
        )}

        {/* شاشة النهاية */}
        {ready && phase === 'over' && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-[#05161d]/85 p-6 backdrop-blur-sm">
            <div className="panel reveal w-full max-w-sm rounded-3xl p-6 text-center">
              <div className="text-[11px] tracking-[0.3em] text-amber-300/60">GAME OVER</div>
              <h2 className="mt-1 font-display text-2xl text-white/95">{t('moto.over.title')}</h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-amber-300/25 bg-amber-400/10 p-3">
                  <div className="text-[10px] text-amber-200/70">{t('moto.over.score')}</div>
                  <div className="font-display text-2xl text-amber-100">{finalScore}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
                  <div className="text-[10px] text-white/45">{t('moto.over.best')}</div>
                  <div className="font-display text-2xl text-white/85">{best}</div>
                </div>
              </div>
              {savedName && (
                <p className="mt-3 text-[11px] text-white/45">{t('lb.submittedAs', { name: savedName })}</p>
              )}
              <button
                onClick={start}
                className="pad-btn mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a]"
              >
                <RotateCcw className="h-4 w-4" />
                {t('moto.retry')}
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
