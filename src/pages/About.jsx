import { Link } from 'react-router-dom'
import { ArrowRight, Code2, Gamepad2, Layers, Rocket, Sparkles, Trophy } from 'lucide-react'
import { useI18n, siteText } from '../i18n'
import { SITE_DEFAULTS, gameTitleIn } from '../site'
import LangSwitch from '../components/LangSwitch'
import Logo from '../components/Logo'
import { usePageMeta } from '../hooks/usePageMeta'

export default function About() {
  const { t, lang } = useI18n()
  usePageMeta({ title: t('about.title') })
  const text = siteText(t, SITE_DEFAULTS, lang)

  const roadmap = ['1', '2', '3'].map((n) => ({
    title: t('about.roadmap.' + n + '.t'),
    text: t('about.roadmap.' + n + '.d'),
  }))

  // الأسماء من كتالوج الخادم، والوصف من قاموس اللغات
  const games = [
    { key: 'moto', label: gameTitleIn('moto', lang), desc: t('about.games.moto') },
    { key: 'minecraft', label: gameTitleIn('minecraft', lang), desc: t('about.games.minecraft') },
    { key: 'kingcraft', label: gameTitleIn('kingcraft', lang), desc: t('about.games.kingcraft') },
    { key: 'farm', label: gameTitleIn('farm', lang), desc: t('about.games.farm') },
    { key: 'arena', label: gameTitleIn('arena', lang), desc: t('about.games.arena') },
    { key: 'star', label: gameTitleIn('star', lang), desc: t('about.games.star') },
  ]

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
        <header className="flex items-center gap-3 pb-4 pt-[calc(env(safe-area-inset-top,0px)_+_0.9rem)]">
          <Link
            to="/"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10"
            aria-label={t('settings.back')}
          >
            <ArrowRight className="h-4 w-4 ltr:rotate-180" />
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl gold-leaf">{t('about.title')}</h1>
            <p className="text-[11px] text-white/40">{text.name}</p>
          </div>
          <LangSwitch />
        </header>

        <section className="panel reveal relative overflow-hidden rounded-3xl p-6">
          <div className="absolute -start-10 -top-10 h-40 w-40 rounded-full bg-amber-400/10 blur-2xl" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
            <Logo size="xl" glow />
            <div>
              <div className="text-[10px] tracking-[0.3em] text-amber-300/60">{text.company}</div>
              <h2 className="font-display text-2xl text-white/95">{text.name}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-white/60">{t('about.intro')}</p>
            </div>
          </div>

          <div className="relative mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Trophy, label: t('about.dev'), value: text.developer },
              { icon: Layers, label: t('about.company'), value: text.company },
              { icon: Rocket, label: t('about.version'), value: t('about.versionValue') },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3">
                <div className="flex items-center gap-1.5 text-[10px] text-white/35">
                  <Icon className="h-3 w-3" />
                  {label}
                </div>
                <div className="mt-1 text-sm text-white/85">{value}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <div className="mb-3 flex items-center gap-2 text-amber-300">
            <Code2 className="h-4 w-4" />
            <h2 className="font-display text-lg text-white/95">{t('about.arch.title')}</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {roadmap.map((r, i) => (
              <div
                key={r.title}
                className="panel reveal rounded-2xl p-4"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="font-display text-base text-white/90">{r.title}</div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-white/55">{r.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="panel mt-5 rounded-3xl p-5">
          <div className="flex items-center gap-2 text-amber-300">
            <Gamepad2 className="h-4 w-4" />
            <h2 className="font-display text-lg text-white/95">{t('about.games.title')}</h2>
          </div>
          <ul className="mt-3 space-y-2 text-[13px] text-white/60">
            {games.map((g) => (
              <li key={g.key} className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-300">◆</span>
                <span>
                  <b className="text-white/85">{g.label}</b> — {g.desc}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5 rounded-3xl border border-amber-400/20 bg-gradient-to-br from-amber-400/10 via-transparent to-transparent p-5">
          <div className="flex items-center gap-2 text-amber-300">
            <Sparkles className="h-4 w-4" />
            <h3 className="font-display text-lg text-white/95">{t('about.next.title')}</h3>
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-white/60">{t('about.next.text')}</p>
        </section>

        <footer className="mt-8 flex flex-col items-center gap-1 border-t border-white/[0.08] py-6 text-center text-[11px] text-white/30">
          <div className="text-white/50">
            {text.company} · {t('sidebar.dev', { name: text.developer })}
          </div>
          <div>{t('about.footer', { year: new Date().getFullYear() })}</div>
        </footer>
      </div>
    </div>
  )
}
