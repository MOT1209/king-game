import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Check, Copy, LogIn, Plug, Unplug, X } from 'lucide-react'
import { useI18n } from '../i18n'
import { CONNECT } from '../i18n/connect'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAccount } from '../hooks/useAccount'
import { getSupabase } from '../lib/supabaseClient'
import { setReturnTo } from '../lib/returnTo'

const URL_MCP = 'https://kinggame.dpdns.org/mcp'
const SNIPPETS = {
  url: URL_MCP,
  code: `claude mcp add --transport http --scope user king-game ${URL_MCP}`,
  codex: `codex mcp add king-game --url ${URL_MCP}`,
  codexLogin: 'codex mcp login king-game',
}
const APPS = [
  ['claude', 'Claude'],
  ['code', 'Claude Code'],
  ['codex', 'Codex'],
]
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300'

function CopyLine({ value, T, big = false, code = true }) {
  const [state, setState] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setState('ok')
    } catch {
      setState('fail')
    }
    setTimeout(() => setState(''), 2500)
  }
  return (
    <div>
      <div className={`flex items-center gap-2 rounded-2xl border bg-black/45 p-2 ${big ? 'border-amber-400/40' : 'border-white/10'}`}>
        {code ? (
          <code dir="ltr" className={`min-w-0 flex-1 break-words px-2 py-1 leading-relaxed text-left text-amber-100 ${big ? 'text-[15px] sm:text-[17px]' : 'text-[13px]'}`}>{value}</code>
        ) : (
          <p className="min-w-0 flex-1 px-2 py-1 text-[14px] leading-relaxed text-white/80">{value}</p>
        )}
        <button
          type="button"
          onClick={copy}
          aria-label={`${T.copy}: ${value}`}
          className={`pad-btn inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-[13px] font-bold ${focus} ${big ? 'bg-amber-400 text-[#20160a]' : 'border border-white/15 bg-white/5 text-white/80 hover:bg-white/10'}`}
        >
          {state === 'ok' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {state === 'ok' ? T.copied : T.copy}
        </button>
      </div>
      <p role="status" className="text-[12.5px] text-rose-200">{state === 'fail' ? T.copyFail : ''}</p>
    </div>
  )
}

