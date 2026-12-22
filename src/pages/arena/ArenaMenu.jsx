/**
 * ساحة الملك — القائمة الرئيسية: اللعب، وتحدّي اليوم، والمخزن، والإعدادات.
 * الفارس في خلفية القائمة يلبس ما يختاره اللاعب من المخزن مباشرة.
 */
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Play, CalendarDays, Shield, Settings, ArrowRight, Coins, Trophy, Flag, Check, Lock } from 'lucide-react'
import { useLeaderboard, currentIdentity, getPlayerName } from '../../hooks/useLeaderboard'
import { COSMETICS, UPGRADES, upgradePrice, dailyRule, todayKey } from '../../game/arenaLogic'

const hexCss = (n) => '#' + n.toString(16).padStart(6, '0')

function CoinPill({ n }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-400/10 px-2.5 py-1 text-[12px] font-bold text-amber-100">
      <Coins className="h-3.5 w-3.5 text-amber-300" />
      <bdi>{n}</bdi>
    </span>
  )
}

function Panel({ title, onBack, coins, t, children }) {
  return (
    <div className="panel reveal flex max-h-[calc(100dvh-3rem)] w-full max-w-md flex-col rounded-3xl p-5">
      <div className="mb-4 flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label={t('arena.back')}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.12] bg-white/5 text-white/70 transition hover:bg-white/10"
        >
          <ArrowRight className="h-4 w-4 ltr:rotate-180" />
        </button>
        <h2 className="font-display text-xl text-white/95">{title}</h2>
        <span className="ms-auto">
          <CoinPill n={coins} />
        </span>
      </div>
      <div className="-mx-1 overflow-y-auto px-1">{children}</div>
    </div>
  )
}

