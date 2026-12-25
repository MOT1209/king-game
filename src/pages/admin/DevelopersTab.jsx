/**
 * لوحة الإدارة › المطورون — مساحة مراجعة احترافية لألعاب المطورين:
 * طابور المراجعة مع تجربة مباشرة داخل إطار المنصة وفاحص King SDK،
 * قائمة تحقق ونشر/تعديلات/رفض، الألعاب المنشورة (إخفاء/إظهار)، والبلاغات.
 * كل قرار يُسجَّل في «سجل التغييرات» عبر /api/admin?action=logReview.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle, Bot, Check, CheckCircle2, Clock3, Code2, ExternalLink, Eye, EyeOff, Flag, Gamepad2,
  Inbox, Loader2, PlayCircle, RefreshCw, Rocket, Search, ShieldCheck, Undo2, X, XCircle,
} from 'lucide-react'
import { db } from '../../lib/db'
import { useLiveShared } from '../../lib/useLive'
import { adminApi } from '../../lib/adminApi'
import { engineLabel, withSandboxShims } from '../../kingSdk'
import { refreshHiddenGames } from '../../hooks/useGameStatus'
import { useI18n } from '../../i18n'
import { reviewText } from '../../../shared/reviewReasons.js'

const CHECKS = ['works', 'sdk', 'content', 'net', 'mobile']
const SANDBOX = 'allow-scripts allow-pointer-lock allow-popups allow-modals allow-forms allow-orientation-lock'

const STATUS = {
  pending: { Icon: Clock3, cls: 'border-amber-300/40 bg-amber-300/10 text-amber-100' },
  needs_changes: { Icon: AlertTriangle, cls: 'border-orange-300/40 bg-orange-400/10 text-orange-100' },
  approved: { Icon: CheckCircle2, cls: 'border-emerald-300/40 bg-emerald-400/10 text-emerald-100' },
  rejected: { Icon: XCircle, cls: 'border-rose-300/40 bg-rose-400/10 text-rose-100' },
}

function StatusPill({ status, T }) {
  const m = STATUS[status] || STATUS.pending
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-bold ${m.cls}`}>
      <m.Icon className="h-3 w-3" />
      {T('dv.status.' + (STATUS[status] ? status : 'pending'))}
    </span>
  )
}

function Kpi({ icon: Icon, label, value, tone = 'text-amber-300', onClick, active }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`admin-card admin-focus rounded-2xl p-4 text-start transition ${active ? 'ring-1 ring-amber-300/60' : 'hover:border-white/20'}`}
    >
      <div className={`flex items-center gap-1.5 text-[11.5px] ${tone}`}><Icon className="h-4 w-4" />{label}</div>
      <div className="mt-1.5 font-display text-[26px] leading-none text-white">{value}</div>
    </button>
  )
}

async function logReview(id, decision, name, note = '') {
  try {
    await adminApi('logReview', { body: { id, decision, name, note } })
  } catch {
    /* the log is a record, not a gate */
  }
}

/* ---------- live test: the game inside the platform's frame + SDK inspector ---------- */

