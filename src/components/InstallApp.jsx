import { useEffect, useState } from 'react'
import { Download, Share, X } from 'lucide-react'
import { useI18n } from '../i18n'
import { canPrompt, isIosSafari, isStandalone, onInstallChange, promptInstall } from '../lib/install'

const HIDE_KEY = 'king:installHiddenAt'
const hiddenRecently = () => {
  try {
    const at = Number(localStorage.getItem(HIDE_KEY) || 0)
    return Date.now() - at < 14 * 864e5
  } catch {
    return false
  }
}

/** شريط «ثبّت King Game على جهازك» — يظهر فقط حين يمكن التثبيت فعلًا. */
export default function InstallApp() {
  const { t } = useI18n()
  const [, setTick] = useState(0)
  const [closed, setClosed] = useState(hiddenRecently)
  const [iosHelp, setIosHelp] = useState(false)
  useEffect(() => onInstallChange(() => setTick((n) => n + 1)), [])

  const ios = isIosSafari()
  if (closed || isStandalone() || (!canPrompt() && !ios)) return null

  const close = () => {
    try {
      localStorage.setItem(HIDE_KEY, String(Date.now()))
    } catch {
      /* ignore */
    }
    setClosed(true)
  }
  const install = async () => {
    if (ios) return setIosHelp((v) => !v)
    const r = await promptInstall()
    if (r === 'accepted') setClosed(true)
  }

  return (
    <section className="panel mt-6 flex flex-wrap items-center gap-3 rounded-3xl p-4">
      <img src="/icon-192.png" alt="" className="h-11 w-11 rounded-2xl" />
      <div className="min-w-0 flex-1">
        <div className="text-[13.5px] font-bold text-white/90">{t('install.title')}</div>
        <div className="text-[11.5px] text-white/50">{iosHelp ? t('install.ios') : t('install.desc')}</div>
      </div>
      <button
        type="button"
        onClick={install}
        className="pad-btn inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-2 text-[13px] font-bold text-[#20160a]"
      >
        {ios ? <Share className="h-4 w-4" /> : <Download className="h-4 w-4" />}
        {t('install.button')}
      </button>
      <button type="button" onClick={close} aria-label={t('install.later')} className="pad-btn grid h-9 w-9 place-items-center rounded-xl text-white/40 hover:text-white/70">
        <X className="h-4 w-4" />
      </button>
    </section>
  )
}
