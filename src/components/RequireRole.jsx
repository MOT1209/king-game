/**
 * بوابة مسار — تمنع صفحة إدارية قبل معرفة الدور، وتعرض رسالة واضحة عند المنع
 * (لا شاشة فارغة ولا 404). المنع هنا للواجهة فقط؛ الخادم يحكم الكتابة.
 */
import { Link } from 'react-router-dom'
import { Lock, LogIn, ArrowRight, Loader2 } from 'lucide-react'
import { useI18n } from '../i18n'
import { useAccount } from '../hooks/useAccount'

export default function RequireRole({ ownerOnly = false, perm = null, children }) {
  const { t } = useI18n()
  const acct = useAccount()

  if (acct.checking) {
    return (
      <div className="grid h-full place-items-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-7 w-7 animate-spin text-amber-300" />
          <span className="text-[12px] text-white/45">{t('admin.checking')}</span>
        </div>
      </div>
    )
  }

  const allowed = ownerOnly ? acct.isOwner : acct.isOwner || (perm ? acct.can(perm) : acct.isAdmin)
  if (allowed) return children

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-2xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1rem)] md:px-8 md:pt-10">
        <div className="panel reveal rounded-3xl p-6 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-amber-400/30 bg-amber-400/10">
            <Lock className="h-6 w-6 text-amber-300" />
          </span>
          <h1 className="mt-4 font-display text-xl text-white/95">
            {ownerOnly ? t('forbidden.ownerTitle') : t('forbidden.permTitle')}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-white/55">{t('forbidden.desc')}</p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
            {!acct.user && (
              <button
                onClick={() => acct.signIn()}
                className="pad-btn inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-5 py-2.5 text-sm font-bold text-[#20160a]"
              >
                <LogIn className="h-4 w-4" />
                {t('forbidden.signin')}
              </button>
            )}
            <Link
              to="/"
              className="pad-btn inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/70 transition hover:bg-white/10"
            >
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              {t('forbidden.back')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
