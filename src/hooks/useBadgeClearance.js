/**
 * useBadgeClearance — يقيس شارة المنصة أسفل الشاشة (a[data-whacka-badge])
 * ويعيد المسافة التي يجب أن ترتفع بها أدوات اللمس كي لا تجلس فوقها.
 *
 * الشارة تُحقن من المنصة بحجم يتغيّر (سطر أو سطران حسب اللغة وعرض الشاشة)
 * وبترتيب تأخيري، فالثابت الرقمي يفشل على بعض الأجهزة: نقيس المستطيل الحقيقي
 * ونعيد القياس بعد الإقلاع وعند تغيّر الحجم أو الاتجاه.
 *
 * القيمة تُستخدم كـ bottom بالبكسل لمجموعات الأزرار في ألعاب اللمس.
 */
import { useEffect, useState } from 'react'

const BADGE_SELECTOR = '[data-whacka-badge]'

export default function useBadgeClearance(fallback = 0) {
  const [lift, setLift] = useState(fallback)

  useEffect(() => {
    let alive = true

    const measure = () => {
      if (!alive) return
      const vh = window.innerHeight || 0
      let need = fallback
      try {
        const el = document.querySelector(BADGE_SELECTOR)
        if (el) {
          const r = el.getBoundingClientRect()
          // الشارة قريبة من أسفل الشاشة فعلاً (لا شريط مرفوع في الأعلى)
          if (r.width > 0 && r.height > 0 && r.top > vh * 0.4) {
            need = Math.max(need, Math.round(vh - r.top + 10))
          }
        }
      } catch {
        /* بيئة بلا DOM */
      }
      // سقف: لا نرفع الأدوات إلى منتصف الشاشة بسبب قياس شاذ
      need = Math.min(need, Math.round(vh * 0.4))
      setLift((prev) => (prev === need ? prev : need))
    }

    measure()
    // الشارة تُركَّب بعد أول رسم، وقد ترتفع نفسها فوق شريط سفلي: نعيد القياس مرات قليلة
    const timers = [setTimeout(measure, 350), setTimeout(measure, 1200), setTimeout(measure, 2600)]
    window.addEventListener('resize', measure)
    window.addEventListener('orientationchange', measure)

    return () => {
      alive = false
      for (const id of timers) clearTimeout(id)
      window.removeEventListener('resize', measure)
      window.removeEventListener('orientationchange', measure)
    }
  }, [fallback])

  return lift
}
