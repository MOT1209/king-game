/**
 * القائمة الرئيسية لسباق الدراجات وشاشاتها: الرئيسية، الكراج، المهام، لوحة الصدارة، الإعدادات.
 * تُرسم فوق مشهد ثلاثي الأبعاد تدور فيه الدراجة (المشهد نفسه يُزاح جانباً لتظهر الدراجة).
 */
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Play, CalendarDays, Wrench, Target, Trophy, Settings2, Coins, Crown, Lock, Check,
  Gauge, ArrowUpFromLine, Zap, Swords, Volume2, Music, Smartphone, Hand, Sparkles, Flag, Medal,
} from 'lucide-react'
import { PAINTS, SUITS, CROWNS, UPGRADES, missionDef, todayKey } from '../../game/motoProfile'
import { useLeaderboard, currentIdentity, getPlayerName } from '../../hooks/useLeaderboard'
import { useI18n } from '../../i18n'
import { gameTitleIn } from '../../site'

const hex = (n) => '#' + Number(n).toString(16).padStart(6, '0')

function CoinPill({ coins, bump }) {
  return (
    <div className={`flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-black/50 px-3 py-1.5 text-[13px] font-bold text-amber-100 backdrop-blur transition-transform ${bump ? 'scale-110' : ''}`}>
      <Coins className="h-4 w-4 text-amber-300" />
      <span className="tabular-nums">{coins}</span>
    </div>
  )
}

function MenuButton({ icon: Icon, title, sub, onClick, badge, tone = 'glass', big = false, compact = false }) {
  const skin =
    tone === 'gold'
      ? 'moto-shimmer border-amber-200/70 bg-gradient-to-b from-amber-300 to-amber-500 text-[#20160a] shadow-[0_16px_40px_-14px_rgba(245,179,43,0.9)]'
      : tone === 'cyan'
        ? 'border-cyan-300/45 bg-gradient-to-b from-cyan-500/25 to-cyan-900/30 text-white'
        : 'border-white/12 bg-white/[0.06] text-white hover:bg-white/[0.11]'
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border px-4 text-start backdrop-blur-md transition active:scale-[0.98] ${big ? 'py-4 short:py-2' : compact ? 'py-3 short:flex-col short:gap-0.5 short:px-1 short:py-1.5 short:text-center' : 'py-3 short:py-1.5'} ${skin}`}
    >
      <span className={`grid shrink-0 place-items-center rounded-xl ${big ? 'h-12 w-12 short:h-9 short:w-9' : 'h-10 w-10 short:h-8 short:w-8'} ${tone === 'gold' ? 'bg-black/15' : 'bg-black/25'}`}>
        <Icon className={big ? 'h-6 w-6' : 'h-5 w-5'} strokeWidth={2.3} />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block font-display leading-tight ${big ? 'text-2xl short:text-xl' : compact ? 'text-[17px] short:text-[12.5px]' : 'text-[17px] short:text-[15px]'}`}>{title}</span>
        {sub && <span className={`mt-0.5 block truncate text-[12px] short:hidden ${tone === 'gold' ? 'text-[#3a2a08]/80' : 'text-white/60'}`}>{sub}</span>}
      </span>
      {badge ? (
        <span className="grid h-6 min-w-6 place-items-center rounded-full bg-rose-500 px-1.5 text-[12px] font-bold text-white shadow short:absolute short:end-1 short:top-1 short:h-5 short:min-w-5 short:text-[10px]">{badge}</span>
      ) : (
        <ArrowRight className={`h-4 w-4 opacity-50 transition group-hover:opacity-90 rtl:rotate-180 ${compact ? 'short:hidden' : ''}`} />
      )}
    </button>
  )
}

function Panel({ title, onBack, children, t, coins }) {
  return (
    <div className="moto-rise flex max-h-full w-full flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#06202a]/85 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <button type="button" onClick={onBack} aria-label={t('moto.menu.back')} className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-white/85 hover:bg-white/10">
          <ArrowRight className="h-4 w-4 ltr:rotate-180" />
        </button>
        <h2 className="flex-1 font-display text-xl text-white">{title}</h2>
        {coins != null && <CoinPill coins={coins} />}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-4">{children}</div>
    </div>
  )
}

