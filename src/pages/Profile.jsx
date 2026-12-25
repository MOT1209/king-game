/**
 * حسابي — حالة الدخول، الدور، اسم لوحة الصدارة، وأفضل نتائجي.
 * الدخول عبر حساب المنصة (Whacka ID) — لا كلمات مرور هنا ولا اختيار دور.
 */
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  UserRound,
  LogIn,
  LogOut,
  Crown,
  ShieldCheck,
  Gamepad2,
  Trophy,
  Check,
  ArrowRight,
  KeyRound,
  Languages,
  Loader2,
} from 'lucide-react'
import { gameCover, gameText, gameTitleIn } from '../site'
import { useMyBoards } from '../hooks/useMyBoards'
import { fetchProgress } from '../lib/backend'
import { ACHIEVEMENTS } from '../../shared/achievements.js'
import { hasBoard } from '../../shared/scoreRules.js'
import { useI18n, LANG_LABEL } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAccount } from '../hooks/useAccount'
import Avatar from '../components/Avatar'
import {
  ensurePlayerName,
  getPlayerName,
  rememberPlayerName,
} from '../hooks/useLeaderboard'

export default function Profile() {
  const { t, lang, langs, setLang } = useI18n()
  usePageMeta({ title: t('account.title'), description: t('account.sub') })

  const acct = useAccount()

  const [name, setName] = useState(() => getPlayerName())
  const [draft, setDraft] = useState('')
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)
  const [signError, setSignError] = useState('')

  /** الدخول عبر حساب المنصة — نُبلّغ عن أي فشل بدل زر لا يفعل شيئاً */
  const startSignIn = async () => {
    setSignError('')
    try {
      const u = await acct.signIn()
      if (!u) setSignError(t('account.signinCancelled'))
    } catch {
      setSignError(t('account.signinError'))
    }
  }

  /**
   * تبديل الحساب: نافذة الدخول تعرض حساب الجلسة الحالية (لوحة الحساب) بدل نموذج
   * دخول جديد — لذا نخرج أولاً ثم نفتح الدخول، وإلا ظنّ المستخدم أن غيره لا يعمل.
   */
  const switchAccount = () => {
    setSignError('')
    try {
      acct.signOut()
    } catch {
      /* لا يمنع الخروجُ الفاشل فتحَ الدخول */
    }
    window.setTimeout(() => {
      void startSignIn()
    }, 320)
  }

  useEffect(() => {
    ensurePlayerName()
    setName(getPlayerName())
  }, [acct.user])

  useEffect(() => {
    if (!saved) return
    const id = window.setTimeout(() => setSaved(false), 2600)
    return () => window.clearTimeout(id)
  }, [saved])

  // أفضل نتيجة وترتيب في كل لعبة + الشارات: لوحة لكل لعبة على حدة
  const mine = useMyBoards(0, 100)
  const library = useMemo(() => mine.library.filter((g) => hasBoard(g.key)), [mine.library])
  // الحساب: الأرقام والشارات من الخادم، والشارة المكتسبة تبقى. الزائر: من اللوحات على هذا الجهاز.
  const [progress, setProgress] = useState(null)
  const uid = acct.user && !String(acct.user.id || '').startsWith('guest:') ? acct.user.id : ''
  useEffect(() => {
    setProgress(null)
    if (!uid) return undefined
    let alive = true
    fetchProgress().then((p) => alive && setProgress(p))
    return () => {
      alive = false
    }
  }, [uid])
  const standing = progress ? progress.standing : mine.standing
  const stats = progress ? progress.stats : mine.stats
  const badges = progress
    ? ACHIEVEMENTS.map((a) => {
        const got = progress.achievements.find((x) => x.key === a.key)
        return { key: a.key, emoji: a.emoji, earned: !!got?.at, at: got?.at, progress: got?.progress || [0, 1] }
      })
    : mine.badges
  const recent = progress?.recent || []
  const bests = useMemo(() => Object.fromEntries(Object.entries(standing).map(([k, v]) => [k, v.score])), [standing])
  const ranks = useMemo(() => Object.fromEntries(Object.entries(standing).map(([k, v]) => [k, v.rank])), [standing])
  const played = library.filter((g) => (bests[g.key] || 0) > 0)
  const totalPoints = stats.points
  const bestRank = played.length ? Math.min(...played.map((g) => ranks[g.key] || Infinity)) : 0
  const earnedCount = badges.filter((b) => b.earned).length

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-3xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1rem)] md:px-8 md:pt-10">
        <header className="mb-5">
          <h1 className="font-display text-2xl text-white/95 md:text-3xl">{t('account.title')}</h1>
          <p className="mt-1 text-xs text-white/45 md:text-sm">{t('account.sub')}</p>
        </header>

        {acct.checking ? (
          <div className="panel rounded-3xl p-6 text-center text-[12px] text-white/40">
            <Loader2 className="mx-auto h-5 w-5 animate-spin text-amber-300" />
          </div>
        ) : !acct.user ? (
          <div className="panel rounded-3xl p-6 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-black/30 text-2xl">
              👤
            </span>
            <h2 className="mt-3 font-display text-lg text-white/95">{t('account.guest.title')}</h2>
            <p className="mx-auto mt-2 max-w-md text-[12.5px] leading-relaxed text-white/55">
              {t('account.guest.desc')}
            </p>
            <Link
              to="/login"
              className="pad-btn mx-auto mt-4 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-5 py-3 text-sm font-bold text-[#20160a]"
            >
              <LogIn className="h-4 w-4" />
              {t('account.signin')}
            </Link>
            <button
              onClick={startSignIn}
              className="pad-btn mx-auto mt-2 inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-[12px] text-white/70 transition hover:bg-white/10"
            >
              <KeyRound className="h-3.5 w-3.5" />
              {t('login.form.owner')}
            </button>
            {signError && (
              <p role="status" className="mx-auto mt-2 max-w-sm text-[11.5px] leading-relaxed text-amber-300/90">
                {signError}
              </p>
            )}
            <p className="mx-auto mt-3 max-w-md text-[10.5px] leading-relaxed text-white/35">
              {t('account.signinHelp')}
            </p>
          </div>
        ) : (
          <div className="panel rounded-3xl p-5">
            <div className="flex items-center gap-3">
              <Avatar user={acct.user} role={acct.role} size="lg" className="mx-auto" />
              <div className="min-w-0 flex-1">
                <div className="truncate font-display text-lg text-white/95">
                  {acct.user.displayName || t('lb.anonymous')}
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-white/45">
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-bold text-amber-200">
                    {acct.isOwner ? <Crown className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
                    {t('account.role.' + acct.role)}
                  </span>
                  {acct.user.email && <span className="truncate">{acct.user.email}</span>}
                </div>
              </div>
              <button
                onClick={() => acct.signOut()}
                className="pad-btn inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-[11.5px] text-white/65 transition hover:bg-white/10"
              >
                <LogOut className="h-3.5 w-3.5" />
                {t('account.signout')}
              </button>
            </div>

            <div className="mt-4 border-t border-white/[0.08] pt-4">
              <label className="mb-1.5 block text-[12px] text-white/60">{t('account.name.label')}</label>
              {editing ? (
                <div className="flex gap-2">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    maxLength={18}
                    autoFocus
                    aria-label={t('account.name.label')}
                    className="select-text flex-1 rounded-xl border border-white/[0.12] bg-black/35 px-3 py-2.5 text-[13px] text-white/90 outline-none focus:border-amber-400/60"
                  />
                  <button
                    onClick={() => {
                      const clean = rememberPlayerName(draft)
                      if (clean) setName(clean)
                      setEditing(false)
                      setSaved(true)
                    }}
                    className="pad-btn inline-flex items-center gap-1 rounded-xl bg-amber-400/20 px-3 text-[12px] font-bold text-amber-200"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {t('account.save')}
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="flex-1 rounded-xl border border-white/[0.10] bg-black/25 px-3 py-2.5 text-[13px] text-white/85">
                    {name}
                  </span>
                  <button
                    onClick={() => {
                      setDraft(name)
                      setEditing(true)
                    }}
                    className="pad-btn rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-[12px] text-white/65 transition hover:bg-white/10"
                  >
                    {t('lb.setName')}
                  </button>
                </div>
              )}
              <p className="mt-1.5 text-[10.5px] leading-relaxed text-white/35">{t('account.name.hint')}</p>
              {saved && <p className="mt-1 text-[11px] font-bold text-emerald-300">{t('account.saved')}</p>}
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-white/[0.08] pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[10.5px] leading-relaxed text-white/35">{t('account.switch.hint')}</p>
              <button
                onClick={switchAccount}
                className="pad-btn inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-xl border border-amber-400/35 bg-amber-400/10 px-3 py-2 text-[11.5px] font-bold text-amber-200 transition hover:bg-amber-400/20"
                data-testid="switch-account"
              >
                <KeyRound className="h-3.5 w-3.5" />
                {t('account.switch')}
              </button>
            </div>
            {signError && (
              <p role="status" className="mt-2 text-[11px] leading-relaxed text-amber-300/90">
                {signError}
              </p>
            )}
          </div>
        )}

        {acct.isStaff && (
          <Link
            to="/admin"
            className="panel mt-3 flex items-center gap-3 rounded-3xl p-4 transition hover:border-amber-400/40"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-200">
              <KeyRound className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-bold text-white/90">{t('account.admin.card')}</span>
              <span className="mt-0.5 block text-[11px] text-white/45">{t('account.admin.desc')}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-white/30 rtl:rotate-180" />
          </Link>
        )}

        <section className="mt-6">
          <div className="mb-3 flex items-end justify-between gap-2">
            <h2 className="font-display text-lg text-white/95">{t('badges.title')}</h2>
            <span className="text-[11.5px] text-white/45">{t('badges.count', { n: earnedCount, of: badges.length })}</span>
          </div>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {badges.map((b) => {
              const [cur, need] = b.progress
              return (
                <li
                  key={b.key}
                  title={t('badges.' + b.key + '.how')}
                  className={`panel flex flex-col items-center gap-1 rounded-2xl px-2 py-3 text-center ${b.earned ? 'border-amber-300/40 bg-amber-300/[0.06]' : 'opacity-60'}`}
                >
                  <span className={`text-2xl ${b.earned ? '' : 'grayscale'}`} aria-hidden="true">{b.emoji}</span>
                  <span className="text-[12px] font-bold text-white/90">{t('badges.' + b.key)}</span>
                  <span className="text-[10.5px] leading-snug text-white/45">{t('badges.' + b.key + '.how')}</span>
                  {!b.earned && need > 1 && (
                    <span className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                      <span className="block h-full rounded-full bg-amber-400/70" style={{ width: `${Math.round((cur / need) * 100)}%` }} />
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
          {!uid && <p className="mt-2 text-[11px] leading-relaxed text-white/45">{t('badges.guest')}</p>}
        </section>

        <section className="mt-6">
          <h2 className="mb-3 font-display text-lg text-white/95">{t('account.best.title')}</h2>
          <div className="mb-3 grid grid-cols-3 gap-2">
            {[
              { label: t('account.stats.games'), value: `${played.length}/${library.length}` },
              { label: t('account.stats.total'), value: totalPoints },
              { label: t('account.stats.rank'), value: bestRank ? '#' + bestRank : '—' },
              ...(progress
                ? [
                    { label: t('account.stats.rounds'), value: stats.rounds },
                    { label: t('account.stats.streak'), value: stats.streak },
                    { label: t('account.stats.crowns'), value: stats.crowns },
                  ]
                : []),
            ].map((s) => (
              <div key={s.label} className="panel rounded-2xl px-3 py-3 text-center">
                <div className="font-display text-xl leading-tight text-amber-200">{s.value}</div>
                <div className="mt-1 text-[11px] text-white/55">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {library.map((g) => {
              const sc = bests[g.key] || 0
              return (
                <Link
                  key={g.key}
                  to={g.to}
                  className={`panel group flex items-center gap-3 overflow-hidden rounded-2xl p-2.5 transition hover:border-amber-400/40 ${sc ? '' : 'opacity-75 hover:opacity-100'}`}
                >
                  <img src={gameCover(g.key)} alt="" loading="lazy" className="h-14 w-20 shrink-0 rounded-xl object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] text-white/90">{gameText(t, g)}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-[11.5px] text-white/55">
                      <Trophy className="h-3 w-3 text-amber-300/80" />
                      {sc ? (
                        <>
                          {t('home.points', { n: sc })}
                          <span className="text-white/40">· #{ranks[g.key]}</span>
                        </>
                      ) : (
                        t('account.notPlayed')
                      )}
                    </span>
                  </span>
                  <Gamepad2 className="h-4 w-4 shrink-0 text-white/30 transition group-hover:text-amber-300" />
                </Link>
              )
            })}
          </div>
        </section>

        {recent.length > 0 && (
          <section className="mt-6">
            <h2 className="mb-3 font-display text-lg text-white/95">{t('account.recent')}</h2>
            <ul className="panel divide-y divide-white/[0.06] rounded-2xl px-3">
              {recent.map((r) => (
                <li key={r.id} className="flex items-center gap-3 py-2.5 text-[12.5px]">
                  <span className="min-w-0 flex-1 truncate text-white/85">{gameTitleIn(r.game, lang) || t('home.community.tagFallback')}</span>
                  <span className="text-[11px] text-white/40">{new Date(r.at).toLocaleDateString(lang)}</span>
                  <span className="w-16 text-end font-display text-[15px] tabular-nums text-amber-200">{Number(r.score).toLocaleString('en')}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="panel mt-4 rounded-3xl p-4">
          <div className="mb-2 flex items-center gap-2 text-[12px] text-white/60">
            <Languages className="h-4 w-4 text-amber-300" />
            {t('lang.label')}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {langs.map((code) => {
              const active = code === lang
              return (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`pad-btn rounded-xl border px-2 py-2.5 text-[12.5px] transition ${
                    active
                      ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                      : 'border-white/10 bg-black/25 text-white/60 hover:bg-white/5'
                  }`}
                >
                  {LANG_LABEL[code]}
                </button>
              )
            })}
          </div>
        </section>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            to="/dev"
            className="pad-btn inline-flex items-center gap-1.5 rounded-2xl border border-amber-400/35 bg-amber-400/10 px-4 py-2.5 text-[12px] font-bold text-amber-200"
          >
            <UserRound className="h-3.5 w-3.5" />
            {t('nav.dev')}
          </Link>
          <Link
            to="/"
            className="pad-btn inline-flex items-center gap-1.5 rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-[12px] text-white/65"
          >
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            {t('forbidden.back')}
          </Link>
        </div>
      </div>
    </div>
  )
}
