/**
 * الأعضاء واللاعبون — إدارة المساعدين الإداريين وقائمة اللاعبين.
 *
 * «مساعد إداري» = عضو في مجموعة الاستوديو بصلاحية إدارية، وهي الصلاحية التي
 * يحكمها الخادم (يستطيع تعديل صفوف الاستوديو وقرارات المراجعة). الدور يُمنح من
 * هنا ويُسحب من هنا، ولا يستطيع المساعد منحه أو تغيير أدوار الآخرين.
 *
 * حسابات الدخول نفسها تُدار من منصة Whacka — لا نُنشئ كلمات مرور ولا نوقف حساباً.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  Crown,
  UserPlus,
  Trash2,
  Loader2,
  Search,
  Trophy,
  AlertTriangle,
  CheckCircle2,
  Users,
  Gamepad2,
} from 'lucide-react'
import { social } from '../lib/social'
import { useLiveShared } from '../lib/useLive'
import { STUDIO_GROUP } from '../kingSdk'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAccount, recordAudit } from '../hooks/useAccount'
import RequireRole from '../components/RequireRole'

function roleBadge(role) {
  if (role === 'owner') return { emoji: '👑', label: 'owner' }
  if (role === 'admin') return { emoji: '🛡️', label: 'admin' }
  return { emoji: '🎮', label: role || 'member' }
}

function Panel() {
  const { t } = useI18n()
  usePageMeta({ title: t('users.title'), description: t('users.admins.desc') })
  const acct = useAccount()

  const [members, setMembers] = useState([])
  const [loadingMembers, setLoadingMembers] = useState(true)
  const [q, setQ] = useState('')
  const [found, setFound] = useState([])
  const [searching, setSearching] = useState(false)
  const [busy, setBusy] = useState('')
  const [armed, setArmed] = useState('')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  const { data: board } = useLiveShared('leaderboard', { order: '-score', limit: 500 })

  const loadMembers = useCallback(async () => {
    setLoadingMembers(true)
    try {
      const list = await social.getGroupMembers(STUDIO_GROUP)
      setMembers(Array.isArray(list) ? list : [])
    } catch {
      setMembers([])
    } finally {
      setLoadingMembers(false)
    }
  }, [])

  useEffect(() => {
    if (!acct.user) return
    loadMembers()
  }, [acct.user, loadMembers])

  const admins = useMemo(
    () => members.filter((m) => m.role === 'owner' || m.role === 'admin'),
    [members],
  )

  /** اللاعبون: صف واحد لكل هوية، بأفضل نتيجة */
  const players = useMemo(() => {
    const map = new Map()
    for (const r of board || []) {
      if (!r) continue
      const key = r.playerKey || r.name || r.id
      const prev = map.get(key)
      const score = Number(r.score) || 0
      if (!prev || score > prev.best) {
        map.set(key, { key, name: r.name || t('lb.anonymous'), best: score, game: r.game || '' })
      }
    }
    return [...map.values()].sort((a, b) => b.best - a.best)
  }, [board, t])

  async function search() {
    const term = q.trim()
    if (!term) return
    setSearching(true)
    setErr('')
    setFound([])
    try {
      const list = await social.searchUsers(term)
      setFound(Array.isArray(list) ? list.slice(0, 6) : [])
    } catch {
      setErr(t('users.add.failed'))
    } finally {
      setSearching(false)
    }
  }

  async function appoint(user) {
    if (busy) return
    setBusy(user.id)
    setErr('')
    setMsg('')
    try {
      // appointAdmin يرقّي عضواً موجوداً في المجموعة فقط — من لا عضوية له يُدعى
      // أولاً. الفشل هنا يعني «عضو بالفعل» في الغالب، فنتابع إلى الترقية.
      try {
        await social.inviteToGroup(STUDIO_GROUP, user.id)
      } catch {
        /* عضو بالفعل — الترقية أدناه تُحسم النتيجة */
      }
      await social.appointAdmin(STUDIO_GROUP, user.id).catch(async () => {
        // المجموعة قد لا تكون موجودة بعد (تُنشأ مع أول صف). نكتب سطر سجل يُنشئها
        // ثم نعيد الدعوة والترقية مرة واحدة.
        await recordAudit({ action: 'admin.granted', target: 'bootstrap', note: 'first staff row' })
        await social.inviteToGroup(STUDIO_GROUP, user.id).catch(() => {})
        await social.appointAdmin(STUDIO_GROUP, user.id)
      })
      await recordAudit({
        action: 'admin.granted',
        target: (user.displayName || user.email || user.id).slice(0, 80),
        after: 'admin',
      })
      setMsg(t('users.add.done'))
      setFound([])
      setQ('')
      await loadMembers()
    } catch {
      setErr(t('users.actionFailed'))
    } finally {
      setBusy('')
    }
  }

  async function revoke(member) {
    if (busy) return
    if (armed !== member.userId) {
      setArmed(member.userId)
      return
    }
    setArmed('')
    setBusy(member.userId)
    setErr('')
    setMsg('')
    try {
      await social.revokeAdmin(STUDIO_GROUP, member.userId)
      await recordAudit({
        action: 'admin.revoked',
        target: (member.displayName || member.userId).slice(0, 80),
        after: 'member',
      })
      setMsg(t('users.remove.done'))
      await loadMembers()
    } catch {
      setErr(t('users.actionFailed'))
    } finally {
      setBusy('')
    }
  }

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-4xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1rem)] md:px-8 md:pt-10">
        <header className="mb-5 flex items-center gap-3">
          <Link
            to="/admin"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10"
            aria-label={t('perm.back')}
          >
            <ArrowRight className="h-4 w-4 ltr:rotate-180" />
          </Link>
          <div className="min-w-0">
            <h1 className="font-display text-2xl text-white/95">{t('users.title')}</h1>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-white/45">{t('users.admins.desc')}</p>
          </div>
        </header>

        {(msg || err) && (
          <div
            className={`mb-4 flex items-center gap-2 rounded-2xl border p-3 text-[12.5px] ${
              err
                ? 'border-rose-400/30 bg-rose-400/10 text-rose-200'
                : 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
            }`}
          >
            {err ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
            {err || msg}
          </div>
        )}

        <section>
          <h2 className="mb-3 flex items-center gap-2 font-display text-lg text-white/95">
            <ShieldCheck className="h-4 w-4 text-amber-300" />
            {t('users.admins.title')}
          </h2>

          {loadingMembers ? (
            <div className="panel rounded-3xl p-5 text-[12px] text-white/40">
              <Loader2 className="inline h-4 w-4 animate-spin" /> {t('users.loading')}
            </div>
          ) : admins.length === 0 ? (
            <div className="panel rounded-3xl p-5 text-[12.5px] text-white/45">{t('users.admins.empty')}</div>
          ) : (
            <div className="panel overflow-hidden rounded-3xl">
              {admins.map((m, i) => {
                const badge = roleBadge(m.role)
                const isOwnerRow = m.role === 'owner'
                return (
                  <div
                    key={m.userId || m.id}
                    className={`flex items-center gap-3 px-4 py-3 ${i ? 'border-t border-white/[0.06]' : ''}`}
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-white/10 bg-black/30 text-sm">
                      {badge.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] text-white/85">
                        {m.displayName || t('lb.anonymous')}
                      </div>
                      <div className="text-[10px] text-white/30">
                        {isOwnerRow ? t('users.owner') : t('account.role.admin')}
                      </div>
                    </div>
                    {!isOwnerRow && acct.isOwner && (
                      <button
                        onClick={() => revoke(m)}
                        disabled={busy === m.userId}
                        className={`pad-btn inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11.5px] ${
                          armed === m.userId
                            ? 'border-rose-400/60 bg-rose-400/20 text-rose-100'
                            : 'border-white/15 bg-white/5 text-white/60 hover:text-rose-200'
                        } disabled:opacity-50`}
                      >
                        {busy === m.userId ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                        {armed === m.userId ? t('users.confirm') : t('users.remove')}
                      </button>
                    )}
                    {isOwnerRow && <Crown className="h-4 w-4 shrink-0 text-amber-300" />}
                  </div>
                )
              })}
            </div>
          )}

          {acct.isOwner && (
            <div className="panel mt-3 rounded-3xl p-4">
              <div className="flex items-center gap-2 text-[12px] text-white/55">
                <UserPlus className="h-4 w-4 text-amber-300" />
                {t('users.add.title')}
              </div>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') search()
                    }}
                    placeholder={t('users.add.ph')}
                    aria-label={t('users.add.ph')}
                    className="select-text w-full rounded-xl border border-white/[0.12] bg-black/35 py-2.5 pe-3 ps-9 text-[12.5px] text-white/85 outline-none placeholder:text-white/25 focus:border-amber-400/60"
                  />
                </div>
                <button
                  onClick={search}
                  disabled={searching || !q.trim()}
                  className="pad-btn inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-[12.5px] font-bold text-amber-200 disabled:opacity-50"
                >
                  {searching ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
                  {searching ? t('users.add.searching') : t('users.add.btn')}
                </button>
              </div>

              {found.length === 0 && !searching && q.trim() && (
                <p className="mt-2 text-[11px] text-white/35">{t('users.add.none')}</p>
              )}

              {found.length > 0 && (
                <ul className="mt-3 divide-y divide-white/[0.06] rounded-2xl border border-white/[0.08] bg-black/25">
                  {found.map((u) => (
                    <li key={u.id} className="flex items-center gap-2 px-3 py-2.5">
                      <span className="min-w-0 flex-1 truncate text-[12.5px] text-white/80">
                        {u.displayName || u.email || u.id}
                      </span>
                      <button
                        onClick={() => appoint(u)}
                        disabled={busy === u.id}
                        className="pad-btn inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-400/20 px-2.5 py-1.5 text-[11.5px] font-bold text-amber-200 disabled:opacity-50"
                      >
                        {busy === u.id ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <UserPlus className="h-3 w-3" />
                        )}
                        {t('users.add.grant')}
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-2 text-[10.5px] leading-relaxed text-white/30">{t('users.add.hint')}</p>
            </div>
          )}
        </section>

        <section className="mt-8">
          <h2 className="mb-3 flex items-center gap-2 font-display text-lg text-white/95">
            <Users className="h-4 w-4 text-cyan-300" />
            {t('users.players.title')}
            <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10.5px] text-white/45">
              {players.length}
            </span>
          </h2>

          {players.length === 0 ? (
            <div className="panel rounded-3xl p-5 text-[12.5px] text-white/45">{t('users.players.empty')}</div>
          ) : (
            <div className="panel overflow-hidden rounded-3xl">
              {players.slice(0, 50).map((p, i) => (
                <div
                  key={p.key}
                  className={`flex items-center gap-3 px-4 py-2.5 ${i ? 'border-t border-white/[0.06]' : ''}`}
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-[11px] text-white/50">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[12.5px] text-white/80">{p.name}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[10.5px] text-white/35">
                    <Gamepad2 className="h-3 w-3" />
                    {p.game}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-display text-sm text-amber-200">
                    <Trophy className="h-3 w-3 opacity-70" />
                    {p.best}
                  </span>
                </div>
              ))}
            </div>
          )}

          <p className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 text-[11px] leading-relaxed text-white/40">
            {t('users.note')}
          </p>
        </section>
      </div>
    </div>
  )
}

export default function AdminUsers() {
  return (
    <RequireRole perm="users.list">
      <Panel />
    </RequireRole>
  )
}
