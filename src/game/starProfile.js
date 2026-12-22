/**
 * رحلة النجوم — حفظ الملف الدائم على الجهاز وفي مجموعة 'star' الخاصة باللاعب،
 * على نمط arenaProfile.js. المنطق نفسه في starLogic.js.
 */
import { db } from '../lib/db'
import { mergeProfile, revision } from './starLogic'

const LOCAL_KEY = 'king:star:profile'

export function loadLocal() {
  try {
    return mergeProfile(JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null'))
  } catch {
    return mergeProfile(null)
  }
}

function saveLocal(p) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(p))
  } catch {
    /* التخزين ممتلئ أو محظور */
  }
}

/** الأحدث بين نسخة الحساب ونسخة الجهاز */
export async function loadProfile() {
  let remote = null
  try {
    const row = await db.get('star', 'profile')
    if (row) remote = mergeProfile(row)
  } catch {
    /* بلا اتصال: النسخة المحلية */
  }
  // تُقرأ بعد الانتظار: قد تنتهي جولة أو يحدث شراء أثناء التحميل
  const local = loadLocal()
  if (!remote || revision(remote) <= revision(local)) return local
  saveLocal(remote)
  return remote
}

export function saveProfile(p) {
  saveLocal(p)
  db.upsert('star', p, 'profile').catch(() => {})
}
