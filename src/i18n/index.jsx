import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DICT, DEFAULT_LANG, LANGS, LANG_DIR, LANG_LABEL, LANG_SHORT, normalizeLang } from './dict'
import { SITE_DEFAULTS } from '../site'

/**
 * مزوّد اللغة — يكتشف لغة الجهاز أول مرة، يحفظ الاختيار اليدوي في localStorage،
 * ويضبط lang/dir على <html> تلقائياً.
 */

const STORAGE_KEY = 'king:lang'

function readStored() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && LANGS.includes(saved)) return saved
  } catch {
    /* التخزين قد يكون معطلاً */
  }
  return ''
}

/** لغة الجهاز: ar → ar، de → de، وأي شيء آخر → en */
export function detectDeviceLang() {
  const list = []
  try {
    if (Array.isArray(navigator.languages)) list.push(...navigator.languages)
    if (navigator.language) list.push(navigator.language)
  } catch {
    /* ignore */
  }
  for (const raw of list) {
    const hit = normalizeLang(raw)
    if (hit) return hit
  }
  return DEFAULT_LANG
}

/** اللغة الفعّالة: المحفوظة أولاً، ثم لغة الجهاز */
export function resolveLang() {
  return readStored() || detectDeviceLang()
}

const LanguageContext = createContext(null)

/** يضبط lang/dir على <html> فوراً (قبل أول رسم) */
export function applyHtmlLang(value) {
  try {
    document.documentElement.lang = value
    document.documentElement.dir = LANG_DIR[value] || 'ltr'
  } catch {
    /* ignore */
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const initial = resolveLang()
    applyHtmlLang(initial)
    return initial
  })
  const [auto, setAuto] = useState(() => !readStored())

  useEffect(() => {
    applyHtmlLang(lang)
  }, [lang])

  const setLang = useCallback((next) => {
    const value = LANGS.includes(next) ? next : DEFAULT_LANG
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      /* ignore */
    }
    setLangState(value)
    setAuto(false)
  }, [])

  const applyDeviceLang = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* ignore */
    }
    const value = detectDeviceLang()
    setLangState(value)
    setAuto(true)
    return value
  }, [setLangState, detectDeviceLang])

  const t = useCallback(
    (key, params) => {
      const table = DICT[lang] || DICT[DEFAULT_LANG]
      let text = table[key]
      if (text === undefined) text = DICT[DEFAULT_LANG][key]
      if (text === undefined) text = key
      if (params) {
        for (const name of Object.keys(params)) {
          text = text.split('{' + name + '}').join(String(params[name]))
        }
      }
      return text
    },
    [lang],
  )

  const value = useMemo(
    () => ({
      lang,
      dir: LANG_DIR[lang] || 'ltr',
      isRTL: lang === 'ar',
      auto,
      langs: LANGS,
      label: LANG_LABEL[lang] || lang,
      short: LANG_SHORT[lang] || String(lang).toUpperCase(),
      setLang,
      applyDeviceLang,
      t,
    }),
    [lang, auto, setLang, applyDeviceLang, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useI18n must be used inside LanguageProvider')
  return ctx
}

/** اختصار: دالة الترجمة وحدها */
export function useT() {
  return useI18n().t
}

/**
 * نصوص الموقع القادمة من قاعدة البيانات.
 * الاسم يُترجم عبر السطر الإنجليزي، والوصف/المطور يُترجمان فقط إن لم يعدّلهما المالك.
 */
export function siteText(t, site, lang = 'en') {
  const name =
    lang === 'ar'
      ? site.siteName || t('site.name')
      : site.siteNameEn || site.siteName || t('site.name')
  const tagline =
    !site.tagline || site.tagline === SITE_DEFAULTS.tagline ? t('site.tagline') : site.tagline
  const developer =
    !site.developer || site.developer === SITE_DEFAULTS.developer
      ? t('site.developer')
      : site.developer
  return {
    name,
    nameAr: site.siteName,
    tagline,
    developer,
    company: site.company || SITE_DEFAULTS.company,
  }
}

export { LANGS, LANG_LABEL, LANG_SHORT, LANG_DIR }
