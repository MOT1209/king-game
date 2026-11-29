/**
 * الدخول — صفحة واحدة فيها بابان:
 *  1) حساب اللاعب: اسم مستخدم + كلمة مرور، بلا بريد إلكتروني. هذا الدخول يتم
 *     داخل التطبيق نفسه، فلا يعتمد على نافذة المنصة ولا على جوجل/آبل، ويعمل
 *     لكل شخص بصرف النظر عن مزوّد الدخول.
 *  2) صاحب الموقع: زر «دخول صاحب الموقع» المدمج في الشاشة نفسها، ويستخدم
 *     حساب المنصة (Whacka ID) الذي يملك التطبيق.
 *
 * عند فتح الصفحة بجلسة صاحب الموقع نفتح تسجيل اللاعبين مرة واحدة (keep) حتى
 * يستطيع أي لاعب إنشاء حسابه بنفسه. لا يفعله غيره لأن الخادم يرفضه.
 *
 * من هو داخل بالفعل يرى بطاقة «أنت داخل» بدل نموذج الدخول، فلا يبدو كأن
 * دخوله لم يُحفظ.
 */
import { useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogOut, UserRound } from 'lucide-react'
import TeamLogin from '../components/TeamLogin'
import Logo from '../components/Logo'
import Avatar from '../components/Avatar'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAccount } from '../hooks/useAccount'
import { auth } from '../lib/auth'
import { team } from '../lib/team'

export default function Login() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const acct = useAccount()
  usePageMeta({ title: t('login.title'), description: t('login.sub') })

  const userRoles = useMemo(() => [{ name: 'player', label: t('login.role.player') }], [t])

  // فتح تسجيل اللاعبين على جلسة صاحب الموقع فقط — مرة واحدة (keep).
  useEffect(() => {
    let alive = true
    const enable = () => {
      if (!alive || !auth.isAppOwner()) return
      team
        .setSignup({
          signup: 'anyone',
          signupRoles: [{ name: 'player', label: 'player' }],
          defaultRole: 'player',
          keep: true,
        })
        .catch(() => {})
    }
    enable()
    let unsub = null
    try {
      unsub = auth.onAuthChange(enable)
    } catch {
      /* لا يوجد مستمع */
    }
    return () => {
      alive = false
      try {
        if (typeof unsub === 'function') unsub()
      } catch {
        /* ignore */
      }
    }
  }, [])

  const labels = useMemo(
    () => ({
      title: t('login.form.title'),
      subtitle: t('login.form.subtitle'),
      username: t('login.form.username'),
      usernamePlaceholder: t('login.form.usernameHint'),
      password: t('login.form.password'),
      submit: t('login.form.submit'),
      busy: t('login.form.busy'),
      signupLink: t('login.form.signup'),
      owner: t('login.form.owner'),
      ownerButton: t('login.form.owner'),
      ownerBusy: t('login.form.busy'),
      ownerHint: t('login.form.ownerHint'),
      forgotPassword: t('login.form.help'),
      forgotPin: t('login.form.help'),
      roleQuestion: t('login.form.roleQuestion'),
      signupsClosed: t('login.form.signupsClosed'),
    }),
    [t],
  )

  // داخل بالفعل: بطاقة تعريف بدل النموذج
  if (acct.user) {
    return (
      <div className="grid h-full place-items-center overflow-y-auto bg-[#07222B] px-4 py-10">
        <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#0A2C38] p-6 text-center shadow-2xl">
          <Avatar user={acct.user} role={acct.role} size="lg" className="mx-auto" />
          <div className="mt-3 truncate font-display text-lg text-white/95">
            {acct.user.displayName || t('account.title')}
          </div>
          <div className="mt-1 inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
            {t('account.role.' + acct.role)}
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-white/50">{t('account.sub')}</p>
          <div className="mt-5 flex flex-col gap-2">
            <Link
              to="/profile"
              className="pad-btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-2.5 text-[12.5px] font-bold text-[#20160a]"
            >
              <UserRound className="h-4 w-4" />
              {t('settings.account.open')}
            </Link>
            <button
              type="button"
              onClick={() => {
                auth.signOut()
                window.setTimeout(() => navigate('/login', { replace: true }), 120)
              }}
              className="pad-btn inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-[12.5px] text-white/70 transition hover:bg-white/10"
            >
              <LogOut className="h-4 w-4" />
              {t('account.signout')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <TeamLogin
      fullScreen
      appName="King Game"
      userRoles={userRoles}
      labels={labels}
      bgClassName="bg-[#07222B]"
      brand={
        <div className="flex flex-col items-center gap-2">
          <Logo size="lg" glow />
          <div className="font-display text-lg gold-leaf">King Game</div>
        </div>
      }
      onSignedIn={() => navigate('/profile', { replace: true })}
      onClose={() => navigate('/', { replace: true })}
    />
  )
}
