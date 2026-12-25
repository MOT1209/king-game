import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pause, RotateCcw, Trophy, Play, Swords, Heart, Flag, Settings, X, Home, Coins } from 'lucide-react'
import GameCanvas3D from '../components/GameCanvas3D'
import ArenaTouchPad from '../components/ArenaTouchPad'
import { useGameTouch } from '../components/GameTouchPad'
import { createArena3D } from '../game/arena3d'
import { loadArenaSettings, saveArenaSettings, vibrate } from '../game/arenaSettings'
import { sound } from '../lib/sound'
import { db } from '../lib/db'
import SaveStatus from '../components/SaveStatus'
import { useCloudSave } from '../hooks/useCloudSave'
import { useI18n } from '../i18n'
import { gameTitleIn } from '../site'
import { submitScore, ensurePlayerName } from '../hooks/useLeaderboard'
import { usePageMeta } from '../hooks/usePageMeta'
import { bumpPlayCount } from '../lib/backend'
import { scoreNoticeKey } from '../lib/pendingScores'
import { runParams, finishRun, buyItem, buyUpgrade, lookOf, todayKey } from '../game/arenaLogic'
import { loadLocal, saveProfile } from '../game/arenaProfile'
import ArenaMenu from './arena/ArenaMenu'

const GAME_ID = 'arena'
const DAILY_ID = 'arena-daily'

