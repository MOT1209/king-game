import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Download,
  Loader2,
  Rocket,
  ShieldCheck,
  Code2,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { storage } from '../lib/storage'
import { download } from '../lib/download'
import EngineGuide from '../components/EngineGuide'

/* قالب البداية: ملف HTML واحد يعمل وحده، ويستخدم King SDK إن كان داخل المنصة. */
const STARTER = [
  '<!DOCTYPE html>',
  '<html lang="ar" dir="rtl">',
  '<head>',
  '  <meta charset="utf-8" />',
  '  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />',
  '  <title>لعبتي — قالب King Game</title>',
  '  <style>',
  '    :root { color-scheme: dark; }',
  '    * { box-sizing: border-box; }',
  '    html, body { margin: 0; height: 100%; background: #07222b; color: #fff;',
  '      font-family: system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif; }',
  '    #wrap { position: fixed; inset: 0; display: grid; place-items: center; }',
  '    canvas { width: 100%; height: 100%; display: block; touch-action: none; }',
  '    .screen { position: absolute; inset: 0; display: grid; place-items: center; text-align: center;',
  '      padding: 24px; background: radial-gradient(circle at 50% 30%, #0b3542, #07222b 70%); }',
  '    .hidden { display: none; }',
  '    h1 { font-size: 28px; margin: 0 0 8px; color: #f5c542; }',
  '    p { margin: 0 0 18px; opacity: .7; line-height: 1.7; font-size: 14px; }',
  '    button { font: inherit; font-weight: 700; border: 0; border-radius: 16px; padding: 14px 28px;',
  '      background: linear-gradient(#f5c542, #d9a12a); color: #20160a; cursor: pointer; }',
  '    #hud { position: absolute; top: 12px; inset-inline: 12px; display: flex;',
  '      justify-content: space-between; font-size: 14px; opacity: .85; }',
  '  </style>',
  '</head>',
  '<body>',
  '  <div id="wrap">',
  '    <canvas id="c"></canvas>',
  '    <div id="hud" class="hidden"><span id="score">0</span><span id="time">30</span></div>',
  '    <div id="start" class="screen">',
  '      <div>',
  '        <h1>لعبتي</h1>',
  '        <p>المس الهدف الذهبي قبل أن يهرب.<br />عدّل هذا الملف كما تشاء.</p>',
  '        <button id="play">ابدأ اللعب</button>',
  '      </div>',
  '    </div>',
  '    <div id="over" class="screen hidden">',
  '      <div>',
  '        <h1>انتهت الجولة</h1>',
  '        <p>نتيجتك: <strong id="final">0</strong></p>',
  '        <button id="again">العب مرة أخرى</button>',
  '      </div>',
  '    </div>',
  '  </div>',
  '  <script>',
  '  // KingGame: جسر المنصة. إن فُتح الملف خارج المنصة يبقى الكائن موجوداً',
  '  // ولكن الدوال لا تفعل شيئاً — فتعمل اللعبة في الحالتين.',
  '  var KingGame = window.KingGame || (window.KingGame = {',
  '    ready: function () {}, score: function () {}, gameOver: function () {},',
  '    toast: function () {}, exit: function () {},',
  '    save: function (d, cb) { cb && cb(); }, load: function (cb) { cb && cb(null); },',
  '    player: { name: "guest", signedIn: false }, version: "1.0"',
  '  });',
  '',
  '  var c = document.getElementById("c"), ctx = c.getContext("2d");',
  '  var scoreEl = document.getElementById("score"), timeEl = document.getElementById("time");',
  '  var hud = document.getElementById("hud"), startS = document.getElementById("start");',
  '  var overS = document.getElementById("over"), finalEl = document.getElementById("final");',
  '  var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);',
  '  var target = { x: 120, y: 120, r: 34 };',
  '  var score = 0, left = 30, running = false, raf = 0, last = 0;',
  '',
  '  function resize() {',
  '    W = c.clientWidth; H = c.clientHeight;',
  '    c.width = Math.floor(W * dpr); c.height = Math.floor(H * dpr);',
  '    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);',
  '  }',
  '  window.addEventListener("resize", resize);',
  '',
  '  function place() {',
  '    var pad = target.r + 16;',
  '    target.x = pad + Math.random() * Math.max(1, W - pad * 2);',
  '    target.y = pad + Math.random() * Math.max(1, H - pad * 2);',
  '  }',
  '',
  '  function draw() {',
  '    ctx.clearRect(0, 0, W, H);',
  '    // هدف ذهبي',
  '    var g = ctx.createRadialGradient(target.x, target.y, 4, target.x, target.y, target.r);',
  '    g.addColorStop(0, "#ffe9a8"); g.addColorStop(1, "#d9a12a");',
  '    ctx.fillStyle = g;',
  '    ctx.beginPath(); ctx.arc(target.x, target.y, target.r, 0, Math.PI * 2); ctx.fill();',
  '  }',
  '',
  '  function loop(ts) {',
  '    if (!running) return;',
  '    if (!last) last = ts;',
  '    var dt = (ts - last) / 1000; last = ts;',
  '    left -= dt;',
  '    if (left <= 0) { left = 0; end(); return; }',
  '    timeEl.textContent = Math.ceil(left);',
  '    draw();',
  '    raf = requestAnimationFrame(loop);',
  '  }',
  '',
  '  function hit(x, y) {',
  '    if (!running) return;',
  '    var dx = x - target.x, dy = y - target.y;',
  '    if (dx * dx + dy * dy <= target.r * target.r) {',
  '      score += 10;',
  '      scoreEl.textContent = score;',
  '      KingGame.score(score);          // يظهر مباشرة في لوحة الصدارة',
  '      place();',
  '    }',
  '  }',
  '',
  '  c.addEventListener("pointerdown", function (e) {',
  '    var r = c.getBoundingClientRect();',
  '    hit(e.clientX - r.left, e.clientY - r.top);',
  '  });',
  '',
  '  function begin() {',
  '    resize();',
  '    score = 0; left = 30; last = 0; running = true;',
  '    scoreEl.textContent = "0"; timeEl.textContent = "30";',
  '    startS.classList.add("hidden"); overS.classList.add("hidden");',
  '    hud.classList.remove("hidden");',
  '    KingGame.ready();',
  '    KingGame.load(function (data) {',
  '      if (data && data.best) KingGame.toast("أفضل نتيجة لك: " + data.best);',
  '    });',
  '    place();',
  '    raf = requestAnimationFrame(loop);',
  '  }',
  '',
  '  function end() {',
  '    running = false;',
  '    cancelAnimationFrame(raf);',
  '    hud.classList.add("hidden");',
  '    finalEl.textContent = score;',
  '    overS.classList.remove("hidden");',
  '    KingGame.gameOver(score);        // يرسل النتيجة ويعلن نهاية الجولة',
  '    KingGame.load(function (data) {',
  '      var best = Math.max(score, (data && data.best) || 0);',
  '      KingGame.save({ best: best });',
  '    });',
  '  }',
  '',
  '  document.getElementById("play").addEventListener("click", begin);',
  '  document.getElementById("again").addEventListener("click", begin);',
  '  resize();',
  '  </script>',
  '</body>',
  '</html>',
].join('\n')

