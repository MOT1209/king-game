import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Check, Loader2, X } from 'lucide-react'
import Logo from '../components/Logo'
import { useI18n } from '../i18n'
import { CONNECT } from '../i18n/connect'
import { usePageMeta } from '../hooks/usePageMeta'
import { getSupabase } from '../lib/supabaseClient'
import { setReturnTo } from '../lib/returnTo'

/** Leaves for the app's own address; never runs a script address. */
function leaveTo(url) {
  const u = new URL(url)
  if (/^(javascript|data|vbscript|blob|file):$/i.test(u.protocol)) throw new Error('bad redirect')
  window.location.assign(u.href)
}

function hostOf(uri) {
  try {
    const u = new URL(uri)
    return u.host || u.protocol
  } catch {
    return uri || '—'
  }
}

/**
 * An AI app asked to connect to the person's account: Supabase's OAuth server
 * sends them here (/oauth/consent?authorization_id=…) to allow or deny it.
 */
export default function OAuthConsent() {
  const { lang } = useI18n()
  const T = CONNECT[lang] || CONNECT.en
  const C = T.consent
  usePageMeta({ title: C.title, description: T.lead })
  const navigate = useNavigate()
  const id = new URLSearchParams(useLocation().search).get('authorization_id') || ''
  const [request, setRequest] = useState(null)
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState('')

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        if (!id) throw new Error('no request')
        // the library's own session: it waits until the saved sign-in is restored
        const { data: signIn } = await getSupabase().auth.getSession()
        if (!alive) return
        if (!signIn?.session) {
          setReturnTo('/oauth/consent?authorization_id=' + id)
          navigate('/login', { replace: true })
          return
        }
        const { data, error } = await getSupabase().auth.oauth.getAuthorizationDetails(id)
        if (!alive) return
        if (error || !data) throw error || new Error('no data')
        // already allowed earlier: straight back to the app
        if (!('authorization_id' in data)) return leaveTo(data.redirect_url)
        setRequest(data)
      } catch {
        if (alive) setProblem('invalid')
      }
    })()
    return () => {
      alive = false
    }
  }, [id, navigate])

  async function decide(allow) {
    setBusy(allow ? 'allow' : 'deny')
    try {
      const api = getSupabase().auth.oauth
      const opts = { skipBrowserRedirect: true }
      const { data, error } = allow ? await api.approveAuthorization(id, opts) : await api.denyAuthorization(id, opts)
      if (error || !data?.redirect_url) throw error || new Error('no redirect')
      leaveTo(data.redirect_url)
    } catch {
      setProblem('failed')
      setBusy('')
    }
  }

  const list = (items, Icon, tone) => (
    <ul className="space-y-2">
      {items.map((x) => (
        <li key={x} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-white/75">
          <Icon className={`mt-1 h-3.5 w-3.5 shrink-0 ${tone}`} aria-hidden="true" />{x}
        </li>
      ))}
    </ul>
  )

  return (
    <div className="login-stage grid h-full place-items-center overflow-y-auto px-4 py-10">
      <div className="login-card w-full max-w-[440px] rounded-[28px] px-6 py-7 sm:px-8">
        <Logo size="md" />
        <h1 className="mt-4 font-display text-[26px] leading-tight text-white">{C.title}</h1>
        {problem ? (
          <p role="alert" className="mt-4 rounded-2xl border border-rose-400/25 bg-rose-500/10 px-4 py-3 text-[14px] leading-relaxed text-rose-100">{C[problem]}</p>
        ) : !request ? (
          <p role="status" className="mt-4 flex items-center gap-2 text-[14px] text-white/65"><Loader2 className="h-4 w-4 animate-spin" />{C.loading}</p>
        ) : (
          <>
            <p className="mt-2 break-words text-[15px] leading-relaxed text-white/85">{C.wants.replace('{app}', () => request.client?.name || C.unknown)}</p>
            <dl className="mt-4 space-y-1.5 border-y border-white/10 py-3 text-[13px]">
              <div className="flex justify-between gap-3"><dt className="text-white/55">{C.account}</dt><dd className="min-w-0 truncate text-white/85"><bdi>{request.user?.email}</bdi></dd></div>
              <div className="flex justify-between gap-3"><dt className="text-white/55">{C.returnsTo}</dt><dd className="min-w-0 break-all text-white/85"><bdi>{hostOf(request.redirect_uri)}</bdi></dd></div>
            </dl>
            <h2 className="mb-2 mt-4 text-[13.5px] font-bold text-white/90">{T.canTitle}</h2>
            {list(T.can, Check, 'text-emerald-300')}
            <h2 className="mb-2 mt-4 text-[13.5px] font-bold text-white/90">{T.cannotTitle}</h2>
            {list(T.cannot, X, 'text-rose-300')}
            <p className="mt-4 text-[13px] leading-relaxed text-amber-200">{C.warn}</p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button type="button" disabled={!!busy} onClick={() => decide(false)} className="login-focus pad-btn min-h-[48px] rounded-2xl border border-white/20 bg-white/5 text-[14px] font-bold text-white/85 disabled:opacity-50">{C.deny}</button>
              <button type="button" disabled={!!busy} onClick={() => decide(true)} className="login-focus pad-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-amber-400 text-[14px] font-extrabold text-[#20160a] disabled:opacity-60">
                {busy === 'allow' && <Loader2 className="h-4 w-4 animate-spin" />}{C.allow}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
