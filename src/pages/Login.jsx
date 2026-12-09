import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Gamepad2, LogIn, LogOut, UserRound } from 'lucide-react'
import Logo from '../components/Logo'
import Avatar from '../components/Avatar'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAccount } from '../hooks/useAccount'
import { auth, OAUTH_PROVIDERS } from '../lib/auth'

export default function Login() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const acct = useAccount()
  usePageMeta({ title: t('login.title'), description: t('login.sub') })

  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(() => auth.takeOAuthError())
  const [notice, setNotice] = useState('')

  if (acct.user && acct.role !== 'guest') {
    return (
      <div className="grid h-full place-items-center overflow-y-auto bg-[#07222B] px-4 py-10">
        <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#0A2C38] p-6 text-center shadow-2xl">
          <Avatar user={acct.user} role={acct.role} size="lg" className="mx-auto" />
          <div className="mt-3 truncate font-display text-lg text-white/95">{acct.user.displayName || t('account.title')}</div>
          <div className="mt-1 inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
            {t('account.role.' + acct.role)}
          </div>
          <div className="mt-5 flex flex-col gap-2">
            <Link to="/profile" className="pad-btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-2.5 text-[12.5px] font-bold text-[#20160a]">
              <UserRound className="h-4 w-4" />{t('settings.account.open')}
            </Link>
            <button type="button" onClick={() => { auth.signOut(); window.setTimeout(() => navigate('/login', { replace: true }), 120) }} className="pad-btn inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-[12.5px] text-white/70 transition hover:bg-white/10">
              <LogOut className="h-4 w-4" />{t('account.signout')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  async function handleSubmit(e) {
    e?.preventDefault()
    setBusy(true)
    setError('')
    setNotice('')
    try {
      if (mode === 'forgot') {
        await auth.resetPassword(email)
        setNotice(t('login.form.forgotSent'))
        return
      }
      if (mode === 'signup') {
        const r = await auth.signUp({ email, password, displayName: name.trim() || 'Player' })
        if (r && r.pendingConfirmation) {
          setNotice(t('login.form.checkEmail'))
          setMode('signin')
          return
        }
      } else {
        await auth.signIn({ email, password })
      }
      navigate('/profile', { replace: true })
    } catch (err) {
      setError(err?.message || 'Sign-in failed')
    } finally {
      setBusy(false)
    }
  }

  async function handleProvider(provider) {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await auth.signInWithProvider(provider) // navigates away on success
    } catch (err) {
      setError(err?.message || 'Sign-in failed')
      setBusy(false)
    }
  }

  async function handleGuest() {
    setBusy(true)
    try {
      await auth.signIn({ displayName: name.trim() || 'Player' })
      navigate('/', { replace: true })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid h-full place-items-center overflow-y-auto bg-[#07222B] px-4 py-10">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#0A2C38] p-6 shadow-2xl">
        <div className="mb-5 flex flex-col items-center gap-2">
          <Logo size="lg" glow />
          <div className="font-display text-lg gold-leaf">King Game</div>
          <p className="text-[12px] text-white/50">Alking.ai — {t('login.sub')}</p>
        </div>
        {mode !== 'forgot' && (
          <div className="mb-4 flex flex-col gap-2">
            {OAUTH_PROVIDERS.map((p) => (
              <button key={p} type="button" onClick={() => handleProvider(p)} disabled={busy} className="pad-btn inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white px-4 py-2.5 text-[13px] font-bold text-[#1f2328] transition hover:bg-white/90 disabled:opacity-60">
                <LogIn className="h-4 w-4" />{t('login.form.' + p)}
              </button>
            ))}
            <div className="flex items-center gap-3 text-[11px] text-white/40" aria-hidden="true">
              <span className="h-px flex-1 bg-white/10" />{t('login.form.or')}<span className="h-px flex-1 bg-white/10" />
            </div>
          </div>
        )}
        {mode !== 'forgot' && (<div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-white/5 p-1 text-[12px]">
          {['signin', 'signup'].map((m) => (
            <button key={m} type="button" onClick={() => setMode(m)} className={`rounded-lg px-3 py-2 font-bold ${mode === m ? 'bg-amber-400 text-[#20160a]' : 'text-white/60'}`}>
              {m === 'signin' ? t('login.form.submit') : t('login.form.signup')}
            </button>
          ))}
        </div>)}
        {mode === 'signup' && (
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('login.form.usernameHint')} className="mb-3 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-[13px] text-white/90 placeholder-white/30 outline-none focus:border-amber-400/40" />
        )}
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="mb-3 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-[13px] text-white/90 placeholder-white/30 outline-none focus:border-amber-400/40" autoComplete="email" />
        {mode !== 'forgot' && <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t('login.form.password')} className="mb-4 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-[13px] text-white/90 placeholder-white/30 outline-none focus:border-amber-400/40" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} />}
        {mode === 'forgot' && <div className="mb-4" />}
        {notice && <p className="mb-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-[12px] text-emerald-200">{notice}</p>}
        {error && <p className="mb-3 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-[12px] text-rose-200">{error}</p>}
        <button type="submit" disabled={busy} className="pad-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-2.5 text-[13px] font-bold text-[#20160a] transition disabled:opacity-60">
          <Gamepad2 className="h-4 w-4" />{busy ? t('login.form.busy') : mode === 'signup' ? t('login.form.signup') : mode === 'forgot' ? t('login.form.sendLink') : t('login.form.submit')}
        </button>
        {mode === 'signin' && (
          <button type="button" onClick={() => { setMode('forgot'); setError(''); setNotice('') }} className="mt-2 w-full text-center text-[12px] text-amber-200/80 underline-offset-2 hover:underline">
            {t('login.form.forgot')}
          </button>
        )}
        {mode === 'forgot' && (
          <button type="button" onClick={() => { setMode('signin'); setError(''); setNotice('') }} className="mt-2 w-full text-center text-[12px] text-white/60 underline-offset-2 hover:underline">
            {t('login.form.back')}
          </button>
        )}
        {mode !== 'forgot' && <button type="button" onClick={handleGuest} disabled={busy} className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-[12px] text-white/70 transition hover:bg-white/10">
          {t('login.form.guest')}
        </button>}
      </form>
    </div>
  )
}