export default function GameArena() {
  const { t, lang } = useI18n()
  const arenaTitle = gameTitleIn('arena', lang)
  const gameRef = useRef(null)
  const phaseRef = useRef('menu')
  const bestRef = useRef(0)

  const [padInput, setPadInput] = useState(null)
  const [settings, setSettings] = useState(loadArenaSettings)
  const [showSettings, setShowSettings] = useState(false)
  const [muted, setMuted] = useState(() => !!sound.muted)
  const touch = useGameTouch()
  const settingsRef = useRef(settings)
  const [savedName, setSavedName] = useState('')
  const [notice, setNotice] = useState('')
  // الملف الدائم: المحفظة والمخزن وسجل تحدّي اليوم
  const [profile, setProfile] = useState(loadLocal)
  const profileRef = useRef(profile)
  const runRef = useRef({ mode: 'normal', day: '', rule: null })
  const [runMode, setRunMode] = useState('normal')
  const [earned, setEarned] = useState(0)
  const [dailyNew, setDailyNew] = useState(false)

  usePageMeta({
    title: `${arenaTitle} | King Game`,
    description: t('game.arena.sub'),
    full: true,
  })

  const [phase, setPhase] = useState('menu')
  const [ready, setReady] = useState(false)
  const [waited, setWaited] = useState(false)
  const [best, setBest] = useState(0)
  const [finalScore, setFinalScore] = useState(0)
  const HUD0 = { score: 0, health: 100, maxHealth: 100, bossEvery: 5, wave: 1, kills: 0, hurt: false, dashCd: 0, charge: 0, block: 1, blockBroken: false, offscreen: [], offer: null, combo: 0, mult: 1, coins: 0, waveId: 0, boss: null }
  const [hud, setHud] = useState(HUD0)
  const [paused, setPaused] = useState(false)
  const [banner, setBanner] = useState(null)
  const lastWaveId = useRef(0)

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

  const cloud = useCloudSave(GAME_ID, {
    onLoaded: () => {
      const p = loadLocal()
      profileRef.current = p
      setProfile(p)
    },
  })

  const updateProfile = (next, opts) => {
    profileRef.current = next
    setProfile(next)
    saveProfile(next, opts)
  }

  // الفارس في القائمة يلبس ما اختاره اللاعب
  useEffect(() => {
    profileRef.current = profile
    if (gameRef.current && gameRef.current.setLook) gameRef.current.setLook(lookOf(profile))
  }, [profile, ready])

  // لا تبقَ شاشة التحضير أبدية إن تعذّر تشغيل الرسوم ثلاثية الأبعاد
  useEffect(() => {
    const id = window.setTimeout(() => setWaited(true), 9000)
    return () => window.clearTimeout(id)
  }, [])

  const onFrame = (s) => {
    if (!s) return
    setHud({
      score: s.score || 0,
      health: s.health ?? 100,
      maxHealth: s.maxHealth || 100,
      bossEvery: s.bossEvery || 5,
      wave: s.wave || 1,
      kills: s.kills || 0,
      hurt: !!s.hurt,
      dashCd: s.dashCd || 0,
      charge: s.charge || 0,
      block: s.block ?? 1,
      blockBroken: !!s.blockBroken,
      offscreen: s.offscreen || [],
      offer: s.offer || null,
      combo: s.combo || 0,
      mult: s.mult || 1,
      coins: s.coins || 0,
      waveId: s.waveId || 0,
      boss: s.boss ?? null,
    })
    if (s.gameOver && phaseRef.current === 'playing') {
      const sc = Number(s.score) || 0
      setFinalScore(sc)
      goPhase('over')
      const run = runRef.current
      if (run.mode === 'daily') {
        // تحدّي اليوم: لوحته الخاصة، ولا يغيّر أفضل نتيجة اللعب العادي
        submitScore(DAILY_ID, sc, undefined, { rule: run.rule, wave: s.wave || 1 }).then((row) => setNotice(row ? scoreNoticeKey(row) : ''))
      } else {
        if (sc > bestRef.current) {
          bestRef.current = sc
          setBest(sc)
          db.upsert('scores', { best: sc, game: GAME_ID }, GAME_ID).catch(() => {})
        }
        submitScore(GAME_ID, sc).then((row) => setNotice(row ? scoreNoticeKey(row) : ''))
      }
      setSavedName(ensurePlayerName())
      const res = finishRun(profileRef.current, { coins: s.coins || 0, wave: s.wave || 1, score: sc, mode: run.mode, day: run.day, rule: run.rule })
      updateProfile(res.profile, { now: true })
      setEarned(res.earned)
      setDailyNew(res.dailyBest)
    }
  }

  const start = (mode = runRef.current.mode) => {
    const day = todayKey()
    const params = runParams(profileRef.current, mode, day)
    runRef.current = { mode, day, rule: params.rule }
    setRunMode(mode)
    if (mode === 'daily') bumpPlayCount(DAILY_ID).catch(() => {})
    setEarned(0)
    setDailyNew(false)
    setFinalScore(0)
    setSavedName('')
    setNotice('')
    setHud(HUD0)
    lastWaveId.current = 0
    setBanner(null)
    setPaused(false)
    goPhase('playing')
    if (gameRef.current) gameRef.current.start(params)
  }

  useEffect(() => {
    settingsRef.current = settings
    saveArenaSettings(settings)
    if (gameRef.current) gameRef.current.configure({ aimAssist: settings.aimAssist })
  }, [settings])

  useEffect(() => {
    if (typeof sound.onMute !== 'function') return undefined
    return sound.onMute((m) => setMuted(!!m))
  }, [])

  const setGamePaused = (v) => {
    if (gameRef.current) gameRef.current.setPaused(v)
    setPaused(v)
    if (v) vibrate(0)
  }
  const togglePause = () => {
    if (phaseRef.current !== 'playing') return
    setGamePaused(!(gameRef.current && gameRef.current.isPaused()))
  }
  const togglePauseRef = useRef(togglePause)
  togglePauseRef.current = togglePause

  // P / Esc للإيقاف، وإيقاف تلقائي عند مغادرة التبويب
  useEffect(() => {
    const onKey = (e) => {
      const el = e.target
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName || ''))) return
      if (e.code === 'KeyP' || e.code === 'Escape') {
        e.preventDefault()
        if (showSettings) setShowSettings(false)
        else togglePauseRef.current()
      }
    }
    const onHide = () => {
      if (document.hidden && phaseRef.current === 'playing' && gameRef.current && !gameRef.current.isPaused()) {
        gameRef.current.setPaused(true)
        setPaused(true)
      }
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [showSettings])

  const onGameEvent = (name) => {
    if (!settingsRef.current.vibration) return
    if (name === 'hurt') vibrate([40, 30, 40])
    else if (name === 'kill') vibrate(12)
    else if (name === 'special') vibrate([30, 20, 60])
    else if (name === 'block') vibrate(18)
    else if (name === 'over') vibrate([120, 60, 200])
  }

  const quitToMenu = () => {
    if (gameRef.current) gameRef.current.abort()
    setPaused(false)
    goPhase('menu')
  }
  const toggleMute = () => {
    const next = !muted
    sound.muted = next
    setMuted(next)
  }
  const upd = (patch) => setSettings((s) => ({ ...s, ...patch }))

  useEffect(() => {
    if (phase !== 'playing') return undefined
    if (hud.waveId > lastWaveId.current) {
      lastWaveId.current = hud.waveId
      setBanner(hud.wave % hud.bossEvery === 0 ? t('arena.boss') : t('arena.wave', { n: hud.wave }))
      const id = window.setTimeout(() => setBanner(null), 1700)
      return () => window.clearTimeout(id)
    }
    return undefined
  }, [hud.waveId, hud.wave, hud.bossEvery, phase, t])

  const pickUp = (id) => {
    if (gameRef.current) gameRef.current.pickUpgrade(id)
  }

  const hpPct = Math.max(0, Math.min(100, Math.round((hud.health / (hud.maxHealth || 100)) * 100)))

  return (
    <div className="fixed inset-0 bg-[#04141a]">
      <GameCanvas3D
        setup={createArena3D}
        onReady={(game) => {
          gameRef.current = game
          game.configure({ aimAssist: settingsRef.current.aimAssist, onEvent: onGameEvent, onPause: () => togglePauseRef.current() })
          setPadInput(game.input || null)
          setReady(true)
        }}
        onFrame={onFrame}
      >
        {!ready && !waited && (
          <div className="pointer-events-auto absolute inset-0 z-30 grid place-items-center bg-[#04141a]">
            <div className="flex flex-col items-center gap-3">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-cyan-300/25 border-t-amber-300" />
              <div className="font-display text-lg text-amber-200">{t('arena.loading')}</div>
            </div>
          </div>
        )}

        <SaveStatus cloud={cloud} hidden={phase === 'playing'} className="absolute bottom-[calc(env(safe-area-inset-bottom,0px)+0.75rem)] start-3 z-[45]" />

        {ready && phase === 'playing' && (
          <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 pt-[calc(env(safe-area-inset-top,0px)+0.6rem)]">
            <div className="min-w-[132px] rounded-xl border border-white/12 bg-black/55 px-3 py-2 backdrop-blur">
              <div className="flex items-center gap-1.5 text-[10px] text-rose-200/80">
                <Heart className={`h-3 w-3 ${hud.hurt ? 'animate-ping' : ''}`} fill="currentColor" />
                {Math.max(0, hud.health)}
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-400 to-amber-300 transition-[width] duration-200"
                  style={{ width: `${hpPct}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-xl border border-cyan-300/25 bg-black/50 px-2.5 py-2 text-center text-[11px] text-cyan-200/85 backdrop-blur">
                <div className="flex items-center gap-1">
                  <Flag className="h-3 w-3" /> {hud.wave}
                </div>
                <div className="mt-0.5 text-[10px] text-white/50">
                  {hud.kills} {t('arena.kills')}
                </div>
              </div>
              <div className="rounded-xl border border-amber-300/30 bg-black/55 px-3 py-1.5 text-center backdrop-blur">
                <div className="text-[9px] tracking-widest text-amber-300/60">{t('arena.score')}</div>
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
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-[#04141a]/70 p-6 backdrop-blur-sm">
            <ArenaMenu
              t={t}
              title={arenaTitle}
              profile={profile}
              best={best}
              onStart={(mode) => start(mode)}
              onSettings={() => setShowSettings(true)}
              onBuy={(kind, id) => {
                const next = buyItem(profileRef.current, kind, id)
                if (!next) return false
                if (next !== profileRef.current) updateProfile(next)
                return true
              }}
              onUpgrade={(id) => {
                const next = buyUpgrade(profileRef.current, id)
                if (!next) return false
                if (next !== profileRef.current) updateProfile(next)
                return true
              }}
            />
          </div>
        )}

        {ready && phase === 'over' && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-[#04141a]/85 p-6 backdrop-blur-sm">
            <div className="panel reveal w-full max-w-sm rounded-3xl p-6 text-center">
              <div className="text-[11px] tracking-[0.3em] text-rose-300/70">GAME OVER</div>
              <h2 className="mt-1 font-display text-2xl text-white/95">{t('arena.over.title')}</h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-amber-300/25 bg-amber-400/10 p-3">
                  <div className="text-[10px] text-amber-200/70">{t('arena.score')}</div>
                  <div className="font-display text-2xl text-amber-100">{finalScore}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
                  <div className="text-[10px] text-white/45">{t('arena.over.wave')}</div>
                  <div className="font-display text-2xl text-white/85">{hud.wave}</div>
                </div>
              </div>
              {earned > 0 && (
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-[13px] font-bold text-amber-100">
                  <Coins className="h-4 w-4 text-amber-300" />
                  {t('arena.over.earned', { n: earned })}
                </div>
              )}
              {runMode === 'daily' && (
                <p className="mt-2 text-[12px] text-cyan-100/85">
                  {t('arena.menu.daily')} · {dailyNew ? t('arena.daily.newBest') : t('arena.daily.myBest', { n: profile.daily.best })}
                </p>
              )}
              {savedName && notice && (
                <p className="mt-2 text-[11px] text-white/45">{notice === 'play.scoreSaved' ? t('lb.submittedAs', { name: savedName }) : t(notice)}</p>
              )}
              <button
                onClick={() => start()}
                className="pad-btn mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a]"
              >
                <RotateCcw className="h-4 w-4" />
                {t('arena.retry')}
              </button>
              <button
                onClick={() => goPhase('menu')}
                className="mt-2 block w-full rounded-2xl border border-white/[0.12] bg-white/5 py-3 text-sm text-white/70 transition hover:bg-white/10"
              >
                {t('arena.pause.menu')}
              </button>
            </div>
          </div>
        )}

        {ready && phase === 'playing' && !paused && (
          <button
            onClick={togglePause}
            className="pointer-events-auto absolute start-4 top-[calc(env(safe-area-inset-top,0px)+4.6rem)] z-20 grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-black/50 text-white/80 backdrop-blur"
            aria-label={t('arena.pause.btn')}
          >
            <Pause className="h-4 w-4" />
          </button>
        )}

        {ready && phase === 'playing' && !paused && hud.offscreen.map((m, i) => (
          <div
            key={i}
            className="pointer-events-none absolute z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60"
            style={{
              left: `${m.x * 100}%`,
              top: `${m.y * 100}%`,
              background: m.ranged ? 'rgba(255,165,0,.9)' : 'rgba(255,90,90,.85)',
              boxShadow: '0 0 10px rgba(255,90,90,.7)',
            }}
          />
        ))}

        {ready && phase === 'playing' && hud.combo >= 2 && (
          <div className="pointer-events-none absolute start-1/2 top-[calc(env(safe-area-inset-top,0px)+4.6rem)] z-20 -translate-x-1/2 text-center">
            <div className="font-display text-xl text-amber-200 drop-shadow">×{hud.mult.toFixed(1)}</div>
            <div className="text-[10px] text-amber-100/70">{t('arena.combo')} {hud.combo}</div>
          </div>
        )}

        {ready && phase === 'playing' && hud.boss !== null && (
          <div className="pointer-events-none absolute inset-x-0 top-[calc(env(safe-area-inset-top,0px)+8rem)] z-20 mx-auto w-48">
            <div className="mb-0.5 text-center text-[10px] font-bold tracking-widest text-rose-300">{t('arena.boss')}</div>
            <div className="h-2 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-gradient-to-r from-rose-600 to-orange-400" style={{ width: `${Math.round(hud.boss * 100)}%` }} />
            </div>
          </div>
        )}

        {banner && phase === 'playing' && (
          <div className="pointer-events-none absolute inset-x-0 top-1/3 z-20 text-center">
            <div className="font-display text-4xl text-amber-200 drop-shadow-[0_4px_14px_rgba(0,0,0,.8)]">{banner}</div>
          </div>
        )}

        {ready && phase === 'playing' && hud.offer && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-[#04141a]/80 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md">
              <h2 className="mb-3 text-center font-display text-2xl text-amber-100">{t('arena.up.title')}</h2>
              <div className="grid grid-cols-3 gap-2">
                {hud.offer.map((id) => (
                  <button
                    key={id}
                    onClick={() => pickUp(id)}
                    className="panel rounded-2xl border border-amber-300/30 p-3 text-center transition hover:border-amber-300/70 hover:bg-amber-400/10"
                  >
                    <div className="text-2xl">{{ dmg: '⚔️', speed: '👟', reach: '📏', lifesteal: '🩸', dashcd: '💨', heal: '❤️' }[id]}</div>
                    <div className="mt-1 text-[13px] font-bold text-amber-100">{t(`arena.up.${id}`)}</div>
                    <div className="mt-1 text-[10px] leading-snug text-white/55">{t(`arena.up.${id}.d`)}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {ready && phase === 'playing' && paused && !showSettings && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-[#04141a]/80 p-6 backdrop-blur-sm">
            <div className="panel reveal w-full max-w-xs rounded-3xl p-6 text-center">
              <h2 className="font-display text-2xl text-amber-100">{t('arena.pause.title')}</h2>
              <button
                onClick={() => setGamePaused(false)}
                className="pad-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a]"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                {t('arena.pause.resume')}
              </button>
              <button
                onClick={() => start()}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-400/35 bg-amber-400/10 py-3 text-sm font-bold text-amber-200 transition hover:bg-amber-400/20"
              >
                <RotateCcw className="h-4 w-4" />
                {t('arena.pause.restart')}
              </button>
              <button
                onClick={() => setShowSettings(true)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/[0.12] bg-white/5 py-3 text-sm text-white/75 transition hover:bg-white/10"
              >
                <Settings className="h-4 w-4" />
                {t('moto.settings.title')}
              </button>
              <button
                onClick={quitToMenu}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/[0.12] bg-white/5 py-3 text-sm text-white/75 transition hover:bg-white/10"
              >
                <Swords className="h-4 w-4" />
                {t('arena.pause.menu')}
              </button>
              <Link
                to="/"
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl border border-white/[0.12] bg-white/5 py-3 text-sm text-white/60 transition hover:bg-white/10"
              >
                <Home className="h-4 w-4" />
                {t('moto.back')}
              </Link>
            </div>
          </div>
        )}

        {showSettings && (
          <div className="pointer-events-auto absolute inset-0 z-40 flex items-center justify-center bg-[#04141a]/85 p-6 backdrop-blur-sm">
            <div className="panel reveal w-full max-w-sm rounded-3xl p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-xl text-amber-100">{t('moto.settings.title')}</h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 text-white/70"
                  aria-label="close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-2">
                <ArenaToggle label={t('moto.settings.sound')} on={!muted} onChange={toggleMute} />
                <ArenaToggle label={t('arena.settings.vibration')} on={settings.vibration} onChange={() => upd({ vibration: !settings.vibration })} />
                <ArenaToggle
                  label={t('arena.settings.autoAim')}
                  desc={t('arena.settings.autoAimDesc')}
                  on={settings.aimAssist}
                  onChange={() => upd({ aimAssist: !settings.aimAssist })}
                />
                {touch && (
                  <>
                    <ArenaToggle label={t('moto.settings.leftHand')} on={settings.leftHand} onChange={() => upd({ leftHand: !settings.leftHand })} />
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                      <div className="mb-2 text-[13px] text-white/85">{t('moto.settings.padSize')}</div>
                      <div className="grid grid-cols-3 gap-2">
                        {['sm', 'md', 'lg'].map((k) => (
                          <button
                            key={k}
                            onClick={() => upd({ padSize: k })}
                            className={`rounded-xl border py-2 text-[12px] ${
                              settings.padSize === k
                                ? 'border-amber-300/60 bg-amber-400/20 text-amber-100'
                                : 'border-white/10 bg-black/30 text-white/60'
                            }`}
                          >
                            {t(`moto.settings.${k}`)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {ready && phase === 'playing' && (
          <div className="pointer-events-none absolute bottom-[calc(env(safe-area-inset-bottom,0px)+1rem)] left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[11px] text-white/60 backdrop-blur md:flex">
            <Swords className="h-3.5 w-3.5 text-amber-300/80" />
            {t('arena.keys')}
          </div>
        )}
      </GameCanvas3D>

      {/* تحكم اللمس: عصا عائمة + ضربة/تفادي/خاصة/درع، ترفع نفسها فوق شارة المنصة */}
      <ArenaTouchPad
        input={padInput}
        active={phase === 'playing' && !paused && !showSettings && !hud.offer}
        settings={settings}
        status={hud}
        labels={{ attack: t('arena.attack'), dash: t('arena.dash'), special: t('arena.special'), block: t('arena.block') }}
      />
    </div>
  )
}

function ArenaToggle({ label, desc, on, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-start"
    >
      <span>
        <span className="block text-[13px] text-white/85">{label}</span>
        {desc && <span className="mt-0.5 block text-[10px] text-white/40">{desc}</span>}
      </span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? 'bg-amber-400' : 'bg-white/15'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${on ? 'start-[22px]' : 'start-0.5'}`} />
      </span>
    </button>
  )
}
