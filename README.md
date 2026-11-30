# 🎮 King Game — منصة الألعاب العربية

[![Live Demo](https://img.shields.io/badge/Live-mot1209.github.io%2Fking--game-07222B?style=for-the-badge&logo=githubpages&logoColor=E8B54B)](https://mot1209.github.io/king-game/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#-الرخصة)

> منصة ألعاب عربية (RTL) — 5 ألعاب ثلاثية الأبعاد مدمجة + لوحة صدارة + حسابات + إدارة.
> **العرض المباشر (GitHub Pages):** https://mot1209.github.io/king-game/
> **النشر (Vercel):** اربط المستودع بـ Vercel → deploy تلقائي (vercel.json جاهز).

---

## ✨ المميزات

- 🎯 **5 ألعاب 3D مدمجة:** سباق الدراجات، Minecraft، مزرعة، أرينا، نجوم
- 🏆 لوحة صدارة (Leaderboard) + تتبع مرات اللعب
- 👤 حسابات مستخدمين (ضيف/مسجّل) + صلاحيات (owner/staff)
- ⚙️ لوحة إعدادات، ملف شخصي، تدقيق (audit)، إدارة المستخدمين
- 🌐 واجهة عربية (RTL) + دعم لغات متعددة
- 📱 PWA (قابل للتثبيت) + manifest + أيقونات
- 🚀 نشر تلقائي عبر GitHub Actions → GitHub Pages

## 🛠️ التقنيات

| الطبقة | التقنية |
|---|---|
| UI | React 18 + React Router 6 (HashRouter) |
| Build | Vite 5 + esbuild |
| Styling | Tailwind CSS 3.4 + PostCSS |
| 3D | Three.js (via GameCanvas3D) |
| Charts | Chart.js |
| QR | qrcode.react |
| Maps | Leaflet + react-leaflet |
| Backend SDK | Whacka platform (src/lib/) |

## 🚀 التشغيل محلياً

```bash
# 1. استنساخ المستودع
git clone https://github.com/MOT1209/king-game.git
cd king-game

# 2. تثبيت الحزم
npm ci

# 3. تشغيل سيرفر التطوير
npm run dev
# → http://localhost:5173/
```

### البناء (Production)

```bash
npm run build       # يُنتج dist/
npm run preview     # معاينة البناء محلياً
```

### النشر

- **تلقائي:** كل push إلى `main` → GitHub Actions → GitHub Pages.
- **يدوي:** `npm run build && npm run deploy` (Cloudflare Pages، يتطلب `wrangler`).
- **رابط الموقع:** https://mot1209.github.io/king-game/

## 📁 هيكل المشروع

```
king-game/
├── index.html              # نقطة الدخول (shell + error capture)
├── src/
│   ├── App.jsx             # التوجيه (lazy loading للألعاب)
│   ├── main.jsx            # bootstrap + badge + OAuth handling
│   ├── pages/              # Home, Play, Game*, Admin, Profile, ...
│   ├── components/         # Avatar, GameCanvas3D, Leaderboard, ...
│   ├── hooks/              # useAccount, useLeaderboard, ...
│   ├── lib/                # Whacka SDK (data, auth, files, AI, ...)
│   ├── game/               # منطق الألعاب (3D + logic)
│   ├── i18n/               # الترجمات (dict.js)
│   └── index.css
├── public/                 # manifest.json, icons, _redirects
├── .github/workflows/      # deploy.yml (GitHub Pages)
├── vite.config.js          # Vite + plugins (stayInsideApp, lucideSafeImport, ...)
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🔧 متغيرات البيئة (.env)

انسخ `.env.example` إلى `.env`:

```env
VITE_PROJECT_ID=        # معرّف المشروع (باكند Whacka)
VITE_API_BASE=          # عنوان API (اختياري)
VITE_BASE=/             # base path (لـ GitHub Pages: /king-game/)
```

> ✅ **King Backend (Vercel) — 2026-11-30:** خوادم Whacka أُزيلت. بُني backend على Vercel
> (serverless functions في `/api`) مع Vercel KV للتخزين. المستخدمون يرفعون ألعابهم (Dev.jsx).
>
> **إعداد Vercel (مرة واحدة):**
> 1. Dashboard → Project → Settings → Environment Variables:
>    - `VITE_PROJECT_ID` = `king-game` (أو أي قيمة)
>    - (اختياري) `VITE_BASE` = `` (root)
> 2. Storage → Create → KV → Connect to Project (auto-injects `KV_REST_API_URL` + `KV_REST_API_TOKEN`)
> 3. Redeploy.

## 🎮 الألعاب

| # | اللعبة | المسار | الوصف |
|---|---|---|---|
| 1 | سباق الدراجات 3D | `/play/moto` | سباق دراجات ثلاثي الأبعاد |
| 2 | Minecraft | `/play/minecraft` | بناء/استكشاف |
| 3 | المزرعة | `/play/farm` | إدارة مزرعة 3D |
| 4 | الأرينا | `/play/arena` | معركة 3D |
| 5 | النجوم | `/play/star` | نجوم 3D |

## 🤝 المساهمة

1. Fork المستودع
2. أنشئ فرع: `git checkout -b feature/my-feature`
3. Commit: `git commit -m "feat: ..."`
4. Push: `git push origin feature/my-feature`
5. افتح Pull Request

## 📜 الرخصة

MIT — استخدم/عدّل/انشر بحرية.

---

## 📝 سجل الإصلاحات (2026-11-29)

- `App.jsx`: إصلاح خطأ `}}` → `)}` (كان يسبب 500) + `React.lazy` → `lazy`/`Suspense`
- `main.jsx`: إصلاح `let timeoutId: NodeJS.Timeout` (TypeScript في JSX)
- `postcss.config.js`: إعادة `autoprefixer`
- `public/`: إنشاء manifest.json صالح + أيقونات + favicon
- `index.html`: `mobile-web-app-capable` + عنوان «King Game»
- `Home.jsx`: memoize handlers (`useCallback`)
- إعداد Cloudflare Pages + GitHub Pages (workflow)

---

**صُنع بـ ❤️ via [Whacka](https://whacka.app) — منصة بناء التطبيقات**
