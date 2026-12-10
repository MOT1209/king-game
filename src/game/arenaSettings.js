/**
 * إعدادات ساحة الملك — تُحفظ على الجهاز فقط (localStorage).
 */
const KEY = 'king:arena:settings'

export const DEFAULT_ARENA_SETTINGS = {
  vibration: true,
  aimAssist: true,
  leftHand: false,
  padSize: 'md', // sm | md | lg
}

export function loadArenaSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
    const s = { ...DEFAULT_ARENA_SETTINGS }
    if (typeof raw.vibration === 'boolean') s.vibration = raw.vibration
    if (typeof raw.aimAssist === 'boolean') s.aimAssist = raw.aimAssist
    if (typeof raw.leftHand === 'boolean') s.leftHand = raw.leftHand
    if (['sm', 'md', 'lg'].includes(raw.padSize)) s.padSize = raw.padSize
    return s
  } catch {
    return { ...DEFAULT_ARENA_SETTINGS }
  }
}

export function saveArenaSettings(s) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    /* التخزين غير متاح */
  }
}

/** اهتزاز قصير — يتجاهل الأجهزة التي لا تدعمه */
export function vibrate(pattern) {
  try {
    if (navigator.vibrate) navigator.vibrate(pattern)
  } catch {
    /* ignore */
  }
}
