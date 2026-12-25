import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'
import { ACHIEVEMENTS } from '../../shared/achievements.js'

/** «شارة جديدة»: تظهر فوق أي صفحة أو لعبة حين تفتح نتيجةٌ شارةً في الحساب (backend.js). */
export default function UnlockToast() {
  const { t } = useI18n()
  const [keys, setKeys] = useState([])

  useEffect(() => {
    const on = (e) => setKeys(ACHIEVEMENTS.filter((a) => (e.detail || []).includes(a.key)))
    window.addEventListener('king:unlocked', on)
    return () => window.removeEventListener('king:unlocked', on)
  }, [])
  useEffect(() => {
    if (!keys.length) return undefined
    const id = setTimeout(() => setKeys([]), 5000)
    return () => clearTimeout(id)
  }, [keys])

  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top,0px)_+_3.5rem)] z-[60] flex justify-center px-4">
      {keys.length > 0 && (
        <div className="panel max-w-sm rounded-2xl border-amber-300/50 bg-[#0A2A34]/95 px-4 py-3 text-center shadow-xl">
          <div className="text-[11px] text-amber-200/80">{t(keys.length > 1 ? 'badges.newMany' : 'badges.new')}</div>
          <div className="mt-1 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[14px] font-bold text-white/95">
            {keys.map((a) => (
              <span key={a.key}>
                <span aria-hidden="true">{a.emoji}</span> {t('badges.' + a.key)}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
