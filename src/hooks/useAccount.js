/**
 * الحساب والأدوار — مصدر واحد لحالة الدخول والدور والصلاحيات.
 *
 * ثلاث حالات دور:
 *   owner = من بنى التطبيق (auth.isAppOwner) أو صاحب مجموعة الاستوديو في
 *           الخادم (دور 'owner') — صلاحية كاملة. المصدر الثاني يضمن أن حساب
 *           المالك الحقيقي يبقى المتحكّم حتى لو لم يطابق معرّف البناء حسابه.
 *   admin = مساعد إداري: عضو في مجموعة الاستوديو بصفة إدارية (يحكمه الخادم).
 *   user  = لاعب مسجّل أو زائر — يلعب ويسجّل نتائجه فقط.
 *
 * الدور لا يُختار من واجهة: يأتي من سجل المنصة (حساب Whacka) ومن عضوية
 * مجموعة الاستوديو. لا كلمات مرور هنا إطلاقاً — الدخول عبر حساب Whacka.
 *
 * مفاتيح الصلاحيات تُخزَّن في صف الموقع (site.adminPermissions) ويكتبها المالك
 * وحده. هي تحدّد ما يظهر للمساعد من أدوات؛ والقرار النهائي في الخادم يبقى على
 * مستوى «مساعد إداري» (تعديل صفوف مجموعة الاستوديو) لا لكل مفتاح على حدة.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { auth } from '../lib/auth'
import { social } from '../lib/social'
import { db } from '../lib/db'
import { useLiveShared } from '../lib/useLive'
import { SITE_ID } from '../site'
import { STUDIO_GROUP } from '../kingSdk'

/**
 * مفاتيح الصلاحيات.
 * ownerOnly: لا يستطيع الخادم تفويضها لمساعد — تظهر في الجدول للتشخيص فقط.
 * danger: تُفعَّل بضغطة تأكيد ثانية من المالك.
 */
export const PERMISSIONS = [
  { key: 'stats.view', def: true, ownerOnly: true },
  { key: 'games.list', def: true },
  { key: 'games.review', def: true },
  { key: 'games.publish', def: true, danger: true },
  { key: 'games.upload', def: false, danger: true },
  { key: 'users.list', def: true },
  { key: 'users.suspend', def: false, danger: true, ownerOnly: true },
  { key: 'users.changeRole', def: false, danger: true, ownerOnly: true },
  { key: 'leaderboard.view', def: true },
  { key: 'scores.moderate', def: false, danger: true, ownerOnly: true },
  { key: 'settings.view', def: true },
  { key: 'settings.editBasic', def: false, danger: true, ownerOnly: true },
  { key: 'settings.editAll', def: false, danger: true, ownerOnly: true },
  { key: 'audit.view', def: false, danger: true },
]

export const DEFAULT_PERMS = PERMISSIONS.reduce((acc, p) => {
  acc[p.key] = p.def
  return acc
}, {})

export const ROLE_EMOJI = { owner: '👑', admin: '🛡️', user: '🎮', guest: '👤' }

/** الصلاحيات الفعّالة: الافتراضي + ما حفظه المالك في صف الموقع */
export function readPerms(row) {
  const stored = row && row.adminPermissions && typeof row.adminPermissions === 'object' ? row.adminPermissions : {}
  const out = { ...DEFAULT_PERMS }
  for (const p of PERMISSIONS) {
    if (typeof stored[p.key] === 'boolean') out[p.key] = stored[p.key]
  }
  return out
}

/** قائمة مفاتيح مسموحة لمستخدم معيّن — دالة نقية تُستخدم خارج المكوّنات أيضاً */
export function allowedFor({ isOwner, isAdmin, perms }, key) {
  if (isOwner) return true
  if (!isAdmin) return false
  return perms[key] === true
}

/** يقرأ الدور والصلاحيات الحالية، ويعيد الحساب عند تغيّر الدخول */
export function useAccount() {
  const { data } = useLiveShared('site')
  const row = useMemo(() => (data ? data.find((r) => r.id === SITE_ID) : null), [data])
  const perms = useMemo(() => readPerms(row), [row])

  const [user, setUser] = useState(() => auth.getCurrentUser())
  const [staff, setStaff] = useState(false)
  const [groupOwner, setGroupOwner] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const unsub = auth.onAuthChange((u) => setUser(u))
    return () => {
      try {
        if (typeof unsub === 'function') unsub()
      } catch {
        /* ignore */
      }
    }
  }, [])

  const userId = user && user.id ? user.id : ''

  useEffect(() => {
    let alive = true
    if (!userId) {
      setStaff(false)
      setGroupOwner(false)
      setChecking(false)
      return () => {
        alive = false
      }
    }
    if (auth.isAppOwner()) {
      setStaff(true)
      setChecking(false)
      return () => {
        alive = false
      }
    }
    setChecking(true)
    // الدور الحقيقي يأتي من الخادم: صاحب مجموعة الاستوديو مالك، ومن يملك
    // صلاحية الكتابة فيها مساعد إداري. لا يُختار الدور من الواجهة.
    Promise.all([
      social.canAdmin(STUDIO_GROUP).catch(() => false),
      social.getMyRole(STUDIO_GROUP).catch(() => null),
    ])
      .then(([adm, groupRole]) => {
        if (!alive) return
        setStaff(!!adm)
        setGroupOwner(groupRole === 'owner')
      })
      .catch(() => {
        if (alive) {
          setStaff(false)
          setGroupOwner(false)
        }
      })
      .finally(() => {
        if (alive) setChecking(false)
      })
    return () => {
      alive = false
    }
  }, [userId])

  const isOwner = auth.isAppOwner() || groupOwner
  const isAdmin = isOwner || staff
  const role = isOwner ? 'owner' : staff ? 'admin' : user ? 'user' : 'guest'

  const can = useCallback(
    (key) => allowedFor({ isOwner, isAdmin: staff, perms }, key),
    [isOwner, staff, perms],
  )

  return {
    user,
    role,
    isOwner,
    isAdmin,
    isStaff: isAdmin,
    perms,
    can,
    checking: checking && !!userId && !isOwner,
    signIn: () => auth.signIn(),
    signOut: () => auth.signOut(),
  }
}

/**
 * يكتب سطراً في سجل الإجراءات.
 * الصفوف تُكتب داخل مجموعة الاستوديو بقراءة «الكاتب + الإدارة»، فالمساعد يرى
 * الإجراءات واللاعب لا يراها. لا يُفشل هذا النداء الإجراء الأصلي إن فشل.
 */
export async function recordAudit({ action, target = '', before = null, after = null, note = '' }) {
  const me = auth.getCurrentUser()
  if (!me || !me.id) return
  try {
    await db.insertShared(
      'audit',
      {
        action: String(action || '').slice(0, 60),
        target: String(target || '').slice(0, 120),
        actor: String(me.displayName || me.email || '').slice(0, 60),
        actorId: me.id,
        before,
        after,
        note: String(note || '').slice(0, 200),
        at: new Date().toISOString(),
      },
      undefined,
      { groupId: STUDIO_GROUP, visibleTo: 'creator-and-admin' },
    )
  } catch {
    /* السجل مساعد لا حاكم — لا نوقف الإجراء */
  }
}
