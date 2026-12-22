import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import {
  Activity, AlertCircle, AlertTriangle, Ban, Check, ClipboardList, Code2, Crown, Download, ExternalLink, Gamepad2, LayoutDashboard,
  Loader2, RefreshCw, Search, ShieldCheck, ShieldOff, SlidersHorizontal, Trash2, Trophy, UserRound, Users, X,
} from 'lucide-react'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAccount } from '../hooks/useAccount'
import { useLiveShared } from '../lib/useLive'
import RequireRole from '../components/RequireRole'
import { adminApi } from '../lib/adminApi'
import { PERMISSIONS } from '../../shared/permissions.js'
import { adminText } from './admin/strings'
import { gameEmoji, gameTitleIn, SITE_GAME_IDS } from '../site'
import { refreshHiddenGames } from '../hooks/useGameStatus'
import Avatar from '../components/Avatar'
import { downloadCsv, today } from './admin/csv'
import DevelopersTab from './admin/DevelopersTab'
import Leaderboard from '../components/Leaderboard'

const emojiOf = (id) => gameEmoji(id)

const TABS = [
  { key: 'overview', perm: 'overview.view', icon: LayoutDashboard },
  { key: 'users', perm: 'users.view', icon: Users },
  { key: 'scores', perm: 'scores.view', icon: Trophy },
  { key: 'leaderboard', perm: 'scores.view', icon: Crown },
  { key: 'games', perm: 'games.manage', icon: Gamepad2 },
  { key: 'developers', perm: 'studio.manage', icon: Code2 },
  { key: 'audit', perm: 'audit.view', icon: ClipboardList },
]

export default function AdminDashboard() {
  return (
    <RequireRole>
      <Dashboard />
    </RequireRole>
  )
}

function Dashboard() {
  const { lang } = useI18n()
  const T = useMemo(() => adminText(lang), [lang])
  const acct = useAccount()
  const [params, setParams] = useSearchParams()
  usePageMeta({ title: T('title') })

  const visible = TABS.filter((tab) => acct.can(tab.perm))
  const current = visible.find((tab) => tab.key === params.get('tab')) || visible[0]
  const fmt = useFormatters(lang)
  const { data: lib } = useLiveShared('library')
  const gameName = useCallback((id) => {
    if (String(id).startsWith('g:')) {
      const row = (lib || []).find((r) => r && r.id === String(id).slice(2))
      return row?.name || id
    }
    // الأسماء من كتالوج الخادم لا من قاموس الواجهة
    return gameTitleIn(id, lang) || id
  }, [lang, lib])

  if (!visible.length) return <Navigate to="/" replace />

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-12">
      <div className="mx-auto w-full max-w-6xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1rem)] md:px-8 md:pt-8">
        <header className="admin-throne relative overflow-hidden rounded-[28px] px-5 py-6 md:px-8 md:py-7">
          <div className="relative flex flex-wrap items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-amber-300/40 bg-amber-300/10">
              {acct.isOwner ? <Crown className="h-7 w-7 text-amber-300" /> : <ShieldCheck className="h-7 w-7 text-amber-300" />}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-[28px] leading-tight text-white md:text-[34px]">{T('title')}</h1>
                <RoleBadge role={acct.role} T={T} />
              </div>
              <p className="mt-1 text-[13.5px] text-white/60">{acct.isOwner ? T('subOwner') : T('subAdmin')}</p>
            </div>
            <div className="hidden items-center gap-3 rounded-2xl border border-white/10 bg-black/20 py-2 pe-2 ps-4 md:flex">
              <div className="text-end text-[12.5px] text-white/50">
                <div className="font-bold text-white/85">{acct.user?.displayName}</div>
                <div dir="ltr" className="text-[11.5px]">{acct.user?.email}</div>
              </div>
              <Avatar user={acct.user} role={acct.role} size="md" />
            </div>
          </div>
        </header>

        <nav aria-label={T('title')} className="mt-5 flex gap-1.5 overflow-x-auto rounded-2xl border border-white/10 bg-black/20 p-1.5 [scrollbar-width:none]">
          {visible.map(({ key, icon: Icon }) => {
            const active = current?.key === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => setParams({ tab: key }, { replace: true })}
                aria-current={active ? 'page' : undefined}
                className={`admin-focus inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-bold transition ${active ? 'bg-amber-400 text-[#20160a]' : 'text-white/60 hover:bg-white/5 hover:text-white/90'}`}
              >
                <Icon className="h-4 w-4" />{T(`tab.${key}`)}
              </button>
            )
          })}
        </nav>

        <main className="mt-5">
          {current?.key === 'overview' && <Overview T={T} fmt={fmt} gameName={gameName} />}
          {current?.key === 'users' && <UsersTab T={T} fmt={fmt} acct={acct} />}
          {current?.key === 'scores' && <ScoresTab T={T} fmt={fmt} acct={acct} gameName={gameName} />}
          {current?.key === 'leaderboard' && (
            <section className="admin-card rounded-3xl p-4 md:p-5">
              <p className="mb-3 text-[12px] text-white/50">{T('lb.adminOnly')}</p>
              <Leaderboard title={T('tab.leaderboard')} />
            </section>
          )}
          {current?.key === 'games' && <GamesTab T={T} fmt={fmt} gameName={gameName} />}
          {current?.key === 'developers' && <DevelopersTab T={T} fmt={fmt} acct={acct} />}
          {current?.key === 'audit' && <AuditTab T={T} fmt={fmt} gameName={gameName} />}
        </main>
      </div>
    </div>
  )
}

