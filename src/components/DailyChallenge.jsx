/**
 * تحدّي اليوم — لعبة واحدة للجميع كل يوم (UTC)، ولوحة صدارة لنتائج اليوم فقط.
 * اختيار اللعبة ثابت لليوم نفسه على كل الأجهزة: تجزئة التاريخ على قائمة المكتبة.
 */
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarClock, Play, Share2, Trophy } from 'lucide-react'
import { useI18n } from '../i18n'
import { gameText, shareLink } from '../site'
import { useLeaderboard, bestPerPlayer, currentIdentity, getPlayerName, isMyRow, useLiveTick } from '../hooks/useLeaderboard'
import Avatar from './Avatar'

// ألعاب بلا نتيجة جولة واضحة لا تصلح للتحدي
const SKIP = new Set(['hotel', 'referee', 'farm', 'restaurant', 'kingcraft', 'minecraft'])

export function challengeGame(keys, day) {
  const list = (keys || []).filter((k) => !SKIP.has(k))
  if (!list.length) return null
  let h = 0
  for (const ch of String(day)) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return list[h % list.length]
}

function untilMidnightUtc() {
  const now = new Date()
  const end = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)
  const mins = Math.max(0, Math.round((end - now.getTime()) / 60000))
  return { h: Math.floor(mins / 60), m: mins % 60 }
}

export default function DailyChallenge({ library }) {
  const { t } = useI18n()
  const day = new Date().toISOString().slice(0, 10)
  const gameKey = useMemo(() => challengeGame(library.map((g) => g.key), day), [library, day])
  const game = library.find((g) => g.key === gameKey)
  const tick = useLiveTick(60000)
  const { rows } = useLeaderboard(gameKey, 100, day, tick)
  const [left, setLeft] = useState(untilMidnightUtc)
  const [copied, setCopied] = useState(false)
  useEffect(() => setLeft(untilMidnightUtc()), [tick])

  if (!game) return null
  const board = bestPerPlayer(rows)
  const me = currentIdentity()
  const myName = getPlayerName()
  const myIndex = board.findIndex((r) => isMyRow(r, me.key, myName))

  return (
    <section id="daily" className="panel mt-8 scroll-mt-24 overflow-hidden rounded-3xl">
      <div className="flex flex-col gap-4 p-5 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 text-[11px] font-bold text-amber-200">
            <CalendarClock className="h-3.5 w-3.5" />
            {t('daily.badge')}
          </div>
          <h2 className="mt-2 font-display text-2xl text-white/95">
            <span aria-hidden="true" className="me-2">{game.emoji}</span>
            {gameText(t, game)}
          </h2>
          <p className="mt-1 text-[12.5px] leading-relaxed text-white/55">
            {t('daily.desc', { h: left.h, m: left.m })}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Link
              to={game.to}
              className="pad-btn inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-2.5 text-sm font-bold text-[#20160a]"
            >
              <Play className="h-4 w-4" fill="currentColor" />
              {t('daily.play')}
            </Link>
            <button
              type="button"
              onClick={async () => {
                const url = shareLink(game.key)
                const text = t('daily.shareText', { game: gameText(t, game) })
                try {
                  if (navigator.share) return void (await navigator.share({ text, url }))
                } catch {
                  return
                }
                try {
                  await navigator.clipboard.writeText(text + '\n' + url)
                  setCopied(true)
                  setTimeout(() => setCopied(false), 2200)
                } catch {
                  /* ignore */
                }
              }}
              className="pad-btn inline-flex items-center gap-1.5 rounded-2xl border border-white/15 bg-white/5 px-3 py-2.5 text-[12.5px] text-white/75"
            >
              <Share2 className="h-4 w-4" />
              {copied ? t('daily.copied') : t('daily.share')}
            </button>
            <span className="text-[11.5px] text-white/45">
              {myIndex >= 0 ? t('daily.you', { rank: myIndex + 1, n: board.length }) : t('daily.players', { n: board.length })}
            </span>
          </div>
        </div>
        <ol className="flex w-full flex-col gap-1.5 md:w-72">
          {board.length === 0 ? (
            <li className="rounded-2xl border border-dashed border-white/15 p-4 text-center text-[12px] text-white/45">{t('daily.empty')}</li>
          ) : (
            board.slice(0, 3).map((r, i) => (
              <li key={r.id || i} className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2 ${i === 0 ? 'border-amber-300/40 bg-amber-300/[0.07]' : 'border-white/10 bg-black/20'}`}>
                <span className="w-5 text-center font-display text-amber-200">{i === 0 ? <Trophy className="mx-auto h-4 w-4" /> : i + 1}</span>
                <Avatar user={{ displayName: r.name, avatarUrl: r.avatar }} role={r.account ? 'user' : 'guest'} size="sm" />
                <span className="min-w-0 flex-1 truncate text-[13px] text-white/90">{r.name || '—'}</span>
                <span className="font-display tabular-nums text-amber-200">{Number(r.score).toLocaleString('en')}</span>
              </li>
            ))
          )}
        </ol>
      </div>
    </section>
  )
}
