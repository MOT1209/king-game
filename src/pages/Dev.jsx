import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Code2,
  Copy,
  Plug,
  Check,
  Upload,
  Link2,
  FileCode2,
  LogIn,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  XCircle,
  Clock3,
  Gamepad2,
  Rocket,
  AlertTriangle,
  ExternalLink,
  SquarePen,
} from 'lucide-react'
import { db } from '../lib/db'
import { storage } from '../lib/storage'
import { useLiveShared } from '../lib/useLive'
import { KING_SDK_SNIPPET, SDK_SCRIPT_TAG, EXAMPLE_GAME_URL, ENGINES, ENGINE_MAP, injectSdk, withSandboxShims, STUDIO_GROUP } from '../kingSdk'
import { useI18n } from '../i18n'
import { CONNECT } from '../i18n/connect'
import { reviewText } from '../../shared/reviewReasons.js'
import { SDK_GUIDE } from '../../shared/sdkGuide.js'
import { setReturnTo } from '../lib/returnTo'
import CrownMark from '../components/CrownMark'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLeaderboard } from '../hooks/useLeaderboard'
import { useAccount } from '../hooks/useAccount'

const MAX_HTML = 4 * 1024 * 1024
const DRAFT_KEY = 'king:devDraft'

// الإطار المعزول نفسه المستخدم في صفحة اللعب: بلا allow-same-origin
// فلا تصل اللعبة المعروضة إلى بيانات المنصة أثناء المعاينة.
const SANDBOX =
  'allow-scripts allow-pointer-lock allow-popups allow-modals allow-forms allow-downloads allow-orientation-lock'

const STATUS_META = {
  draft: { key: 'dev.wiz.step1', cls: 'border-white/20 bg-white/5 text-white/60', Icon: Clock3 },
  pending: { key: 'dev.status.pending', cls: 'border-amber-400/40 bg-amber-400/10 text-amber-200', Icon: Clock3 },
  needs_changes: {
    key: 'dev.status.needs_changes',
    cls: 'border-orange-400/40 bg-orange-400/10 text-orange-200',
    Icon: AlertTriangle,
  },
  approved: { key: 'dev.status.approved', cls: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200', Icon: CheckCircle2 },
  rejected: { key: 'dev.status.rejected', cls: 'border-rose-400/40 bg-rose-400/10 text-rose-200', Icon: XCircle },
}


function slugify(s) {
  const base = String(s || 'game')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
  return base.slice(0, 40) || 'game'
}

function readDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return parsed
  } catch {
    return null
  }
}

