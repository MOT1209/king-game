/**
 * تثبيت الموقع كتطبيق (PWA). حدث beforeinstallprompt يصل مرة واحدة عند التحميل،
 * فيُلتقط هنا مبكرًا (يُستورد في main.jsx) ويُحفظ حتى يضغط اللاعب «ثبّت».
 */
let deferred = null
const listeners = new Set()
const emit = () => listeners.forEach((fn) => fn())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred = e
    emit()
  })
  window.addEventListener('appinstalled', () => {
    deferred = null
    emit()
  })
}

export function isStandalone() {
  if (typeof window === 'undefined') return false
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true
}

/** iPhone/iPad Safari: لا يدعم الحدث، فنعرض خطوات «أضف إلى الشاشة الرئيسية» */
export function isIosSafari() {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || ''
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  return ios && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua)
}

export const canPrompt = () => !!deferred
export function onInstallChange(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

/** يفتح نافذة التثبيت. → 'accepted' | 'dismissed' | 'unavailable' */
export async function promptInstall() {
  if (!deferred) return 'unavailable'
  const e = deferred
  deferred = null
  emit()
  try {
    await e.prompt()
    const choice = await e.userChoice
    return choice && choice.outcome === 'accepted' ? 'accepted' : 'dismissed'
  } catch {
    return 'unavailable'
  }
}
