import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, Gamepad2, Trophy, Loader2, Lock, LogIn } from 'lucide-react'
import { auth } from '../lib/auth'
import { fetchLeaderboard } from '../lib/backend'
import { useI18n } from '../i18n'
import { gameText } from '../site'
import { usePlays } from '../hooks/useGamePlays'
import { useGameLibrary } from '../hooks/useGameStatus'
import { useAccount } from '../hooks/useAccount'
import { usePageMeta } from '../hooks/usePageMeta'

function Stat({ label, value, Icon, tone = 'text-amber-300' }) {
  return (
    <div className="panel rounded-3xl p-4">
      <div className={`flex items-center gap-2 text-[11px] ${tone}`}>
        <Icon className="h-4 w-4" />
        <span className="truncate">{label}</span>
      </div>
      <div className="mt-2 font-display text-3xl text-white/95">{value}</div>
    </div>
  )
}

export default function Stats() {
  const { t } = useI18n()
  usePageMeta({ title: t('stats.title'), description: t('stats.sub') })
  const acct = useAccount()
  const isOwner = acct.isOwner
  const me = acct.user
  const plays = usePlays()
  // قائمة الألعاب من الخادم، لا من مصفوفة محلية
  const library = useGameLibrary()
  const [board, setBoard] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    fetchLeaderboard(null, 200)
      .then((rows) => { if (alive) setBoard(Array.isArray(rows) ? rows : []) })
      .catch(() => {})
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [])

  const totalPlays = useMemo(
    () => library.reduce((sum, g) => sum + (Number(plays[g.key]) || 0), 0),
    [plays, library],
  )

  const rows = useMemo(
    () =>
      library.map((g) => ({
        id: g.key,
        name: gameText(t, g),
        plays: Number(plays[g.key]) || 0,
        emoji: g.emoji,
        to: g.to,
      })).sort((a, b) => b.plays - a.plays),
    [plays, t, library],
  )

  const players = useMemo(() => {
    const names = new Set()
    for (const r of board || []) if (r && r.name) names.add(r.name)
    return names.size
  }, [board])

  if (!isOwner) {
    return (
      <div className="h-full overflow-y-auto pb-28 md:pb-10">
        <div className="mx-auto w-full max-w-2xl px-4 pt-4 md:px-8 md:pt-10">
          <div className="panel rounded-3xl p-6 text-center">
            <Lock className="mx-auto h-7 w-7 text-amber-300" />
            <h1 className="mt-3 font-display text-xl text-white/95">{t('stats.locked.title')}</h1>
            <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-white/55">{t('stats.locked.desc')}</p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <Link to="/login" className="pad-btn rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-5 py-2.5 text-sm font-bold text-[#20160a]">
                <span className="inline-flex items-center gap-1.5"><LogIn className="h-4 w-4" />{me ? t('notif.open') : t('notif.signin')}</span>
              </Link>
              <Link to="/" className="pad-btn rounded-2xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/70">{t('play.error.back')}</Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-6xl px-4 pt-4 md:px-8 md:pt-10">
        <header className="mb-5">
          <h1 className="font-display text-2xl text-white/95 md:text-3xl">{t('stats.title')}</h1>
          <p className="mt-1 text-xs text-white/45 md:text-sm">{t('stats.sub')}</p>
        </header>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label={t('stats.plays')} value={totalPlays} Icon={Gamepad2} />
          <Stat label={t('stats.games')} value={library.length} Icon={BarChart3} tone="text-cyan-300" />
          <Stat label={t('stats.players')} value={players} Icon={Trophy} tone="text-emerald-300" />
          <Stat label={t('stats.reports')} value={board.length} Icon={Trophy} tone="text-rose-300" />
        </div>
        <section className="mt-8">
          <h2 className="mb-3 font-display text-xl text-white/95">{t('stats.gamesTable.title')}</h2>
          {loading ? (
            <div className="panel rounded-3xl p-6 text-center text-white/45"><Loader2 className="mx-auto h-5 w-5 animate-spin" /></div>
          ) : rows.every((r) => r.plays === 0) ? (
            <div className="panel rounded-3xl p-6 text-center text-[12.5px] text-white/45">{t('stats.gamesTable.empty')}</div>
          ) : (
            <div className="panel overflow-hidden rounded-3xl">
              {rows.map((r, i) => {
                const max = Math.max(1, ...rows.map((x) => x.plays))
                return (
                  <Link key={r.id} to={r.to} className={`flex items-center gap-3 px-4 py-3 transition hover:bg-white/[0.04] ${i ? 'border-t border-white/[0.06]' : ''}`}>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-black/30 text-lg">{r.emoji}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] text-white/90">{r.name}</span>
                      <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-white/10">
                        <span className="block h-full rounded-full bg-amber-400/80" style={{ width: `${Math.round((r.plays / max) * 100)}%` }} />
                      </span>
                    </span>
                    <span className="text-[12px] text-white/60">{r.plays}</span>
                  </Link>
                )
              })}
            </div>
          )}
        </section>
        <p className="mt-4 text-[11px] text-white/35">KING GAME — Alking.ai · {board.length} {t('stats.players')}</p>
      </div>
    </div>
  )
}
