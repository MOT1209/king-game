import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  Save,
  LogIn,
  Lock,
  Building2,
  UserRound,
  Globe,
  Rocket,
  SlidersHorizontal,
  Languages,
  Wand2,
  Check,
  LogOut,
} from 'lucide-react'
import { auth } from '../lib/auth'
import { db } from '../lib/db'
import { useLiveShared } from '../lib/useLive'
import { SITE_DEFAULTS, SITE_ID, STATUS_META, mergeSite } from '../site'
import { useI18n, LANG_LABEL, siteText } from '../i18n'
import { useAccount } from '../hooks/useAccount'
import { usePageMeta } from '../hooks/usePageMeta'
import CrownMark from '../components/CrownMark'
import Avatar from '../components/Avatar'

const TABS = [{ id: 'site', labelKey: 'settings.tab.site', icon: SlidersHorizontal }]

export default function Settings() {
  const { t, lang, langs, setLang, applyDeviceLang, auto } = useI18n()
  usePageMeta({ title: t('settings.title') })
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'dev' ? 'dev' : 'site'
  const { data } = useLiveShared('site')
  const row = data ? data.find((r) => r.id === SITE_ID) : null

  const [form, setForm] = useState({ ...SITE_DEFAULTS })
  const [synced, setSynced] = useState(false)
  // الدور من مصدر واحد (useAccount): معرّف البناء أو صاحب مجموعة الاستوديو
  const acct = useAccount()
  const isOwner = acct.isOwner
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (synced || !data) return
    setForm(mergeSite(row))
    setSynced(true)
  }, [data, row, synced])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  async function save() {
    if (!isOwner || saving) return
    setSaving(true)
    setToast('')
    try {
      await db.upsertShared('site', { ...form }, SITE_ID, { visibleTo: 'public' })
      setToast(t('settings.saved'))
    } catch {
      setToast(t('settings.saveFailed'))
    } finally {
      setSaving(false)
    }
  }

  const disabled = !isOwner || saving
  const inputCls =
    'w-full rounded-xl border border-white/[0.12] bg-black/35 px-3.5 py-3 text-sm text-white/90 outline-none transition placeholder:text-white/25 focus:border-amber-400/60 focus:ring-2 focus:ring-amber-400/15 disabled:opacity-60'

  const preview = siteText(t, form, lang)

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className={`mx-auto w-full px-4 md:px-8 ${tab === 'dev' ? 'max-w-5xl' : 'max-w-4xl'}`}>
        <header className="flex items-center gap-3 pb-4 pt-[calc(env(safe-area-inset-top,0px)_+_0.9rem)]">
          <Link
            to="/"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10"
            aria-label={t('settings.back')}
          >
            <ArrowRight className="h-4 w-4 ltr:rotate-180" />
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl gold-leaf">{t('settings.title')}</h1>
            <p className="text-[11px] text-white/40">
              {tab === 'dev' ? t('settings.subDev') : t('settings.subSite')}
            </p>
            {!isOwner && (
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 text-[10px] font-bold text-amber-200">
                <Lock className="h-3 w-3" />
                {t('settings.readonlyBadge')}
              </span>
            )}
          </div>
        </header>

        <div className="mb-4 flex gap-1.5 rounded-2xl border border-white/[0.08] bg-black/30 p-1.5">
          {TABS.map(({ id, labelKey, icon: Icon }) => {
            const active = tab === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => setParams(id === 'dev' ? { tab: 'dev' } : {}, { replace: true })}
                className={`pad-btn flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-[12.5px] font-bold transition ${
                  active
                    ? 'bg-amber-400/[0.14] text-amber-200 shadow-[inset_0_0_0_1px_rgba(232,181,75,0.3)]'
                    : 'text-white/50 hover:bg-white/5 hover:text-white/80'
                }`}
              >
                <Icon className="h-4 w-4" />
                {t(labelKey)}
              </button>
            )
          })}
        </div>

        {/* قسم الحساب — صورتك وحالتك وطريق الدخول أو الخروج */}
        <section className="panel mb-4 rounded-3xl p-4">
          <div className="mb-3 flex items-center gap-2">
            <UserRound className="h-4 w-4 text-amber-300" />
            <h2 className="font-display text-lg text-white/95">{t('settings.account.title')}</h2>
            <span className="ms-auto rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-bold text-amber-200">
              {t('account.role.' + acct.role)}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Avatar user={acct.user} role={acct.role} size="lg" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-bold text-white/90">
                {acct.user ? acct.user.displayName || t('lb.anonymous') : t('account.guest.title')}
              </div>
              <p className="mt-0.5 text-[11px] leading-relaxed text-white/45">
                {acct.user ? t('settings.account.sub') : t('settings.account.guest')}
              </p>
              {acct.user && acct.user.email ? (
                <div className="mt-1 truncate text-[10.5px] text-white/30" dir="ltr">
                  {acct.user.email}
                </div>
              ) : null}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {acct.user ? (
              <>
                <Link
                  to="/profile"
                  className="pad-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-3.5 py-2.5 text-[12px] font-bold text-[#20160a] sm:flex-none"
                >
                  <UserRound className="h-3.5 w-3.5" />
                  {t('settings.account.open')}
                </Link>
                <button
                  type="button"
                  onClick={() => auth.signOut()}
                  className="pad-btn inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-[12px] text-white/65 transition hover:bg-white/10"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {t('account.signout')}
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="pad-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-3.5 py-2.5 text-[12px] font-bold text-[#20160a]"
              >
                <LogIn className="h-3.5 w-3.5" />
                {t('account.signin')}
              </Link>
            )}
          </div>
          {!acct.user && (
            <p className="mt-2 text-[10.5px] leading-relaxed text-white/35">{t('account.signinHelp')}</p>
          )}
        </section>

        <Link
          to="/dev"
          className="panel mb-4 flex items-center gap-3 rounded-3xl p-4 transition hover:border-amber-400/40"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-200">
            <Rocket className="h-4 w-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-bold text-white/90">{t('dev.header.title')}</span>
            <span className="block text-[11px] text-white/45">{t('dev.header.sub')}</span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-white/40 rtl:rotate-180" />
        </Link>

        {tab === 'site' && (
          <>
            {/* اللغة */}
            <section className="panel mb-4 rounded-3xl p-5">
              <div className="mb-3 flex items-center gap-2">
                <Languages className="h-4 w-4 text-amber-300" />
                <h2 className="font-display text-lg text-white/95">{t('settings.language.title')}</h2>
                {auto && (
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-200">
                    {t('lang.auto')}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {langs.map((code) => {
                  const active = code === lang
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`pad-btn flex items-center justify-center gap-1.5 rounded-xl border px-2 py-3 text-[13px] transition ${
                        active
                          ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                          : 'border-white/10 bg-black/25 text-white/60 hover:bg-white/5'
                      }`}
                    >
                      {active ? <Check className="h-3.5 w-3.5" /> : null}
                      {LANG_LABEL[code]}
                    </button>
                  )
                })}
              </div>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] leading-relaxed text-white/40">{t('lang.hint')}</p>
                <button
                  type="button"
                  onClick={() => {
                    const resolved = applyDeviceLang()
                    setToast(t('lang.autoApplied', { lang: LANG_LABEL[resolved] }))
                  }}
                  className="pad-btn inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-[12px] text-white/70 transition hover:bg-white/10"
                >
                  <Wand2 className="h-3.5 w-3.5" />
                  {t('lang.auto')}
                </button>
              </div>
            </section>

            {!isOwner && (
              <div className="panel mb-4 flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-400/15 text-amber-300">
                    <Lock className="h-4 w-4" />
                  </span>
                  <p className="text-[13px] leading-relaxed text-white/65">{t('settings.readonly')}</p>
                </div>
                <Link
                  to="/login"
                  className="pad-btn inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-2.5 text-sm font-bold text-[#20160a]"
                >
                  <LogIn className="h-4 w-4" />
                  {t('settings.signin')}
                </Link>
              </div>
            )}

            <div className="grid gap-4 lg:grid-cols-5">
              {/* الموقع */}
              <section className="panel rounded-3xl p-5 lg:col-span-3">
                <div className="mb-4 flex items-center gap-2">
                  <Globe className="h-4 w-4 text-amber-300" />
                  <h2 className="font-display text-lg text-white/95">{t('settings.general.title')}</h2>
                  {!isOwner && (
                    <span className="ms-auto rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] text-white/50">
                      {t('settings.readonlyBadge')}
                    </span>
                  )}
                </div>
                {!isOwner && (
                  <p className="mb-3 rounded-xl border border-amber-400/25 bg-amber-400/[0.07] px-3 py-2 text-[11px] leading-relaxed text-amber-100/80">
                    {t('settings.readonly')}
                  </p>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-[12px] text-white/60">{t('settings.field.siteName')}</label>
                    <input
                      className={inputCls}
                      value={form.siteName}
                      maxLength={40}
                      disabled={disabled}
                      onChange={(e) => set('siteName', e.target.value)}
                      placeholder={SITE_DEFAULTS.siteName}
                    />
                    <p className="mt-1 text-[10px] text-white/30">{t('settings.field.siteName.hint')}</p>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[12px] text-white/60">
                      {t('settings.field.siteNameEn')}
                    </label>
                    <input
                      className={inputCls}
                      dir="ltr"
                      value={form.siteNameEn}
                      maxLength={40}
                      disabled={disabled}
                      onChange={(e) => set('siteNameEn', e.target.value)}
                      placeholder={SITE_DEFAULTS.siteNameEn}
                    />
                    <p className="mt-1 text-[10px] text-white/30">{t('settings.field.siteNameEn.hint')}</p>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[12px] text-white/60">{t('settings.field.tagline')}</label>
                    <textarea
                      className={`${inputCls} min-h-[92px] resize-none leading-relaxed`}
                      value={form.tagline}
                      maxLength={200}
                      disabled={disabled}
                      onChange={(e) => set('tagline', e.target.value)}
                      placeholder={SITE_DEFAULTS.tagline}
                    />
                    <p className="mt-1 text-[10px] text-white/30">
                      {t('settings.chars', { n: form.tagline.length })}
                    </p>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[12px] text-white/60">{t('settings.field.status')}</label>
                    <div className="grid grid-cols-3 gap-2">
                      {Object.entries(STATUS_META).map(([key, meta]) => {
                        const active = form.status === key
                        return (
                          <button
                            key={key}
                            type="button"
                            disabled={disabled}
                            onClick={() => set('status', key)}
                            className={`pad-btn flex items-center justify-center gap-2 rounded-xl border px-2 py-2.5 text-[12px] transition ${
                              active
                                ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                                : 'border-white/10 bg-black/25 text-white/55 hover:bg-white/5'
                            } disabled:opacity-60`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                            {t('status.' + key)}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </section>

              {/* الشركة والمطور */}
              <div className="space-y-4 lg:col-span-2">
                <section className="panel rounded-3xl p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-amber-300" />
                    <h2 className="font-display text-lg text-white/95">{t('settings.company.title')}</h2>
                  </div>
                  <div className="rounded-2xl border border-amber-400/20 bg-gradient-to-br from-amber-400/10 to-transparent p-4">
                    <div className="text-[10px] tracking-[0.25em] text-amber-300/60">COMPANY</div>
                    <div className="mt-1 font-display text-xl gold-leaf">{form.company}</div>
                    <div className="mt-3 flex items-center gap-2 text-[12px] text-white/55">
                      <UserRound className="h-3.5 w-3.5 text-white/40" />
                      {t('settings.developer', { name: preview.developer })}
                    </div>
                  </div>
                  <div className="mt-3 space-y-3">
                    <div>
                      <label className="mb-1.5 block text-[12px] text-white/60">{t('settings.company.name')}</label>
                      <input
                        className={inputCls}
                        dir="ltr"
                        value={form.company}
                        maxLength={40}
                        disabled={disabled}
                        onChange={(e) => set('company', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[12px] text-white/60">{t('about.dev')}</label>
                      <input
                        className={inputCls}
                        value={form.developer}
                        maxLength={40}
                        disabled={disabled}
                        onChange={(e) => set('developer', e.target.value)}
                      />
                    </div>
                  </div>
                </section>

                <section className="panel overflow-hidden rounded-3xl">
                  <div className="relative h-24">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(232,181,75,0.25),transparent_60%)]" />
                    <div className="relative flex h-full items-center gap-3 px-5">
                      <CrownMark box="h-10 w-10 rounded-xl" icon="h-5 w-5" />
                      <div>
                        <div className="text-[13px] text-white/85">{preview.name}</div>
                        <div className="text-[10px] tracking-[0.2em] text-white/35">{form.siteNameEn}</div>
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-white/[0.08] p-4 text-[11px] leading-relaxed text-white/40">
                    {t('settings.previewNote')}
                  </div>
                </section>
              </div>
            </div>

            {isOwner && (
              <div className="sticky bottom-20 mt-5 md:bottom-4">
                <button
                  onClick={save}
                  disabled={saving}
                  className="pad-btn flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a] shadow-lg shadow-amber-900/40 disabled:opacity-70"
                >
                  <Save className="h-4 w-4" />
                  {saving ? t('settings.saving') : t('settings.save')}
                </button>
              </div>
            )}

            {toast && (
              <div className="fixed inset-x-4 bottom-24 z-40 mx-auto max-w-sm rounded-2xl border border-amber-400/30 bg-[#0A2A34]/95 px-4 py-3 text-center text-[13px] text-amber-100 shadow-2xl md:bottom-8">
                {toast}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
