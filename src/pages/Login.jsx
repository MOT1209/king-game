import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Eye, EyeOff, Gamepad2, Lock, LogOut, Mail, UserRound } from 'lucide-react'
import Logo from '../components/Logo'
import Avatar from '../components/Avatar'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAccount } from '../hooks/useAccount'
import { auth, OAUTH_PROVIDERS } from '../lib/auth'
import { takeReturnTo } from '../lib/returnTo'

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
  const [oauthDetail] = useState(() => auth.takeOAuthError())
  const [error, setError] = useState(() => (oauthDetail ? t('login.form.oauthFailed') : ''))
  const [showPassword, setShowPassword] = useState(false)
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
      navigate(takeReturnTo(), { replace: true })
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

  function switchMode(m) {
    setMode(m)
    setError('')
    setNotice('')
  }

  const heading = mode === 'signup' ? 'createTitle' : mode === 'forgot' ? 'forgotTitle' : 'welcome'
  const lead = mode === 'signup' ? 'createSub' : mode === 'forgot' ? 'forgotSub' : 'welcomeSub'
  const submitLabel = busy ? t('login.form.busy') : mode === 'signup' ? t('login.form.signup') : mode === 'forgot' ? t('login.form.sendLink') : t('login.form.submit')

  return (
    <div className="login-stage relative grid h-full place-items-center overflow-y-auto px-4 py-10">
      <div className="relative w-full max-w-[400px]">
        <div className="login-crest">
          <Logo size="xl" glow />
        </div>
        <form onSubmit={handleSubmit} noValidate={false} className="login-card rounded-[28px] px-6 pb-6 pt-12 sm:px-8">
          <header className="text-center">
            <p className="font-display text-[13px] tracking-wide gold-leaf">King Game</p>
            <h1 className="mt-1 font-display text-[26px] leading-tight text-white">{t('login.form.' + heading)}</h1>
            <p className="mx-auto mt-2 max-w-[30ch] text-[13px] leading-relaxed text-white/55">{t('login.form.' + lead)}</p>
          </header>

          {mode !== 'forgot' && (
            <div role="tablist" aria-label={t('login.form.title')} className="mt-6 grid grid-cols-2 rounded-2xl border border-white/10 bg-black/20 p-1 text-[13px]">
              {['signin', 'signup'].map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => switchMode(m)}
                  className={`login-focus rounded-xl px-3 py-2 font-bold transition ${mode === m ? 'bg-amber-400 text-[#20160a] shadow-[0_2px_10px_rgba(245,179,43,0.35)]' : 'text-white/55 hover:text-white/85'}`}
                >
                  {m === 'signin' ? t('login.form.submit') : t('login.form.tabSignup')}
                </button>
              ))}
            </div>
          )}

          {mode !== 'forgot' && (
            <>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {OAUTH_PROVIDERS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handleProvider(p)}
                    disabled={busy}
                    aria-label={t('login.form.' + p)}
                    title={t('login.form.' + p)}
                    className="login-focus pad-btn inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-3 py-3 text-[13.5px] font-bold text-white/90 transition hover:border-white/25 hover:bg-white/[0.1] disabled:opacity-50"
                  >
                    {p === 'google' ? <GoogleMark /> : <GitHubMark />}
                    <span dir="ltr">{p === 'google' ? 'Google' : 'GitHub'}</span>
                  </button>
                ))}
              </div>
              <div className="my-5 flex items-center gap-3 text-[12px] text-white/40" aria-hidden="true">
                <span className="h-px flex-1 bg-white/10" />{t('login.form.orEmail')}<span className="h-px flex-1 bg-white/10" />
              </div>
            </>
          )}

          <div className={`flex flex-col gap-3.5 ${mode === 'forgot' ? 'mt-6' : ''}`}>
            {mode === 'signup' && (
              <Field label={t('login.form.name')} icon={UserRound}>
                <input id="login-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('login.form.usernameHint')} autoComplete="nickname" className="login-input" />
              </Field>
            )}
            <Field label={t('login.form.email')} icon={Mail} htmlFor="login-email">
              <input id="login-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" autoComplete="email" className="login-input" />
            </Field>
            {mode !== 'forgot' && (
              <Field
                label={t('login.form.password')}
                icon={Lock}
                htmlFor="login-password"
                aside={mode === 'signin' && (
                  <button type="button" onClick={() => switchMode('forgot')} className="login-focus rounded text-[12px] text-amber-200/80 hover:text-amber-200 hover:underline underline-offset-2">
                    {t('login.form.forgot')}
                  </button>
                )}
              >
                <input id="login-password" type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} className="login-input pe-11" />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? t('login.form.hidePassword') : t('login.form.showPassword')}
                  aria-pressed={showPassword}
                  className="login-focus absolute inset-y-0 end-0 grid w-11 place-items-center rounded-e-2xl text-white/45 hover:text-white/80"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </Field>
            )}
          </div>

          <div aria-live="polite">
            {notice && (
              <p className="mt-4 flex items-start gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-emerald-100">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />{notice}
              </p>
            )}
            {error && (
              <div role="alert" className="mt-4 flex items-start gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-rose-100">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                <div>
                  {error}
                  {oauthDetail && error === t('login.form.oauthFailed') && <div dir="ltr" className="mt-1 text-start text-[11px] text-rose-200/55">{oauthDetail}</div>}
                </div>
              </div>
            )}
          </div>

          <button type="submit" disabled={busy} className="login-focus pad-btn mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-3 text-[14px] font-extrabold text-[#20160a] shadow-[0_6px_20px_-6px_rgba(245,179,43,0.6)] transition hover:brightness-105 disabled:opacity-60">
            <Gamepad2 className="h-[18px] w-[18px]" />{submitLabel}
          </button>

          {mode === 'forgot' && (
            <button type="button" onClick={() => switchMode('signin')} className="login-focus mt-3 w-full rounded text-center text-[12.5px] text-white/60 underline-offset-2 hover:text-white/85 hover:underline">
              {t('login.form.back')}
            </button>
          )}
        </form>

        {mode !== 'forgot' && (
          <p className="mt-5 text-center text-[13px] text-white/50">
            {t('login.form.guestLead')}{' '}
            <button type="button" onClick={handleGuest} disabled={busy} className="login-focus rounded font-bold text-amber-200/90 underline-offset-4 hover:text-amber-200 hover:underline disabled:opacity-50">
              {t('login.form.guestLink')}
            </button>
          </p>
        )}
      </div>
    </div>
  )
}

function Field({ label, icon: Icon, htmlFor, aside, children }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label htmlFor={htmlFor} className="text-[12.5px] font-bold text-white/75">{label}</label>
        {aside}
      </div>
      <div className="relative">
        <Icon className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" aria-hidden="true" />
        {children}
      </div>
    </div>
  )
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-[18px] w-[18px]" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}
