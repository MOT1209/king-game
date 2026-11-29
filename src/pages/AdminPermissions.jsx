/**
 * صلاحيات المساعدين — للمالك وحده.
 * كل مفتاح يفتح أداة في لوحة الإدارة. المفاتيح الخطرة تحتاج ضغطة تأكيد ثانية.
 * المفاتيح التي لا يستطيع الخادم تفويضها تُعرض مقفلة باسم «مالك فقط».
 */
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Save, Lock, ShieldAlert, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react'
import { db } from '../lib/db'
import { useLiveShared } from '../lib/useLive'
import { SITE_ID } from '../site'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { PERMISSIONS, readPerms, recordAudit } from '../hooks/useAccount'
import RequireRole from '../components/RequireRole'

function Panel() {
  const { t } = useI18n()
  usePageMeta({ title: t('perm.title'), description: t('perm.sub') })

  const { data } = useLiveShared('site')
  const row = data ? data.find((r) => r.id === SITE_ID) : null

  const [form, setForm] = useState(() => readPerms(row))
  const [loaded, setLoaded] = useState(false)
  const [armed, setArmed] = useState('')
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    if (loaded || !data) return
    setForm(readPerms(row))
    setLoaded(true)
  }, [data, row, loaded])

  function toggle(p) {
    if (p.ownerOnly) return
    setMsg('')
    setErr('')
    setForm((f) => {
      const next = !f[p.key]
      if (next && p.danger) {
        // تأكيد ثانٍ للمفاتيح الخطرة: أول ضغطة تُسلّح الزر فقط
        if (armed !== p.key) {
          setArmed(p.key)
          return f
        }
        setArmed('')
        return { ...f, [p.key]: true }
      }
      setArmed('')
      return { ...f, [p.key]: next }
    })
  }

  async function save() {
    if (saving) return
    setSaving(true)
    setMsg('')
    setErr('')
    const before = readPerms(row)
    try {
      await db.upsertShared('site', { adminPermissions: form }, SITE_ID, { visibleTo: 'public' })
      const changed = PERMISSIONS.filter((p) => before[p.key] !== form[p.key]).map((p) => p.key)
      await recordAudit({
        action: 'perm.updated',
        target: changed.length ? changed.join(' · ') : 'adminPermissions',
        before: Object.fromEntries(changed.map((k) => [k, before[k]])),
        after: Object.fromEntries(changed.map((k) => [k, form[k]])),
      })
      setMsg(t('perm.saved'))
    } catch {
      setErr(t('perm.failed'))
    } finally {
      setSaving(false)
    }
  }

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
            <h1 className="font-display text-2xl text-white/95">{t('perm.title')}</h1>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-white/45">{t('perm.sub')}</p>
          </div>
        </header>

        {(msg || err) && (
          <div
            className={`mb-4 flex items-center gap-2 rounded-2xl border p-3 text-[12.5px] ${
              err
                ? 'border-rose-400/30 bg-rose-400/10 text-rose-200'
                : 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
            }`}
          >
            {err ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
            {err || msg}
          </div>
        )}

        <div className="panel overflow-hidden rounded-3xl">
          {PERMISSIONS.map((p, i) => {
            const on = p.ownerOnly ? true : form[p.key] === true
            const warn = armed === p.key
            return (
              <div
                key={p.key}
                className={`flex items-start gap-3 px-4 py-3 ${i ? 'border-t border-white/[0.06]' : ''}`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[13px] text-white/85">{t('perm.' + p.key)}</span>
                    {p.ownerOnly && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-1.5 py-0.5 text-[9.5px] text-white/45">
                        <Lock className="h-2.5 w-2.5" />
                        {t('perm.ownerOnly')}
                      </span>
                    )}
                    {p.danger && !p.ownerOnly && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/35 bg-rose-400/10 px-1.5 py-0.5 text-[9.5px] text-rose-200">
                        <ShieldAlert className="h-2.5 w-2.5" />
                        {t('perm.danger')}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-white/25">{p.key}</div>
                  {p.ownerOnly && (
                    <div className="mt-1 text-[10.5px] leading-relaxed text-white/35">{t('perm.ownerOnly.hint')}</div>
                  )}
                  {warn && <div className="mt-1 text-[10.5px] font-bold text-rose-300">{t('perm.confirm')}</div>}
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={t('perm.' + p.key)}
                  disabled={p.ownerOnly || saving}
                  onClick={() => toggle(p)}
                  className={`mt-0.5 grid h-7 w-12 shrink-0 place-items-center rounded-full border transition ${
                    on
                      ? 'border-amber-400/50 bg-amber-400/25'
                      : 'border-white/15 bg-white/[0.06]'
                  } ${p.ownerOnly ? 'opacity-40' : ''}`}
                >
                  <span
                    className={`h-5 w-5 rounded-full transition ${on ? 'bg-amber-300' : 'bg-white/35'} ${
                      on ? 'translate-x-2.5 rtl:-translate-x-2.5' : '-translate-x-2.5 rtl:translate-x-2.5'
                    }`}
                  />
                </button>
              </div>
            )
          })}
        </div>

        <button
          onClick={save}
          disabled={saving}
          className="pad-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a] shadow-lg shadow-amber-900/30 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? t('perm.saving') : t('perm.save')}
        </button>

        <p className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 text-[11px] leading-relaxed text-white/40">
          {t('admin.note')}
        </p>
      </div>
    </div>
  )
}

export default function AdminPermissions() {
  return (
    <RequireRole ownerOnly>
      <Panel />
    </RequireRole>
  )
}
