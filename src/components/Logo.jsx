import { useState } from 'react'
import { Crown } from 'lucide-react'
import { LOGO_IMG } from '../site'

/**
 * شعار المنصة (أيقونة King Game).
 * يُستخدم في القائمة الجانبية، رأس الصفحة على الهاتف، والبطاقة الرئيسية.
 * إن فشل تحميل الصورة يظهر التاج الذهبي كبديل أنيق بدل صورة مكسورة.
 */
const SIZES = {
  sm: 'h-9 w-9 rounded-xl',
  md: 'h-11 w-11 rounded-2xl',
  lg: 'h-14 w-14 rounded-2xl',
  xl: 'h-16 w-16 rounded-[20px]',
  hero: 'h-16 w-16 rounded-[20px] sm:h-20 sm:w-20 sm:rounded-[22px]',
}

const CROWN = {
  sm: 'h-5 w-5',
  md: 'h-6 w-6',
  lg: 'h-7 w-7',
  xl: 'h-8 w-8',
  hero: 'h-9 w-9 sm:h-10 sm:w-10',
}

export default function Logo({ size = 'md', className = '', glow = false }) {
  const [failed, setFailed] = useState(false)
  const box = SIZES[size] || SIZES.md

  return (
    <div
      className={`relative shrink-0 overflow-hidden ${box} ${glow ? 'shadow-[0_16px_40px_-16px_rgba(232,181,75,0.9)]' : 'shadow-lg shadow-black/40'} ${className}`}
    >
      {!failed ? (
        <img
          src={LOGO_IMG}
          alt="King Game"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="grid h-full w-full place-items-center bg-gradient-to-br from-cyan-200 via-sky-400 to-blue-700">
          <Crown className={`${CROWN[size] || CROWN.md} text-[#052a36]`} strokeWidth={2.4} />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/15" />
    </div>
  )
}
