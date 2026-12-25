import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { Cloud, CloudAlert, CloudCheck, CloudOff, History, Loader2, Save, Smartphone, X } from 'lucide-react'
import { useI18n } from '../i18n'

const LOOK = {
  loading: [Loader2, 'text-white/60'],
  saving: [Loader2, 'text-amber-200'],
  saved: [CloudCheck, 'text-emerald-300'],
  device: [Smartphone, 'text-white/60'],
  pending: [CloudOff, 'text-amber-300'],
  failed: [CloudAlert, 'text-rose-300'],
  conflict: [CloudAlert, 'text-rose-300'],
}
const BTN = 'pad-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-[14px] font-bold disabled:opacity-50'

/** The cloud icon of a game page: the state of the save, and the choice when two devices disagree. `hidden` during a run. */
export default function SaveStatus({ cloud, className = '', hidden = false }) {
  const { t, lang } = useI18n()
  const { state } = cloud
  const status = state.status || 'loading'
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState(false)
  const dialog = useRef(null)
  const conflict = status === 'conflict' ? state.conflict : null
  const show = !hidden && (open || !!conflict)

  // say in words what changed for a moment; routine saving only changes the icon
  useEffect(() => {
    if (!['pending', 'failed'].includes(status)) return undefined
    setNote(true)
    const id = setTimeout(() => setNote(false), 3500)
    return () => clearTimeout(id)
  }, [status])
  useEffect(() => {
    if (show) dialog.current?.focus()
  }, [show])

  const [Icon, tone] = LOOK[status]
  const label = t(status === 'failed' && state.error ? `save.failed.${state.error}` : `save.${status}`)
  const when = (iso) => (iso ? new Date(iso).toLocaleString(lang, { dateStyle: 'medium', timeStyle: 'short' }) : '')
  const run = async (fn) => {
    setBusy(true)
    try { await fn() } finally { setBusy(false) }
  }
  const lines = (save) => cloud.summary(save).map(([key, value]) => (
    <div key={key} className="flex justify-between gap-3">
      <dt className="text-white/55">{t(`save.sum.${key}`)}</dt>
      <dd className="font-bold tabular-nums text-white/90">{Number(value).toLocaleString(lang)}</dd>
    </div>
  ))

  if (hidden) return null
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${t('save.title')}: ${label}`}
        title={label}
        data-save-status={status}
        className={`pointer-events-auto flex h-9 items-center gap-2 rounded-xl border border-white/15 bg-black/45 px-2.5 text-[12px] backdrop-blur transition hover:bg-black/70 ${tone} ${className}`}
      >
        <Icon className={`h-4 w-4 shrink-0 ${Icon === Loader2 ? 'animate-spin' : ''}`} aria-hidden="true" />
        {note && <span className="max-w-[180px] truncate">{label}</span>}
      </button>
      <span className="sr-only" role="status">{['pending', 'failed', 'conflict'].includes(status) ? label : ''}</span>

      {show && createPortal(
        <div className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-black/65 p-4" onPointerDown={(e) => e.target === e.currentTarget && !conflict && setOpen(false)}>
          <div
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-label={t(conflict ? 'save.conflict.title' : 'save.title')}
            tabIndex={-1}
            onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Escape' && !conflict) setOpen(false) }}
            className="w-full max-w-[400px] rounded-3xl border border-cyan-300/15 bg-[#0A2A34] p-5 text-white shadow-2xl outline-none"
          >
            <div className="flex items-start gap-3">
              <h2 className="min-w-0 flex-1 font-display text-[20px] text-amber-100">{t(conflict ? 'save.conflict.title' : 'save.title')}</h2>
              {!conflict && (
                <button type="button" onClick={() => setOpen(false)} aria-label={t('save.close')} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/5 text-white/70"><X className="h-4 w-4" /></button>
              )}
            </div>

            {conflict ? (
              <>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/75">{t('save.conflict.body')}</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[['device', Smartphone, conflict.device, ''], ['cloud', Cloud, conflict.cloud, when(conflict.cloudAt)]].map(([id, Kind, save, at]) => (
                    <div key={id} className="flex flex-col rounded-2xl border border-white/12 bg-white/[0.04] p-3">
                      <div className="flex items-center gap-2 text-[13px] font-bold text-amber-200"><Kind className="h-4 w-4 shrink-0" aria-hidden="true" />{t(`save.copy.${id}`)}</div>
                      {at && <div className="mt-1 text-[11px] text-white/50">{at}</div>}
                      <dl className="mb-3 mt-2 space-y-1 text-[12.5px]">{lines(save)}</dl>
                      <button type="button" disabled={busy} onClick={() => run(() => cloud.resolve(id))} className={`${BTN} mt-auto bg-amber-400 !px-2 text-[#20160a]`}>{t('save.conflict.use')}</button>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-white/55">{t('save.conflict.keep')}</p>
              </>
            ) : (
              <>
                <p className={`mt-3 flex items-center gap-2 text-[14px] ${tone}`}><Icon className={`h-4 w-4 shrink-0 ${Icon === Loader2 ? 'animate-spin' : ''}`} aria-hidden="true" />{label}</p>
                {state.at && <p className="mt-1 text-[12px] text-white/50">{t('save.last', { at: when(state.at) })}</p>}
                <div className="mt-4 space-y-2">
                  {status === 'device' || state.error === 'signin' ? (
                    <Link to="/login" className={`${BTN} bg-amber-400 text-[#20160a]`}>{t('save.signin')}</Link>
                  ) : (
                    <button type="button" disabled={busy || status === 'loading'} onClick={() => run(cloud.flush)} className={`${BTN} bg-amber-400 text-[#20160a]`}><Save className="h-4 w-4" aria-hidden="true" />{t('save.now')}</button>
                  )}
                  {state.backup && status === 'saved' && (
                    <>
                      <button type="button" disabled={busy} onClick={() => run(cloud.restore)} className={`${BTN} border border-white/15 bg-white/5 text-white/85`}><History className="h-4 w-4" aria-hidden="true" />{t('save.restore')}</button>
                      <p className="text-[12px] leading-relaxed text-white/50">{t('save.restore.hint', { at: when(state.backup.updatedAt) })}</p>
                    </>
                  )}
                </div>
              </>
            )}
            {state.error === 'offline' && <p role="alert" className="mt-3 text-[13px] text-rose-200">{t('save.offline')}</p>}
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
