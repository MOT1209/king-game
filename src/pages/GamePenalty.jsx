import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Home, Pause, Play, RotateCcw, Trophy, Volume2, VolumeX, Wind, X } from 'lucide-react'
import GameCanvas3D from '../components/GameCanvas3D'
import { createPenalty3D } from '../game/penalty3d'
import { MAX_MISSES } from '../game/penaltyLogic'
import { db } from '../lib/db'
import { sound } from '../lib/sound'
import { useI18n } from '../i18n'
import { gameTitleIn } from '../site'
import { ensurePlayerName, submitScore } from '../hooks/useLeaderboard'
import { scoreNoticeKey } from '../lib/pendingScores'
import { usePageMeta } from '../hooks/usePageMeta'

const GAME_ID = 'penalty'
const HUD0 = { score: 0, goals: 0, misses: 0, bestStreak: 0, mult: 1, level: 1, wind: 0, phase: 'aim', last: null }
const OVERLAY = 'pointer-events-auto absolute inset-0 z-30 flex overflow-y-auto bg-[#06180d]/70 p-6 backdrop-blur-sm'
const PANEL = 'panel reveal m-auto w-full max-w-sm rounded-3xl p-6 text-center'
const PRIMARY = 'pad-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a] shadow-lg shadow-amber-900/40'
const SECONDARY = 'mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/[0.12] bg-white/5 py-3 text-sm text-white/75 transition hover:bg-white/10'
const CHIP = 'rounded-xl border border-white/15 bg-black/55 px-3 py-1.5 text-center text-white/85 backdrop-blur'

