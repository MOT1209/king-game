/**
 * ساحة الملك — حفظ الملف الدائم: نسخة فورية على الجهاز، ونسخة في مجموعة 'arena'
 * الخاصة باللاعب (حسابه أو جهازه) عبر db. المنطق نفسه في arenaLogic.js.
 */
import { db } from '../lib/db'
import { mergeProfile, freshen, wealth, DEFAULT_PROFILE } from './arenaLogic'

const LOCAL_KEY = 'king:arena:profile'

export function loadLocal() {
  try {
    return freshen(mergeProfile(JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null')))
  } catch {
    return freshen(structuredClone(DEFAULT_PROFILE))
  }
}

function saveLocal(p) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(p))
  } catch {
    /* التخزين ممتلئ أو محظور */
  }
}

/** يقرأ نسخة الحساب ويختار الأغنى بينها وبين نسخة الجهاز */
export async function loadProfile() {
  const local = loadLocal()
  try {
    const row = await db.get('arena', 'profile')
    if (row && typeof row === 'object') {
      const remote = freshen(mergeProfile(row))
      const best = wealth(remote) >= wealth(local) ? remote : local
      saveLocal(best)
      return best
    }
  } catch {
    /* بلا اتصال: النسخة المحلية */
  }
  return local
}

let saveTimer = null
export function saveProfile(p) {
  saveLocal(p)
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    db.upsert('arena', p, 'profile').catch(() => {})
  }, 600)
}
