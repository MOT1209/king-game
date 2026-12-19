/**
 * صورة الحساب — تُستخدم في شريط التنقل السفلي والشريط الجانبي وصفحة الإعدادات.
 *
 * تعرض صورة حساب المنصة (avatarUrl) إن وُجدت، وإلا الحرف الأول من الاسم فوق
 * خلفية ذهبية، وللزائر أيقونة 👤. إن فشل تحميل الصورة (رابط منتهٍ أو شبكة)
 * تعود تلقائياً إلى الحرف الأول — لا صورة مكسورة ولا مؤشر تحميل دائم.
 */
import { useState } from 'react'

const SIZE = {
  nav: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-10 w-10 text-[13px]',
  lg: 'h-14 w-14 text-lg',
}

const RING = {
  owner: 'border-amber-400/60 bg-amber-400/[0.14] text-amber-200',
  admin: 'border-sky-300/45 bg-sky-300/10 text-sky-100',
  user: 'border-amber-400/30 bg-amber-400/10 text-amber-100',
  guest: 'border-white/15 bg-black/35 text-white/55',
}

/** أول حرفين من الاسم — أو أول حرف من البريد إن لم يوجد اسم */
export function initialsOf(user) {
  const name = String((user && (user.displayName || user.name)) || '').trim()
  if (name) {
    const parts = name.split(/\s+/).filter(Boolean)
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
    return name.slice(0, 2).toUpperCase()
  }
  const email = String((user && user.email) || '').trim()
  if (email) return email[0].toUpperCase()
  return ''
}

export default function Avatar({ user, role = 'guest', size = 'md', className = '', ring = true }) {
  const url = user && user.avatarUrl ? String(user.avatarUrl) : ''
  // نتذكّر الرابط الذي فشل تحديداً، فلا تبقى الحالة عالقة بعد تغيّر الصورة
  const [failedUrl, setFailedUrl] = useState('')
  const showPhoto = !!url && failedUrl !== url
  // A guest has no account: always the 👤 icon, never letters cut from "لاعب-1408"
  const initials = role === 'guest' ? '' : initialsOf(user)
  const tone = RING[role] || RING.guest

  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full ${
        ring ? `border ${tone}` : ''
      } ${SIZE[size] || SIZE.md} ${className}`}
    >
      {showPhoto ? (
        <img
          src={url}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          decoding="async"
          onError={() => setFailedUrl(url)}
          className="h-full w-full object-cover"
        />
      ) : initials ? (
        <span aria-hidden="true" className="font-display font-bold leading-none">
          {initials}
        </span>
      ) : (
        <span aria-hidden="true" className="leading-none">
          👤
        </span>
      )}
    </span>
  )
}
