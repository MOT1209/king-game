import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Coins, Pause, RotateCcw, Rocket, Trophy, Play, Zap, Shield, Layers, Send, Volume2, VolumeX } from 'lucide-react'
import GameCanvas3D from '../components/GameCanvas3D'
import GameTouchPad from '../components/GameTouchPad'
import { createStar3D } from '../game/star3d'
import { BOSS_EVERY, UPGRADES, WEAPON_TIME, buyUpgrade, dailyMissions, finishRun, mergeProfile, runParams, upgradePrice } from '../game/starLogic'
import { loadLocal, saveProfile } from '../game/starProfile'
import { sound } from '../lib/sound'
import { db } from '../lib/db'
import SaveStatus from '../components/SaveStatus'
import { useCloudSave } from '../hooks/useCloudSave'
import { useI18n } from '../i18n'
import { gameTitleIn } from '../site'
import { ensurePlayerName, submitScore } from '../hooks/useLeaderboard'
import { scoreNoticeKey } from '../lib/pendingScores'
import { usePageMeta } from '../hooks/usePageMeta'

const GAME_ID = 'star'
const HUD0 = { score: 0, shield: 100, maxShield: 100, level: 1, kills: 0, coins: 0, hurt: false, weapon: 'basic', weaponLeft: 0, boss: null }
const PRIMARY = 'pad-btn flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a] shadow-lg shadow-amber-900/40'
const SECONDARY = 'mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/[0.12] bg-white/5 py-3 text-sm text-white/75 transition hover:bg-white/10'

function CoinBadge({ n }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-[13px] font-bold text-amber-100">
      <Coins className="h-4 w-4 text-amber-300" />
      {n}
    </span>
  )
}

