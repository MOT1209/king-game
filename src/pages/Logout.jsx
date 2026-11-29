/**
 * خروج مباشر من رابط — يسجّل الخروج ثم يعود للرئيسية.
 * (تسجيل الخروج العادي متاح أيضاً من صفحة «حسابي».)
 */
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth } from '../lib/auth'

export default function Logout() {
  const navigate = useNavigate()
  useEffect(() => {
    try {
      auth.signOut()
    } catch {
      /* ignore */
    }
    const id = window.setTimeout(() => navigate('/', { replace: true }), 250)
    return () => window.clearTimeout(id)
  }, [navigate])

  return (
    <div className="grid h-full place-items-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-amber-300/25 border-t-amber-300" />
    </div>
  )
}