export default function GamePenalty() {
  const { t, lang } = useI18n()
  const title = gameTitleIn(GAME_ID, lang)
  const gameRef = useRef(null)
  const phaseRef = useRef('menu')
  const bestRef = useRef(0)
  const [phase, setPhase] = useState('menu')
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const [hud, setHud] = useState(HUD0)
  const [best, setBest] = useState(0)
  const [newBest, setNewBest] = useState(false)
  const [notice, setNotice] = useState('')
  const [muted, setMuted] = useState(() => !!sound.muted)

  usePageMeta({ title: `${title} | King Game`, description: t('game.penalty.sub'), full: true })

  const goPhase = (p) => {
    phaseRef.current = p
    setPhase(p)
  }

  useEffect(() => {
    db.get('scores', GAME_ID)
      .then((row) => {
        bestRef.current = Math.max(bestRef.current, Number(row && row.best) || 0)
        setBest(bestRef.current)
      })
      .catch(() => {})
  }, [])

  /** يحفظ الجولة ويرسلها؛ مرة واحدة لكل جولة تنتهي أو تُترك */
  const bankRun = (s) => {
    const isBest = s.score > bestRef.current
    setNewBest(isBest)
    if (!s.score) return
    if (isBest) {
      bestRef.current = s.score
      setBest(s.score)
      db.upsert('scores', { best: s.score, game: GAME_ID }, GAME_ID).catch(() => {})
    }
    submitScore(GAME_ID, s.score, ensurePlayerName(), { goals: s.goals, streak: s.bestStreak }).then((row) => setNotice(scoreNoticeKey(row)))
  }

  const onFrame = (s) => {
    if (phaseRef.current !== 'playing') return
    setHud(s)
    if (s.gameOver) {
      bankRun(s)
      goPhase('over')
    }
  }

  const start = () => {
    setHud(HUD0)
    setNotice('')
    setPaused(false)
    gameRef.current.start()
    goPhase('playing')
  }

  const pause = (on) => {
    if (phaseRef.current !== 'playing' || !gameRef.current) return
    gameRef.current.setPaused(on)
    setPaused(on)
  }

  const leaveRun = () => {
    bankRun(gameRef.current.state())
    gameRef.current.abort()
    setPaused(false)
    goPhase('menu')
  }

  // P / Esc للإيقاف، وإيقاف تلقائي عند إخفاء الصفحة
  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat || (e.code !== 'KeyP' && e.code !== 'Escape') || phaseRef.current !== 'playing') return
      e.preventDefault()
      pause(!gameRef.current.isPaused())
    }
    const onHide = () => document.hidden && pause(true)
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [])

  const toggleMute = () => {
    sound.muted = !muted
    setMuted(!muted)
  }

  const muteButton = (
    <button onClick={toggleMute} aria-pressed={!muted} className={SECONDARY}>
      {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      {t('moto.settings.sound')}
    </button>
  )
  const homeLink = (
    <Link to="/" className={SECONDARY}>
      <Home className="h-4 w-4" />
      {t('moto.back')}
    </Link>
  )
  const last = hud.phase === 'result' ? hud.last : null

  return (
    <div className="fixed inset-0 bg-[#0c2a14]">
      <GameCanvas3D
        setup={createPenalty3D}
        onReady={(game) => {
          gameRef.current = game
          setReady(true)
        }}
        onFrame={onFrame}
      >
        {ready && phase === 'playing' && (
          <>
            <header className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 pt-[calc(env(safe-area-inset-top,0px)+0.6rem)]">
              <button
                onClick={() => pause(true)}
                className="pointer-events-auto grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-black/55 text-white/85 backdrop-blur"
                aria-label={t('arena.pause.btn')}
              >
                <Pause className="h-4 w-4" />
              </button>
              <div className={CHIP}>
                <div className="font-display text-2xl leading-none text-amber-100">{hud.score}</div>
                <div className="mt-1 text-[11px] text-amber-200/80">×{hud.mult}</div>
              </div>
              <div className={CHIP}>
                <div className="text-[11px]">{t('star.level')} {hud.level}</div>
                <div className="mt-1 flex justify-center gap-1" role="img" aria-label={t('penalty.misses', { n: hud.misses, max: MAX_MISSES })}>
                  {Array.from({ length: MAX_MISSES }, (_, i) => (
                    <span key={i} className={`grid h-4 w-4 place-items-center rounded-full ${i < hud.misses ? 'bg-rose-500 text-white' : 'bg-white/20'}`}>
                      {i < hud.misses && <X className="h-3 w-3" />}
                    </span>
                  ))}
                </div>
              </div>
            </header>
            {hud.wind !== 0 && (
              <div dir="ltr" className={`absolute left-1/2 top-[calc(env(safe-area-inset-top,0px)+5.2rem)] flex -translate-x-1/2 items-center gap-1.5 text-[12px] ${CHIP}`}>
                <Wind className="h-3.5 w-3.5 text-cyan-200" />
                <span aria-hidden="true">{hud.wind > 0 ? '→' : '←'}</span> {Math.abs(hud.wind).toFixed(1)} m
              </div>
            )}
            {last && (
              <div key={last.id} className="reveal absolute inset-x-0 top-[24%] text-center" role="status">
                <div className={`font-display text-4xl drop-shadow-[0_3px_10px_rgba(0,0,0,.85)] ${last.kind === 'goal' ? 'text-amber-200' : 'text-rose-200'}`}>
                  {t(`penalty.${last.kind}`)} {last.points > 0 && `+${last.points}`}
                </div>
                {(last.corner || last.target) && (
                  <div className="mt-1 text-[14px] font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,.9)]">
                    {[last.corner && t('penalty.corner'), last.target && t('penalty.target')].filter(Boolean).join(' · ')}
                  </div>
                )}
              </div>
            )}
            {hud.goals + hud.misses === 0 && hud.phase === 'aim' && (
              <div className="absolute inset-x-6 bottom-[calc(env(safe-area-inset-bottom,0px)+1.2rem)] text-center text-[13px] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,.9)]">
                {t('penalty.how')}
              </div>
            )}
          </>
        )}

        {ready && phase === 'playing' && paused && (
          <div className={OVERLAY}>
            <div className={PANEL}>
              <h2 className="font-display text-2xl text-amber-100">{t('arena.pause.title')}</h2>
              <button onClick={() => pause(false)} className={PRIMARY}>
                <Play className="h-4 w-4" fill="currentColor" />
                {t('arena.pause.resume')}
              </button>
              {muteButton}
              <button onClick={leaveRun} className={SECONDARY}>{t('arena.pause.menu')}</button>
            </div>
          </div>
        )}

        {ready && phase === 'menu' && (
          <div className={OVERLAY}>
            <div className={PANEL}>
              <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl border border-emerald-300/30 bg-emerald-400/10 text-3xl">⚽</div>
              <h1 className="font-display text-2xl gold-leaf">{title}</h1>
              <p className="mt-2 text-[13px] leading-relaxed text-white/70">{t('penalty.how')}</p>
              <ul className="mt-4 space-y-1.5 rounded-2xl border border-white/10 bg-black/30 p-3 text-start text-[12px] text-white/70">
                {['goal', 'corner', 'target', 'streak', 'over'].map((k) => (
                  <li key={k}>{t(`penalty.rule.${k}`, { n: MAX_MISSES })}</li>
                ))}
              </ul>
              {best > 0 && (
                <div className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-amber-200">
                  <Trophy className="h-4 w-4" /> {best}
                </div>
              )}
              <button onClick={start} className={PRIMARY}>
                <Play className="h-4 w-4" fill="currentColor" />
                {t('star.start')}
              </button>
              {muteButton}
              {homeLink}
            </div>
          </div>
        )}

        {ready && phase === 'over' && (
          <div className={OVERLAY}>
            <div className={PANEL}>
              <h2 className="font-display text-2xl text-white/95">{t('penalty.over')}</h2>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[['star.score', hud.score], ['penalty.goals', hud.goals], ['penalty.streak', hud.bestStreak]].map(([k, n]) => (
                  <div key={k} className="rounded-2xl border border-white/10 bg-black/30 p-3">
                    <div className="text-[10px] text-white/55">{t(k)}</div>
                    <div className="font-display text-2xl text-amber-100">{n}</div>
                  </div>
                ))}
              </div>
              {newBest && <p className="mt-3 text-[13px] font-bold text-amber-200">{t('penalty.newBest')}</p>}
              {notice && <p className="mt-2 text-[11px] text-white/55">{t(notice)}</p>}
              <button onClick={start} className={PRIMARY}>
                <RotateCcw className="h-4 w-4" />
                {t('star.retry')}
              </button>
              <button onClick={() => goPhase('menu')} className={SECONDARY}>{t('arena.pause.menu')}</button>
              {homeLink}
            </div>
          </div>
        )}
      </GameCanvas3D>
    </div>
  )
}
