import { useEffect, useRef, useState } from 'react'
import { db } from '../lib/db'
import { useI18n } from '../i18n'
import { scoreNoticeKey } from '../lib/pendingScores'
import { submitScore, ensurePlayerName, MAX_SCORE } from './useLeaderboard'

/**
 * نتيجة لعبة تعمل داخل إطار: تُحفظ إن كانت الأفضل، وتُرسل كل جولة منتهية إلى لوحة الصدارة
 * (لوحتا اليوم والأسبوع تحتاجان الجولات التي لم تكسر أفضل نتيجة أيضًا).
 * يعيد رسالة قصيرة تختفي وحدها، تصف ما حدث للنتيجة فعلًا.
 */
export function useFrameScore(frameRef, gameId) {
  const { t } = useI18n()
  const [flash, setFlash] = useState('')
  const last = useRef({ score: 0, at: 0 })

  useEffect(() => {
    const onMsg = async (e) => {
      const frame = frameRef.current
      if (!frame || e.source !== frame.contentWindow) return
      const d = e.data
      if (!d || typeof d !== 'object' || d.channel !== 'king') return
      if (d.type !== 'gameover' && d.type !== 'score') return
      const n = Math.round(Number(d.score) || 0)
      if (!Number.isFinite(n) || n <= 0 || n > MAX_SCORE) return
      // الرسالة نفسها مرتين متتاليتين جولة واحدة
      if (n === last.current.score && Date.now() - last.current.at < 2000) return
      last.current = { score: n, at: Date.now() }
      try {
        const prev = await db.get('scores', gameId).catch(() => null)
        const isBest = n > (Number(prev && prev.best) || 0)
        if (!isBest && d.type !== 'gameover') return
        const name = ensurePlayerName()
        // فشل حفظ الأفضل لا يمنع إرسال النتيجة إلى اللوحة
        if (isBest) await db.upsert('scores', { game: gameId, name, best: n }, gameId).catch(() => {})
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
