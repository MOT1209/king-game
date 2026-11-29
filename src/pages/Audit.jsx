/**
 * سجل الإجراءات — كل قرار إداري يُكتب صفاً: من فعله، على ماذا، قبل/بعد، ومتى.
 * يقرأه المالك ومن مُنح «عرض سجل الإجراءات» فقط (الخادم يمنع غيرهما).
 */
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ScrollText, ShieldCheck } from 'lucide-react'
import { useLiveShared } from '../lib/useLive'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import RequireRole from '../components/RequireRole'

function label(t, action) {
  const key = 'audit.action.' + action
  const text = t(key)
  return text === key ? action : text
}

function Panel() {
  const { t } = useI18n()
  usePageMeta({ title: t('audit.title'), description: t('audit.sub') })

  const { data, loading } = useLiveShared('audit', { order: '-at', limit: 200 })
  const rows = useMemo(
    () => (data || []).filter((r) => r && r.id && r.action).sort((a, b) => String(b.at || '').localeCompare(String(a.at || ''))),
    [data],
  )

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-3xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1rem)] md:px-8 md:pt-10">
        <header className="mb-5 flex items-center gap-3">
          <Link
            to="/admin"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10"
            aria-label={t('perm.back')}
          >
            <ArrowRight className="h-4 w-4 ltr:rotate-180" />
          </Link>
          <div className="min-w-0">
            <h1 className="font-display text-2xl text-white/95">{t('audit.title')}</h1>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-white/45">{t('audit.sub')}</p>
          </div>
        </header>

        {loading && rows.length === 0 ? (
          <div className="panel animate-pulse rounded-3xl p-5">
            <div className="h-3 w-2/3 rounded bg-white/[0.08]" />
            <div className="mt-2 h-3 w-1/2 rounded bg-white/[0.05]" />
          </div>
        ) : rows.length === 0 ? (
          <div className="panel rounded-3xl p-6 text-center">
            <ScrollText className="mx-auto h-6 w-6 text-amber-300/70" />
            <p className="mt-2 text-[12.5px] text-white/45">{t('audit.empty')}</p>
          </div>
        ) : (
          <div className="panel overflow-hidden rounded-3xl">
            {rows.map((r, i) => (
              <div key={r.id} className={`px-4 py-3 ${i ? 'border-t border-white/[0.06]' : ''}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[13px] text-white/85">{label(t, r.action)}</div>
                    {r.target && (
                      <div className="mt-0.5 truncate text-[11.5px] text-white/45">{r.target}</div>
                    )}
                    {r.note && (
                      <div className="mt-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[11px] text-white/50">
                        {r.note}
                      </div>
                    )}
                  </div>
                  <span className="shrink-0 text-[10px] text-white/30">
                    {r.at ? String(r.at).replace('T', ' ').slice(0, 16) : ''}
                  </span>
                </div>
                <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] px-2 py-0.5 text-[10px] text-white/40">
                  <ShieldCheck className="h-2.5 w-2.5 text-amber-300/70" />
                  {r.actor || r.actorId || t('audit.unknown')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Audit() {
  return (
    <RequireRole perm="audit.view">
      <Panel />
    </RequireRole>
  )
}
