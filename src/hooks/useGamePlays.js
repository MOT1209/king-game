/**
 * عدّاد مرات اللعب للألعاب المدمجة.
 * صف واحد لكل لعبة بمعرّف ثابت (مفتاح اللعبة)، ويُقرأ للترتيب ولوحة المالك.
 */
import { useMemo } from 'react'
import { db } from '../lib/db'
import { useLiveShared } from '../lib/useLive'

export const PLAYS_COLLECTION = 'counters'

/**
 * يزيد العدّاد بمقدار واحد. إن لم يكن الصف موجوداً يُنشأ أولاً ثم يُزاد.
 * صامت عند الفشل — فتح اللعبة لا يتوقف بسببه.
 */
export async function bumpPlay(key) {
  if (!key) return
  try {
    const res = await db.incrementShared(PLAYS_COLLECTION, key, 'plays')
    if (res === null || res === undefined) {
      await db.upsertShared(PLAYS_COLLECTION, { game: key, plays: 0 }, key, { visibleTo: 'public' })
      await db.incrementShared(PLAYS_COLLECTION, key, 'plays')
    }
  } catch {
    /* العدّاد ليس ضرورياً لعمل اللعبة */
  }
}

/** خريطة { مفتاح اللعبة: عدد مرات اللعب } تتحدّث تلقائياً */
export function usePlays() {
  const { data } = useLiveShared(PLAYS_COLLECTION)
  return useMemo(() => {
    const map = {}
    for (const r of data || []) {
      if (r && r.id) map[r.id] = Number(r.plays) || 0
    }
    return map
  }, [data])
}