/* ---------- shared pieces ---------- */

function useFormatters(lang) {
  return useMemo(() => {
    const locale = lang === 'ar' ? 'ar-EG-u-nu-latn' : lang === 'de' ? 'de-DE' : 'en-GB'
    const n = new Intl.NumberFormat(locale)
    const d = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' })
    const dt = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    return {
      num: (v) => n.format(Number(v || 0)),
      date: (v) => (v ? d.format(new Date(v)) : '—'),
      dateTime: (v) => (v ? dt.format(new Date(v)) : '—'),
    }
  }, [lang])
}

function useLoad(action, query) {
  const key = JSON.stringify(query || {})
  const [state, setState] = useState({ loading: true, error: '', data: null })
  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: '' }))
    try {
      setState({ loading: false, error: '', data: await adminApi(action, { query: JSON.parse(key) }) })
    } catch (e) {
      setState({ loading: false, error: e.message, data: null })
    }
  }, [action, key])
  useEffect(() => { load() }, [load])
  return { ...state, reload: load }
}

function Loading({ T }) {
  return (
    <div className="grid place-items-center py-20 text-white/50">
      <Loader2 className="h-6 w-6 animate-spin text-amber-300" />
      <span className="mt-2 text-[12.5px]">{T('loading')}</span>
    </div>
  )
}

function Failed({ T, error, onRetry }) {
  return (
    <div role="alert" className="admin-card flex flex-col items-center gap-3 rounded-3xl px-6 py-10 text-center">
      <AlertCircle className="h-7 w-7 text-rose-300" />
      <div className="text-[14px] font-bold text-white/90">{T('loadFailed')}</div>
      <div dir="ltr" className="text-[12px] text-white/45">{error}</div>
      <button type="button" onClick={onRetry} className="admin-focus inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-[13px] text-white/80 hover:bg-white/10">
        <RefreshCw className="h-4 w-4" />{T('retry')}
      </button>
    </div>
  )
}

function Empty({ T }) {
  return <div className="py-10 text-center text-[13px] text-white/40">{T('empty')}</div>
}