export default function Dev({ embedded = false }) {
  const { t, lang } = useI18n()
  const C = CONNECT[lang] || CONNECT.en
  usePageMeta({
    title: t('dev.header.title'),
    description: t('guide.sub'),
  })

  const navigate = useNavigate()
  const account = useAccount()
  const me = account.user
  const isOwner = account.isOwner
  // رابط تبويب «المطورون» في الإدارة يظهر لمن يستطيع فتحه
  const canOpenStudio = isOwner || account.can('studio.manage')
  const [copied, setCopied] = useState('')

  const [form, setForm] = useState({
    name: '',
    desc: '',
    engine: 'html5',
    tag: '',
    mode: 'file',
    playUrl: '',
    sdkOk: false,
  })
  const [step, setStep] = useState(1)
  const [rights, setRights] = useState(false)
  const [html, setHtml] = useState('')
  const [injected, setInjected] = useState(false)
  const [fileName, setFileName] = useState('')
  const [coverUrl, setCoverUrl] = useState('')
  const [coverBusy, setCoverBusy] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  // اللعبة التي يحدّثها المطوّر: { id, name, htmlUrl } — وإلا فالإرسال لعبة جديدة
  const [editing, setEditing] = useState(null)


  const formTop = useRef(null)
  const htmlInput = useRef(null)
  const coverInput = useRef(null)
  const draftReady = useRef(false)

  const { data: rows, refetch: refetchRows } = useLiveShared('community', { order: '-createdAt' })
  const { data: libRows, refetch: refetchLib } = useLiveShared('library')
  // الإرسال والقرارات لا تصل دائماً كحدث مباشر لصاحبها؛ نعيد القراءة بعد كل كتابة
  const reload = () => {
    refetchRows()
    refetchLib()
  }
  const mine = useMemo(() => (rows || []).filter((r) => r && r.id), [rows])
  const queue = useMemo(
    () => (canOpenStudio ? mine.filter((r) => r.status === 'pending' || r.status === 'needs_changes') : []),
    [mine, canOpenStudio],
  )
  const playsBySource = useMemo(() => {
    const map = {}
    for (const r of libRows || []) {
      if (r && r.sourceId) map[r.sourceId] = Number(r.plays) || 0
    }
    return map
  }, [libRows])

  /* أفضل نتيجة لكل لعبة — من لوحة الصدارة المشتركة (مفتاح g:lib-<id>) */
  const { rows: boardRows } = useLeaderboard(null, 500)
  const bestByGame = useMemo(() => {
    const map = {}
    for (const r of boardRows || []) {
      if (!r || !r.game) continue
      const n = Number(r.score) || 0
      if (!map[r.game] || n > map[r.game]) map[r.game] = n
    }
    return map
  }, [boardRows])

  /* استعادة المسودة: بيانات النموذج فقط (محتوى الملف كبير جداً للتخزين المحلي) */
  useEffect(() => {
    if (draftReady.current) return
    draftReady.current = true
    const d = readDraft()
    if (!d) return
    if (d.form && typeof d.form === 'object') {
      setForm((f) => ({ ...f, ...d.form }))
    }
    if (typeof d.rights === 'boolean') setRights(d.rights)
    if (typeof d.coverUrl === 'string') setCoverUrl(d.coverUrl)
    if (typeof d.fileName === 'string') setFileName(d.fileName)
    if (d.editing && typeof d.editing.id === 'string') setEditing(d.editing)
    if (typeof d.step === 'number' && d.step >= 1 && d.step <= 3) setStep(d.step)
  }, [])

  /* حفظ المسودة بعد أي تعديل */
  useEffect(() => {
    if (!draftReady.current) return
    try {
      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ form, rights, coverUrl, fileName, step, editing, at: new Date().toISOString() }),
      )
    } catch {
      /* التخزين ممتلئ أو معطّل — لا نوقف المستخدم */
    }
  }, [form, rights, coverUrl, fileName, step, editing])

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  function clearDraft() {
    try {
      localStorage.removeItem(DRAFT_KEY)
    } catch {
      /* ignore */
    }
    setForm({ name: '', desc: '', engine: 'html5', tag: '', mode: 'file', playUrl: '', sdkOk: false })
    setEditing(null)
    setHtml('')
    setFileName('')
    setInjected(false)
    setCoverUrl('')
    setRights(false)
    setStep(1)
  }

  function engineName(id) {
    if (id === 'other') return t('dev.engine.other')
    return (ENGINE_MAP[id] && ENGINE_MAP[id].label) || id
  }

  function engineNote(id) {
    const key = 'dev.engine.' + id + '.note'
    const text = t(key)
    if (text !== key) return text
    return (ENGINE_MAP[id] && ENGINE_MAP[id].note) || ''
  }

  function pickEngine(id) {
    const meta = ENGINE_MAP[id]
    setForm((f) => ({ ...f, engine: id, mode: meta && meta.mode === 'url' ? 'url' : f.mode }))
  }

  async function copySdk(text = KING_SDK_SNIPPET, which = 'sdk') {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(which)
      setTimeout(() => setCopied(''), 2000)
    } catch {
      setError(t('dev.sdk.copyFail'))
    }
  }

  async function onHtmlFile(file) {
    setError('')
    if (!file) return
    if (!/\.html?$/i.test(file.name)) return setError(t('dev.err.file'))
    if (file.size > MAX_HTML) return setError(t('dev.err.fileSize'))
    try {
      const text = await file.text()
      const res = injectSdk(text)
      if (new Blob([res.html]).size > MAX_HTML) return setError(t('dev.err.fileSize'))
      setHtml(res.html)
      setInjected(res.injected)
      setFileName(file.name)
    } catch {
      setError(t('dev.err.read'))
    }
  }

  async function onCoverFile(file) {
    if (!file) return
    if (!/^image\//.test(file.type)) return setError(t('dev.err.cover'))
    if (file.size > 2 * 1024 * 1024) return setError(t('dev.err.cover'))
    setCoverBusy(true)
    try {
      const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().slice(0, 5)
      const { url } = await storage.upload(file, `cover-${Date.now()}.${ext}`)
      setCoverUrl(url)
    } catch {
      setError(t('dev.err.cover'))
    } finally {
      setCoverBusy(false)
    }
  }

  // تحديث بلا ملف جديد يُبقي ملف اللعبة الحالي
  const keepsFile = !!(editing && editing.htmlUrl && form.mode === 'file' && !html)

  /* تحقق كل خطوة على حدة — رسالة دقيقة بدل «املأ الحقول» */
  function validate(target) {
    if (target >= 1) {
      if (form.name.trim().length < 3) return t('dev.err.name')
      if (form.desc.trim().length < 10) return t('dev.err.desc')
    }
    if (target >= 2) {
      if (form.mode === 'file' && !html && !keepsFile) return t('dev.err.noFile')
      if (form.mode === 'url') {
        const url = form.playUrl.trim()
        if (!/^https:\/\/.+\..+/i.test(url)) return t('dev.err.url')
        if (!form.sdkOk) return t('dev.err.sdk')
      }
    }
    if (target >= 3 && !rights) return t('dev.wiz.needRights')
    return ''
  }

  function nextStep() {
    const msg = validate(step)
    if (msg) {
      setError(msg)
      return
    }
    setError('')
    setStep((s) => Math.min(3, s + 1))
  }

  /* رسالة قرار الوكيل بعد الإرسال: نُشرت، أو تحتاج تعديلًا، أو تنتظر شخصًا */
  function showDecision(row, waiting) {
    if (row?.status === 'approved') setDone(t('dev.agent.published'))
    else if (row?.status === 'needs_changes') setError(t('dev.agent.fix', { why: reviewText(row, lang) }))
    else setDone(t(waiting))
  }

  async function submit() {
    setError('')
    setDone('')
    if (!me) {
      setReturnTo('/dev')
      navigate('/login')
      return
    }
    const msg = validate(3)
    if (msg) return setError(msg)

    setBusy(true)
    try {
      let htmlUrl = ''
      if (form.mode === 'file' && !keepsFile) {
        const blob = new Blob([html], { type: 'text/html' })
        const { url } = await storage.upload(blob, `${slugify(form.name)}-${Date.now()}.html`)
        htmlUrl = url
      }

      const data = {
        name: form.name.trim(),
        desc: form.desc.trim(),
        engine: form.engine,
        tag: form.tag.trim().slice(0, 16) || t('home.community.tagFallback'),
        cover: coverUrl,
        status: 'pending',
        submittedAt: new Date().toISOString(),
      }
      if (!keepsFile) {
        data.playUrl = form.mode === 'url' ? form.playUrl.trim() : ''
        data.htmlUrl = htmlUrl
        data.sdk = form.mode === 'file' ? (injected ? 'auto' : 'manual') : 'declared'
      }
      let row
      if (editing) {
        row = await db.updateShared('community', editing.id, { ...data, reviewNote: '' })
      } else {
        row = await db.insertShared(
          'community',
          { ...data, author: (me.displayName || me.email || 'dev').slice(0, 40), authorId: me.id },
          undefined,
          { groupId: STUDIO_GROUP, visibleTo: 'creator-and-admin' },
        )
      }

      reload()
      showDecision(row, editing ? 'dev.upd.done' : 'dev.ok.submitted')
      setEditing(null)
      setForm({ name: '', desc: '', engine: form.engine, tag: '', mode: form.mode, playUrl: '', sdkOk: false })
      setHtml('')
      setFileName('')
      setInjected(false)
      setCoverUrl('')
      setRights(false)
      setStep(1)
      setShowPreview(false)
      try {
        localStorage.removeItem(DRAFT_KEY)
      } catch {
        /* ignore */
      }
    } catch {
      setError(t('dev.err.submit'))
    } finally {
      setBusy(false)
    }
  }

  async function resubmit(sub) {
    setError('')
    setDone('')
    try {
      const row = await db.updateShared('community', sub.id, {
        status: 'pending',
        reviewNote: '',
        submittedAt: new Date().toISOString(),
      })
      reload()
      showDecision(row, 'dev.mine.resubmitted')
      formTop.current?.scrollIntoView({ block: 'start' })
    } catch {
      setError(t('dev.err.status'))
    }
  }

  function startUpdate(sub) {
    setEditing({ id: sub.id, name: sub.name || '', htmlUrl: sub.htmlUrl || '' })
    setForm({
      name: sub.name || '',
      desc: sub.desc || '',
      engine: sub.engine || 'html5',
      tag: sub.tag || '',
      mode: sub.htmlUrl ? 'file' : 'url',
      playUrl: sub.playUrl || '',
      sdkOk: true,
    })
    setCoverUrl(sub.cover || '')
    setHtml('')
    setFileName('')
    setInjected(false)
    setRights(false)
    setStep(1)
    setError('')
    setDone('')
    formTop.current?.scrollIntoView({ block: 'start' })
  }

  const inputCls =
    'w-full rounded-xl border border-white/[0.12] bg-black/35 px-3.5 py-3 text-sm text-white/90 outline-none transition placeholder:text-white/25 focus:border-amber-400/60 focus:ring-2 focus:ring-amber-400/15'

  const previewDoc = useMemo(() => (html ? withSandboxShims(html) : ''), [html])
  const previewUrl = /^https:\/\/.+\..+/i.test(form.playUrl.trim()) ? form.playUrl.trim() : ''
  const canPreview = form.mode === 'file' ? !!previewDoc : !!previewUrl

  const stepLabels = [t('dev.wiz.step1'), t('dev.wiz.step2'), t('dev.wiz.step3')]

  const body = (
    <div className="mx-auto w-full max-w-5xl">
      {!embedded && (
        <header className="flex items-center gap-3 pb-4 pt-[calc(env(safe-area-inset-top,0px)_+_0.9rem)]">
          <Link
            to="/"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10"
            aria-label={t('settings.back')}
          >
            <ArrowRight className="h-4 w-4 ltr:rotate-180" />
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl gold-leaf">{t('dev.header.title')}</h1>
            <p className="text-[11px] text-white/40">{t('dev.header.sub')}</p>
          </div>
          <Link
            to="/guide"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-[11px] text-white/70 transition hover:bg-white/10"
          >
            <BookOpen className="h-3.5 w-3.5" />
            {t('dev.guide')}
          </Link>
        </header>
      )}

      {/* الربط بالذكاء الاصطناعي */}
      <section className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-3xl border border-amber-400/30 bg-amber-400/[0.07] p-5">
        <Plug className="h-6 w-6 shrink-0 text-amber-300" aria-hidden="true" />
        <div className="min-w-[14rem] flex-1">
          <h2 className="font-display text-lg text-white/95">{C.cardTitle}</h2>
          <p className="mt-1 text-[13px] leading-relaxed text-white/65">{C.cardText}</p>
        </div>
        <Link to="/connect" className="pad-btn inline-flex min-h-[44px] items-center rounded-2xl bg-amber-400 px-5 text-[13.5px] font-extrabold text-[#20160a]">
          {C.cardButton}
        </Link>
      </section>

      {/* شريط الخطوات */}
      <div className="panel rounded-2xl p-2">
        <ol className="flex items-stretch gap-1">
          {stepLabels.map((label, i) => {
            const n = i + 1
            const active = step === n
            const passed = step > n
            return (
              <li key={label} className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => (n < step || !validate(step) ? setStep(n) : null)}
                  className={`flex w-full items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-[11px] transition ${
                    active
                      ? 'bg-amber-400/15 text-amber-200 shadow-[inset_0_0_0_1px_rgba(232,181,75,0.3)]'
                      : passed
                        ? 'text-emerald-300/80 hover:bg-white/5'
                        : 'text-white/35 hover:bg-white/5'
                  }`}
                >
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                      passed ? 'bg-emerald-400/20 text-emerald-200' : active ? 'bg-amber-400 text-[#20160a]' : 'bg-white/10'
                    }`}
                  >
                    {passed ? <Check className="h-3 w-3" /> : n}
                  </span>
                  <span className="truncate">{label}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <div ref={formTop} className="panel mt-4 scroll-mt-4 rounded-3xl p-5">
        {editing && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-cyan-300/30 bg-cyan-300/[0.07] px-4 py-3">
            <p className="min-w-0 flex-1 text-[13px] leading-relaxed text-cyan-50">
              <b>{t('dev.upd.title', { n: editing.name })}</b>
              {editing.htmlUrl && form.mode === 'file' && <span className="block text-[12px] text-white/60">{t('dev.upd.keep')}</span>}
            </p>
            <button type="button" onClick={clearDraft} className="pad-btn min-h-[40px] rounded-xl border border-white/15 bg-white/5 px-3 text-[12px] text-white/75">
              {t('dev.upd.cancel')}
            </button>
          </div>
        )}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg text-white/95">{stepLabels[step - 1]}</h2>
          <span className="text-[10.5px] text-white/35">{t('dev.wiz.of', { n: step })}</span>
        </div>

        {/* ——— الخطوة ١: معلومات اللعبة ——— */}
        {step === 1 && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[12px] text-white/60">{t('dev.form.name')}</label>
                <input
                  className={inputCls}
                  value={form.name}
                  maxLength={40}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder={t('dev.form.namePh')}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] text-white/60">{t('dev.form.desc')}</label>
                <textarea
                  className={`${inputCls} min-h-[96px] resize-none leading-relaxed`}
                  value={form.desc}
                  maxLength={200}
                  onChange={(e) => set('desc', e.target.value)}
                  placeholder={t('dev.form.descPh')}
                />
                <p className="mt-1 text-[10px] text-white/30">{t('settings.chars', { n: form.desc.length })}</p>
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] text-white/60">{t('dev.form.tag')}</label>
                <input
                  className={inputCls}
                  value={form.tag}
                  maxLength={16}
                  onChange={(e) => set('tag', e.target.value)}
                  placeholder={t('dev.form.tagPh')}
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-[12px] text-white/60">{t('dev.form.engine')}</label>
              <div className="flex flex-wrap gap-2">
                {ENGINES.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => pickEngine(e.id)}
                    className={`pad-btn rounded-xl border px-3 py-2 text-[12px] transition ${
                      form.engine === e.id
                        ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                        : 'border-white/10 bg-black/25 text-white/55 hover:bg-white/5'
                    }`}
                  >
                    <span className="me-1">{e.emoji}</span>
                    {engineName(e.id)}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[10.5px] leading-relaxed text-white/35">{engineNote(form.engine)}</p>
            </div>
          </div>
        )}

        {/* ——— الخطوة ٢: التسليم ——— */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[12px] text-white/60">{t('dev.form.mode')}</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => set('mode', 'file')}
                  className={`pad-btn flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-[12px] transition ${
                    form.mode === 'file'
                      ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                      : 'border-white/10 bg-black/25 text-white/55'
                  }`}
                >
                  <FileCode2 className="h-3.5 w-3.5" />
                  {t('dev.form.modeFile')}
                </button>
                <button
                  type="button"
                  onClick={() => set('mode', 'url')}
                  className={`pad-btn flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-[12px] transition ${
                    form.mode === 'url'
                      ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                      : 'border-white/10 bg-black/25 text-white/55'
                  }`}
                >
                  <Link2 className="h-3.5 w-3.5" />
                  {t('dev.form.modeUrl')}
                </button>
              </div>
            </div>

            {form.mode === 'file' ? (
              <div>
                <input
                  ref={htmlInput}
                  type="file"
                  accept=".html,.htm,text/html"
                  className="hidden"
                  onChange={(e) => onHtmlFile(e.target.files && e.target.files[0])}
                />
                <button
                  type="button"
                  onClick={() => htmlInput.current && htmlInput.current.click()}
                  className="pad-btn flex w-full flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-white/20 bg-black/25 px-4 py-7 text-center transition hover:border-amber-400/50"
                >
                  <Upload className="h-5 w-5 text-amber-300" />
                  <span className="text-[12px] text-white/70">{fileName || t('dev.form.chooseFile')}</span>
                  <span className="text-[10px] text-white/35">{t('dev.form.fileHint')}</span>
                </button>
                {html && (
                  <div className="mt-2 flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-[11px] text-emerald-200">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {injected ? t('dev.form.sdkAuto') : t('dev.form.sdkManual')}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <input
                  className={inputCls}
                  dir="ltr"
                  value={form.playUrl}
                  onChange={(e) => set('playUrl', e.target.value)}
                  placeholder={t('dev.form.urlPh')}
                />
                <label className="flex cursor-pointer items-start gap-2 rounded-xl border border-white/10 bg-black/25 p-3">
                  <input
                    type="checkbox"
                    checked={form.sdkOk}
                    onChange={(e) => set('sdkOk', e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-amber-400"
                  />
                  <span className="text-[11px] leading-relaxed text-white/55">{t('dev.form.sdkCheck')}</span>
                </label>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-[12px] text-white/60">{t('dev.form.cover')}</label>
              <div className="flex items-center gap-3">
                <div className="grid h-16 w-24 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/10 bg-black/40">
                  {coverUrl ? (
                    <img src={coverUrl} alt="" className="h-full w-full object-cover" />
                  ) : coverBusy ? (
                    <Loader2 className="h-4 w-4 animate-spin text-white/50" />
                  ) : (
                    <CrownMark box="h-12 w-12 rounded-xl" icon="h-6 w-6" />
                  )}
                </div>
                <input
                  ref={coverInput}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onCoverFile(e.target.files && e.target.files[0])}
                />
                <button
                  type="button"
                  onClick={() => coverInput.current && coverInput.current.click()}
                  className="pad-btn rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-[12px] text-white/70"
                >
                  {coverUrl ? t('dev.form.coverChange') : t('dev.form.coverUpload')}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ——— الخطوة ٣: المراجعة والإرسال ——— */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3">
              <div className="text-[10px] tracking-widest text-white/35">{t('dev.wiz.summary')}</div>
              <div className="mt-1.5 font-display text-lg text-white/90">{form.name || '—'}</div>
              <p className="mt-1 text-[12px] leading-relaxed text-white/50">{form.desc || '—'}</p>
              <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-white/40">
                <span className="rounded-full border border-white/10 bg-black/25 px-2 py-0.5">
                  {engineName(form.engine)}
                </span>
                <span className="rounded-full border border-white/10 bg-black/25 px-2 py-0.5">
                  {form.mode === 'file' ? t('dev.form.modeFile') : t('dev.form.modeUrl')}
                </span>
                {form.tag && (
                  <span className="rounded-full border border-white/10 bg-black/25 px-2 py-0.5">{form.tag}</span>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03]">
              <button
                type="button"
                onClick={() => setShowPreview((v) => !v)}
                className="pad-btn flex w-full items-center justify-between gap-2 px-3 py-2.5 text-[12px] text-white/70"
              >
                <span className="flex items-center gap-1.5">
                  <Gamepad2 className="h-3.5 w-3.5 text-amber-300" />
                  {t('dev.wiz.preview')}
                </span>
                <span className="text-[10px] text-white/35">{showPreview ? '−' : '+'}</span>
              </button>
              {showPreview && (
                <div className="border-t border-white/[0.08] p-3">
                  <p className="mb-2 text-[10.5px] leading-relaxed text-white/35">{t('dev.wiz.previewHint')}</p>
                  {canPreview ? (
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                      <iframe
                        title="preview"
                        src={form.mode === 'file' ? undefined : previewUrl}
                        srcDoc={form.mode === 'file' ? previewDoc : undefined}
                        sandbox={SANDBOX}
                        allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope"
                        referrerPolicy="no-referrer"
                        className="h-64 w-full border-0 bg-black sm:h-80"
                      />
                    </div>
                  ) : (
                    <p className="text-[11px] text-white/40">{t('dev.wiz.previewNone')}</p>
                  )}
                </div>
              )}
            </div>

            <label className="flex cursor-pointer items-start gap-2 rounded-2xl border border-white/10 bg-black/25 p-3">
              <input
                type="checkbox"
                checked={rights}
                onChange={(e) => setRights(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-amber-400"
              />
              <span className="text-[11.5px] leading-relaxed text-white/60">{t('dev.wiz.rights')}</span>
            </label>
          </div>
        )}

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-[12px] text-rose-200">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {done && (
          <div className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-[12px] text-emerald-200">
            {done}
          </div>
        )}

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          {step > 1 && (
            <button
              type="button"
              onClick={() => {
                setError('')
                setStep((s) => Math.max(1, s - 1))
              }}
              className="pad-btn order-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white/70 sm:order-1"
            >
              {t('dev.wiz.back')}
            </button>
          )}
          {step < 3 ? (
            <button
              type="button"
              onClick={nextStep}
              className="pad-btn order-1 flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a] shadow-lg shadow-amber-900/30 sm:order-2"
            >
              {t('dev.wiz.next')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={busy}
              className="pad-btn order-1 flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3.5 text-sm font-extrabold text-[#20160a] shadow-lg shadow-amber-900/30 disabled:opacity-60 sm:order-2"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Rocket className="h-4 w-4" />}
              {busy ? t('dev.form.submitting') : t('dev.form.submit')}
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-white/30">
          <span>{t('dev.wiz.draft')}</span>
          <button type="button" onClick={clearDraft} className="rounded-lg px-2 py-1 text-white/45 hover:bg-white/5">
            {t('dev.wiz.clearDraft')}
          </button>
        </div>

        {!me && (
          <button
            onClick={() => { setReturnTo('/dev'); navigate('/login') }}
            className="pad-btn mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-white/5 px-3 py-2.5 text-[12px] text-white/75"
          >
            <LogIn className="h-3.5 w-3.5" />
            {t('dev.form.signin')}
          </button>
        )}
      </div>

      {/* SDK */}
      <section className="panel mt-5 overflow-hidden rounded-3xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-amber-300" />
            <h2 className="font-display text-lg text-white/95">{t('dev.sdk.title')}</h2>
          </div>
          <button
            onClick={() => copySdk(SDK_SCRIPT_TAG)}
            className="pad-btn inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-[12px] font-bold text-amber-200"
          >
            {copied === 'sdk' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied === 'sdk' ? t('dev.sdk.copied') : t('dev.sdk.copyLine')}
          </button>
        </div>
        <div className="px-5 py-4">
          <p className="text-[12px] leading-relaxed text-white/60">{t('dev.sdk.oneLine')}</p>
          <pre className="no-scrollbar mt-2 overflow-auto rounded-2xl border border-amber-400/25 bg-black/60 p-3 text-[11.5px] text-amber-100" dir="ltr">
            <code>{SDK_SCRIPT_TAG}</code>
          </pre>
          <p className="mt-2 text-[11px] leading-relaxed text-white/40">{t('dev.sdk.saveNote')}</p>
          <a
            href={EXAMPLE_GAME_URL}
            download="king-sdk-example.html"
            className="pad-btn mt-3 inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-[12px] font-bold text-white/80 hover:bg-white/10"
          >
            <Rocket className="h-3.5 w-3.5 text-amber-300" />
            {t('dev.sdk.example')}
          </a>
          <button
            type="button"
            onClick={() => copySdk(SDK_GUIDE, 'ai')}
            className="pad-btn ms-2 mt-3 inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-[12px] font-bold text-amber-200"
          >
            {copied === 'ai' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied === 'ai' ? C.copied : C.aiCopy}
          </button>
          <p className="mt-2 text-[12px] leading-relaxed text-white/50">{C.aiHint}</p>
          <details className="mt-3">
            <summary className="cursor-pointer text-[11.5px] text-white/45 hover:text-white/70">{t('dev.sdk.full')}</summary>
            <p className="mt-2 text-[11.5px] leading-relaxed text-white/45">{t('dev.sdk.desc')}</p>
            <button onClick={() => copySdk()} className="pad-btn mt-2 inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1 text-[11px] text-white/60">
              <Copy className="h-3 w-3" />{t('dev.sdk.copy')}
            </button>
            <pre
              className="no-scrollbar mt-2 max-h-56 overflow-auto rounded-2xl border border-white/10 bg-black/60 p-3 text-[10.5px] leading-relaxed text-amber-100/80"
              dir="ltr"
            >
              <code>{KING_SDK_SNIPPET}</code>
            </pre>
          </details>
          <Link
            to="/guide"
            className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] font-bold text-amber-200 hover:underline"
          >
            <BookOpen className="h-3.5 w-3.5" />
            {t('dev.guide')}
          </Link>
        </div>
      </section>

      {/* المراجعة انتقلت إلى تبويب «المطورون» في لوحة الإدارة */}
      {canOpenStudio && (
        <section className="panel mt-5 flex flex-wrap items-center gap-3 rounded-3xl p-5">
          <ShieldCheck className="h-4 w-4 text-amber-300" />
          <h2 className="font-display text-lg text-white/95">{t('dev.review.title')}</h2>
          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/45">
            {t('dev.review.waiting', { n: queue.length })}
          </span>
          <Link
            to="/admin?tab=developers"
            className="pad-btn ms-auto inline-flex items-center gap-1.5 rounded-xl bg-amber-400/20 px-3 py-2 text-[12px] font-bold text-amber-100"
          >
            {t('dev.review.openAdmin')}
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
        </section>
      )}

      {/* ألعابي */}
      <section className="mt-5">
        <h2 className="mb-3 font-display text-lg text-white/95">{t('dev.mine.title')}</h2>
        {!me ? (
          <div className="panel rounded-2xl p-4 text-[12px] text-white/50">{t('dev.mine.signedOut')}</div>
        ) : mine.length === 0 ? (
          <div className="panel rounded-2xl p-5 text-center text-[12px] text-white/45">{t('dev.mine.empty')}</div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {mine.map((s) => {
              const meta = STATUS_META[s.status] || STATUS_META.pending
              const needsFix = s.status === 'rejected' || s.status === 'needs_changes'
              return (
                <div key={s.id} className="panel rounded-2xl p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-[13px] text-white/90">{s.name}</div>
                      <div className="mt-0.5 text-[10px] text-white/35">
                        {engineName(s.engine)} · {s.tag}
                      </div>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] ${meta.cls}`}
                    >
                      <meta.Icon className="h-3 w-3" />
                      {t(meta.key)}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-white/45">{s.desc}</p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-xl border border-white/[0.07] bg-black/20 p-2 text-[10px] text-white/40">
                    <span>{t('dev.mine.plays', { n: playsBySource[s.id] || 0 })}</span>
                    <span className="text-end tabular-nums">
                      {bestByGame['g:lib-' + s.id]
                        ? t('dev.mine.best', { n: bestByGame['g:lib-' + s.id] })
                        : t('dev.mine.noBest')}
                    </span>
                    <span className="col-span-2 flex flex-wrap items-center gap-1 text-[10px] text-white/30">
                      <Clock3 className="h-3 w-3" />
                      {t('dev.mine.sent', { d: String(s.submittedAt || '—').slice(0, 10) })}
                      {s.reviewedAt && <span>· {t('dev.mine.reviewed', { d: String(s.reviewedAt).slice(0, 10) })}</span>}
                    </span>
                  </div>
                  {s.status === 'pending' && s.agent?.decision === 'hold' && (
                    <p className="mt-2 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-2.5 text-[11px] leading-relaxed text-white/60">
                      <span className="font-bold text-amber-200">{t('dev.agent.held')}: </span>
                      {reviewText(s, lang)}
                    </p>
                  )}
                  {needsFix && (
                    <div className="mt-2 rounded-xl border border-rose-400/25 bg-rose-400/[0.06] p-2.5">
                      <div className="text-[10px] font-bold text-rose-200">
                        {s.status === 'needs_changes' ? t('dev.mine.changes') : t('dev.mine.reason')}
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-white/55">
                        {reviewText(s, lang) || t('dev.mine.noReason')}
                      </p>
                      <button
                        onClick={() => resubmit(s)}
                        className="pad-btn mt-2 rounded-xl border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-[11px] font-bold text-amber-200"
                      >
                        {t('dev.mine.resubmit')}
                      </button>
                      <button
                        onClick={() => startUpdate(s)}
                        className="pad-btn ms-2 mt-2 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-white/70 transition hover:bg-white/10"
                      >
                        {t('dev.mine.update')}
                      </button>
                    </div>
                  )}
                  {s.status === 'approved' && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Link
                        to={'/g/lib-' + s.id}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-200"
                      >
                        {t('dev.mine.play')}
                        <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                      </Link>
                      <button
                        onClick={() => startUpdate(s)}
                        className="pad-btn rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-white/70 transition hover:bg-white/10"
                      >
                        {t('dev.mine.update')}
                      </button>
                    </div>
                  )}
                  {s.status === 'approved' && (
                    <p className="mt-1.5 text-[10px] leading-relaxed text-white/30">{t('dev.mine.updateHint')}</p>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )

  if (embedded) return body

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="px-4 md:px-8">{body}</div>
    </div>
  )
}
