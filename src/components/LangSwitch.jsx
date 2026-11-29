import { useI18n, LANG_SHORT, LANG_LABEL } from '../i18n'

/**
 * مبدّل لغة مضغوط: AR · DE · EN — يُستخدم في القائمة الجانبية وفي رأس الصفحات.
 */
export default function LangSwitch({ className = '' }) {
  const { lang, langs, setLang, t } = useI18n()

  return (
    <div
      role="group"
      aria-label={t('lang.label')}
      className={`inline-flex items-center gap-0.5 rounded-full border border-white/[0.12] bg-black/40 p-1 backdrop-blur ${className}`}
    >
      {langs.map((code) => {
        const active = code === lang
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            title={LANG_LABEL[code]}
            className={`pad-btn min-w-[34px] rounded-full px-2 py-1 text-[11px] font-bold tracking-wide transition ${
              active
                ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-[#20160a]'
                : 'text-white/55 hover:bg-white/10 hover:text-white/85'
            }`}
          >
            {LANG_SHORT[code]}
          </button>
        )
      })}
    </div>
  )
}