export default function ArenaMenu({ t, title, profile, best, onStart, onSettings, onBuy, onUpgrade }) {
  const [view, setView] = useState('home')
  const [notice, setNotice] = useState('')
  const coins = profile.coins

  const buy = (kind, id) => setNotice(onBuy(kind, id) ? '' : t('arena.armory.noCoins'))
  const upgrade = (id) => setNotice(onUpgrade(id) ? '' : t('arena.armory.noCoins'))

  if (view === 'daily') {
    return <Daily t={t} profile={profile} onBack={() => setView('home')} onStart={() => onStart('daily')} />
  }

  if (view === 'armory') {
    return (
      <Panel title={t('arena.armory.title')} onBack={() => { setNotice(''); setView('home') }} coins={coins} t={t}>
        {notice && <p className="mb-3 rounded-xl border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-[12px] text-rose-100" role="status">{notice}</p>}
        {Object.keys(COSMETICS).map((kind) => (
          <section key={kind} className="mb-4">
            <h3 className="mb-2 text-[12px] font-bold text-white/70">{t('arena.armory.' + kind)}</h3>
            <div className="grid grid-cols-3 gap-2">
              {COSMETICS[kind].map((it) => {
                const owned = profile.owned[kind].includes(it.id)
                const on = profile.equipped[kind] === it.id
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => buy(kind, it.id)}
                    aria-pressed={on}
                    className={`flex flex-col items-center gap-1 rounded-2xl border p-2 text-[11px] transition ${on ? 'border-amber-300/70 bg-amber-400/15' : 'border-white/10 bg-black/25 hover:border-white/25'}`}
                  >
                    <span className="h-7 w-7 rounded-full border border-white/20" style={{ background: hexCss(it.color) }} aria-hidden="true" />
                    <span className="text-white/85">{t('arena.item.' + it.id)}</span>
                    <span className={`inline-flex items-center gap-0.5 ${on ? 'text-amber-200' : owned ? 'text-white/55' : coins >= it.price ? 'text-amber-200/90' : 'text-white/35'}`}>
                      {on ? <><Check className="h-3 w-3" />{t('arena.armory.equipped')}</> : owned ? t('arena.armory.equip') : <>{coins < it.price && <Lock className="h-3 w-3" />}<Coins className="h-3 w-3" /><bdi>{it.price}</bdi></>}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        ))}
        <section className="mb-2">
          <h3 className="mb-2 text-[12px] font-bold text-white/70">{t('arena.armory.upgrades')}</h3>
          <div className="flex flex-col gap-2">
            {UPGRADES.map((u) => {
              const lvl = profile.upgrades[u.id]
              const price = upgradePrice(profile, u.id)
              return (
                <div key={u.id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 p-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-bold text-white/90">{t('arena.up.' + u.id)}</div>
                    <div className="text-[11px] text-white/50">{t('arena.up.' + u.id + '.desc')}</div>
                    <div className="mt-1.5 flex gap-1" aria-label={`${lvl}/${u.max}`}>
                      {Array.from({ length: u.max }, (_, i) => (
                        <span key={i} className={`h-1.5 w-6 rounded-full ${i < lvl ? 'bg-amber-400' : 'bg-white/15'}`} />
                      ))}
                    </div>
                  </div>
                  {price === null ? (
                    <span className="text-[12px] font-bold text-amber-200/80">{t('arena.armory.max')}</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => upgrade(u.id)}
                      className={`pad-btn inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-2 text-[12px] font-bold ${coins >= price ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-[#20160a]' : 'border border-white/10 bg-white/5 text-white/40'}`}
                    >
                      <Coins className="h-3.5 w-3.5" />
                      <bdi>{price}</bdi>
                    </button>
                  )}
                </div>
              )
            })}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-white/45">{t('arena.armory.upNote')}</p>
          <p className="mt-1 text-[11px] leading-relaxed text-white/45">{t('arena.armory.earnNote')}</p>
        </section>
      </Panel>
    )
  }

  const rule = dailyRule()
  return (
    <div className="panel reveal w-full max-w-sm rounded-3xl p-6 text-center">
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-[11px] text-white/55">
          <Trophy className="h-3.5 w-3.5 text-amber-300/80" />
          <bdi>{best}</bdi>
          <span className="mx-1 text-white/25">·</span>
          <Flag className="h-3.5 w-3.5 text-cyan-300/80" />
          <bdi>{profile.stats.bestWave}</bdi>
        </span>
        <CoinPill n={coins} />
      </div>
      <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl border border-amber-300/30 bg-amber-400/10 text-3xl">⚔️</div>
      <h1 className="font-display text-2xl gold-leaf">{title}</h1>
      <p className="mt-2 text-[13px] leading-relaxed text-white/60">{t('arena.menu.desc')}</p>
      <button
        type="button"
        onClick={() => onStart('normal')}
        className="pad-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a] shadow-lg shadow-amber-900/40"
      >
        <Play className="h-4 w-4" fill="currentColor" />
        {t('arena.start')}
      </button>
      <button
        type="button"
        onClick={() => setView('daily')}
        className="mt-2 flex w-full items-center gap-3 rounded-2xl border border-cyan-300/25 bg-cyan-400/[0.07] px-4 py-3 text-start transition hover:bg-cyan-400/15"
      >
        <CalendarDays className="h-5 w-5 shrink-0 text-cyan-200" />
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] font-bold text-white/90">{t('arena.menu.daily')}</span>
          <span className="block truncate text-[11px] text-cyan-100/70">{t('arena.rule.' + rule)}</span>
        </span>
        {profile.daily.best > 0 && <span className="text-[11px] text-white/55"><bdi>{profile.daily.best}</bdi></span>}
      </button>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setView('armory')}
          className="flex items-center justify-center gap-2 rounded-2xl border border-white/[0.12] bg-white/5 py-2.5 text-[13px] text-white/75 transition hover:bg-white/10"
        >
          <Shield className="h-4 w-4 text-amber-300/80" />
          {t('arena.menu.armory')}
        </button>
        <button
          type="button"
          onClick={onSettings}
          className="flex items-center justify-center gap-2 rounded-2xl border border-white/[0.12] bg-white/5 py-2.5 text-[13px] text-white/75 transition hover:bg-white/10"
        >
          <Settings className="h-4 w-4" />
          {t('moto.settings.title')}
        </button>
      </div>
      <p className="mt-3 text-[10px] leading-relaxed text-white/35">{t('arena.keys')}</p>
      <Link to="/" className="mt-2 inline-block text-[11px] text-white/45 underline-offset-4 hover:text-white/70 hover:underline">
        {t('moto.back')}
      </Link>
    </div>
  )
}