/** Apps the person allowed, with a way to cut each one off. */
function ConnectedApps({ T, signedIn }) {
  const navigate = useNavigate()
  const [apps, setApps] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')

  const load = useCallback(async () => {
    const { data, error: e } = (await getSupabase()?.auth.oauth.listGrants()) || { error: true }
    if (e) return setError(T.appsError)
    setApps(data || [])
  }, [T])

  useEffect(() => {
    if (signedIn) load().catch(() => setError(T.appsError))
  }, [signedIn, load, T])

  async function disconnect(clientId) {
    setBusy(clientId)
    setError('')
    try {
      const { error: e } = await getSupabase().auth.oauth.revokeGrant({ clientId })
      if (e) throw e
      await load()
    } catch {
      setError(T.disconnectError)
    } finally {
      setBusy('')
    }
  }

  return (
    <section className="mt-12 border-t border-white/10 pt-6">
      <h2 className="font-display text-xl text-white/95">{T.appsTitle}</h2>
      {!signedIn ? (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <p className="text-[14px] text-white/65">{T.appsSignedOut}</p>
          <button type="button" onClick={() => { setReturnTo('/connect'); navigate('/login') }} className={`pad-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 text-[13px] font-bold text-white/85 ${focus}`}>
            <LogIn className="h-4 w-4" />{T.signIn}
          </button>
        </div>
      ) : (
        <>
          {apps && apps.length === 0 && <p className="mt-3 text-[14px] text-white/65">{T.appsNone}</p>}
          <ul className="mt-2 divide-y divide-white/10">
            {(apps || []).map((g) => (
              <li key={g.client.id} className="flex items-center gap-3 py-3">
                <Plug className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate text-[14px] text-white/85">{g.client.name || T.consent.unknown}</span>
                <span className="text-[12.5px] tabular-nums text-white/50">{String(g.granted_at || '').slice(0, 10)}</span>
                <button type="button" disabled={!!busy} onClick={() => disconnect(g.client.id)} className={`pad-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-rose-300/35 bg-rose-400/10 px-3 text-[13px] font-bold text-rose-100 disabled:opacity-50 ${focus}`}>
                  <Unplug className="h-4 w-4" />{T.disconnect}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <p role="alert" className="mt-2 text-[13px] text-rose-200">{error}</p>
    </section>
  )
}

export default function Connect() {
  const { lang } = useI18n()
  const T = CONNECT[lang] || CONNECT.en
  usePageMeta({ title: T.title, description: T.lead })
  const { role } = useAccount()
  const [app, setApp] = useState('claude')

  function onTabKey(e) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const dir = document.documentElement.dir === 'rtl' ? -step : step
    const i = APPS.findIndex(([id]) => id === app)
    const next = APPS[(i + dir + APPS.length) % APPS.length][0]
    setApp(next)
    document.getElementById('tab-' + next)?.focus()
  }

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-12">
      <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
        <Link to="/dev" className={`mt-[calc(env(safe-area-inset-top,0px)_+_0.9rem)] inline-flex min-h-[44px] items-center gap-2 rounded-xl text-[13px] text-white/65 hover:text-white ${focus}`}>
          <ArrowRight className="h-4 w-4 ltr:rotate-180" />{T.back}
        </Link>

        <header className="pb-2 pt-4">
          <h1 className="font-display text-[clamp(1.9rem,5vw,2.9rem)] leading-tight gold-leaf">{T.title}</h1>
          <p className="mt-3 max-w-[60ch] text-[16px] leading-relaxed text-white/75">{T.lead}</p>
          <p className="mb-1.5 mt-7 text-[13px] text-white/60">{T.address}</p>
          <CopyLine value={URL_MCP} T={T} big />
        </header>

        <section className="mt-10">
          <h2 className="font-display text-xl text-white/95">{T.setup}</h2>
          <div role="tablist" aria-label={T.setup} onKeyDown={onTabKey} className="mt-3 flex gap-1 rounded-2xl border border-white/10 bg-black/25 p-1 sm:inline-flex">
            {APPS.map(([id, label]) => (
              <button key={id} id={'tab-' + id} type="button" role="tab" aria-selected={app === id} aria-controls="connect-steps" tabIndex={app === id ? 0 : -1} onClick={() => setApp(id)}
                className={`min-h-[44px] flex-1 whitespace-nowrap rounded-xl px-3 text-[13.5px] font-bold transition sm:px-6 ${focus} ${app === id ? 'bg-amber-400 text-[#20160a]' : 'text-white/65 hover:text-white'}`}>
                <span dir="ltr">{label}</span>
              </button>
            ))}
          </div>
          <ol id="connect-steps" role="tabpanel" aria-labelledby={'tab-' + app} className="mt-5 space-y-5">
            {T.steps[app].map(([title, body, snippet], i) => (
              <li key={title} className="flex gap-3.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-amber-400/45 text-[14px] font-bold tabular-nums text-amber-200" aria-hidden="true">{i + 1}</span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <h3 className="text-[15px] font-bold text-white/95">{title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-white/65">{body}</p>
                  {snippet && <div className="mt-2"><CopyLine value={SNIPPETS[snippet]} T={T} /></div>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-xl text-white/95">{T.askTitle}</h2>
          <div className="mt-3 grid gap-2.5 md:grid-cols-2">
            {T.asks.map((q) => <CopyLine key={q} value={q} T={T} code={false} />)}
          </div>
        </section>

        <section className="mt-12 grid gap-8 border-t border-white/10 pt-6 sm:grid-cols-2">
          {[[T.canTitle, T.can, Check, 'text-emerald-300'], [T.cannotTitle, T.cannot, X, 'text-rose-300']].map(([head, items, Icon, tone]) => (
            <div key={head}>
              <h2 className="font-display text-xl text-white/95">{head}</h2>
              <ul className="mt-3 space-y-2.5">
                {items.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-white/75">
                    <Icon className={`mt-1 h-4 w-4 shrink-0 ${tone}`} aria-hidden="true" />{x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <ConnectedApps T={T} signedIn={role !== 'guest'} />
      </div>
    </div>
  )
}
