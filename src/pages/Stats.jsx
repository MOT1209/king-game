/**
 * لوحة المالك — مرات اللعب لكل لعبة، الطلبات، وصندوق البلاغات.
 * تُقرأ المجموعات العامة مباشرة؛ البلاغات يراها المالك والإدارة فقط.
 */
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart3,
  Flag,
  Gamepad2,
  Trophy,
  Loader2,
  CheckCircle2,
  XCircle,
  Clock3,
  AlertTriangle,
  Lock,
  LogIn,
} from 'lucide-react'
import { auth } from '../lib/auth'
import { db } from '../lib/db'
import { useLiveShared } from '../lib/useLive'
import { useI18n } from '../i18n'
import { GAMES } from '../site'
import { usePlays } from '../hooks/useGamePlays'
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

  // الدور من مصدر واحد (useAccount): معرّف البناء أو صاحب مجموعة الاستوديو
  const acct = useAccount()
  const isOwner = acct.isOwner
  const me = acct.user
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')

  const plays = usePlays()
  const { data: libRows } = useLiveShared('library', { order: '-publishedAt' })
  const { data: subs } = useLiveShared('community', { order: '-createdAt' })
  const { data: reports } = useLiveShared('reports', { order: '-at' })
  const { data: board } = useLiveShared('leaderboard', { order: '-score', limit: 200 })


  const library = useMemo(() => (libRows || []).filter((r) => r && r.id), [libRows])
  const submissions = useMemo(() => (subs || []).filter((r) => r && r.id), [subs])
  const openReports = useMemo(
    () => (reports || []).filter((r) => r && r.id && (r.status || 'open') === 'open'),
    [reports],
  )
  const allReports = useMemo(() => (reports || []).filter((r) => r && r.id), [reports])

  const totalPlays = useMemo(() => {
    const builtin = GAMES.reduce((sum, g) => sum + (Number(plays[g.key]) || 0), 0)
    const community = library.reduce((sum, g) => sum + (Number(g.plays) || 0), 0)
    return builtin + community
  }, [plays, library])

  const rows = useMemo(() => {
    const list = GAMES.map((g) => ({
      id: g.key,
      name: t(`game.${g.key}.title`),
      plays: Number(plays[g.key]) || 0,
      emoji: g.emoji,
      to: g.to,
    }))
    for (const g of library) {
      list.push({ id: g.id, name: g.name || '—', plays: Number(g.plays) || 0, emoji: '🎮', to: '/g/' + g.id })
    }
    return list.sort((a, b) => b.plays - a.plays)
  }, [plays, library, t])

  const players = useMemo(() => {
    const names = new Set()
    for (const r of board || []) if (r && r.name) names.add(r.name)
    return names.size
  }, [board])

  const pendingCount = submissions.filter((s) => s.status === 'pending').length

  async function setReportStatus(id, status) {
    setBusy(id)
    setError('')
    try {
      await db.updateShared('reports', id, { status })
    } catch {
      setError(t('stats.reports.title'))
    } finally {
      setBusy('')
    }
  }

  if (!isOwner) {
    return (
      <div className="h-full overflow-y-auto pb-28 md:pb-10">
        <div className="mx-auto w-full max-w-2xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1rem)] md:px-8 md:pt-10">
          <div className="panel rounded-3xl p-6 text-center">
            <Lock className="mx-auto h-7 w-7 text-amber-300" />
            <h1 className="mt-3 font-display text-xl text-white/95">{t('stats.locked.title')}</h1>
            <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-white/55">
              {t('stats.locked.desc')}
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <button
                onClick={() => auth.signIn()}
                className="pad-btn rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-5 py-2.5 text-sm font-bold text-[#20160a]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <LogIn className="h-4 w-4" />
                  {me ? t('notif.open') : t('notif.signin')}
                </span>
              </button>
              <Link
                to="/"
                className="pad-btn rounded-2xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/70"
              >
                {t('play.error.back')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-6xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1rem)] md:px-8 md:pt-10">
        <header className="mb-5">
          <h1 className="font-display text-2xl text-white/95 md:text-3xl">{t('stats.title')}</h1>
          <p className="mt-1 text-xs text-white/45 md:text-sm">{t('stats.sub')}</p>
        </header>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label={t('stats.plays')} value={totalPlays} Icon={Gamepad2} />
          <Stat label={t('stats.games')} value={GAMES.length + library.length} Icon={BarChart3} tone="text-cyan-300" />
          <Stat label={t('stats.pending')} value={pendingCount} Icon={Clock3} tone="text-orange-300" />
          <Stat label={t('stats.reports')} value={openReports.length} Icon={Flag} tone="text-rose-300" />
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          <Stat label={t('stats.players')} value={players} Icon={Trophy} tone="text-emerald-300" />
          <Stat label={t('stats.subs.total')} value={submissions.length} Icon={BarChart3} tone="text-amber-200" />
          <div className="panel rounded-3xl p-4 text-[11.5px] leading-relaxed text-white/45">{t('stats.note')}</div>
        </div>

        <section className="mt-8">
          <h2 className="mb-3 font-display text-xl text-white/95">{t('stats.gamesTable.title')}</h2>
          {rows.every((r) => r.plays === 0) ? (
            <div className="panel rounded-3xl p-6 text-center text-[12.5px] text-white/45">
              {t('stats.gamesTable.empty')}
            </div>
          ) : (
            <div className="panel overflow-hidden rounded-3xl">
              {rows.map((r, i) => {
                const max = Math.max(1, ...rows.map((x) => x.plays))
                return (
                  <Link
                    key={r.id}
                    to={r.to}
                    className={`flex items-center gap-3 px-4 py-3 transition hover:bg-white/[0.04] ${
                      i ? 'border-t border-white/[0.06]' : ''
                    }`}
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-black/30 text-lg">
                      {r.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[13px] text-white/85">{r.name}</span>
                        <span className="shrink-0 text-[11.5px] text-amber-200">{t('lib.plays', { n: r.plays })}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-200"
                          style={{ width: `${Math.round((r.plays / max) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </section>

        <section className="mt-8">
          <h2 className="mb-3 font-display text-xl text-white/95">
            {t('stats.reports.title')}
            {openReports.length > 0 && (
              <span className="ms-2 rounded-full bg-rose-400/20 px-2 py-0.5 text-[11px] text-rose-200">
                {openReports.length}
              </span>
            )}
          </h2>

          {error && (
            <div className="mb-3 flex items-center gap-2 rounded-2xl border border-rose-400/30 bg-rose-400/10 p-3 text-[12px] text-rose-200">
              <AlertTriangle className="h-4 w-4" />
              {error}
            </div>
          )}

          {allReports.length === 0 ? (
            <div className="panel rounded-3xl p-6 text-center text-[12.5px] text-white/45">
              {t('stats.reports.empty')}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {allReports.map((r) => {
                const status = r.status || 'open'
                return (
                  <div key={r.id} className="panel rounded-3xl p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[11px] text-white/40">{t('stats.reports.by')}</div>
                        <div className="truncate text-[13.5px] text-white/90">{r.gameName || r.gameId || '—'}</div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] ${
                          status === 'open'
                            ? 'border-rose-400/40 bg-rose-400/10 text-rose-200'
                            : status === 'resolved'
                              ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200'
                              : 'border-white/20 bg-white/5 text-white/50'
                        }`}
                      >
                        {t('stats.reports.' + (status === 'open' ? 'open' : status === 'resolved' ? 'resolved' : 'dismissed'))}
                      </span>
                    </div>
                    <div className="mt-2 rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5 text-[12px] text-white/65">
                      {r.reasonText || r.reason || '—'}
                    </div>
                    <div className="mt-2 text-[10.5px] text-white/35">
                      {r.at ? String(r.at).slice(0, 10) : ''}
                    </div>
                    {status === 'open' && (
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={() => setReportStatus(r.id, 'resolved')}
                          disabled={busy === r.id}
                          className="pad-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-400/10 py-2 text-[12px] font-bold text-emerald-200 disabled:opacity-50"
                        >
                          {busy === r.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                          {t('stats.reports.resolve')}
                        </button>
                        <button
                          onClick={() => setReportStatus(r.id, 'dismissed')}
                          disabled={busy === r.id}
                          className="pad-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-[12px] text-white/65 disabled:opacity-50"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          {t('stats.reports.dismiss')}
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