function RoleBadge({ role, T }) {
  const style = {
    owner: 'border-amber-300/50 bg-amber-300/15 text-amber-200',
    admin: 'border-cyan-300/40 bg-cyan-300/10 text-cyan-200',
    user: 'border-white/15 bg-white/5 text-white/60',
  }[role] || 'border-white/15 bg-white/5 text-white/60'
  const Icon = role === 'owner' ? Crown : role === 'admin' ? ShieldCheck : UserRound
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11.5px] font-bold ${style}`}>
      <Icon className="h-3.5 w-3.5" />{T(`role.${role}`)}
    </span>
  )
}

function Initials({ name, url, role = 'user' }) {
  return <Avatar user={{ displayName: name, avatarUrl: url }} role={url || name ? role : 'guest'} size="md" />
}

/** The name a score is shown under: the account's, else the name a guest typed. */
function scoreName(s) {
  return s.account_name || s.player_name || '—'
}

function SectionTitle({ children, action }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="font-display text-[19px] text-white/95">{children}</h2>
      {action}
    </div>
  )
}

function RefreshButton({ T, onClick, busy }) {
  return (
    <button type="button" onClick={onClick} disabled={busy} className="admin-focus inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-1.5 text-[12.5px] text-white/60 hover:bg-white/5 hover:text-white/90 disabled:opacity-50">
      <RefreshCw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} />{T('refresh')}
    </button>
  )
}

function CsvButton({ T, onClick }) {
  return (
    <button type="button" onClick={onClick} className="admin-focus inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-1.5 text-[12.5px] text-white/65 hover:text-white">
      <Download className="h-3.5 w-3.5" />
      {T('csv.export')}
    </button>
  )
}

function Confirm({ T, text, danger, onConfirm, onCancel, busy }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onCancel() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 px-4" onClick={onCancel}>
      <div role="dialog" aria-modal="true" className="admin-card w-full max-w-sm rounded-3xl p-5" onClick={(e) => e.stopPropagation()}>
        <p className="text-[14px] leading-relaxed text-white/90">{text}</p>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onCancel} className="admin-focus rounded-xl border border-white/15 px-4 py-2 text-[13px] text-white/70 hover:bg-white/5">{T('cancel')}</button>
          <button type="button" autoFocus onClick={onConfirm} disabled={busy} className={`admin-focus inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-bold disabled:opacity-60 ${danger ? 'bg-rose-500 text-white hover:bg-rose-400' : 'bg-amber-400 text-[#20160a] hover:bg-amber-300'}`}>
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}{T('confirm')}
          </button>
        </div>
      </div>
    </div>
  )
}

function Toast({ msg, error, onClose }) {
  useEffect(() => {
    if (!msg && !error) return undefined
    const id = window.setTimeout(onClose, 3500)
    return () => window.clearTimeout(id)
  }, [msg, error, onClose])
  if (!msg && !error) return null
  return (
    <div role="status" className={`fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-2xl border px-4 py-2.5 text-[13px] shadow-xl md:bottom-8 ${error ? 'border-rose-400/30 bg-[#3a1820] text-rose-100' : 'border-emerald-400/30 bg-[#0f3326] text-emerald-100'}`}>
      {error ? <AlertCircle className="h-4 w-4" /> : <Check className="h-4 w-4" />}{error || msg}
    </div>
  )
}

/* ---------- overview ---------- */

function Overview({ T, fmt, gameName }) {
  const { loading, error, data, reload } = useLoad('overview')
  if (loading && !data) return <Loading T={T} />
  if (error) return <Failed T={T} error={error} onRetry={reload} />
  const maxPlays = Math.max(1, ...data.plays.map((p) => Number(p.plays || 0)))
  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-end"><RefreshButton T={T} onClick={reload} busy={loading} /></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={Users} label={T('ov.players')} value={fmt.num(data.users)} note={T('ov.staff', { n: fmt.num(data.admins) })} />
        <Stat icon={UserRound} label={T('ov.newWeek')} value={fmt.num(data.newUsers)} note={data.suspended ? T('ov.suspended', { n: fmt.num(data.suspended) }) : ''} />
        <Stat icon={Trophy} label={T('ov.scoresWeek')} value={fmt.num(data.resultsWeek)} note={T('ov.scoresTotal', { n: fmt.num(data.results) })} />
        <Stat icon={Activity} label={T('ov.plays')} value={fmt.num(data.totalPlays)} />
      </div>

      {Array.isArray(data.daily) && data.daily.length > 0 && <DailyChart T={T} fmt={fmt} days={data.daily} />}

      <div className="grid gap-5 lg:grid-cols-5">
        <section className="admin-card rounded-3xl p-5 lg:col-span-3">
          <SectionTitle>{T('ov.playsByGame')}</SectionTitle>
          {data.plays.length === 0 ? <Empty T={T} /> : (
            <ul className="flex flex-col gap-3">
              {data.plays.map((p) => (
                <li key={p.game_id} className={p.hidden ? 'opacity-45' : ''}>
                  <div className="mb-1 flex justify-between text-[13px]">
                    <span className="text-white/85"><span aria-hidden="true" className="me-1.5">{emojiOf(p.game_id)}</span>{gameName(p.game_id)}{p.hidden && <span className="ms-2 rounded-full border border-white/15 px-1.5 py-0.5 text-[10px] text-white/50">{T('ov.hiddenGame')}</span>}</span>
                    <span className="tabular-nums text-white/55">{fmt.num(p.plays)}</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 rtl:bg-gradient-to-l" style={{ width: `${(Number(p.plays || 0) / maxPlays) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="admin-card rounded-3xl p-5 lg:col-span-2">
          <SectionTitle>{T('ov.recentPlayers')}</SectionTitle>
          {data.recentUsers.length === 0 ? <Empty T={T} /> : (
            <ul className="flex flex-col divide-y divide-white/5">
              {data.recentUsers.map((u) => (
                <li key={u.id} className="flex items-center gap-3 py-2.5">
                  <Initials name={u.display_name} url={u.avatar_url} role={u.role} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13.5px] text-white/90">{u.display_name || '—'}</div>
                    <div className="text-[11.5px] text-white/45">{fmt.date(u.created_at)}</div>
                  </div>
                  {u.role !== 'user' && <RoleBadge role={u.role} T={T} />}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {data.champions?.length > 0 && (
        <section className="admin-card rounded-3xl p-5">
          <SectionTitle>{T('ov.champions')}</SectionTitle>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {data.champions.map((c) => (
              <li key={c.game_id} className="flex flex-col items-center gap-1.5 rounded-2xl border border-amber-300/20 bg-amber-300/[0.05] px-3 py-3 text-center">
                <span className="truncate text-[11.5px] text-white/55">{emojiOf(c.game_id)} {gameName(c.game_id)}</span>
                <span className="relative mt-1">
                  <Crown className="absolute -top-3.5 left-1/2 h-4 w-4 -translate-x-1/2 text-amber-300" />
                  <Avatar user={{ displayName: scoreName(c), avatarUrl: c.avatar_url }} role={c.user_id ? 'owner' : 'guest'} size="lg" />
                </span>
                <span className="w-full truncate text-[13px] font-bold text-white/90">{scoreName(c)}</span>
                <span className="font-display text-[17px] tabular-nums text-amber-200">{fmt.num(c.score)}</span>
                {!c.user_id && <span className="text-[10.5px] text-white/40">{T('s.guest')}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {data.moto && data.moto.runs > 0 && (
        <section className="admin-card rounded-3xl p-5">
          <SectionTitle>{T('ov.moto.title')}</SectionTitle>
          <p className="-mt-1 mb-3 text-[12px] text-white/50">{T('ov.moto.sub', { n: fmt.num(data.moto.runs), d: fmt.num(data.moto.avgDistance) })}</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {['pit', 'barrier', 'wall', 'landing'].map((k) => {
              const n = Number(data.moto[k] || 0)
              const pct = Math.round((n / data.moto.runs) * 100)
              return (
                <li key={k}>
                  <div className="mb-1 flex justify-between text-[13px]">
                    <span className="text-white/85">{T('ov.moto.' + k)}</span>
                    <span className="tabular-nums text-white/55">{pct}% · {fmt.num(n)}</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-300 rtl:bg-gradient-to-l" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <section className="admin-card rounded-3xl p-5">
        <SectionTitle>{T('ov.recentScores')}</SectionTitle>
        {data.recentScores.length === 0 ? <Empty T={T} /> : <ScoreList rows={data.recentScores} T={T} fmt={fmt} gameName={gameName} />}
      </section>
    </div>
  )
}

/** نشاط آخر 14 يومًا: النتائج المسجّلة (أعمدة) واللاعبون النشطون والحسابات الجديدة. */
function DailyChart({ T, fmt, days }) {
  const [hover, setHover] = useState(null)
  const max = Math.max(1, ...days.map((d) => d.scores))
  const total = days.reduce((a, d) => ({ scores: a.scores + d.scores, newUsers: a.newUsers + d.newUsers }), { scores: 0, newUsers: 0 })
  const shown = hover === null ? null : days[hover]
  const label = (day) => fmt.date(day + 'T12:00:00Z').replace(/\s*\d{4}$/, '')
  return (
    <section className="admin-card rounded-3xl p-5">
      <SectionTitle>{T('ov.daily.title')}</SectionTitle>
      <p className="-mt-1 mb-4 text-[12px] text-white/50">
        {shown
          ? T('ov.daily.day', { d: label(shown.day), s: fmt.num(shown.scores), p: fmt.num(shown.players), u: fmt.num(shown.newUsers) })
          : T('ov.daily.sub', { s: fmt.num(total.scores), u: fmt.num(total.newUsers) })}
      </p>
      <div dir="ltr" className="flex h-36 items-end gap-1.5" onMouseLeave={() => setHover(null)}>
        {days.map((d, i) => (
          <button
            key={d.day}
            type="button"
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onClick={() => setHover(i)}
            aria-label={T('ov.daily.day', { d: label(d.day), s: d.scores, p: d.players, u: d.newUsers })}
            className="admin-focus group relative flex h-full flex-1 flex-col justify-end"
          >
            {d.newUsers > 0 && <span className="mx-auto mb-1 h-1.5 w-1.5 rounded-full bg-sky-300" aria-hidden="true" />}
            <span
              className={`block w-full rounded-t-md transition ${hover === i ? 'bg-amber-300' : 'bg-amber-400/55 group-hover:bg-amber-300/80'}`}
              style={{ height: `${Math.max(d.scores ? 6 : 2, (d.scores / max) * 100)}%`, opacity: d.scores ? 1 : 0.35 }}
            />
          </button>
        ))}
      </div>
      <div dir="ltr" className="mt-1.5 flex justify-between text-[10.5px] text-white/35">
        <span>{label(days[0].day)}</span>
        <span>{label(days[days.length - 1].day)}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-[11.5px] text-white/50">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-amber-400/70" />{T('ov.daily.scores')}</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-sky-300" />{T('ov.daily.newUsers')}</span>
      </div>
    </section>
  )
}

function Stat({ icon: Icon, label, value, note }) {
  return (
    <div className="admin-card rounded-3xl p-4 md:p-5">
      <div className="flex items-center gap-2 text-[12.5px] text-white/55"><Icon className="h-4 w-4 text-amber-300/80" />{label}</div>
      <div className="mt-2 font-display text-[30px] leading-none tabular-nums text-white">{value}</div>
      {note && <div className="mt-2 text-[11.5px] text-white/45">{note}</div>}
    </div>
  )
}

function ScoreList({ rows, T, fmt, gameName, onDelete }) {
  return (
    <ul className="flex flex-col divide-y divide-white/5">
      {rows.map((s) => {
        const name = scoreName(s)
        return (
          <li key={s.id} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 py-2.5">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Avatar user={{ displayName: name, avatarUrl: s.avatar_url }} role={s.user_id ? 'user' : 'guest'} size="sm" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-[13.5px] font-bold text-white/90">{name}</span>
                  {!s.user_id && <span className="shrink-0 rounded-full border border-white/10 px-1.5 py-0.5 text-[10px] text-white/40">{T('s.guest')}</span>}
                  {s.suspicious && <span title={T('s.oddHint')} className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-300/40 bg-rose-400/10 px-1.5 py-0.5 text-[10px] text-rose-200"><AlertTriangle className="h-3 w-3" />{T('s.oddBadge')}</span>}
                </div>
                {s.account_name && s.player_name && s.player_name !== s.account_name && (
                  <div className="truncate text-[11px] text-white/35">{T('s.typed', { name: s.player_name })}</div>
                )}
              </div>
            </div>
            <span className="inline-flex w-36 items-center gap-1.5 truncate text-[12.5px] text-white/60">
              <span aria-hidden="true">{emojiOf(s.game_id)}</span>{gameName(s.game_id)}
            </span>
            <span className="w-20 text-end font-bold tabular-nums text-amber-200">{fmt.num(s.score)}</span>
            <span className="hidden w-14 text-end text-[11.5px] tabular-nums text-white/40 sm:inline">{s.duration_seconds ? T('s.seconds', { n: fmt.num(s.duration_seconds) }) : ''}</span>
            <span className="w-32 text-end text-[11.5px] text-white/40">{fmt.dateTime(s.created_at)}</span>
            {onDelete && (
              <button type="button" onClick={() => onDelete(s)} aria-label={T('s.delete')} title={T('s.delete')} className="admin-focus grid h-8 w-8 place-items-center rounded-lg text-white/40 hover:bg-rose-500/15 hover:text-rose-300">
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/* ---------- users ---------- */

function UsersTab({ T, fmt, acct }) {
  const { loading, error, data, reload } = useLoad('users')
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')
  const [ask, setAsk] = useState(null)
  const [editing, setEditing] = useState(null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState({ msg: '', error: '' })
  const closeToast = useCallback(() => setToast({ msg: '', error: '' }), [])

  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    return (data?.users || []).filter((u) => {
      if (filter === 'owner' && u.role !== 'owner') return false
      if (filter === 'admin' && u.role !== 'admin') return false
      if (filter === 'user' && u.role !== 'user') return false
      if (filter === 'suspended' && !u.suspended) return false
      if (!term) return true
      return [u.display_name, u.username, u.email].some((v) => String(v || '').toLowerCase().includes(term))
    })
  }, [data, q, filter])

  async function run(action, body) {
    setBusy(true)
    try {
      await adminApi(action, { body })
      setToast({ msg: T('done'), error: '' })
      setAsk(null)
      await reload()
    } catch (e) {
      setToast({ msg: '', error: e.message })
    } finally {
      setBusy(false)
    }
  }

  if (loading && !data) return <Loading T={T} />
  if (error) return <Failed T={T} error={error} onRetry={reload} />

  const filters = [['all', 'u.all'], ['owner', 'u.owners'], ['admin', 'u.admins'], ['user', 'u.players'], ['suspended', 'u.suspended']]
  return (
    <section className="admin-card rounded-3xl p-4 md:p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative flex-1">
          <span className="sr-only">{T('u.search')}</span>
          <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={T('u.search')} className="admin-input admin-input-icon w-full" />
        </label>
        <div className="flex flex-wrap gap-1.5">
          {filters.map(([key, label]) => (
            <button key={key} type="button" onClick={() => setFilter(key)} aria-pressed={filter === key} className={`admin-focus rounded-full border px-3 py-1.5 text-[12.5px] transition ${filter === key ? 'border-amber-300/50 bg-amber-300/15 text-amber-100' : 'border-white/10 text-white/55 hover:text-white/85'}`}>
              {T(label)}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[12px] text-white/45">
        <span>{T('u.count', { n: fmt.num(list.length) })}</span>
        <div className="flex items-center gap-2">
          <CsvButton T={T} onClick={() => downloadCsv(`king-game-accounts-${today()}.csv`,
            [T('csv.name'), T('csv.email'), T('csv.role'), T('csv.suspended'), T('csv.joined'), T('csv.lastSeen')],
            list.map((u) => [u.display_name || u.username || '', u.email || '', u.role, u.suspended ? '1' : '0', (u.created_at || '').slice(0, 10), (u.last_seen_at || '').slice(0, 10)]))} />
          <RefreshButton T={T} onClick={reload} busy={loading} />
        </div>
      </div>

      {list.length === 0 ? <Empty T={T} /> : (
        <ul className="mt-2 flex flex-col divide-y divide-white/5">
          {list.map((u) => {
            const isMe = u.id === acct.user?.id
            const name = u.display_name || u.email || '—'
            return (
              <li key={u.id} className="flex flex-wrap items-center gap-3 py-3">
                <Initials name={name} url={u.avatar_url} role={u.role} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-[14px] font-bold text-white/90">{name}</span>
                    <RoleBadge role={u.role} T={T} />
                    {u.suspended && <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/40 bg-rose-500/10 px-2 py-0.5 text-[11px] font-bold text-rose-200"><Ban className="h-3 w-3" />{T('u.suspendedBadge')}</span>}
                    {isMe && <span className="text-[11.5px] text-white/40">({T('u.you')})</span>}
                  </div>
                  <div className="mt-0.5 flex flex-wrap gap-x-3 text-[12px] text-white/45">
                    {u.email && <span dir="ltr">{u.email}</span>}
                    <span>{T('u.joined', { d: fmt.date(u.created_at) })}</span>
                  </div>
                </div>
                {!isMe && u.role !== 'owner' && (
                  <div className="flex flex-wrap gap-1.5">
                    {acct.isOwner && u.role === 'admin' && (
                      <RowButton icon={SlidersHorizontal} onClick={() => setEditing(u)}>{T('u.permissions')}</RowButton>
                    )}
                    {acct.isOwner && (u.role === 'user'
                      ? <RowButton icon={ShieldCheck} onClick={() => setAsk({ text: T('u.confirmAdmin', { name }), run: () => run('setRole', { userId: u.id, role: 'admin' }) })}>{T('u.makeAdmin')}</RowButton>
                      : <RowButton icon={ShieldOff} onClick={() => setAsk({ text: T('u.confirmUser', { name }), danger: true, run: () => run('setRole', { userId: u.id, role: 'user' }) })}>{T('u.makeUser')}</RowButton>)}
                    {acct.can('users.suspend') && (u.role === 'user' || acct.isOwner) && (u.suspended
                      ? <RowButton icon={Check} onClick={() => run('suspend', { userId: u.id, suspended: false })}>{T('u.unsuspend')}</RowButton>
                      : <RowButton icon={Ban} danger onClick={() => setAsk({ text: T('u.confirmSuspend', { name }), danger: true, run: () => run('suspend', { userId: u.id, suspended: true }) })}>{T('u.suspend')}</RowButton>)}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}

      {ask && <Confirm T={T} text={ask.text} danger={ask.danger} busy={busy} onConfirm={ask.run} onCancel={() => setAsk(null)} />}
      {editing && (
        <PermissionsPanel
          T={T}
          user={editing}
          onClose={() => setEditing(null)}
          onSaved={async () => { setEditing(null); setToast({ msg: T('perm.saved'), error: '' }); await reload() }}
        />
      )}
      <Toast msg={toast.msg} error={toast.error} onClose={closeToast} />
    </section>
  )
}

function RowButton({ icon: Icon, danger, children, onClick }) {
  return (
    <button type="button" onClick={onClick} className={`admin-focus inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[12.5px] transition ${danger ? 'border-rose-400/30 text-rose-200 hover:bg-rose-500/10' : 'border-white/12 border-white/15 text-white/75 hover:bg-white/5 hover:text-white'}`}>
      <Icon className="h-3.5 w-3.5" />{children}
    </button>
  )
}

function PermissionsPanel({ T, user, onClose, onSaved }) {
  const [form, setForm] = useState(() => ({ ...user.permissions }))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  async function save() {
    setBusy(true)
    setError('')
    try {
      await adminApi('setPermissions', { body: { userId: user.id, permissions: form } })
      onSaved()
    } catch (e) {
      setError(e.message)
      setBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={onClose}>
      <aside role="dialog" aria-modal="true" aria-labelledby="perm-title" className="admin-card flex h-full w-full max-w-md flex-col rounded-none border-y-0 border-e-0 p-5 md:rounded-s-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="perm-title" className="font-display text-[20px] text-white">{T('perm.title', { name: user.display_name || user.email })}</h2>
            <p className="mt-1 text-[12.5px] leading-relaxed text-white/55">{T('perm.hint')}</p>
          </div>
          <button type="button" onClick={onClose} aria-label={T('cancel')} className="admin-focus grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white/50 hover:bg-white/5 hover:text-white"><X className="h-5 w-5" /></button>
        </div>
        <ul className="mt-5 flex flex-1 flex-col gap-2 overflow-y-auto">
          {PERMISSIONS.map((p) => {
            const on = form[p.key] === true
            return (
              <li key={p.key}>
                <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3 transition ${on ? 'border-amber-300/40 bg-amber-300/[0.07]' : 'border-white/10 hover:border-white/20'}`}>
                  <input type="checkbox" className="peer sr-only" checked={on} onChange={(e) => setForm((f) => ({ ...f, [p.key]: e.target.checked }))} />
                  <span aria-hidden="true" className={`mt-0.5 flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-amber-400 ${on ? 'bg-amber-400' : 'bg-white/15'}`}>
                    <span className={`h-4 w-4 rounded-full bg-white shadow transition ${on ? 'translate-x-4 rtl:-translate-x-4' : ''}`} />
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2 text-[13.5px] font-bold text-white/90">
                      {T(`p.${p.key}`)}
                      {p.danger && <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10.5px] font-bold text-rose-200">{T('perm.danger')}</span>}
                    </span>
                    <span className="mt-0.5 block text-[12px] text-white/50">{T(`p.${p.key}.d`)}</span>
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
        {error && <p role="alert" className="mt-3 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-[12.5px] text-rose-100">{error}</p>}
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={save} disabled={busy} className="admin-focus inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-3 text-[14px] font-extrabold text-[#20160a] disabled:opacity-60">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}{T('perm.save')}
          </button>
          <button type="button" onClick={onClose} className="admin-focus rounded-2xl border border-white/15 px-4 py-3 text-[13px] text-white/70 hover:bg-white/5">{T('cancel')}</button>
        </div>
      </aside>
    </div>
  )
}

/* ---------- scores ---------- */

function ScoresTab({ T, fmt, acct, gameName }) {
  const [game, setGame] = useState('')
  const [sort, setSort] = useState('latest')
  const { loading, error, data, reload } = useLoad('scores', { game, sort })
  const [ask, setAsk] = useState(null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState({ msg: '', error: '' })
  const closeToast = useCallback(() => setToast({ msg: '', error: '' }), [])
  const games = SITE_GAME_IDS
  const [q, setQ] = useState('')
  const [onlyOdd, setOnlyOdd] = useState(false)
  const oddCount = (data?.scores || []).filter((s) => s.suspicious).length
  const shown = useMemo(() => {
    const term = q.trim().toLowerCase()
    let list = data?.scores || []
    if (onlyOdd) list = list.filter((s) => s.suspicious)
    if (!term) return list
    return list.filter((s) => [s.account_name, s.player_name].some((v) => String(v || '').toLowerCase().includes(term)))
  }, [data, q, onlyOdd])

  async function remove(s) {
    setBusy(true)
    try {
      await adminApi('deleteScore', { body: { id: s.id } })
      setAsk(null)
      setToast({ msg: T('done'), error: '' })
      await reload()
    } catch (e) {
      setToast({ msg: '', error: e.message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="admin-card rounded-3xl p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <select value={game} onChange={(e) => setGame(e.target.value)} className="admin-input w-auto" aria-label={T('s.game')}>
          <option value="">{T('s.allGames')}</option>
          {games.map((g) => <option key={g} value={g}>{emojiOf(g)} {gameName(g)}</option>)}
        </select>
        <div className="flex rounded-xl border border-white/10 p-0.5">
          {['latest', 'top'].map((k) => (
            <button key={k} type="button" onClick={() => setSort(k)} aria-pressed={sort === k} className={`admin-focus rounded-lg px-3 py-1.5 text-[12.5px] font-bold ${sort === k ? 'bg-white/10 text-white' : 'text-white/50'}`}>{T(`s.${k}`)}</button>
          ))}
        </div>
        <label className="relative min-w-[12rem] flex-1">
          <span className="sr-only">{T('s.search')}</span>
          <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={T('s.search')} className="admin-input admin-input-icon w-full" />
        </label>
        <button type="button" onClick={() => setOnlyOdd((v) => !v)} aria-pressed={onlyOdd} className={`admin-focus inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[12.5px] ${onlyOdd ? 'border-rose-300/50 bg-rose-400/15 text-rose-100' : 'border-white/10 text-white/60'}`}>
          <AlertTriangle className="h-3.5 w-3.5" />
          {T('s.odd', { n: fmt.num(oddCount) })}
        </button>
        <CsvButton T={T} onClick={() => downloadCsv(`king-game-scores-${today()}.csv`,
          [T('csv.player'), T('s.guest'), T('s.game'), T('s.score'), T('csv.seconds'), T('s.when'), T('csv.odd')],
          shown.map((s) => [scoreName(s), s.user_id ? '0' : '1', gameName(s.game_id), s.score, s.duration_seconds || '', (s.created_at || '').replace('T', ' ').slice(0, 16), s.suspicious ? '1' : '0']))} />
        <RefreshButton T={T} onClick={reload} busy={loading} />
      </div>
      <div className="mt-3">
        {loading && !data ? <Loading T={T} /> : error ? <Failed T={T} error={error} onRetry={reload} /> : shown.length === 0 ? <Empty T={T} /> : (
          <ScoreList
            rows={shown}
            T={T}
            fmt={fmt}
            gameName={gameName}
            onDelete={acct.can('scores.delete') ? (s) => setAsk(s) : null}
          />
        )}
      </div>
      {ask && <Confirm T={T} danger busy={busy} text={T('s.confirmDelete', { score: fmt.num(ask.score), name: scoreName(ask) })} onConfirm={() => remove(ask)} onCancel={() => setAsk(null)} />}
      <Toast msg={toast.msg} error={toast.error} onClose={closeToast} />
    </section>
  )
}

/* ---------- games ---------- */

function GamesTab({ T, fmt, gameName }) {
  const { loading, error, data, reload } = useLoad('games')
  const [saving, setSaving] = useState('')
  const [ask, setAsk] = useState(null)
  const [toast, setToast] = useState({ msg: '', error: '' })
  const closeToast = useCallback(() => setToast({ msg: '', error: '' }), [])

  async function applyStatus(id, status) {
    setSaving(id)
    try {
      await adminApi('setGameStatus', { body: { id, status } })
      // إبطال كاش الحالة (٣٠ ثانية) كي يظهر الأثر في الموقع فورًا
      await refreshHiddenGames().catch(() => {})
      setToast({ msg: T('done'), error: '' })
      await reload()
    } catch (e) {
      setToast({ msg: '', error: e.message })
    } finally {
      setSaving('')
      setAsk(null)
    }
  }

  // الإخفاء والأرشفة يُسأل عنهما أولًا: زر واحد لا يجب أن يُخفي لعبة بالخطأ
  function pickStatus(id, status) {
    if (status === 'published') return applyStatus(id, status)
    setAsk({ id, status })
  }

  if (loading && !data) return <Loading T={T} />
  if (error) return <Failed T={T} error={error} onRetry={reload} />
  const tone = { published: 'text-emerald-300', draft: 'text-amber-200', archived: 'text-white/45' }
  const dot = { published: 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]', draft: 'bg-amber-300', archived: 'bg-white/30' }
  return (
    <section className="admin-card rounded-3xl p-4 md:p-5">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-[12.5px] text-white/50">{T('g.hint')}</p>
        <RefreshButton T={T} onClick={reload} busy={loading} />
      </div>
      <ul className="flex flex-col divide-y divide-white/5">
        {data.games.map((g) => (
          <li key={g.id} className="flex flex-wrap items-center gap-3 py-3">
            <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5 text-[22px]">{emojiOf(g.id)}</span>
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold text-white/90">{gameName(g.id)}</div>
              <div className="text-[12px] text-white/45">{T('g.plays', { n: fmt.num(g.plays) })}</div>
            </div>
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dot[g.status] || 'bg-white/30'}`} aria-hidden="true" />
            <select value={g.status} disabled={saving === g.id} onChange={(e) => pickStatus(g.id, e.target.value)} className={`admin-input w-auto font-bold ${tone[g.status] || ''}`} aria-label={gameName(g.id)}>
              {['published', 'draft', 'archived'].map((s) => <option key={s} value={s}>{T(`g.status.${s}`)}</option>)}
            </select>
            <a
              href={'#/g/' + g.id}
              target="_blank"
              rel="noreferrer"
              title={T('g.preview')}
              aria-label={T('g.preview')}
              className="pad-btn grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/60 transition hover:bg-white/10 hover:text-white/85"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </li>
        ))}
      </ul>
      {ask && (
        <Confirm
          T={T}
          danger
          busy={saving === ask.id}
          text={T('g.confirmHide', { game: gameName(ask.id), status: T(`g.status.${ask.status}`) })}
          onConfirm={() => applyStatus(ask.id, ask.status)}
          onCancel={() => setAsk(null)}
        />
      )}
      <Toast msg={toast.msg} error={toast.error} onClose={closeToast} />
    </section>
  )
}

/* ---------- audit ---------- */

function AuditTab({ T, fmt, gameName }) {
  const { loading, error, data, reload } = useLoad('audit')
  if (loading && !data) return <Loading T={T} />
  if (error) return <Failed T={T} error={error} onRetry={reload} />
  const describe = (e) => {
    const d = e.details || {}
    const target = d.name || d.player || e.target
    return T(`a.${e.action}`, {
      target,
      to: d.to ? T(`role.${d.to}`) : '',
      score: d.score ?? '',
      game: gameName(d.game || e.target),
      status: d.status ? T(`g.status.${d.status}`) : '',
    })
  }
  return (
    <section className="admin-card rounded-3xl p-4 md:p-5">
      <div className="mb-2 flex justify-end"><RefreshButton T={T} onClick={reload} busy={loading} /></div>
      {data.entries.length === 0 ? <Empty T={T} /> : (
        <ol className="flex flex-col divide-y divide-white/5">
          {data.entries.map((e) => (
            <li key={e.id} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-2.5 text-[13px]">
              <span dir="ltr" className="font-bold text-white/85">{e.actor_email || '—'}</span>
              <span className="flex-1 text-white/65">{describe(e)}</span>
              <span className="text-[11.5px] text-white/40">{fmt.dateTime(e.created_at)}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
