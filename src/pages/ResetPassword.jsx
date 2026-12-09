import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { KeyRound } from 'lucide-react'
import Logo from '../components/Logo'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAccount } from '../hooks/useAccount'
import { auth } from '../lib/auth'

/** Landing page of the password-reset email: only usable with a recovery session. */
export default function ResetPassword() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const acct = useAccount() // re-renders when the recovery session finishes loading
  usePageMeta({ title: t('reset.title'), description: t('reset.sub') })

  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const allowed = auth.isRecovery() && !!acct.user

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (pw.length < 8) return setError(t('reset.short'))
    if (pw !== pw2) return setError(t('reset.mismatch'))
    setBusy(true)
    try {
      await auth.updatePassword(pw)
      navigate('/profile', { replace: true })
    } catch (err) {
      setError(err?.message || t('reset.invalid'))
    } finally {
      setBusy(false)
    }
  }

  const field = 'mb-3 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-[13px] text-white/90 placeholder-white/30 outline-none focus:border-amber-400/40'
  return (
    <div className="grid h-full place-items-center overflow-y-auto bg-[#07222B] px-4 py-10">
      <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#0A2C38] p-6 shadow-2xl">
        <div className="mb-5 flex flex-col items-center gap-2">
          <Logo size="lg" glow />
          <div className="font-display text-lg gold-leaf">{t('reset.title')}</div>
        </div>
        {allowed ? (
          <form onSubmit={submit}>
            <p className="mb-4 text-center text-[12px] text-white/50">{t('reset.sub')}</p>
            <input type="password" required minLength={8} value={pw} onChange={(e) => setPw(e.target.value)} placeholder={t('reset.new')} className={field} autoComplete="new-password" />
            <input type="password" required minLength={8} value={pw2} onChange={(e) => setPw2(e.target.value)} placeholder={t('reset.confirm')} className={field} autoComplete="new-password" />
            {error && <p className="mb-3 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-[12px] text-rose-200">{error}</p>}
            <button type="submit" disabled={busy} className="pad-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-2.5 text-[13px] font-bold text-[#20160a] transition disabled:opacity-60">
              <KeyRound className="h-4 w-4" />{t('reset.submit')}
            </button>
          </form>
        ) : (
          <div className="text-center">
            <p className="mb-4 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-[12px] text-rose-200">{t('reset.invalid')}</p>
            <Link to="/login" className="text-[12px] text-amber-200/80 underline-offset-2 hover:underline">{t('login.form.back')}</Link>
          </div>
        )}
      </div>
    </div>
  )
}
