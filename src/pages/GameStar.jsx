import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, RotateCcw, Trophy, Play, Zap, Shield, Layers, Send, ListOrdered } from 'lucide-react'
import GameCanvas3D from '../components/GameCanvas3D'
import GameTouchPad from '../components/GameTouchPad'
import { createStar3D } from '../game/star3d'
import { db } from '../lib/db'
import { useI18n } from '../i18n'
import { gameTitleIn } from '../site'
import { ensurePlayerName, submitScore } from '../hooks/useLeaderboard'
import { usePageMeta } from '../hooks/usePageMeta'

const GAME_ID = 'star'

export default function GameStar() {
  const { t, lang } = useI18n()
  const starTitle = gameTitleIn('star', lang)
  const navigate = useNavigate()
  const gameRef = useRef(null)
  const phaseRef = useRef('menu')
  const bestRef = useRef(0)

  const [padInput, setPadInput] = useState(null)

  usePageMeta({
    title: `${starTitle} | King Game`,
    description: t('game.star.sub'),
    full: true,
  })

  const [phase, setPhase] = useState('menu')
  const [ready, setReady] = useState(false)
  const [waited, setWaited] = useState(false)
  const [best, setBest] = useState(0)
  const [finalScore, setFinalScore] = useState(0)
  const [name, setName] = useState(() => ensurePlayerName())
  const [sent, setSent] = useState(false)
  const [hud, setHud] = useState({ score: 0, shield: 100, level: 1, kills: 0, hurt: false })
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

  useEffect(() => {
    const id = window.setTimeout(() => setWaited(true), 9000)
    return () => window.clearTimeout(id)
  }, [])

  const onFrame = (s) => {
    if (!s) return
    setHud({
      score: s.score || 0,
      shield: s.health ?? 100,
      level: s.wave || 1,
      kills: s.kills || 0,
      hurt: !!s.hurt,
    })
    if (s.gameOver && phaseRef.current === 'playing') {
      const sc = Number(s.score) || 0
      setFinalScore(sc)
      setSent(false)
      goPhase('over')
      if (sc > bestRef.current) {
        bestRef.current = sc
        setBest(sc)
        db.upsert('scores', { best: sc, game: GAME_ID }, GAME_ID).catch(() => {})
      }
    }
  }

  const start = () => {
    setFinalScore(0)
    setSent(false)
    setHud({ score: 0, shield: 100, level: 1, kills: 0, hurt: false })
    goPhase('playing')
    if (gameRef.current) gameRef.current.start()
  }

  const shieldPct = Math.max(0, Math.min(100, hud.shield))

  return (
    <div className="fixed inset-0 bg-[#040a12]">
      <GameCanvas3D
        setup={createStar3D}
        onReady={(game) => {
          gameRef.current = game
          setPadInput(game.input || null)
          setReady(true)
        }}
        onFrame={onFrame}
      >
        {!ready && !waited && (
          <div className="pointer-events-auto absolute inset-0 z-30 grid place-items-center bg-[#040a12]">
            <div className="flex flex-col items-center gap-3">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-cyan-300/25 border-t-amber-300" />
              <div className="font-display text-lg text-amber-200">{t('star.loading')}</div>
            </div>
          </div>
        )}

        {ready && phase === 'playing' && (
          <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 pt-[calc(env(safe-area-inset-top,0px)+0.6rem)]">
            <div className="min-w-[132px] rounded-xl border border-white/12 bg-black/55 px-3 py-2 backdrop-blur">
              <div className="flex items-center gap-1.5 text-[10px] text-cyan-200/80">
                <Shield className={`h-3 w-3 ${hud.hurt ? 'animate-ping' : ''}`} />
                {shieldPct}
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-amber-300 transition-[width] duration-200"
                  style={{ width: `${shieldPct}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-xl border border-cyan-300/25 bg-black/50 px-2.5 py-2 text-center text-[11px] text-cyan-200/85 backdrop-blur">
                <div className="flex items-center gap-1">
                  <Layers className="h-3 w-3" /> {hud.level}
                </div>
                <div className="mt-0.5 text-[10px] text-white/50">
                  {hud.kills} {t('star.kills')}
                </div>
              </div>
              <div className="rounded-xl border border-amber-300/30 bg-black/55 px-3 py-1.5 text-center backdrop-blur">
                <div className="text-[9px] tracking-widest text-amber-300/60">{t('star.score')}</div>
                <div className="font-display text-lg leading-none text-amber-100">{hud.score}</div>
              </div>
              <div className="hidden items-center gap-1.5 rounded-xl border border-white/[0.12] bg-black/50 px-2.5 py-2 text-[11px] text-white/65 backdrop-blur sm:flex">
                <Trophy className="h-3.5 w-3.5 text-amber-300/80" />
                {best}
              </div>
            </div>
          </header>
        )}

        {ready && phase === 'menu' && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-[#040a12]/70 p-6 backdrop-blur-sm">
            <div className="panel reveal w-full max-w-sm rounded-3xl p-6 text-center">
              <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl border border-cyan-300/30 bg-cyan-400/10 text-3xl">
                🚀
              </div>
              <h1 className="font-display text-2xl gold-leaf">{starTitle}</h1>
              <p className="mt-2 text-[13px] leading-relaxed text-white/60">{t('star.menu.desc')}</p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-white/55">
                <div className="rounded-xl border border-white/10 bg-black/30 p-2">
                  <div className="text-base">🕹️</div>
                  {t('star.move')}
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-2">
                  <div className="text-base">⚡</div>
                  {t('star.fire')}
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-2">
                  <div className="text-base">🛡️</div>
                  {t('star.dodge')}
                </div>
              </div>
              <button
                onClick={start}
                className="pad-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a] shadow-lg shadow-amber-900/40"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                {t('star.start')}
              </button>
              <p className="mt-3 text-[10px] leading-relaxed text-white/35">{t('star.keys')}</p>
            </div>
          </div>
        )}

        {ready && phase === 'over' && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-[#040a12]/85 p-6 backdrop-blur-sm">
            <div className="panel reveal w-full max-w-sm rounded-3xl p-6 text-center">
              <div className="text-[11px] tracking-[0.3em] text-cyan-300/70">GAME OVER</div>
              <h2 className="mt-1 font-display text-2xl text-white/95">{t('star.over.title')}</h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-amber-300/25 bg-amber-400/10 p-3">
                  <div className="text-[10px] text-amber-200/70">{t('star.score')}</div>
                  <div className="font-display text-2xl text-amber-100">{finalScore}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
                  <div className="text-[10px] text-white/45">{t('star.kills')}</div>
                  <div className="font-display text-2xl text-white/85">{hud.kills}</div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-2xl border border-white/10 bg-black/25 p-2">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={18}
                  placeholder={t('lb.namePlaceholder')}
                  className="select-text min-w-0 flex-1 bg-transparent px-2 py-1.5 text-[13px] text-white/85 outline-none placeholder:text-white/30"
                />
                <button
                  onClick={() => {
                    submitScore(GAME_ID, finalScore, name).then(() => {
                      setName(ensurePlayerName())
                      setSent(true)
                    })
                  }}
                  disabled={sent}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400/20 px-3 py-1.5 text-[11px] font-bold text-amber-200 transition hover:bg-amber-400 hover:text-[#20160a] disabled:opacity-50"
                >
                  <Send className="h-3 w-3" />
                  {sent ? t('lb.saved') : t('lb.save')}
                </button>
              </div>

              <button
                onClick={start}
                className="pad-btn mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a]"
              >
                <RotateCcw className="h-4 w-4" />
                {t('star.retry')}
              </button>
              <button
                onClick={() => navigate('/', { state: { lbTab: GAME_ID } })}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-400/35 bg-amber-400/10 py-3 text-sm font-bold text-amber-200 transition hover:bg-amber-400/20"
              >
                <ListOrdered className="h-4 w-4" />
                {t('lb.openTab', { tab: t('game.star.tag') })}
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

        {ready && phase === 'playing' && (
          <>
            <Link
              to="/"
              className="pointer-events-auto absolute start-4 top-[calc(env(safe-area-inset-top,0px)+4.6rem)] z-20 grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-black/50 text-white/80 backdrop-blur"
              aria-label={t('moto.back')}
            >
              <ArrowRight className="h-4 w-4 ltr:rotate-180" />
            </Link>
            <div className="pointer-events-none absolute bottom-[calc(env(safe-area-inset-bottom,0px)+1rem)] left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[11px] text-white/60 backdrop-blur md:flex">
              <Zap className="h-3.5 w-3.5 text-amber-300/80" />
              {t('star.keys')}
            </div>
          </>
        )}
      </GameCanvas3D>

      {/* عصا التحكّم وزر الإطلاق — مرسومة فعلياً على أجهزة اللمس، بعيدة عن شارة المنصة */}
      <GameTouchPad
        input={padInput}
        joystick
        active={phase === 'playing'}
        buttons={[{ action: 'fire', label: t('star.fire') }]}
      />
    </div>
  )
}
