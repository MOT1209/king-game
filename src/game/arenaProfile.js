/**
 * ساحة الملك — حفظ الملف الدائم: نسخة فورية على الجهاز، ثم الحفظ السحابي (useCloudSave).
 * المنطق نفسه في arenaLogic.js.
 */
import { cloudChanged } from '../lib/cloudSave'
import { mergeProfile, freshen, DEFAULT_PROFILE } from './arenaLogic'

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

export function saveProfile(p, opts) {
  saveLocal(p)
  cloudChanged('arena', opts)
}
