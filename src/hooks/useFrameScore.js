import { useEffect, useState } from 'react'
import { db } from '../lib/db'
import { useI18n } from '../i18n'
import { scoreNoticeKey } from '../lib/pendingScores'
import { submitScore, ensurePlayerName, MAX_SCORE } from './useLeaderboard'

/**
 * نتيجة لعبة تعمل داخل إطار: تُحفظ كأفضل نتيجة وتُرسل إلى لوحة الصدارة.
 * يعيد رسالة قصيرة تختفي وحدها، تصف ما حدث للنتيجة فعلًا.
 */
export function useFrameScore(frameRef, gameId) {
  const { t } = useI18n()
  const [flash, setFlash] = useState('')

  useEffect(() => {
    const onMsg = async (e) => {
      const frame = frameRef.current
      if (!frame || e.source !== frame.contentWindow) return
      const d = e.data
      if (!d || typeof d !== 'object' || d.channel !== 'king') return
      if (d.type !== 'gameover' && d.type !== 'score') return
      const n = Math.round(Number(d.score) || 0)
      if (!Number.isFinite(n) || n <= 0 || n > MAX_SCORE) return
      try {
        const prev = await db.get('scores', gameId).catch(() => null)
        if (n <= (Number(prev && prev.best) || 0)) return
        const name = ensurePlayerName()
        // فشل حفظ الأفضل لا يمنع إرسال النتيجة إلى اللوحة
        await db.upsert('scores', { game: gameId, name, best: n }, gameId).catch(() => {})
        setFlash(t(scoreNoticeKey(await submitScore(gameId, n, name))))
      } catch {
        /* ignore */
      }
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [frameRef, gameId, t])

  useEffect(() => {
    if (!flash) return
    const timer = setTimeout(() => setFlash(''), 3200)
    return () => clearTimeout(timer)
  }, [flash])

  return flash
}
