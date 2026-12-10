/**
 * لوحة الإدارة — بطاقات تُبنى من صلاحيات المساعد، وقائمة مراجعة ألعاب المطورين.
 * تظهر للمالك دائماً، وللمساعد حسب المفاتيح التي فعّلها المالك فقط.
 */
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  Crown,
  Clock3,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Rocket,
  Users,
  KeyRound,
  ScrollText,
  BarChart3,
  SlidersHorizontal,
  Trophy,
  Loader2,
  ArrowRight,
  Gamepad2,
  UserPlus,
  LogIn,
} from 'lucide-react'
import { db } from '../lib/db'
import { useLiveShared } from '../lib/useLive'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAccount, recordAudit } from '../hooks/useAccount'
import RequireRole from '../components/RequireRole'
import { team } from '../lib/team'
import { useLeaderboard } from '../hooks/useLeaderboard'

function Card({ label, value, Icon, tone = 'text-amber-300' }) {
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

function ToolCard({ to, Icon, title, desc }) {
  return (
    <Link
      to={to}
      className="panel group flex items-start gap-3 rounded-3xl p-4 transition hover:-translate-y-0.5 hover:border-amber-400/40"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-200">
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-bold text-white/90">{title}</span>
        <span className="mt-0.5 block text-[11px] leading-relaxed text-white/45">{desc}</span>
      </span>
      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-white/25 transition group-hover:text-amber-300 rtl:rotate-180" />
    </Link>
  )
}

function Panel() {
  const { t } = useI18n()
  usePageMeta({ title: t('admin.title'), description: t('admin.sub') })
  const navigate = useNavigate()
  const acct = useAccount()

  const { data: subs } = useLiveShared('community', { order: '-submittedAt' })
  const { data: lib } = useLiveShared('library', { order: '-publishedAt' })
  const { rows: board } = useLeaderboard(null, 200)

  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')
  const [asking, setAsking] = useState('')
  const [note, setNote] = useState('')
  const [busyPlayers, setBusyPlayers] = useState(false)

  const submissions = useMemo(() => (subs || []).filter((r) => r && r.id), [subs])
  const pending = useMemo(
    () => submissions.filter((s) => s.status === 'pending' || s.status === 'needs_changes'),
    [submissions],
  )
  const published = useMemo(() => (lib || []).filter((r) => r && r.id), [lib])
  const players = useMemo(() => {
    const set = new Set()
    for (const r of board || []) {
      if (!r) continue
      set.add(r.playerKey || r.name || r.id)
    }
    return set.size
  }, [board])
  const topRows = useMemo(() => (board || []).slice(0, 5), [board])

  const canPublish = acct.can('games.publish')

  /**
   * فتح تسجيل اللاعبين: يسمح لأي شخص بإنشاء حساب لاعب (اسم مستخدم وكلمة مرور،
   * بلا بريد) من صفحة الدخول. الخادم يقبل هذا النداء من صاحب الموقع أو مدير
   * الأعضاء فقط، واللاعبون لا يُحتسبون على خطة الاشتراك.
   */
  async function openPlayerSignup() {
    if (busyPlayers) return
    setBusyPlayers(true)
    setErr('')
    setMsg('')
    try {
      await team.setSignup({
        signup: 'anyone',
        signupRoles: [{ name: 'player', label: 'player' }],
        defaultRole: 'player',
        keep: true,
      })
      setMsg(t('admin.players.done'))
      await recordAudit({ action: 'players.signup.opened', target: 'signup', after: 'anyone' })
    } catch (e) {
      setErr(t('admin.players.failed'))
    } finally {
      setBusyPlayers(false)
    }
  }

  async function publish(sub) {
    if (!canPublish || busy) return
    setBusy(sub.id)
    setErr('')
    setMsg('')
    try {
      await db.upsertShared(
        'library',
        {
          name: sub.name || '',
          desc: sub.desc || '',
          engine: sub.engine || 'html5',
          tag: sub.tag || '',
          cover: sub.cover || '',
          playUrl: sub.playUrl || '',
          htmlUrl: sub.htmlUrl || '',
          author: sub.author || '',
          plays: 0,
          sourceId: sub.id,
          publishedAt: new Date().toISOString(),
        },
        'lib-' + sub.id,
        { visibleTo: 'public' },
      )
      await db.updateShared('community', sub.id, {
        status: 'approved',
        reviewNote: '',
        reviewedAt: new Date().toISOString(),
      })
      await recordAudit({ action: 'game.published', target: sub.name || sub.id, after: 'approved' })
      setMsg(t('admin.done.publish'))
      setAsking('')
    } catch {
      setErr(t('admin.err'))
    } finally {
      setBusy('')
    }
  }

  async function judge(sub, kind) {
    if (!canPublish || busy) return
    if (!note.trim()) {
      setErr(t('admin.reason.required'))
      return
    }
    setBusy(sub.id)
    setErr('')
    setMsg('')
    const status = kind === 'changes' ? 'needs_changes' : 'rejected'
    try {
      await db.updateShared('community', sub.id, {
        status,
        reviewNote: note.trim().slice(0, 240),
        reviewedAt: new Date().toISOString(),
      })
      await recordAudit({
        action: kind === 'changes' ? 'game.changes' : 'game.rejected',
        target: sub.name || sub.id,
        after: status,
        note: note.trim().slice(0, 200),
      })
      setMsg(t('admin.done.decide'))
      setAsking('')
      setNote('')
    } catch {
      setErr(t('admin.err'))
    } finally {
      setBusy('')
    }
  }

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-6xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1rem)] md:px-8 md:pt-10">
        <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-2xl text-white/95 md:text-3xl">{t('admin.title')}</h1>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-white/45 md:text-sm">{t('admin.sub')}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1.5 text-[11px] font-bold text-amber-200">
            {acct.isOwner ? <Crown className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
            {t('account.role.' + acct.role)}
          </span>
        </header>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Card label={t('admin.pending')} value={pending.length} Icon={Clock3} tone="text-orange-300" />
          <Card label={t('admin.published')} value={published.length} Icon={Gamepad2} tone="text-emerald-300" />
          <Card label={t('admin.players')} value={players} Icon={Trophy} tone="text-cyan-300" />
          <Card label={t('admin.submissions')} value={submissions.length} Icon={Rocket} tone="text-amber-200" />
        </div>

        {(msg || err) && (
          <div
            className={`mt-4 flex items-center gap-2 rounded-2xl border p-3 text-[12.5px] ${
              err
                ? 'border-rose-400/30 bg-rose-400/10 text-rose-200'
                : 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
            }`}
          >
            {err ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
            {err || msg}
          </div>
        )}

        <section className="mt-6">
          <h2 className="mb-3 font-display text-xl text-white/95">{t('admin.tools')}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {acct.can('games.list') && (
              <ToolCard to="/dev" Icon={Rocket} title={t('admin.tool.games')} desc={t('admin.tool.games.desc')} />
            )}
            {acct.can('users.list') && (
              <ToolCard to="/admin/users" Icon={Users} title={t('admin.tool.users')} desc={t('admin.tool.users.desc')} />
            )}
            {acct.isOwner && (
              <ToolCard
                to="/admin/permissions"
                Icon={KeyRound}
                title={t('admin.tool.perms')}
                desc={t('admin.tool.perms.desc')}
              />
            )}
            {acct.can('audit.view') && (
              <ToolCard to="/admin/audit" Icon={ScrollText} title={t('admin.tool.audit')} desc={t('admin.tool.audit.desc')} />
            )}
            {acct.isOwner && (
              <ToolCard
                to="/stats"
                Icon={BarChart3}
                title={t('admin.tool.stats')}
                desc={t('admin.tool.stats.desc')}
              />
            )}
            {acct.can('settings.view') && (
              <ToolCard
                to="/settings"
                Icon={SlidersHorizontal}
                title={t('admin.tool.settings')}
                desc={t('admin.tool.settings.desc')}
              />
            )}
          </div>
        </section>

        {acct.isOwner && (
          <section className="mt-8">
            <h2 className="mb-3 font-display text-xl text-white/95">{t('admin.players.title')}</h2>
            <div className="panel rounded-3xl p-5">
              <p className="text-[12.5px] leading-relaxed text-white/55">{t('admin.players.desc')}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={openPlayerSignup}
                  disabled={busyPlayers}
                  className="pad-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-2.5 text-[12.5px] font-bold text-[#20160a] disabled:opacity-60"
                >
                  <UserPlus className="h-4 w-4" />
                  {t('admin.players.open')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      team.openAdmin({ userRoles: [{ name: 'player', label: t('login.role.player') }] })
                    } catch {
                      setErr(t('admin.players.failed'))
                    }
                  }}
                  className="pad-btn inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-[12.5px] text-white/75 transition hover:bg-white/10"
                >
                  <Users className="h-4 w-4" />
                  {t('admin.players.manage')}
                </button>
                <Link
                  to="/login"
                  className="pad-btn inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-[12.5px] text-white/75 transition hover:bg-white/10"
                >
                  <LogIn className="h-4 w-4" />
                  {t('admin.players.view')}
                </Link>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-white/35">{t('admin.players.hint')}</p>
            </div>
          </section>
        )}

        {acct.can('leaderboard.view') && topRows.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-3 font-display text-xl text-white/95">{t('admin.tool.leaderboard')}</h2>
            <div className="panel rounded-3xl p-2">
              <ul className="divide-y divide-white/[0.06]">
                {topRows.map((r, i) => (
                  <li key={r.id} className="flex items-center gap-3 px-3 py-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/[0.06] text-[11px] text-white/55">
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[13px] text-white/80">
                      {r.name || t('lb.anonymous')}
                    </span>
                    <span className="text-[10px] text-white/30">{r.game}</span>
                    <span className="font-display text-base text-amber-200">{r.score}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {acct.can('games.list') && (
          <section className="mt-8">
            <h2 className="mb-3 font-display text-xl text-white/95">
              {t('admin.queue')}
              {pending.length > 0 && (
                <span className="ms-2 rounded-full bg-amber-400/20 px-2 py-0.5 text-[11px] text-amber-200">
                  {pending.length}
                </span>
              )}
            </h2>

            {pending.length === 0 ? (
              <div className="panel rounded-3xl p-6 text-center text-[12.5px] text-white/45">
                {t('admin.queue.empty')}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {pending.map((sub) => {
                  const open = asking === sub.id
                  return (
                    <div key={sub.id} className="panel rounded-3xl p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="truncate text-[14px] font-bold text-white/90">{sub.name}</div>
                          <div className="mt-0.5 line-clamp-2 text-[11.5px] leading-relaxed text-white/45">
                            {sub.desc}
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 text-[10px] text-amber-200">
                          {t('dev.status.' + (sub.status === 'needs_changes' ? 'needs_changes' : 'pending'))}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-[10.5px] text-white/35">
                        <span>{sub.author || t('lb.anonymous')}</span>
                        <span>·</span>
                        <span>{sub.engine || 'html5'}</span>
                        {sub.tag ? (
                          <>
                            <span>·</span>
                            <span>{sub.tag}</span>
                          </>
                        ) : null}
                      </div>

                      {open ? (
                        <div className="mt-3">
                          <label className="mb-1 block text-[11px] text-white/55">{t('admin.reason')}</label>
                          <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            maxLength={240}
                            placeholder={t('admin.reason.ph')}
                            className="select-text min-h-[70px] w-full resize-none rounded-xl border border-white/[0.12] bg-black/35 px-3 py-2 text-[12.5px] text-white/85 outline-none placeholder:text-white/25 focus:border-amber-400/60"
                          />
                          <div className="mt-2 flex flex-wrap gap-2">
                            <button
                              onClick={() => judge(sub, 'changes')}
                              disabled={busy === sub.id}
                              className="pad-btn flex-1 rounded-xl border border-amber-400/40 bg-amber-400/10 py-2 text-[12px] font-bold text-amber-200 disabled:opacity-50"
                            >
                              {t('admin.changes')}
                            </button>
                            <button
                              onClick={() => judge(sub, 'reject')}
                              disabled={busy === sub.id}
                              className="pad-btn flex-1 rounded-xl border border-rose-400/40 bg-rose-400/10 py-2 text-[12px] font-bold text-rose-200 disabled:opacity-50"
                            >
                              {t('admin.reject')}
                            </button>
                            <button
                              onClick={() => {
                                setAsking('')
                                setNote('')
                              }}
                              className="pad-btn rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-[12px] text-white/60"
                            >
                              {t('admin.cancel')}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {canPublish ? (
                            <>
                              <button
                                onClick={() => publish(sub)}
                                disabled={busy === sub.id}
                                className="pad-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 py-2 text-[12px] font-bold text-[#20160a] disabled:opacity-50"
                              >
                                {busy === sub.id ? (
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                )}
                                {t('admin.publish')}
                              </button>
                              <button
                                onClick={() => {
                                  setAsking(sub.id)
                                  setNote('')
                                  setErr('')
                                }}
                                className="pad-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-rose-400/35 bg-rose-400/5 py-2 text-[12px] text-rose-200"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                {t('admin.reject')}
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => navigate('/dev')}
                              className="pad-btn flex-1 rounded-xl border border-white/15 bg-white/5 py-2 text-[12px] text-white/65"
                            >
                              {t('admin.tool.games')}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        )}

        <p className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 text-[11px] leading-relaxed text-white/40">
          {t('admin.note')}
        </p>
      </div>
    </div>
  )
}

export default function Admin() {
  return (
    <RequireRole>
      <Panel />
    </RequireRole>
  )
}