function LiveTest({ sub, T, onSdk }) {
  const frame = useRef(null)
  const [doc, setDoc] = useState('')
  const [mode, setMode] = useState('loading') // loading | doc | src | none
  const [log, setLog] = useState([])
  const [run, setRun] = useState(0)

  useEffect(() => {
    let alive = true
    setLog([])
    setDoc('')
    if (sub.htmlUrl) {
      setMode('loading')
      fetch(sub.htmlUrl)
        .then((r) => (r.ok ? r.text() : Promise.reject(new Error('bad'))))
        .then((text) => {
          if (!alive) return
          setDoc(withSandboxShims(text))
          setMode('doc')
        })
        .catch(() => alive && setMode(sub.playUrl ? 'src' : 'none'))
    } else setMode(sub.playUrl ? 'src' : 'none')
    return () => {
      alive = false
    }
  }, [sub.id, sub.htmlUrl, sub.playUrl, run])

  useEffect(() => {
    const onMsg = (e) => {
      const f = frame.current
      if (!f || e.source !== f.contentWindow) return
      const d = e.data
      if (!d || typeof d !== 'object' || d.channel !== 'king') return
      const at = new Date().toLocaleTimeString()
      setLog((l) => [{ at, type: String(d.type), detail: d.score ?? d.text ?? (d.version ? 'v' + d.version : '') }, ...l].slice(0, 40))
      const reply = (msg) => {
        try {
          f.contentWindow.postMessage(msg, '*')
        } catch {
          /* ignore */
        }
      }
      // A test session: answer like the platform, but store nothing.
      if (d.type === 'ready') {
        onSdk(d.version || '1.1')
        reply({ channel: 'king', type: 'hello', sdk: 'review', game: { id: 'review', name: sub.name }, locale: 'ar', player: { name: 'reviewer', signedIn: false }, audio: { muted: false } })
      }
      if (d.type === 'save') reply({ channel: 'king', type: 'save:ok', id: d.id, ok: true })
      if (d.type === 'load') reply({ channel: 'king', type: 'load:ok', id: d.id, payload: null })
      if (d.type === 'leaderboard') reply({ channel: 'king', type: 'leaderboard:ok', id: d.id, rows: [] })
      if (d.type === 'unlock') reply({ channel: 'king', type: 'unlock:ok', id: d.id, ok: true, isNew: true })
      if (d.type === 'achievements') reply({ channel: 'king', type: 'achievements:ok', id: d.id, list: [] })
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [sub.name, onSdk])

  return (
    <div className="grid gap-3 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
          {mode === 'loading' && <div className="absolute inset-0 grid place-items-center"><Loader2 className="h-6 w-6 animate-spin text-amber-300" /></div>}
          {mode === 'none' && <div className="absolute inset-0 grid place-items-center p-4 text-center text-[12px] text-white/50">{T('dv.test.none')}</div>}
          {(mode === 'doc' || mode === 'src') && (
            <iframe
              key={run}
              ref={frame}
              title={sub.name}
              sandbox={SANDBOX}
              allow="fullscreen; gamepad; autoplay"
              srcDoc={mode === 'doc' ? doc : undefined}
              src={mode === 'src' ? sub.playUrl : undefined}
              className="h-full w-full"
            />
          )}
        </div>
        <div className="mt-2 flex flex-wrap gap-2 text-[11.5px]">
          <button type="button" onClick={() => setRun((n) => n + 1)} className="admin-focus inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-1.5 text-white/65 hover:text-white">
            <RefreshCw className="h-3.5 w-3.5" />{T('dv.test.restart')}
          </button>
          {(sub.playUrl || sub.htmlUrl) && (
            <a href={sub.playUrl || sub.htmlUrl} target="_blank" rel="noreferrer" className="admin-focus inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-1.5 text-white/65 hover:text-white">
              <ExternalLink className="h-3.5 w-3.5" />{T('dv.test.open')}
            </a>
          )}
        </div>
      </div>
      <div className="rounded-2xl border border-white/10 bg-black/30 p-3 lg:col-span-2">
        <div className="flex items-center gap-1.5 text-[12px] font-bold text-white/80"><Code2 className="h-4 w-4 text-amber-300" />{T('dv.test.inspector')}</div>
        <p className="mt-1 text-[11px] leading-relaxed text-white/40">{T('dv.test.inspectorHint')}</p>
        <ul className="mt-2 max-h-56 space-y-1 overflow-auto text-[11px]" dir="ltr">
          {log.length === 0 ? (
            <li className="text-white/35">{T('dv.test.waiting')}</li>
          ) : (
            log.map((l, i) => (
              <li key={i} className="flex gap-2 rounded-lg bg-white/[0.03] px-2 py-1">
                <span className="text-white/30">{l.at}</span>
                <span className="font-bold text-amber-200">{l.type}</span>
                <span className="truncate text-white/60">{String(l.detail ?? '')}</span>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}

/* ---------- review workspace ---------- */

function Review({ T, fmt, subs, libRows, canPublish }) {
  const { t, lang } = useI18n()
  const [filter, setFilter] = useState('queue')
  const [q, setQ] = useState('')
  const [selId, setSelId] = useState('')
  const [checks, setChecks] = useState({})
  const [sdkSeen, setSdkSeen] = useState({})
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState({ ok: '', err: '' })

  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    return subs.filter((s) => {
      if (filter === 'queue' && !(s.status === 'pending' || s.status === 'needs_changes')) return false
      if (filter !== 'queue' && filter !== 'all' && s.status !== filter) return false
      if (!term) return true
      return [s.name, s.author, s.engine, s.tag].some((v) => String(v || '').toLowerCase().includes(term))
    })
  }, [subs, filter, q])

  const sel = list.find((s) => s.id === selId) || list[0] || null
  useEffect(() => {
    setNote('')
    setMsg({ ok: '', err: '' })
  }, [sel && sel.id])

  const onSdk = useCallback((v) => {
    if (!sel) return
    setSdkSeen((m) => ({ ...m, [sel.id]: v }))
    setChecks((c) => ({ ...c, [sel.id + ':sdk']: true }))
  }, [sel])

  const missing = sel ? CHECKS.filter((k) => !checks[sel.id + ':' + k]) : CHECKS
  const plays = (id) => Number((libRows.find((r) => r.sourceId === id) || {}).plays) || 0

  async function publish() {
    if (!sel || !canPublish || missing.length) return
    setBusy('publish')
    setMsg({ ok: '', err: '' })
    try {
      await db.upsertShared(
        'library',
        {
          name: sel.name || '',
          desc: sel.desc || '',
          engine: sel.engine || 'html5',
          tag: sel.tag || t('home.community.tagFallback'),
          cover: sel.cover || '',
          playUrl: sel.playUrl || '',
          htmlUrl: sel.htmlUrl || '',
          author: sel.author || '',
          plays: plays(sel.id),
          sourceId: sel.id,
          publishedAt: new Date().toISOString(),
        },
        'lib-' + sel.id,
        { visibleTo: 'public' },
      )
      await db.updateShared('community', sel.id, { status: 'approved', reviewNote: '', reviewedAt: new Date().toISOString() })
      await logReview('g:lib-' + sel.id, 'approved', sel.name)
      setMsg({ ok: T('dv.done.published'), err: '' })
    } catch {
      setMsg({ ok: '', err: T('dv.err') })
    } finally {
      setBusy('')
    }
  }

  async function decide(status) {
    if (!sel || !canPublish) return
    if (!note.trim()) {
      setMsg({ ok: '', err: T('dv.needNote') })
      return
    }
    setBusy(status)
    setMsg({ ok: '', err: '' })
    try {
      await db.updateShared('community', sel.id, { status, reviewNote: note.trim().slice(0, 240), reviewedAt: new Date().toISOString() })
      await logReview(sel.id, status, sel.name, note.trim())
      setNote('')
      setMsg({ ok: T(status === 'rejected' ? 'dv.done.rejected' : 'dv.done.changes'), err: '' })
    } catch {
      setMsg({ ok: '', err: T('dv.err') })
    } finally {
      setBusy('')
    }
  }

  const filters = ['queue', 'pending', 'needs_changes', 'approved', 'rejected', 'all']
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]">
      {/* list */}
      <aside className="admin-card rounded-3xl p-3">
        <label className="relative block">
          <span className="sr-only">{T('dv.search')}</span>
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={T('dv.search')} className="admin-input admin-input-icon w-full" />
        </label>
        <div className="mt-2 flex flex-wrap gap-1">
          {filters.map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={`admin-focus rounded-full border px-2.5 py-1 text-[11px] ${filter === f ? 'border-amber-300/50 bg-amber-300/15 text-amber-100' : 'border-white/10 text-white/50 hover:text-white/80'}`}>
              {T('dv.filter.' + f)}
            </button>
          ))}
        </div>
        <ul className="mt-2 flex max-h-[34rem] flex-col gap-1.5 overflow-auto">
          {list.length === 0 ? (
            <li className="flex flex-col items-center gap-2 px-3 py-10 text-center text-[12px] text-white/45">
              <Inbox className="h-6 w-6 text-white/25" />{T('dv.empty')}
            </li>
          ) : (
            list.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => setSelId(s.id)}
                  className={`admin-focus flex w-full items-center gap-2.5 rounded-2xl border p-2 text-start transition ${sel && sel.id === s.id ? 'border-amber-300/45 bg-amber-300/[0.08]' : 'border-transparent hover:bg-white/[0.04]'}`}
                >
                  {s.cover ? (
                    <img src={s.cover} alt="" className="h-11 w-14 shrink-0 rounded-xl object-cover" />
                  ) : (
                    <span className="grid h-11 w-14 shrink-0 place-items-center rounded-xl bg-white/5"><Gamepad2 className="h-5 w-5 text-white/35" /></span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-bold text-white/90">{s.name || '—'}</span>
                    <span className="block truncate text-[11px] text-white/40">{engineLabel(s.engine)} · {s.author || '—'}</span>
                  </span>
                  <StatusPill status={s.status} T={T} />
                </button>
              </li>
            ))
          )}
        </ul>
      </aside>

      {/* detail */}
      {sel ? (
        <section className="admin-card min-w-0 rounded-3xl p-4 md:p-5">
          <div className="flex flex-wrap items-start gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-[22px] leading-tight text-white">{sel.name}</h3>
                <StatusPill status={sel.status} T={T} />
                {sdkSeen[sel.id] && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/40 bg-emerald-400/10 px-2 py-0.5 text-[10.5px] font-bold text-emerald-100">
                    <ShieldCheck className="h-3 w-3" />King SDK {sdkSeen[sel.id]}
                  </span>
                )}
              </div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-white/60">{sel.desc}</p>
              <dl className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[11.5px] text-white/45">
                <div><dt className="inline">{T('dv.engine')}: </dt><dd className="inline text-white/75">{engineLabel(sel.engine)}</dd></div>
                <div><dt className="inline">{T('dv.author')}: </dt><dd className="inline text-white/75">{sel.author || '—'}</dd></div>
                <div><dt className="inline">{T('dv.sent')}: </dt><dd className="inline text-white/75">{fmt.date(sel.submittedAt || sel.createdAt)}</dd></div>
                <div><dt className="inline">{T('dv.delivery')}: </dt><dd className="inline text-white/75">{sel.htmlUrl ? T('dv.file') : T('dv.url')}</dd></div>
                {sel.status === 'approved' && <div><dt className="inline">{T('dv.plays')}: </dt><dd className="inline text-white/75">{fmt.num(plays(sel.id))}</dd></div>}
              </dl>
              {!sel.reviewNote && reviewText(sel, lang) && (
                <p className="mt-2 rounded-xl border border-amber-300/25 bg-amber-300/[0.06] px-3 py-2 text-[12px] leading-relaxed text-amber-100/90"><Bot className="me-1.5 inline h-4 w-4" />{T('dv.agent.why')}: {reviewText(sel, lang)}</p>
              )}
              {sel.reviewNote && (
                <p className="mt-2 rounded-xl border border-orange-300/25 bg-orange-400/[0.06] px-3 py-2 text-[11.5px] text-orange-100/80">{T('dv.lastNote')}: {sel.reviewNote}</p>
              )}
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-2 flex items-center gap-1.5 text-[13px] font-bold text-white/85"><PlayCircle className="h-4 w-4 text-amber-300" />{T('dv.test.title')}</div>
            <LiveTest key={sel.id} sub={sel} T={T} onSdk={onSdk} />
          </div>

          {canPublish && sel.status !== 'approved' && (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
                <div className="text-[12.5px] font-bold text-white/85">{T('dv.checklist')}</div>
                <ul className="mt-2 space-y-1.5">
                  {CHECKS.map((k) => {
                    const id = sel.id + ':' + k
                    return (
                      <li key={k}>
                        <label className="flex cursor-pointer items-center gap-2 text-[12.5px] text-white/75">
                          <input type="checkbox" checked={!!checks[id]} onChange={(e) => setChecks((c) => ({ ...c, [id]: e.target.checked }))} className="h-4 w-4 accent-amber-400" />
                          {t('dev.check.' + k)}
                          {k === 'sdk' && sdkSeen[sel.id] && <span className="text-[10.5px] text-emerald-300">· {T('dv.autoChecked')}</span>}
                        </label>
                      </li>
                    )
                  })}
                </ul>
                <button
                  type="button"
                  onClick={publish}
                  disabled={!!busy || missing.length > 0}
                  className="admin-focus mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-b from-emerald-300 to-emerald-500 px-3 py-2.5 text-[13px] font-bold text-[#062014] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {busy === 'publish' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Rocket className="h-4 w-4" />}
                  {missing.length ? T('dv.publishMissing', { n: missing.length }) : T('dv.publish')}
                </button>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
                <div className="text-[12.5px] font-bold text-white/85">{T('dv.feedback')}</div>
                <textarea value={note} onChange={(e) => setNote(e.target.value.slice(0, 240))} rows={4} placeholder={T('dv.notePh')} className="admin-input mt-2 w-full resize-none" />
                <div className="mt-1 text-end text-[10.5px] text-white/30">{note.length}/240</div>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => decide('needs_changes')} disabled={!!busy} className="admin-focus inline-flex items-center justify-center gap-1.5 rounded-xl border border-orange-300/40 bg-orange-400/10 px-3 py-2 text-[12.5px] font-bold text-orange-100 disabled:opacity-40">
                    <Undo2 className="h-4 w-4" />{T('dv.changes')}
                  </button>
                  <button type="button" onClick={() => decide('rejected')} disabled={!!busy} className="admin-focus inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-300/40 bg-rose-400/10 px-3 py-2 text-[12.5px] font-bold text-rose-100 disabled:opacity-40">
                    <X className="h-4 w-4" />{T('dv.reject')}
                  </button>
                </div>
              </div>
            </div>
          )}
          {(msg.ok || msg.err) && (
            <p className={`mt-3 rounded-xl px-3 py-2 text-[12px] ${msg.err ? 'bg-rose-500/15 text-rose-100' : 'bg-emerald-500/15 text-emerald-100'}`}>{msg.err || msg.ok}</p>
          )}
        </section>
      ) : (
        <section className="admin-card grid place-items-center rounded-3xl p-10 text-center text-[13px] text-white/45">
          <div><Inbox className="mx-auto mb-2 h-8 w-8 text-white/25" />{T('dv.pick')}</div>
        </section>
      )}
    </div>
  )
}