const SDK_DOCS = [
  { code: 'KingGame.ready()', key: 'dev.sdk.api.ready' },
  { code: 'KingGame.score(n)', key: 'dev.sdk.api.score' },
  { code: 'KingGame.gameOver(n)', key: 'dev.sdk.api.gameOver' },
  { code: 'KingGame.save(obj, cb)', key: 'dev.sdk.api.save' },
  { code: 'KingGame.load(cb)', key: 'dev.sdk.api.load' },
  { code: 'KingGame.toast(text)', key: 'dev.sdk.api.toast' },
  { code: 'KingGame.exit()', key: 'dev.sdk.api.exit' },
  { code: 'KingGame.requestFullscreen()', key: 'dev.sdk.api.fs' },
  { code: 'KingGame.haptic(ms)', key: 'dev.sdk.api.haptic' },
  { code: 'KingGame.sessionId · gameId · locale', key: 'dev.sdk.api.session' },
  { code: 'KingGame.getLeaderboard({ limit }, cb)', key: 'dev.sdk.api.leaderboard' },
  { code: 'KingGame.unlock(key, title, cb)', key: 'dev.sdk.api.unlock' },
  { code: 'KingGame.getAchievements(cb)', key: 'dev.sdk.api.achievements' },
  { code: "KingGame.on('pause' | 'resume' | 'mute' | 'player', fn)", key: 'dev.sdk.api.on' },
  { code: 'KingGame.player · paused · muted', key: 'dev.sdk.api.state' },
]

