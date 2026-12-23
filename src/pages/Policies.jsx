import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, Scale, FileText, Flag, ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'

const TABS = [
  { id: 'privacy', icon: ShieldCheck, head: 'policies.privacy.head', items: ['p1', 'p2', 'p3', 'p4', 'p5'] },
  { id: 'content', icon: Scale, head: 'policies.content.head', items: ['p1', 'p2', 'p3', 'p4', 'p5'] },
  { id: 'terms', icon: FileText, head: 'policies.terms.head', items: ['p1', 'p2', 'p3', 'p4'] },
]

/** السياسات — الخصوصية، سياسة المحتوى، شروط الاستخدام، والإبلاغ. */
export default function Policies() {
  const { t } = useI18n()
  const [tab, setTab] = useState('privacy')
  usePageMeta({ title: t('policies.title'), description: t('policies.sub') })

  const active = TABS.find((x) => x.id === tab) || TABS[0]

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-3xl px-4 pt-[calc(env(safe-area-inset-top,0px)_+_1rem)] md:px-8 md:pt-8">
        <h1 className="font-display text-2xl text-white/95 md:text-3xl">{t('policies.title')}</h1>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/50">{t('policies.sub')}</p>

        <div className="mt-4 flex gap-1.5 overflow-x-auto no-scrollbar">
          {TABS.map(({ id, icon: Icon, head }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              aria-pressed={tab === id}
              className={`pad-btn inline-flex shrink-0 items-center gap-1.5 rounded-2xl border px-3 py-2 text-[12px] transition ${
                tab === id
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                  : 'border-white/10 bg-white/[0.03] text-white/55 hover:bg-white/[0.07]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t(head)}
            </button>
          ))}
        </div>

        <section className="panel mt-4 rounded-3xl p-5 md:p-6">
          <h2 className="font-display text-lg text-white/95">{t(active.head)}</h2>
          <ul className="mt-3 space-y-3">
            {active.items.map((k) => (
              <li
                key={k}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3 text-[12.5px] leading-relaxed text-white/60"
              >
                {t('policies.' + active.id + '.' + k)}
              </li>
            ))}
          </ul>
        </section>

        <section className="panel mt-4 rounded-3xl p-5 md:p-6">
          <div className="flex items-center gap-2">
            <Flag className="h-4 w-4 text-amber-300" />
            <h2 className="font-display text-lg text-white/95">{t('policies.report.head')}</h2>
          </div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-white/55">{t('policies.report.text')}</p>
          <Link
            to="/"
            className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-bold text-amber-200 hover:underline"
          >
            {t('detail.back')}
            <ArrowRight className="h-3 w-3 rtl:rotate-180" />
          </Link>
        </section>
      </div>
    </div>
  )
}