/* ---------- published developer games ---------- */

function Published({ T, fmt, libRows, canManage }) {
  const [statuses, setStatuses] = useState({})
  const [busy, setBusy] = useState('')
  const load = useCallback(async () => {
    try {
      const r = await adminApi('games')
      setStatuses(Object.fromEntries((r.games || []).filter((g) => String(g.id).startsWith('g:')).map((g) => [g.id, g.status])))
    } catch {
      /* statuses stay unknown: shown as published */
    }
  }, [])
  useEffect(() => {
    load()
  }, [load])

  async function toggle(row) {
    const id = 'g:' + row.id
    const hidden = (statuses[id] || 'published') !== 'published'
    setBusy(id)
    try {
      await adminApi('setGameStatus', { body: { id, status: hidden ? 'published' : 'draft' } })
      await logReview(id, hidden ? 'shown' : 'hidden', row.name)
      refreshHiddenGames()
      await load()
    } finally {
      setBusy('')
    }
  }

  if (!libRows.length) return <div className="admin-card rounded-3xl p-10 text-center text-[13px] text-white/45">{T('dv.noPublished')}</div>
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {libRows.map((r) => {
        const id = 'g:' + r.id
        const hidden = (statuses[id] || 'published') !== 'published'
        return (
          <li key={r.id} className={`admin-card overflow-hidden rounded-3xl ${hidden ? 'opacity-60' : ''}`}>
            <div className="relative h-28 bg-gradient-to-br from-cyan-500/25 via-teal-500/10 to-transparent">
              {r.cover && <img src={r.cover} alt="" className="h-full w-full object-cover" />}
              <span className={`absolute end-2 top-2 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${hidden ? 'bg-black/60 text-white/70' : 'bg-emerald-500/80 text-[#06210f]'}`}>
                {hidden ? T('dv.hidden') : T('dv.live')}
              </span>
            </div>
            <div className="p-3">
              <div className="truncate text-[14px] font-bold text-white/90">{r.name}</div>
              <div className="mt-0.5 truncate text-[11px] text-white/40">{engineLabel(r.engine)} · {r.author || '—'}</div>
              <div className="mt-2 flex items-center justify-between text-[11.5px] text-white/55">
                <span>{T('dv.playsN', { n: fmt.num(r.plays || 0) })}</span>
                <span>{fmt.date(r.publishedAt)}</span>
              </div>
              <div className="mt-3 flex gap-2">
                <Link to={'/g/' + r.id} className="admin-focus inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 px-2 py-1.5 text-[12px] text-white/70 hover:text-white">
                  <PlayCircle className="h-3.5 w-3.5" />{T('dv.play')}
                </Link>
                {canManage && (
                  <button type="button" onClick={() => toggle(r)} disabled={busy === id} className="admin-focus inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 px-2 py-1.5 text-[12px] text-white/70 hover:text-white disabled:opacity-40">
                    {busy === id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : hidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    {hidden ? T('dv.show') : T('dv.hide')}
                  </button>
                )}
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/* ---------- player reports ---------- */

function Reports({ T, fmt, reports }) {
  const [busy, setBusy] = useState('')
  const open = reports.filter((r) => r.status !== 'resolved')
  async function resolve(r) {
    setBusy(r.id)
    try {
      await db.updateShared('reports', r.id, { status: 'resolved', resolvedAt: new Date().toISOString() })
      await logReview('g:' + (r.gameId || ''), 'report_resolved', r.gameName, r.reasonText || r.reason)
    } catch {
      /* stays open */
    } finally {
      setBusy('')
    }
  }
  if (!reports.length) return <div className="admin-card rounded-3xl p-10 text-center text-[13px] text-white/45">{T('dv.noReports')}</div>
  return (
    <ul className="admin-card flex flex-col divide-y divide-white/5 rounded-3xl p-2">
      {[...open, ...reports.filter((r) => r.status === 'resolved')].map((r) => (
        <li key={r.id} className={`flex flex-wrap items-center gap-3 px-3 py-2.5 ${r.status === 'resolved' ? 'opacity-50' : ''}`}>
          <Flag className={`h-4 w-4 shrink-0 ${r.status === 'resolved' ? 'text-white/40' : 'text-rose-300'}`} />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-bold text-white/90">{r.gameName || r.gameId}</div>
            <div className="truncate text-[11.5px] text-white/50">{r.reasonText || r.reason} · {fmt.dateTime(r.at)}</div>
          </div>
          <Link to={'/g/' + r.gameId} className="admin-focus rounded-xl border border-white/10 px-2.5 py-1.5 text-[11.5px] text-white/65 hover:text-white">{T('dv.play')}</Link>
          {r.status !== 'resolved' && (
            <button type="button" onClick={() => resolve(r)} disabled={busy === r.id} className="admin-focus inline-flex items-center gap-1 rounded-xl border border-emerald-300/40 bg-emerald-400/10 px-2.5 py-1.5 text-[11.5px] font-bold text-emerald-100 disabled:opacity-40">
              <Check className="h-3.5 w-3.5" />{T('dv.resolve')}
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}

/* ---------- the review agent: switch + log ---------- */

function AgentCard({ T, isOwner }) {
  const [auto, setAuto] = useState(null) // null: not known yet
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  useEffect(() => {
    let alive = true
    adminApi('reviewAgent').then((r) => alive && setAuto(r.auto)).catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  async function toggle() {
    setBusy(true)
    setErr('')
    try {
      setAuto((await adminApi('setReviewAgent', { body: { auto: !auto } })).auto)
    } catch {
      setErr(T('dv.err'))
    } finally {
      setBusy(false)
    }
  }

  if (auto === null) return null
  return (
    <div className="admin-card flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl p-4">
      <Bot className={`h-6 w-6 shrink-0 ${auto ? 'text-emerald-300' : 'text-white/40'}`} />
      <div className="min-w-[12rem] flex-1">
        <div className="text-[13.5px] font-bold text-white/90">{T('dv.agent.title')}</div>
        <p className="mt-0.5 text-[12px] leading-relaxed text-white/60">{T(auto ? 'dv.agent.on' : 'dv.agent.off')}</p>
        {err && <p className="mt-1 text-[12px] text-rose-200">{err}</p>}
      </div>
      {isOwner && (
        <button type="button" role="switch" aria-checked={auto} onClick={toggle} disabled={busy} className="admin-focus inline-flex min-h-[44px] items-center gap-2.5 rounded-xl px-2 text-[12.5px] font-bold text-white/80 disabled:opacity-50">
          {T('dv.agent.switch')}
          <span className={`flex h-6 w-11 items-center rounded-full p-0.5 transition ${auto ? 'justify-end bg-emerald-500' : 'justify-start bg-white/20'}`}>
            <span className="h-5 w-5 rounded-full bg-white" />
          </span>
        </button>
      )}
    </div>
  )
}

const AGENT_TONE = { publish: 'text-emerald-200', fix: 'text-orange-200', hold: 'text-amber-200' }

function AgentLog({ T, fmt, subs }) {
  const { lang } = useI18n()
  const rows = subs.filter((s) => s.agent?.at).sort((a, b) => String(b.agent.at).localeCompare(String(a.agent.at)))
  if (!rows.length) return <div className="admin-card rounded-3xl p-10 text-center text-[13px] text-white/45">{T('dv.agent.empty')}</div>
  return (
    <ul className="admin-card flex flex-col divide-y divide-white/5 rounded-3xl p-2">
      {rows.map((s) => (
        <li key={s.id} className="flex flex-wrap items-start gap-x-4 gap-y-1 px-3 py-2.5">
          <div className="min-w-0 flex-1 basis-60">
            <div className="truncate text-[13px] font-bold text-white/90">{s.name}</div>
            <div className="text-[11.5px] text-white/50">{s.author || '—'} · {T('dv.agent.' + (s.agent.source === 'mcp' ? 'mcp' : 'web'))} · {fmt.dateTime(s.agent.at)}</div>
            {s.agent.reasons?.length > 0 && <p className="mt-1 text-[12px] leading-relaxed text-white/65">{reviewText({ agent: s.agent }, lang)}</p>}
          </div>
          <span className={`text-[12px] font-bold ${AGENT_TONE[s.agent.decision] || ''}`}>{T('dv.agent.' + s.agent.decision)}</span>
        </li>
      ))}
    </ul>
  )
}

/* ---------- the tab ---------- */

export default function DevelopersTab({ T, fmt, acct }) {
  const { data: subsRaw, loading } = useLiveShared('community', { order: '-createdAt' })
  const { data: libRaw } = useLiveShared('library', { order: '-publishedAt' })
  const { data: repRaw } = useLiveShared('reports', { order: '-at' })
  const subs = useMemo(() => (subsRaw || []).filter((r) => r && r.id), [subsRaw])
  const libRows = useMemo(() => (libRaw || []).filter((r) => r && r.id), [libRaw])
  const reports = useMemo(() => (repRaw || []).filter((r) => r && r.id), [repRaw])
  const [view, setView] = useState('review')

  const count = (st) => subs.filter((s) => s.status === st).length
  const devPlays = libRows.reduce((a, r) => a + (Number(r.plays) || 0), 0)
  const openReports = reports.filter((r) => r.status !== 'resolved').length
  const canPublish = acct.can('studio.manage')
  const canManage = acct.can('games.manage')

  if (loading && !subsRaw) return <div className="admin-card grid place-items-center rounded-3xl p-10"><Loader2 className="h-6 w-6 animate-spin text-amber-300" /></div>

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <Kpi icon={Clock3} label={T('dv.kpi.pending')} value={fmt.num(count('pending'))} onClick={() => setView('review')} active={view === 'review'} />
        <Kpi icon={AlertTriangle} label={T('dv.kpi.changes')} value={fmt.num(count('needs_changes'))} tone="text-orange-300" onClick={() => setView('review')} />
        <Kpi icon={CheckCircle2} label={T('dv.kpi.live')} value={fmt.num(libRows.length)} tone="text-emerald-300" onClick={() => setView('published')} active={view === 'published'} />
        <Kpi icon={XCircle} label={T('dv.kpi.rejected')} value={fmt.num(count('rejected'))} tone="text-rose-300" onClick={() => setView('review')} />
        <Kpi icon={Flag} label={T('dv.kpi.reports')} value={fmt.num(openReports)} tone="text-rose-300" onClick={() => setView('reports')} active={view === 'reports'} />
        <Kpi icon={PlayCircle} label={T('dv.kpi.plays')} value={fmt.num(devPlays)} tone="text-sky-300" onClick={() => setView('published')} />
      </div>

      {canPublish && <AgentCard T={T} isOwner={acct.role === 'owner'} />}

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap rounded-2xl border border-white/10 bg-black/20 p-1">
          {['review', 'agent', 'published', 'reports'].map((v) => (
            <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`admin-focus rounded-xl px-3.5 py-1.5 text-[12.5px] font-bold ${view === v ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white/80'}`}>
              {T('dv.view.' + v)}
              {v === 'reports' && openReports > 0 && <span className="ms-1.5 rounded-full bg-rose-500 px-1.5 text-[10px] text-white">{openReports}</span>}
            </button>
          ))}
        </div>
        <Link to="/guide" className="admin-focus ms-auto inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-1.5 text-[12px] text-white/60 hover:text-white">
          <Code2 className="h-3.5 w-3.5" />{T('dv.sdkGuide')}
        </Link>
      </div>

      {view === 'review' && <Review T={T} fmt={fmt} subs={subs} libRows={libRows} canPublish={canPublish} />}
      {view === 'agent' && <AgentLog T={T} fmt={fmt} subs={subs} />}
      {view === 'published' && <Published T={T} fmt={fmt} libRows={libRows} canManage={canManage} />}
      {view === 'reports' && <Reports T={T} fmt={fmt} reports={reports} />}
    </div>
  )
}
