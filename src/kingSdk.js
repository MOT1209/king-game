/**
 * King SDK — الجسر بين أي لعبة خارجية ومنصة King Game.
 *
 * اللعبة تُدرج السكربت داخل ملفها، ويتواصل مع المنصة عبر الرسائل.
 * المنصة ترد بالمعلومات وتستقبل النتيجة وتخزّن الحفظ التلقائي.
 */

export const SDK_VERSION = '1.1'

export const STUDIO_GROUP = 'key:king-studio'

export const KING_SDK_SNIPPET = `<!-- King SDK ${SDK_VERSION} · King Game — ضعه قبل إغلاق <body> -->
<script>
(function () {
  var G = (window.KingGame = window.KingGame || {});
  var seq = 0;
  var pending = {};

  function post(msg) {
    try {
      if (window.parent && window.parent !== window) window.parent.postMessage(msg, '*');
    } catch (e) {}
  }

  window.addEventListener('message', function (e) {
    // 1.1: only the platform page that embeds the game may talk to it
    if (e.source !== window.parent) return;
    var d = e.data;
    if (!d || d.channel !== 'king') return;
    if (d.type === 'hello') {
      G.player = d.player || null;
      G.gameId = (d.game && d.game.id) || G.gameId;
      G.locale = d.locale || G.locale;
    }
    if (d.type === 'save:ok' || d.type === 'load:ok') {
      var cb = pending[d.id];
      if (cb) { delete pending[d.id]; cb(d); }
    }
  });

  function ask(type, payload, cb) {
    var id = 'q' + (++seq);
    pending[id] = cb || function () {};
    post({ channel: 'king', type: type, id: id, payload: payload === undefined ? null : payload });
    setTimeout(function () {
      var c = pending[id];
      if (c) { delete pending[id]; c(null); }
    }, 5000);
  }

  G.version = '${SDK_VERSION}';
  G.player = null;
  G.sessionId = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  G.gameId = null;
  G.locale = document.documentElement.lang || 'ar';
  /* أعلن أن اللعبة جاهزة — تُنادى تلقائياً أيضاً */
  G.ready = function (info) { post({ channel: 'king', type: 'ready', info: info || null }); };

  /* أرسل النتيجة الحالية (تُحفظ كأفضل نتيجة) */
  G.score = function (n) { post({ channel: 'king', type: 'score', score: Math.round(Number(n) || 0), sessionId: G.sessionId }); };

  /* انتهت الجولة — نتيجة + بيانات وصفية اختيارية */
  G.gameOver = function (n, meta) {
    post({ channel: 'king', type: 'gameover', score: Math.round(Number(n) || 0), meta: meta || null, sessionId: G.sessionId });
  };

  /* رسالة قصيرة في شريط المنصة */
  G.toast = function (t) { post({ channel: 'king', type: 'toast', text: String(t) }); };

  /* اخرج من اللعبة وعُد للمكتبة */
  G.exit = function () { post({ channel: 'king', type: 'exit' }); };

  /* حفظ التقدّم في حساب اللاعب (يعمل داخل الإطار المحمي) */
  G.save = function (data, cb) {
    ask('save', data, function (r) { if (cb) cb(!!r); });
  };

  /* استرجاع التقدّم المحفوظ */
  G.load = function (cb) {
    ask('load', null, function (r) {
      if (cb) cb(r && r.payload !== undefined ? r.payload : null);
    });
  };

  /* ملء الشاشة من داخل اللعبة */
  G.requestFullscreen = function () {
    try {
      var el = document.documentElement;
      var fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (fn) fn.call(el);
    } catch (e) {}
  };

  /* اهتزاز قصير على الأجهزة التي تدعمه */
  G.haptic = function (ms) {
    try { if (navigator.vibrate) navigator.vibrate(Math.min(80, Math.max(8, Number(ms) || 12))); } catch (e) {}
  };

  if (document.readyState === 'complete' || document.readyState === 'interactive') G.ready();
  else window.addEventListener('DOMContentLoaded', function () { G.ready(); });
})();
<\/script>`

/** أدرج SDK داخل ملف HTML واحد إن لم يكن موجوداً */
export function injectSdk(html) {
  const src = String(html || '')
  if (/window\.KingGame|KingGame\.(ready|save|score|gameOver)/.test(src) || /king-sdk/i.test(src)) {
    return { html: src, injected: false }
  }
  if (/<\/body>/i.test(src)) {
    return { html: src.replace(/<\/body>/i, () => KING_SDK_SNIPPET + '\n</body>'), injected: true }
  }
  return { html: src + '\n' + KING_SDK_SNIPPET, injected: true }
}

/**
 * داخل الإطار المحمي لا يوجد localStorage حقيقي، وبعض الألعاب تنهار عند أول
 * محاولة وصول. نحقن مخزناً في الذاكرة حتى لا تتعطّل اللعبة.
 */
const SANDBOX_SHIM = `<script>(function () {
  var mem = {};
  function make() {
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
      setItem: function (k, v) { mem[k] = String(v); },
      removeItem: function (k) { delete mem[k]; },
      clear: function () { mem = {}; },
      key: function (i) { return Object.keys(mem)[i] || null; }
    };
  }
  ['localStorage', 'sessionStorage'].forEach(function (name) {
    try {
      var s = make();
      Object.defineProperty(s, 'length', { get: function () { return Object.keys(mem).length; } });
      Object.defineProperty(window, name, { configurable: true, get: function () { return s; } });
    } catch (e) {}
  });
})();<\/script>`

export function withSandboxShims(html) {
  const src = String(html || '')
  const tag = SANDBOX_SHIM
  if (/<head[^>]*>/i.test(src)) return src.replace(/<head[^>]*>/i, (m) => m + '\n' + tag)
  if (/<html[^>]*>/i.test(src)) return src.replace(/<html[^>]*>/i, (m) => m + '\n' + tag)
  return tag + '\n' + src
}

export const ENGINES = [
  {
    id: 'html5',
    label: 'HTML5 / Canvas',
    emoji: '🌐',
    mode: 'file',
    note: 'ارفع ملف HTML واحد يحتوي كل شيء (الصور والأصوات مدمجة كـ base64).',
  },
  {
    id: 'phaser',
    label: 'Phaser / JS',
    emoji: '🧩',
    mode: 'file',
    note: 'صدّر اللعبة كملف HTML واحد، أو ارفعها على رابط وشاركه.',
  },
  {
    id: 'godot',
    label: 'Godot',
    emoji: '🤖',
    mode: 'url',
    note: 'تصدير Godot للويب عدة ملفات (.wasm و.pck) ويحتاج ترويسات COOP/COEP — ارفعه على استضافتك وضع الرابط.',
  },
  {
    id: 'unity',
    label: 'Unity',
    emoji: '🎮',
    mode: 'url',
    note: 'تصدير Unity WebGL يحتاج ضغط gzip/brotli وترويسات صحيحة — ارفعه على استضافتك وضع الرابط.',
  },
  {
    id: 'other',
    label: 'محرك آخر',
    emoji: '🛠️',
    mode: 'both',
    note: 'أي محرك يخرج HTML يعمل — ملف واحد أو رابط استضافة.',
  },
]

export const ENGINE_MAP = ENGINES.reduce((acc, e) => {
  acc[e.id] = e
  return acc
}, {})

export function engineLabel(id) {
  return (ENGINE_MAP[id] && ENGINE_MAP[id].label) || 'لعبة'
}