// ── الكراج ───────────────────────────────────────────────
function Garage({ t, profile, onBuy, onEquip, onUpgrade, onBack }) {
  const [tab, setTab] = useState('paint')
  const tabs = [
    ['paint', t('moto.garage.paint')],
    ['suit', t('moto.garage.suit')],
    ['crown', t('moto.garage.crown')],
    ['up', t('moto.garage.upgrades')],
  ]
  const list = tab === 'paint' ? PAINTS : tab === 'suit' ? SUITS : CROWNS
  return (
    <Panel title={t('moto.garage.title')} onBack={onBack} t={t} coins={profile.coins}>
      <div className="mb-4 flex gap-1.5 overflow-x-auto no-scrollbar">
        {tabs.map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] transition ${tab === k ? 'bg-amber-400 font-bold text-[#20160a]' : 'bg-white/[0.06] text-white/70 hover:bg-white/10'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab !== 'up' ? (
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
          {list.map((item) => {
            const owned = profile.owned[tab].includes(item.id)
            const on = profile.equipped[tab] === item.id
            const afford = profile.coins >= item.price
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => (owned ? onEquip(tab, item.id) : onBuy(tab, item))}
                className={`relative flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 transition ${on ? 'border-amber-300 bg-amber-400/15' : 'border-white/10 bg-white/[0.04] hover:bg-white/[0.09]'}`}
              >
                <span
                  className="relative grid h-12 w-12 place-items-center rounded-full border-2 border-white/25 shadow-inner"
                  style={{ background: item.id === 'none' ? 'transparent' : `radial-gradient(circle at 35% 30%, #ffffff55, ${hex(item.color)} 55%)` }}
                >
                  {tab === 'crown' && <Crown className="h-6 w-6" style={{ color: item.id === 'none' ? '#ffffff55' : '#20160a' }} />}
                  {!owned && <Lock className="absolute -bottom-1 -end-1 h-5 w-5 rounded-full bg-black/80 p-1 text-white" />}
                </span>
                <span className="text-[11.5px] text-white/80">{t(`moto.item.${tab}.${item.id}`)}</span>
                <span className={`text-[11px] font-bold ${on ? 'text-amber-200' : owned ? 'text-white/50' : afford ? 'text-amber-300' : 'text-white/35'}`}>
                  {on ? t('moto.garage.equipped') : owned ? t('moto.garage.equip') : `🪙 ${item.price}`}
                </span>
              </button>
            )
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="rounded-xl border border-cyan-300/20 bg-cyan-400/[0.07] px-3 py-2 text-[12px] leading-relaxed text-cyan-100/85">{t('moto.garage.upNote')}</p>
          {UPGRADES.map((u) => {
            const lvl = profile.upgrades[u.id] || 0
            const max = lvl >= u.max
            const price = max ? 0 : u.prices[lvl]
            const Icon = u.id === 'engine' ? Gauge : u.id === 'suspension' ? ArrowUpFromLine : Zap
            return (
              <div key={u.id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-400/15 text-amber-200">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-bold text-white">{t('moto.up.' + u.id)}</div>
                  <div className="text-[11.5px] text-white/55">{t('moto.up.' + u.id + '.d')}</div>
                  <div className="mt-1.5 flex gap-1">
                    {Array.from({ length: u.max }, (_, i) => (
                      <span key={i} className={`h-1.5 w-8 rounded-full ${i < lvl ? 'bg-amber-300' : 'bg-white/15'}`} />
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={max || profile.coins < price}
                  onClick={() => onUpgrade(u.id)}
                  className="shrink-0 rounded-xl bg-amber-400 px-3 py-2 text-[12.5px] font-bold text-[#20160a] disabled:bg-white/10 disabled:text-white/40"
                >
                  {max ? t('moto.garage.max') : `🪙 ${price}`}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </Panel>
  )
}

// ── المهام ───────────────────────────────────────────────
function useCountdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(id)
  }, [])
  const end = new Date()
  end.setUTCHours(24, 0, 0, 0)
  const mins = Math.max(0, Math.round((end.getTime() - now) / 60000))
  return `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`
}

function Missions({ t, profile, onClaim, onBack }) {
  const left = useCountdown()
  return (
    <Panel title={t('moto.missions.title')} onBack={onBack} t={t} coins={profile.coins}>
      <p className="mb-3 text-[12.5px] text-white/60">{t('moto.missions.sub', { time: left })}</p>
      <div className="flex flex-col gap-3">
        {profile.missions.list.map((m) => {
          const def = missionDef(m.id)
          if (!def) return null
          const pct = Math.min(100, Math.round((m.progress / def.goal) * 100))
          return (
            <div key={m.id} className={`rounded-2xl border p-3.5 ${m.done && !m.claimed ? 'border-amber-300/60 bg-amber-400/10' : 'border-white/10 bg-white/[0.04]'}`}>
              <div className="flex items-start gap-3">
                <Target className={`mt-0.5 h-5 w-5 shrink-0 ${m.done ? 'text-amber-300' : 'text-cyan-300/80'}`} />
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-bold text-white">{t('moto.mission.' + m.id, { goal: def.goal })}</div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-amber-300 rtl:bg-gradient-to-l" style={{ width: pct + '%' }} />
                  </div>
                  <div className="mt-1 flex justify-between text-[11px] text-white/50 tabular-nums">
                    <span>{Math.floor(m.progress)} / {def.goal}</span>
                    <span>🪙 {def.reward}</span>
                  </div>
                </div>
              </div>
              {m.done && (
                <button
                  type="button"
                  disabled={m.claimed}
                  onClick={() => onClaim(m.id)}
                  className="mt-3 w-full rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 py-2 text-[13px] font-extrabold text-[#20160a] disabled:from-white/10 disabled:to-white/10 disabled:text-white/50"
                >
                  {m.claimed ? t('moto.missions.claimed') : t('moto.missions.claim', { n: def.reward })}
                </button>
              )}
            </div>
          )
        })}
      </div>
    </Panel>
  )
}

// ── لوحة الصدارة ─────────────────────────────────────────
function Board({ t, onBack, coins }) {
  const [tab, setTab] = useState('daily')
  const day = todayKey()
  const daily = useLeaderboard('moto-daily', 100, day)
  const all = useLeaderboard('moto', 100)
  const { rows, loading } = tab === 'daily' ? daily : all
  const me = currentIdentity().key
  const myName = getPlayerName()
  // أفضل نتيجة واحدة لكل لاعب
  const top = useMemo(() => {
    const seen = new Set()
    const out = []
    for (const r of rows) {
      const k = r.playerKey || 'n:' + r.name
      if (seen.has(k)) continue
      seen.add(k)
      out.push(r)
      if (out.length >= 20) break
    }
    return out
  }, [rows])
  return (
    <Panel title={t('moto.board.title')} onBack={onBack} t={t} coins={coins}>
      <div className="mb-3 grid grid-cols-2 gap-1.5 rounded-2xl bg-black/30 p-1">
        {[['daily', t('moto.board.daily')], ['all', t('moto.board.all')]].map(([k, label]) => (
          <button key={k} type="button" onClick={() => setTab(k)} className={`rounded-xl py-2 text-[13px] font-bold transition ${tab === k ? 'bg-amber-400 text-[#20160a]' : 'text-white/65'}`}>
            {label}
          </button>
        ))}
      </div>
      {loading && top.length === 0 ? (
        <p className="py-6 text-center text-[13px] text-white/50">…</p>
      ) : top.length === 0 ? (
        <p className="rounded-2xl border border-white/10 bg-black/20 p-4 text-center text-[13px] text-white/60">{t('moto.board.empty')}</p>
      ) : (
        <ol className="flex flex-col gap-1.5">
          {top.map((r, i) => {
            const mine = (r.playerKey && r.playerKey === me) || (!r.playerKey && r.name === myName)
            return (
              <li key={r.id} className={`flex items-center gap-3 rounded-xl px-3 py-2 ${mine ? 'bg-amber-400/15 ring-1 ring-amber-300/50' : i < 3 ? 'bg-white/[0.06]' : ''}`}>
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[13px] font-bold ${i === 0 ? 'bg-amber-400 text-[#20160a]' : i === 1 ? 'bg-white/85 text-[#20160a]' : i === 2 ? 'bg-amber-700 text-amber-50' : 'bg-white/10 text-white/70'}`}>
                  {i < 3 ? <Medal className="h-4 w-4" /> : i + 1}
                </span>
                <span className="min-w-0 flex-1 truncate text-[14px] text-white/90">
                  {r.name || '—'} {mine && <span className="text-[11px] text-amber-200">({t('moto.board.you')})</span>}
                </span>
                <span className="font-display text-lg text-amber-200 tabular-nums">{r.score}</span>
              </li>
            )
          })}
        </ol>
      )}
    </Panel>
  )
}

// ── الإعدادات ────────────────────────────────────────────
function Toggle({ on, onChange, label, desc, icon: Icon }) {
  return (
    <button type="button" onClick={() => onChange(!on)} className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-start hover:bg-white/[0.08]">
      <Icon className="h-5 w-5 shrink-0 text-cyan-300/90" />
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] text-white">{label}</span>
        {desc && <span className="block text-[11.5px] text-white/50">{desc}</span>}
      </span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? 'bg-amber-400' : 'bg-white/15'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'start-[22px]' : 'start-0.5'}`} />
      </span>
    </button>
  )
}

function Choice({ label, value, options, onChange }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
      <div className="mb-2 text-[14px] text-white">{label}</div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map(([v, l]) => (
          <button key={v} type="button" onClick={() => onChange(v)} className={`rounded-xl py-2 text-[12.5px] transition ${value === v ? 'bg-amber-400 font-bold text-[#20160a]' : 'bg-white/[0.06] text-white/70'}`}>
            {l}
          </button>
        ))}
      </div>
    </div>
  )
}

function SettingsScreen({ t, settings, onChange, onBack, touch, muted, onMute }) {
  const set = (k) => (v) => onChange({ ...settings, [k]: v })
  return (
    <Panel title={t('moto.settings.title')} onBack={onBack} t={t}>
      <div className="flex flex-col gap-2.5">
        <Toggle icon={Volume2} label={t('moto.settings.sound')} on={!muted} onChange={(v) => onMute(!v)} />
        <Toggle icon={Music} label={t('moto.settings.music')} on={settings.music !== false} onChange={set('music')} />
        <Toggle icon={Gauge} label={t('moto.settings.engine')} on={settings.engine} onChange={set('engine')} />
        <Toggle icon={Zap} label={t('moto.settings.autoGas')} desc={t('moto.settings.autoGasDesc')} on={settings.autoGas} onChange={set('autoGas')} />
        {touch && <Toggle icon={Smartphone} label={t('moto.settings.tilt')} desc={t('moto.settings.tiltDesc')} on={settings.tilt} onChange={set('tilt')} />}
        {touch && <Toggle icon={Hand} label={t('moto.settings.leftHand')} on={settings.leftHand} onChange={set('leftHand')} />}
        {touch && (
          <Choice
            label={t('moto.settings.padSize')}
            value={settings.padSize}
            onChange={set('padSize')}
            options={[['sm', t('moto.settings.sm')], ['md', t('moto.settings.md')], ['lg', t('moto.settings.lg')]]}
          />
        )}
        <Choice
          label={t('moto.settings.quality')}
          value={settings.quality}
          onChange={set('quality')}
          options={[['high', t('moto.settings.high')], ['low', t('moto.settings.low')]]}
        />
        <div className="rounded-2xl border border-white/10 bg-black/25 p-3 text-[12px] leading-relaxed text-white/65">
          <div className="mb-1 font-bold text-white/85">{t('moto.settings.controls')}</div>
          {touch ? t('moto.touchKeys') : t('moto.keys')}
          <div className="mt-1 text-amber-200/70">{t('moto.settings.tricks')}</div>
        </div>
      </div>
    </Panel>
  )
}

// ── الرئيسية ─────────────────────────────────────────────
const TIPS = 5

export default function MotoMenu({ t, profile, screen, setScreen, onPlay, onDaily, onBuy, onEquip, onUpgrade, onClaim, onSettings, touch, muted, onMute, challenge, best, coinBump }) {
  // الاسم من كتالوج الخادم باللغة الحالية (باقي النصوص تصل كـ t من الأعلى)
  const { lang } = useI18n()
  const motoTitle = gameTitleIn('moto', lang)
  const [tip, setTip] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTip((x) => (x + 1) % TIPS), 5200)
    return () => clearInterval(id)
  }, [])
  const claimable = profile.missions.list.filter((m) => m.done && !m.claimed).length

  if (screen === 'garage') return <Side><Garage t={t} profile={profile} onBuy={onBuy} onEquip={onEquip} onUpgrade={onUpgrade} onBack={() => setScreen('home')} /></Side>
  if (screen === 'missions') return <Side><Missions t={t} profile={profile} onClaim={onClaim} onBack={() => setScreen('home')} /></Side>
  if (screen === 'board') return <Side><Board t={t} coins={profile.coins} onBack={() => setScreen('home')} /></Side>
  if (screen === 'settings') return <Side><SettingsScreen t={t} settings={profile.settings} onChange={onSettings} onBack={() => setScreen('home')} touch={touch} muted={muted} onMute={onMute} /></Side>

  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex flex-col">
      {/* توهج متحرك خلف العنوان */}
      <div className="moto-aurora pointer-events-none absolute inset-0" />

      {/* الشريط العلوي */}
      <div className="pointer-events-auto relative flex items-center justify-between gap-2 p-3 pt-[calc(env(safe-area-inset-top,0px)+0.75rem)]">
        <Link to="/" aria-label={t('moto.back')} className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-black/45 text-white/85 backdrop-blur">
          <ArrowRight className="h-4 w-4 ltr:rotate-180" />
        </Link>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[12.5px] text-white/80 backdrop-blur sm:flex">
            <Trophy className="h-4 w-4 text-amber-300" />
            <span className="tabular-nums">{best}</span>
          </div>
          <CoinPill coins={profile.coins} bump={coinBump} />
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col justify-end gap-4 px-4 pb-[calc(env(safe-area-inset-bottom,0px)+1rem)] md:flex-row md:items-center md:justify-between md:px-10 short:pb-2">
        {/* العنوان والأزرار */}
        <div className="pointer-events-auto max-h-full w-full max-w-[400px] overflow-y-auto no-scrollbar md:order-none">
          <div className="moto-rise mb-4 short:mb-2">
            <div className="text-[11px] font-bold tracking-[0.4em] text-amber-300/80">KING MOTO</div>
            <h1 className="moto-title font-display text-[44px] leading-[1.05] md:text-[58px] short:text-[30px]">{motoTitle}</h1>
            <p className="mt-1 text-[13px] text-white/70 short:hidden">{t('moto.menu.tagline')}</p>
          </div>

          {challenge && (
            <div className="moto-rise mb-3 flex items-center gap-2 rounded-2xl border border-rose-300/40 bg-rose-500/15 px-3 py-2 text-[13px] text-rose-50 backdrop-blur">
              <Swords className="h-5 w-5 shrink-0 text-rose-200" />
              {t('moto.menu.challenge', { name: challenge.by || '?', score: challenge.score })}
            </div>
          )}

          <div className="flex flex-col gap-2.5 short:gap-1.5">
            <div className="moto-rise" style={{ animationDelay: '60ms' }}>
              <MenuButton big tone="gold" icon={Play} title={t('moto.menu.play')} sub={t('moto.menu.playSub')} onClick={onPlay} />
            </div>
            <div className="moto-rise" style={{ animationDelay: '120ms' }}>
              <MenuButton
                tone="cyan"
                icon={CalendarDays}
                title={t('moto.menu.daily')}
                sub={profile.daily.best ? t('moto.menu.dailyBest', { n: profile.daily.best }) : t('moto.menu.dailySub')}
                onClick={onDaily}
              />
            </div>
            <div className="moto-rise grid grid-cols-2 gap-2.5 short:grid-cols-4 short:gap-1.5" style={{ animationDelay: '180ms' }}>
              <MenuButton compact icon={Wrench} title={t('moto.menu.garage')} onClick={() => setScreen('garage')} />
              <MenuButton compact icon={Target} title={t('moto.menu.missions')} badge={claimable || null} onClick={() => setScreen('missions')} />
              <MenuButton compact icon={Trophy} title={t('moto.menu.board')} onClick={() => setScreen('board')} />
              <MenuButton compact icon={Settings2} title={t('moto.menu.settings')} onClick={() => setScreen('settings')} />
            </div>
          </div>
        </div>

        {/* نصيحة متبدّلة + إحصاءات صغيرة */}
        <div className="pointer-events-none hidden max-w-[300px] flex-col gap-2 self-end md:flex short:!hidden">
          <div className="flex gap-2 text-[12px] text-white/70">
            <span className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 backdrop-blur"><Flag className="h-3.5 w-3.5 text-cyan-300" />{profile.stats.bestDistance}m</span>
            <span className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 backdrop-blur"><Sparkles className="h-3.5 w-3.5 text-amber-300" />{profile.stats.runs}</span>
          </div>
          <div key={tip} className="moto-rise rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-[12.5px] leading-relaxed text-white/80 backdrop-blur">
            <span className="me-1 text-amber-300">💡</span>
            {t('moto.tip.' + (tip + 1))}
          </div>
        </div>
      </div>
    </div>
  )
}

/** حاوية الشاشات الفرعية: لوحة جانبية على الكمبيوتر، وورقة سفلية على الهاتف */
function Side({ children }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex items-end justify-center p-3 pt-[calc(env(safe-area-inset-top,0px)+0.75rem)] md:items-center md:justify-start md:p-8">
      <div className="pointer-events-auto flex h-[min(640px,100%)] w-full max-w-[460px]">{children}</div>
    </div>
  )
}
