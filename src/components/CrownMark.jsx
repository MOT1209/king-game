import { Crown } from 'lucide-react'

/**
 * شارة التاج — تاج أزرق متوهّج بألوان هوية King Game.
 * تُستخدم في معاينة الإعدادات وغلاف ألعاب المطورين وفي بديل الشعار،
 * بدل الإيموجي الذي يظهر بلون مختلف على كل جهاز.
 */
export default function CrownMark({ box = 'h-10 w-10 rounded-xl', icon = 'h-5 w-5' }) {
  return (
    <div
      className={`grid shrink-0 place-items-center bg-gradient-to-br from-cyan-200 via-sky-400 to-blue-700 shadow-[0_0_18px_-6px_rgba(79,227,245,0.9)] ${box}`}
    >
      <Crown className={`${icon} text-[#052a36]`} strokeWidth={2.5} />
    </div>
  )
}
