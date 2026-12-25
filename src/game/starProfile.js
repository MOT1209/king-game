/**
 * رحلة النجوم — حفظ الملف الدائم على الجهاز، ثم الحفظ السحابي (useCloudSave)،
 * على نمط arenaProfile.js. المنطق نفسه في starLogic.js.
 */
import { cloudChanged } from '../lib/cloudSave'
import { mergeProfile } from './starLogic'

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

export function saveProfile(p, opts) {
  saveLocal(p)
  cloudChanged('star', opts)
}