export default function Guide() {
  const { t } = useI18n()
  usePageMeta({ title: t('guide.title'), description: t('guide.sub') })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [url, setUrl] = useState('')

  async function getTemplate() {
    setErr('')
    setBusy(true)
    try {
      if (url) {
        await download.saveFile(url, 'king-game-starter.html')
      } else {
        const blob = new Blob([STARTER], { type: 'text/html' })
        const res = await storage.upload(blob, 'king-game-starter.html')
        setUrl(res.url)
        await download.saveFile(res.url, 'king-game-starter.html')
      }
    } catch (e) {
      setErr(t('dev.err.submit'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
        <header className="flex items-center gap-3 pb-4 pt-[calc(env(safe-area-inset-top,0px)_+_0.9rem)]">
          <Link
            to="/dev"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10"
            aria-label={t('settings.back')}
          >
            <ArrowRight className="h-4 w-4 ltr:rotate-180" />
          </Link>
          <div className="min-w-0">
            <h1 className="font-display text-2xl gold-leaf">{t('guide.title')}</h1>
            <p className="text-[11px] text-white/40">{t('guide.sub')}</p>
          </div>
        </header>

        {/* البداية السريعة */}
        <section className="panel rounded-3xl p-5">
          <div className="flex items-center gap-2 text-amber-300">
            <Rocket className="h-4 w-4" />
            <h2 className="font-display text-lg text-white/95">{t('guide.start.title')}</h2>
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-white/60">{t('guide.start.body')}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              onClick={getTemplate}
              disabled={busy}
              className="pad-btn inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-3 text-[13px] font-extrabold text-[#20160a] disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              {t('guide.starter.download')}
            </button>
            <Link
              to="/dev"
              className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-[13px] font-bold text-amber-200 transition hover:bg-amber-400 hover:text-[#20160a]"
            >
              {t('dev.form.submit')}
            </Link>
          </div>
          {err && <p className="mt-2 text-[11px] text-rose-300">{err}</p>}
        </section>

        {/* ما يعمل داخل الإطار */}
        <section className="panel mt-4 rounded-3xl p-5">
          <div className="flex items-center gap-2 text-cyan-300">
            <ShieldCheck className="h-4 w-4" />
            <h2 className="font-display text-lg text-white/95">{t('guide.rules.title')}</h2>
          </div>
          <ul className="mt-3 space-y-2">
            {['1', '2', '3', '4', '5'].map((n) => (
              <li
                key={n}
                className="flex items-start gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-[12px] leading-relaxed text-white/60"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300/80" />
                {t('guide.rules.' + n)}
              </li>
            ))}
          </ul>
        </section>

        {/* SDK */}
        <section className="panel mt-4 rounded-3xl p-5">
          <div className="flex items-center gap-2 text-amber-300">
            <Code2 className="h-4 w-4" />
            <h2 className="font-display text-lg text-white/95">{t('dev.sdk.title')}</h2>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {SDK_DOCS.map((a) => (
              <div key={a.code} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5">
                <code className="text-[11px] text-amber-200/90" dir="ltr">
                  {a.code}
                </code>
                <p className="mt-1 text-[10.5px] leading-relaxed text-white/45">{t(a.key)}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-200">
              <AlertTriangle className="h-3.5 w-3.5" />
              {t('dev.limits.title')}
            </div>
            <ul className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-white/55">
              {['html5', 'storage'].map((k) => (
                <li key={k}>
                  <span className="text-white/80">{t('dev.limits.' + k + '.label')}</span>{' '}
                  {t('dev.limits.' + k + '.text')}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* كل المحركات واللغات */}
        <EngineGuide />

        {/* القالب */}
        <section className="panel mt-4 rounded-3xl p-5">
          <div className="flex items-center gap-2 text-amber-300">
            <BookOpen className="h-4 w-4" />
            <h2 className="font-display text-lg text-white/95">{t('guide.starter.title')}</h2>
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-white/60">{t('guide.starter.body')}</p>
        </section>

        {/* أسئلة شائعة */}
        <section className="panel mt-4 rounded-3xl p-5">
          <h2 className="font-display text-lg text-white/95">{t('guide.faq.title')}</h2>
          <div className="mt-3 space-y-2">
            {['1', '2', '3'].map((n) => (
              <details key={n} className="group rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3">
                <summary className="cursor-pointer list-none text-[12.5px] font-bold text-white/80 marker:hidden">
                  {t('guide.faq.' + n + '.q')}
                </summary>
                <p className="mt-2 text-[12px] leading-relaxed text-white/55">{t('guide.faq.' + n + '.a')}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
