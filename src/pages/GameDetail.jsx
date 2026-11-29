import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowRight,
  Play,
  Trophy,
  Share2,
  Flag,
  Gamepad2,
  Loader2,
  AlertTriangle,
  Check,
  Layers,
  Sparkles,
} from 'lucide-react'
import { db } from '../lib/db'
import { useLiveShared } from '../lib/useLive'
import { engineLabel } from '../kingSdk'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLeaderboard } from '../hooks/useLeaderboard'

const APP_URL = import.meta.env.VITE_APP_URL || ''

function gameLink(id) {
  const base = (APP_URL || window.location.origin).replace(/\/+$/, '')
  return base + '/#/game/' + id
}

/**
 * صفحة تفاصيل لعبة من ألعاب المطورين — وصف كامل، أفضل النتيجة العالمية،
 * مشاركة، إبلاغ، وألعاب مشابهة. زر العب ينقل إلى المشغّل المعزول.
 */
export default function GameDetail() {
  const { t } = useI18n()
  const { id } = useParams()
  const navigate = useNavigate()

  const [game, setGame] = useState(null)
  const [phase, setPhase] = useState('loading') // loading | ready | error
  const [coverOk, setCoverOk] = useState(true)
  const [shared, setShared] = useState(false)
  const [attempt, setAttempt] = useState(0)

  const { data: lib } = useLiveShared('library')
  const { rows: board, loading: boardLoading } = useLeaderboard('g:' + id, 10)

  usePageMeta({
    title: game ? game.name : t('detail.loading'),
    description: game ? game.desc : t('detail.loading'),
    image: game && game.cover ? game.cover : undefined,
  })

  useEffect(() => {
    let alive = true
    setPhase('loading')
    ;(async () => {
      try {
        const row = await db.getShared('library', id).catch(() => null)
        if (!alive) return
        if (!row || !row.id) {
          setPhase('error')
          return
        }
        setGame(row)
        setPhase('ready')
      } catch {
        if (alive) setPhase('error')
      }
    })()
    return () => {
      alive = false
    }
  }, [id, attempt])

  const similar = useMemo(() => {
    if (!game || !Array.isArray(lib)) return []
    return lib
      .filter((g) => g && g.id && g.id !== game.id)
      .filter((g) => (game.tag ? g.tag === game.tag : true))
      .slice(0, 3)
  }, [lib, game])

  const best = board.length > 0 ? board[0].score : 0

  async function share() {
    const url = gameLink(id)
    const data = { title: game ? game.name : 'King Game', text: game ? game.desc : '', url }
    try {
      if (navigator.share) {
        await navigator.share(data)
        return
      }
    } catch {
      /* المستخدم أغلق نافذة المشاركة */
    }
    try {
      await navigator.clipboard.writeText(url)
      setShared(true)
      setTimeout(() => setShared(false), 2200)
    } catch {
      /* الحافظة غير متاحة */
    }
  }

  if (phase === 'loading') {
    return (
      <div className="h-full overflow-y-auto pb-28 md:pb-10">
        <div className="mx-auto w-full max-w-4xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1.2rem)] md:px-8 md:pt-10">
          <div className="panel animate-pulse overflow-hidden rounded-3xl">
            <div className="h-44 bg-white/[0.06] sm:h-56" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-1/2 rounded bg-white/[0.08]" />
              <div className="h-3 w-full rounded bg-white/[0.05]" />
              <div className="h-3 w-3/4 rounded bg-white/[0.05]" />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-center gap-2 text-[12px] text-white/40">
            <Loader2 className="h-4 w-4 animate-spin text-amber-300" />
            {t('detail.loading')}
          </div>
        </div>
      </div>
    )
  }

  if (phase === 'error' || !game) {
    return (
      <div className="h-full overflow-y-auto pb-28 md:pb-10">
        <div className="mx-auto w-full max-w-4xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1.2rem)] md:px-8 md:pt-10">
          <div className="panel rounded-3xl p-6 text-center">
            <AlertTriangle className="mx-auto h-7 w-7 text-amber-300" />
            <h1 className="mt-3 font-display text-lg text-white/95">{t('detail.error')}</h1>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <button
                onClick={() => setAttempt((n) => n + 1)}
                className="pad-btn rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-2.5 text-sm font-bold text-[#20160a]"
              >
                {t('play.retry')}
              </button>
              <Link
                to="/"
                className="pad-btn rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white/70"
              >
                {t('detail.back')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-4xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1rem)] md:px-8 md:pt-8">
        <Link
          to="/"
          className="mb-3 inline-flex items-center gap-1.5 text-[12px] text-white/45 transition hover:text-white/80"
        >
          <ArrowRight className="h-3.5 w-3.5 ltr:rotate-180" />
          {t('detail.back')}
        </Link>

        {/* الغلاف والعنوان */}
        <section className="panel reveal relative overflow-hidden rounded-3xl">
          <div className="relative h-40 overflow-hidden bg-gradient-to-br from-amber-400/25 via-cyan-500/15 to-transparent sm:h-52">
            {game.cover && coverOk ? (
              <img
                src={game.cover}
                alt=""
                onError={() => setCoverOk(false)}
                className="h-full w-full object-cover opacity-85"
              />
            ) : (
              <div className="grid h-full place-items-center text-5xl opacity-70">🎮</div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#07222B] via-[#07222B]/70 to-transparent" />
            <span className="absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] text-white/70">
              <Layers className="h-3 w-3" />
              {game.tag || t('home.community.tagFallback')}
            </span>
          </div>

          <div className="relative -mt-10 px-5 pb-5 sm:px-6">
            <h1 className="font-display text-2xl leading-tight text-white/95 sm:text-3xl">{game.name}</h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-white/45">
              <span>{t('detail.author')}: {game.author || '—'}</span>
              <span>· {engineLabel(game.engine)}</span>
              <span>· {t('detail.plays', { n: Number(game.plays) || 0 })}</span>
              {game.publishedAt && <span>· {t('detail.published', { d: String(game.publishedAt).slice(0, 10) })}</span>}
            </div>

            <p className="mt-3 whitespace-pre-line text-[13px] leading-relaxed text-white/65 sm:text-sm">
              {game.desc}
            </p>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <Link
                to={'/g/' + game.id}
                className="pad-btn inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-5 py-3 text-sm font-extrabold text-[#20160a] shadow-lg shadow-amber-900/30 sm:flex-none"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                {t('detail.play')}
              </Link>
              <button
                onClick={share}
                className="pad-btn inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white/80 transition hover:bg-white/10"
              >
                {shared ? <Check className="h-4 w-4 text-emerald-300" /> : <Share2 className="h-4 w-4" />}
                {shared ? t('detail.shared') : t('detail.share')}
              </button>
              <button
                onClick={() => navigate('/g/' + game.id, { state: { report: true } })}
                className="pad-btn inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/55 transition hover:bg-white/[0.07] hover:text-white/80"
              >
                <Flag className="h-4 w-4" />
                {t('detail.report')}
              </button>
            </div>
          </div>
        </section>

        <div className="mt-4 grid gap-4 lg:grid-cols-5">
          {/* أفضل النتائج */}
          <section className="panel rounded-3xl p-5 lg:col-span-3">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-amber-300" />
              <h2 className="font-display text-lg text-white/95">{t('lb.leaderboard')}</h2>
            </div>

            {boardLoading ? (
              <div className="mt-4 space-y-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-9 animate-pulse rounded-xl bg-white/[0.05]" />
                ))}
              </div>
            ) : board.length === 0 ? (
              <div className="mt-4 flex flex-col items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-7 text-center">
                <Trophy className="h-5 w-5 text-amber-300/70" />
                <p className="text-[12px] text-white/50">{t('detail.noBest')}</p>
              </div>
            ) : (
              <>
                <p className="mt-1 text-[11px] text-white/40">
                  {t('detail.best')}: <span className="font-bold text-amber-200">{best}</span>
                </p>
                <ol className="mt-3 space-y-1.5">
                  {board.slice(0, 10).map((r, i) => (
                    <li
                      key={r.id || i}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-[12.5px] ${
                        i === 0
                          ? 'border-amber-400/40 bg-amber-400/10 text-amber-100'
                          : 'border-white/[0.07] bg-white/[0.02] text-white/70'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="w-5 shrink-0 text-center text-[11px] text-white/40">{i + 1}</span>
                        <span className="truncate">{r.name}</span>
                      </span>
                      <span className="shrink-0 font-bold tabular-nums">{r.score}</span>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </section>

          {/* كيف تلعب */}
          <section className="panel rounded-3xl p-5 lg:col-span-2">
            <div className="flex items-center gap-2">
              <Gamepad2 className="h-4 w-4 text-amber-300" />
              <h2 className="font-display text-lg text-white/95">{t('detail.howTo')}</h2>
            </div>
            <p className="mt-2 text-[12px] leading-relaxed text-white/55">{t('detail.controls')}</p>
            <Link
              to="/guide"
              className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] font-bold text-amber-200 hover:underline"
            >
              {t('dev.guide')}
              <ArrowRight className="h-3 w-3 rtl:rotate-180" />
            </Link>
          </section>
        </div>

        {/* ألعاب مشابهة */}
        {similar.length > 0 && (
          <section className="mt-5">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-300" />
              <h2 className="font-display text-lg text-white/95">{t('detail.similar')}</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((g) => (
                <Link
                  key={g.id}
                  to={'/game/' + g.id}
                  className="panel group flex items-center gap-3 rounded-2xl p-3 transition hover:border-amber-400/40"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/10 bg-black/40 text-xl">
                    {g.cover ? (
                      <img src={g.cover} alt="" className="h-full w-full object-cover" />
                    ) : (
                      '🎮'
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] text-white/90">{g.name}</span>
                    <span className="block truncate text-[10.5px] text-white/40">
                      {g.tag || engineLabel(g.engine)}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-white/30 transition group-hover:text-amber-300 rtl:rotate-180" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
