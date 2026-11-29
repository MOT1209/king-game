/**
 * لوحة الصدارة المشتركة — تقرأ وتكتب مجموعة leaderboard العامة.
 * كل صف: { game, name, playerKey, score, at } — يكتبه اللاعب عند انتهاء الجولة.
 *
 * هوية اللاعب موحّدة: معرّف ثابت على هذا الجهاز (playerKey) واسم ظاهر.
 * المطابقة بين نتيجتي وصفّي في اللوحة تتم بالمعرّف لا بالنص، والاسم يُنشأ
 * تلقائياً عند أول نتيجة فلا يظهر أبداً اسم فارغ في القائمة.
 */
import { useMemo } from 'react'
import { auth } from '../lib/auth'
import { db } from '../lib/db'
import { useLiveShared } from '../lib/useLive'

export const LB_COLLECTION = 'leaderboard'
const NAME_KEY = 'king:playerName'
const ID_KEY = 'king:playerId'
const TAB_KEY = 'king:lbTab'

/** أقصى نتيجة مقبولة — تمنع رقماً فلكياً من تصدّر اللوحة */
export const MAX_SCORE = 1000000

function read(key) {
  try {
    return localStorage.getItem(key) || ''
  } catch {
    return ''
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* التخزين معطّل */
  }
}

/** معرّف اللاعب الثابت على هذا الجهاز — يُنشأ مرة واحدة ويُعاد دائماً */
export function getPlayerId() {
  const saved = read(ID_KEY)
  if (/^[A-Za-z0-9_-]{6,}$/.test(saved)) return saved
  let id = ''
  try {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) id = 'p-' + crypto.randomUUID()
  } catch {
    /* لا يوجد crypto.randomUUID */
  }
  if (!id) id = 'p-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10)
  write(ID_KEY, id)
  return id
}

/**
 * هوية اللاعب الموحّدة: حساب المنصة إن كان مسجّلاً (مفتاح «u-…» ثابت على كل
 * أجهزته)، وإلا معرّف الجهاز. كل قراءة وكتابة في لوحة الصدارة تستخدم هذا
 * المفتاح، فلا تختلف نتيجتي عن صفّي في اللوحة ولا يظهر اسم فارغ.
 */
export function currentIdentity() {
  const user = auth.getCurrentUser()
  if (user && user.id) {
    return {
      key: 'u-' + user.id,
      signedIn: true,
      name: String(user.displayName || '').trim().slice(0, 18),
      email: user.email || '',
    }
  }
  return { key: getPlayerId(), signedIn: false, name: '', email: '' }
}

/** الاسم الافتراضي عند أول لعب — لا نستخدم «—» أبداً */
export function defaultPlayerName() {
  const tail = getPlayerId().replace(/[^a-z0-9]/gi, '').slice(-4).toUpperCase() || 'KING'
  return 'لاعب-' + tail
}

/** الاسم المحفوظ على هذا الجهاز (قد يكون فارغاً قبل أول لعب) */
export function getPlayerName() {
  return read(NAME_KEY)
}

export function rememberPlayerName(name) {
  const clean = String(name || '').trim().slice(0, 18)
  if (clean) write(NAME_KEY, clean)
  return clean
}

/**
 * الاسم الحالي، وإن لم يوجد اسم يُنشأ ويُحفظ — يُنادَى قبل كل إرسال نتيجة.
 * المسجّل دخوله يبدأ باسم حسابه بدل اسم مُولَّد.
 */
export function ensurePlayerName() {
  const saved = getPlayerName().trim()
  if (saved) return saved
  const identity = currentIdentity()
  const generated = identity.name || defaultPlayerName()
  write(NAME_KEY, generated)
  return generated
}

/** يحفظ أي لعبة يجب أن تُفتح في لوحة الصدارة بعد إرسال نتيجة */
export function openLeaderboardFor(game) {
  if (game) write(TAB_KEY, game)
}

export function preferredBoardTab() {
  return read(TAB_KEY)
}

/**
 * يرسل نتيجة جولة إلى لوحة الصدارة. صامت عند الفشل — اللعبة لا تتوقف بسببه.
 * الاسم يُمرَّر دائماً (المُعطى أو المحفوظ أو المُنشأ)، مع معرّف اللاعب الثابت.
 */
export async function submitScore(game, score, name) {
  const value = Math.round(Number(score) || 0)
  if (!game || !Number.isFinite(value) || value <= 0 || value > MAX_SCORE) return null
  const identity = currentIdentity()
  const player = rememberPlayerName(name) || ensurePlayerName()
  const playerKey = identity.key
  openLeaderboardFor(game)
  try {
    return await db.insertShared(
      LB_COLLECTION,
      { game, name: player, playerKey, score: value, at: new Date().toISOString().slice(0, 10) },
      undefined,
      { visibleTo: 'public' },
    )
  } catch {
    return null
  }
}

/** هل هذا الصف لي؟ بالمعرّف أولاً، وبالاسم للصفوف القديمة قبل المعرّفات */
export function isMyRow(row, playerKey, playerName) {
  if (!row) return false
  if (row.playerKey && playerKey) return row.playerKey === playerKey
  return !!playerName && row.name === playerName
}

/** أفضل النتائج للعبة واحدة (أو لكل الألعاب عند تمرير null) */
export function useLeaderboard(game = null, limit = 200) {
  const options = useMemo(
    () => ({
      order: '-score',
      limit,
      ...(game ? { filters: { game } } : {}),
    }),
    [game, limit],
  )
  const { data, loading, error } = useLiveShared(LB_COLLECTION, options)
  const rows = useMemo(() => {
    const list = Array.isArray(data) ? data : []
    return list
      .filter((r) => r && typeof r === 'object')
      .filter((r) => (game ? r.game === game : true))
      .map((r) => ({
        id: r.id,
        game: r.game,
        name: r.name || '',
        playerKey: r.playerKey || '',
        score: Number(r.score) || 0,
        at: r.at || '',
      }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
  }, [data, game])
  return { rows, loading, error }
}
