/**
 * King SDK — الجسر بين أي لعبة خارجية ومنصة King Game.
 *
 * اللعبة تُدرج السكربت داخل ملفها، ويتواصل مع المنصة عبر الرسائل.
 * المنصة ترد بالمعلومات وتستقبل النتيجة وتخزّن الحفظ التلقائي.
 */

import SDK_SOURCE from './sdk/king-sdk.js?raw'

export const SDK_VERSION = '1.3'

export const STUDIO_GROUP = 'key:king-studio'

/** Hosted SDK: the one line developers paste. Always the latest 1.x. */
export const SDK_URL = 'https://kinggame.dpdns.org/sdk/king-sdk.js'
export const SDK_SCRIPT_TAG = `<script src="${SDK_URL}"></script>`
export const EXAMPLE_GAME_URL = '/sdk/example-game.html'

/** Full inline copy (for single-file uploads that must work offline). */
export const KING_SDK_SNIPPET = `<!-- King SDK ${SDK_VERSION} · King Game — ضعه قبل إغلاق <body> -->
<script>
${SDK_SOURCE.trim()}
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
    id: 'construct',
    label: 'Construct 3',
    emoji: '🧱',
    mode: 'both',
    note: 'صدّر Web (HTML5): ملف واحد مضغوط أو ارفعه على استضافتك وضع الرابط. استدعِ KingGame من «Execute JavaScript».',
  },
  {
    id: 'gdevelop',
    label: 'GDevelop',
    emoji: '🟣',
    mode: 'url',
    note: 'صدّر HTML5 وارفعه على استضافة (itch.io أو GitHub Pages) وضع الرابط. استدعِ KingGame من حدث JavaScript.',
  },
  {
    id: 'cocos',
    label: 'Cocos Creator',
    emoji: '🥥',
    mode: 'url',
    note: 'ابنِ Web Mobile وارفعه على استضافتك وضع الرابط.',
  },
  {
    id: 'defold',
    label: 'Defold',
    emoji: '🦊',
    mode: 'url',
    note: 'صدّر HTML5 bundle وارفعه على استضافتك. ملف king_game.lua في دليل المطور.',
  },
  {
    id: 'gamemaker',
    label: 'GameMaker',
    emoji: '🕹️',
    mode: 'url',
    note: 'صدّر HTML5 وارفعه على استضافتك. الإضافة KingGame.js وسكربتات GML في دليل المطور.',
  },
  {
    id: 'wasm',
    label: 'C++ / Rust / WebAssembly',
    emoji: '⚙️',
    mode: 'url',
    note: 'Emscripten (raylib, SDL) أو wasm-bindgen (Bevy, macroquad): ارفع ملفات البناء على استضافتك وضع الرابط.',
  },
  {
    id: 'python',
    label: 'Python (pygbag)',
    emoji: '🐍',
    mode: 'url',
    note: 'ابنِ لعبة pygame بـ pygbag وارفع مجلد build/web على استضافتك وضع الرابط.',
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