function Missions({ profile, t }) {
  return (
    <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-3 text-start">
      <div className="mb-2 text-[11px] font-bold text-cyan-200/80">{t('star.missions')}</div>
      {dailyMissions(profile.daily.day).map((m) => {
        const now = Math.min(m.goal, profile.daily.progress[m.id] || 0)
        const done = profile.daily.done.includes(m.id)
        return (
          <div key={m.id} className="mt-2">
            <div className="flex justify-between gap-2 text-[12px] text-white/75">
              <span>{t(`star.mission.${m.id}`, { n: m.goal })}</span>
              <span className={done ? 'text-emerald-300' : 'text-amber-200/80'}>{done ? '✓' : `+${m.reward}`}</span>
            </div>
            <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
              <div className={`h-full rounded-full ${done ? 'bg-emerald-400' : 'bg-cyan-400'}`} style={{ width: `${(now / m.goal) * 100}%` }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function GameStar() {
  const { t, lang } = useI18n()
  const starTitle = gameTitleIn('star', lang)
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
  const [notice, setNotice] = useState('')
  const [hud, setHud] = useState(HUD0)
  const [profile, setProfile] = useState(loadLocal)
  const profileRef = useRef(profile)
  const [paused, setPaused] = useState(false)
  const [hangar, setHangar] = useState(false)
  const [result, setResult] = useState({ earned: 0, completed: [] })
  const [muted, setMuted] = useState(() => !!sound.muted)

  const keepProfile = (p) => {
    profileRef.current = p
    setProfile(p)
  }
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

  const cloud = useCloudSave(GAME_ID, { onLoaded: () => keepProfile(loadLocal()) })

  useEffect(() => {
    const id = window.setTimeout(() => setWaited(true), 9000)
    return () => window.clearTimeout(id)
  }, [])

  const onFrame = (s) => {
    if (!s) return
    setHud({
      score: s.score || 0,
      shield: s.health ?? 100,
      maxShield: s.maxHealth || 100,
      coins: s.coins || 0,
      weapon: s.weapon || 'basic',
      weaponLeft: s.weaponLeft || 0,
      boss: s.boss ?? null,
      level: s.wave || 1,
      kills: s.kills || 0,
      hurt: !!s.hurt,
    })
    if (s.gameOver && phaseRef.current === 'playing') {
      setFinalScore(Number(s.score) || 0)
      setSent(false)
      bankRun()
      goPhase('over')
    }
  }

  /** يحفظ عملات الجولة ومهامها وأفضل نتيجة؛ يُستدعى مرة واحدة لكل جولة تنتهي أو تُترك */
  const bankRun = () => {
    const s = gameRef.current.state()
    const sc = Number(s.score) || 0
    const res = finishRun(profileRef.current, { ...s, level: s.wave })
    keepProfile(res.profile)
    saveProfile(res.profile, { now: true })
    setResult(res)
    if (sc > bestRef.current) {
      bestRef.current = sc
      setBest(sc)
      db.upsert('scores', { best: sc, game: GAME_ID }, GAME_ID).catch(() => {})
    }
  }

  const start = () => {
    setFinalScore(0)
    setSent(false)
    setPaused(false)
    setHangar(false)
    setHud(HUD0)
    // يوم جديد يبدأ مهامه حتى لو بقيت الصفحة مفتوحة
    keepProfile(mergeProfile(profileRef.current))
    goPhase('playing')
    if (gameRef.current) gameRef.current.start(runParams(profileRef.current))
  }

  const pause = (on) => {
    if (phaseRef.current !== 'playing' || !gameRef.current) return
    gameRef.current.setPaused(on)
    setPaused(on)
  }

  /** ترك الجولة من قائمة الإيقاف: ما جُمع يُحفظ */
  const leaveRun = () => {
    bankRun()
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

  const buy = (id) => {
    const next = buyUpgrade(profileRef.current, id)
    if (!next) return
    keepProfile(next)
    saveProfile(next)
  }

  const muteButton = (
    <button onClick={toggleMute} aria-pressed={!muted} className={SECONDARY}>
      {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      {t('moto.settings.sound')}
    </button>
  )

  const shieldPct = Math.max(0, Math.min(100, Math.round((hud.shield / hud.maxShield) * 100)))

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

        <SaveStatus cloud={cloud} hidden={phase === 'playing'} className="absolute bottom-[calc(env(safe-area-inset-bottom,0px)+0.75rem)] start-3 z-[45]" />

        {ready && phase === 'playing' && (
          <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 pt-[calc(env(safe-area-inset-top,0px)+0.6rem)]">
            <div className="min-w-[132px] rounded-xl border border-white/12 bg-black/55 px-3 py-2 backdrop-blur">
              <div className="flex items-center gap-1.5 text-[10px] text-cyan-200/80">
                <Shield className={`h-3 w-3 ${hud.hurt ? 'animate-ping' : ''}`} />
                {hud.shield}
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-amber-300 transition-[width] duration-200"
                  style={{ width: `${shieldPct}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center gap-1 text-[11px] text-amber-200/85">
                <Coins className="h-3 w-3" /> {hud.coins}
              </div>
              {hud.weaponLeft > 0 && (
                <div className="mt-1.5 text-[10px] text-emerald-200/90">
                  {t(`star.weapon.${hud.weapon}`)}
                  <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full rounded-full bg-emerald-400" style={{ width: `${(hud.weaponLeft / WEAPON_TIME) * 100}%` }} />
                  </div>
                </div>
              )}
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

        {ready && phase === 'playing' && hud.boss !== null && (
          <div className="pointer-events-none absolute inset-x-0 top-[calc(env(safe-area-inset-top,0px)+8.5rem)] z-20 mx-auto w-48">
            <div className="mb-0.5 text-center text-[10px] font-bold tracking-widest text-rose-300">{t('arena.boss')}</div>
            <div className="h-2 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-gradient-to-r from-rose-600 to-orange-400" style={{ width: `${Math.round(hud.boss * 100)}%` }} />
            </div>
          </div>
        )}

        {ready && phase === 'playing' && paused && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-[#040a12]/80 p-6 backdrop-blur-sm">
            <div className="panel reveal w-full max-w-xs rounded-3xl p-6 text-center">
              <h2 className="mb-4 font-display text-2xl text-amber-100">{t('arena.pause.title')}</h2>
              <button onClick={() => pause(false)} className={PRIMARY}>
                <Play className="h-4 w-4" fill="currentColor" />
                {t('arena.pause.resume')}
              </button>
              {muteButton}
              <button onClick={leaveRun} className={SECONDARY}>
                <Rocket className="h-4 w-4" />
                {t('arena.pause.menu')}
              </button>
            </div>
          </div>
        )}

        {ready && phase === 'menu' && hangar && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex overflow-y-auto bg-[#040a12]/80 p-6 backdrop-blur-sm">
            <div className="panel reveal m-auto w-full max-w-sm rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl text-amber-100">{t('star.hangar')}</h2>
                <CoinBadge n={profile.coins} />
              </div>
              {UPGRADES.map(({ id, prices }) => {
                const price = upgradePrice(profile, id)
                return (
                  <div key={id} className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-bold text-white/90">{t(`star.up.${id}`)}</div>
                      <div className="mt-0.5 text-[11px] text-white/50">{t(`star.up.${id}.d`)}</div>
                      <div className="mt-1.5 flex gap-1">
                        {prices.map((p, i) => (
                          <span key={p} className={`h-1.5 w-6 rounded-full ${i < profile.upgrades[id] ? 'bg-amber-300' : 'bg-white/15'}`} />
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => buy(id)}
                      disabled={price === null || profile.coins < price}
                      className="inline-flex min-w-[68px] items-center justify-center gap-1 rounded-xl bg-amber-400/20 px-3 py-2 text-[12px] font-bold text-amber-200 transition hover:bg-amber-400 hover:text-[#20160a] disabled:pointer-events-none disabled:opacity-40"
                    >
                      {price === null ? t('arena.armory.max') : <><Coins className="h-3.5 w-3.5" /> {price}</>}
                    </button>
                  </div>
                )
              })}
              <p className="mt-3 text-[11px] leading-relaxed text-white/45">{t('star.hangar.note', { n: BOSS_EVERY })}</p>
              <button onClick={() => setHangar(false)} className={SECONDARY}>{t('arena.pause.menu')}</button>
            </div>
          </div>
        )}

        {ready && phase === 'menu' && !hangar && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex overflow-y-auto bg-[#040a12]/70 p-6 backdrop-blur-sm">
            <div className="panel reveal m-auto w-full max-w-sm rounded-3xl p-6 text-center">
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
              <Missions profile={profile} t={t} />
              <button onClick={start} className={`mt-4 ${PRIMARY}`}>
                <Play className="h-4 w-4" fill="currentColor" />
                {t('star.start')}
              </button>
              <button onClick={() => setHangar(true)} className={SECONDARY}>
                <Rocket className="h-4 w-4" />
                {t('star.hangar')}
                <CoinBadge n={profile.coins} />
              </button>
              {muteButton}
              <Link to="/" className={SECONDARY}>{t('moto.back')}</Link>
              <p className="mt-3 text-[10px] leading-relaxed text-white/35">{t('star.keys')}</p>
            </div>
          </div>
        )}

        {ready && phase === 'over' && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex overflow-y-auto bg-[#040a12]/85 p-6 backdrop-blur-sm">
            <div className="panel reveal m-auto w-full max-w-sm rounded-3xl p-6 text-center">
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

              {result.earned > 0 && <div className="mt-3"><CoinBadge n={`+${result.earned}`} /></div>}
              {result.completed.length > 0 && (
                <p className="mt-2 text-[12px] font-bold text-emerald-300">{t('star.mission.done', { n: result.completed.length })}</p>
              )}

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
                    submitScore(GAME_ID, finalScore, name).then((row) => {
                      setName(ensurePlayerName())
                      setSent(true)
                      setNotice(scoreNoticeKey(row))
                    })
                  }}
                  disabled={sent}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400/20 px-3 py-1.5 text-[11px] font-bold text-amber-200 transition hover:bg-amber-400 hover:text-[#20160a] disabled:opacity-50"
                >
                  <Send className="h-3 w-3" />
                  {sent ? t('lb.saved') : t('lb.save')}
                </button>
              </div>
              {sent && notice !== 'play.scoreSaved' && <p className="mt-2 text-[11px] text-white/50">{t(notice)}</p>}

              <button onClick={start} className={`mt-3 ${PRIMARY}`}>
                <RotateCcw className="h-4 w-4" />
                {t('star.retry')}
              </button>
              <button
                onClick={() => {
                  setHangar(true)
                  goPhase('menu')
                }}
                className={SECONDARY}
              >
                <Rocket className="h-4 w-4" />
                {t('star.hangar')}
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

        {ready && phase === 'playing' && !paused && (
          <>
            <button
              onClick={() => pause(true)}
              className="pointer-events-auto absolute end-4 top-[calc(env(safe-area-inset-top,0px)+4.6rem)] z-20 grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-black/50 text-white/80 backdrop-blur"
              aria-label={t('arena.pause.btn')}
            >
              <Pause className="h-4 w-4" />
            </button>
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
        active={phase === 'playing' && !paused}
        buttons={[{ action: 'fire', label: t('star.fire') }]}
      />
    </div>
  )
}