function Daily({ t, profile, onBack, onStart }) {
  const day = todayKey()
  const rule = dailyRule(day)
  const { rows, loading } = useLeaderboard('arena-daily', 100, day)
  const me = currentIdentity().key
  const myName = getPlayerName()
  // أفضل نتيجة واحدة لكل لاعب، أول خمسة
  const top = useMemo(() => {
    const seen = new Set()
    const out = []
    for (const r of rows) {
      const k = r.playerKey || 'n:' + r.name
      if (seen.has(k)) continue
      seen.add(k)
      out.push(r)
      if (out.length >= 5) break
    }
    return out
  }, [rows])

  return (
    <Panel title={t('arena.daily.title')} onBack={onBack} coins={profile.coins} t={t}>
      <p className="text-[12px] leading-relaxed text-white/60">{t('arena.daily.desc')}</p>
      <div className="mt-3 rounded-2xl border border-cyan-300/30 bg-cyan-400/[0.08] p-4">
        <div className="text-[10px] tracking-widest text-cyan-200/70">{t('arena.daily.today')}</div>
        <div className="mt-1 font-display text-lg text-white/95">{t('arena.rule.' + rule)}</div>
        <div className="mt-0.5 text-[12px] text-cyan-50/80">{t('arena.rule.' + rule + '.desc')}</div>
      </div>
      {profile.daily.best > 0 && (
        <p className="mt-3 text-[12px] text-amber-100/85">{t('arena.daily.myBest', { n: profile.daily.best })}</p>
      )}
      <button
        type="button"
        onClick={onStart}
        className="pad-btn mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-cyan-300 to-cyan-500 py-3.5 text-sm font-extrabold text-[#04141a]"
      >
        <Play className="h-4 w-4" fill="currentColor" />
        {t('arena.daily.play')}
      </button>
      <h3 className="mb-2 mt-5 text-[12px] font-bold text-white/70">{t('arena.daily.top')}</h3>
      {loading && top.length === 0 ? (
        <p className="py-3 text-center text-[12px] text-white/45">…</p>
      ) : top.length === 0 ? (
        <p className="rounded-2xl border border-white/10 bg-black/20 p-3 text-center text-[12px] text-white/55">{t('arena.daily.empty')}</p>
      ) : (
        <ol className="flex flex-col gap-1.5">
          {top.map((r, i) => {
            const mine = (r.playerKey && r.playerKey === me) || (!r.playerKey && r.name === myName)
            return (
              <li key={r.id || i} className={`flex items-center gap-3 rounded-xl px-3 py-2 ${mine ? 'bg-amber-400/15 ring-1 ring-amber-300/50' : 'bg-white/[0.04]'}`}>
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-bold ${i === 0 ? 'bg-amber-400 text-[#20160a]' : 'bg-white/10 text-white/70'}`}>{i + 1}</span>
                <bdi className="min-w-0 flex-1 truncate text-[13px] text-white/85">{r.name}</bdi>
                <span className="font-display text-[14px] text-amber-100"><bdi>{r.score}</bdi></span>
              </li>
            )
          })}
        </ol>
      )}
      <p className="mt-3 text-[10.5px] text-white/40">{t('arena.daily.resets')}</p>
    </Panel>
  )
}
