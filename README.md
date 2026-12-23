<div align="center">

<a href="https://kinggame.dpdns.org">
  <img src="public/icon-512.png" alt="King Game" width="112" height="112">
</a>

# King Game · كينغ للألعاب

**موقع ألعاب عربي بطابع ملكي: 14 لعبة تعمل مباشرة في المتصفح، أغلبها ثلاثية الأبعاد، مع حسابات ولوحة صدارة.**

### [🎮 العب الآن على kinggame.dpdns.org](https://kinggame.dpdns.org)

[![الموقع](https://img.shields.io/badge/الموقع-kinggame.dpdns.org-f5b32b?style=for-the-badge&labelColor=07222b)](https://kinggame.dpdns.org)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=white&labelColor=07222b)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-a78bfa?style=for-the-badge&logo=vite&logoColor=white&labelColor=07222b)](https://vitejs.dev)
[![Three.js](https://img.shields.io/badge/Three.js-3D-ffffff?style=for-the-badge&logo=threedotjs&logoColor=white&labelColor=07222b)](https://threejs.org)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_%2B_DB-3ecf8e?style=for-the-badge&logo=supabase&logoColor=white&labelColor=07222b)](https://supabase.com)
[![License: All Rights Reserved](https://img.shields.io/badge/License-All_Rights_Reserved-f5b32b?style=for-the-badge&labelColor=07222b)](LICENSE)

<a href="https://kinggame.dpdns.org">العربية · Deutsch · English</a>

</div>

---

<div align="center">
  <img src="docs/screenshots/login-ar.png" alt="صفحة الدخول في King Game" width="68%">
  &nbsp;
  <img src="docs/screenshots/login-mobile.png" alt="صفحة الدخول على الهاتف" width="22%">
</div>

## ✨ ما الذي يقدّمه الموقع

| | |
|---|---|
| 🎮 **ألعاب في المتصفح** | 14 لعبة جاهزة، أغلبها بعالم ثلاثي الأبعاد (Three.js وGodot)، بلا تنزيل. |
| 🏆 **لوحة صدارة** | نتائج موثّقة من الخادم لكل لعبة، باسمك الذي تختاره. |
| 🔐 **تسجيل دخول** | بالبريد الإلكتروني، أو **Google**، أو **GitHub**، أو اللعب كضيف. |
| 🌍 **ثلاث لغات** | العربية (من اليمين لليسار) والألمانية والإنجليزية. |
| 📱 **تطبيق قابل للتثبيت** | PWA يعمل على الهاتف والكمبيوتر، مع أزرار لمس للألعاب. |
| 🧩 **King SDK** | يرفع المطوّرون ألعابهم، وتُحفظ نتائج اللاعبين في حساباتهم. |

## 🕹️ الألعاب

| | اللعبة | الرابط |
|---|---|---|
| 🏍️ | سباق الدراجات | [kinggame.dpdns.org/#/play/moto](https://kinggame.dpdns.org/#/play/moto) |
| ⛏️ | Minecraft | [kinggame.dpdns.org/#/play/minecraft](https://kinggame.dpdns.org/#/play/minecraft) |
| 🟩 | كينغ كرافت | [kinggame.dpdns.org/#/play/kingcraft](https://kinggame.dpdns.org/#/play/kingcraft) |
| 🌾 | المزرعة | [kinggame.dpdns.org/#/play/farm](https://kinggame.dpdns.org/#/play/farm) |
| ⚔️ | الأرينا | [kinggame.dpdns.org/#/play/arena](https://kinggame.dpdns.org/#/play/arena) |
| ⭐ | النجوم | [kinggame.dpdns.org/#/play/star](https://kinggame.dpdns.org/#/play/star) |
| 🍽️ | مطعم الشيف الملكي | [kinggame.dpdns.org/#/play/restaurant](https://kinggame.dpdns.org/#/play/restaurant) |
| 🐍 | ثعبان الساحة | [kinggame.dpdns.org/#/play/snake](https://kinggame.dpdns.org/#/play/snake) |
| 🚩 | تخمين الأعلام | [kinggame.dpdns.org/#/play/flag](https://kinggame.dpdns.org/#/play/flag) |
| 🏰 | كينغ تيريتوري | [kinggame.dpdns.org/#/play/paper2](https://kinggame.dpdns.org/#/play/paper2) |
| 🧩 | بلوك بلاست | [kinggame.dpdns.org/#/play/blockblast](https://kinggame.dpdns.org/#/play/blockblast) |
| 🏨 | فندق الملك | [kinggame.dpdns.org/#/play/hotel](https://kinggame.dpdns.org/#/play/hotel) |
| ⚽ | ركلات الجزاء الملكية | [kinggame.dpdns.org/#/play/penalty](https://kinggame.dpdns.org/#/play/penalty) |
| 🟨 | الحكم الملك | [kinggame.dpdns.org/#/play/referee](https://kinggame.dpdns.org/#/play/referee) |

## 🧱 التقنيات

| الطبقة | التقنية |
|---|---|
| الواجهة | React 18 + React Router 6 (HashRouter) |
| البناء | Vite 5 |
| التنسيق | Tailwind CSS 3.4 |
| 3D | Three.js (`src/game/*`، يُحمَّل عند فتح اللعبة فقط) |
| الحسابات وقاعدة البيانات | Supabase (Auth + Postgres) |
| الخادم | دوال Vercel Serverless في `/api` |
| الاستضافة | Cloudflare Workers على `kinggame.dpdns.org`، والـ API على Vercel |

```
المتصفح ──► kinggame.dpdns.org (Cloudflare Worker)
               ├── الواجهة: dist/ (أصول ثابتة + SPA fallback)
               └── /api/* ──► Vercel Serverless ──► Supabase (Auth + Postgres)
```

## 🚀 التشغيل محليًا

```bash
npm ci
cp .env.example .env.local   # ثم عبّئ القيم
npm run dev                  # http://localhost:5173
```

| الأمر | الوظيفة |
|---|---|
| `npm run dev` | خادم التطوير |
| `npm run build` | بناء الإنتاج إلى `dist/` |
| `npm run lint` | ESLint (المتغيرات غير المعرّفة وأخطاء الـ hooks) |
| `npm test` | اختبارات الـ API (`tests/`) |
| `npm run deploy` | نشر يدوي إلى Cloudflare Workers |

## ⚙️ الإعداد والنشر

<details>
<summary><b>1. Supabase: قاعدة البيانات وتسجيل الدخول</b></summary>

1. أنشئ مشروع Supabase ونفّذ بالترتيب في SQL editor:
   `supabase/migrations/0001_king_init.sql` ثم `supabase/migrations/0002_security.sql`.
2. **Authentication → URL Configuration:** اجعل **Site URL** = `https://kinggame.dpdns.org`، وأضف `https://kinggame.dpdns.org/**` إلى **Redirect URLs**.
3. **Email:** فعّل المزوّد. إن فعّلت «Confirm email» فسيرى المستخدم رسالة «افتح رابط التأكيد ثم سجّل الدخول» بعد التسجيل.
4. **استعادة كلمة المرور:** زر «نسيت كلمة المرور؟» يرسل رابطًا يعيد المستخدم إلى `<موقعك>/?recovery=1` ثم إلى `/#/reset-password`.
5. **Google وGitHub:** يعيدان المستخدم إلى `<موقعك>/?signin=1` ثم إلى `/#/profile`. فعّل المزوّدَين في **Authentication → Providers** والصق Client ID وClient Secret من:
   - Google Cloud Console → Google Auth Platform → Clients (Web application). انشر التطبيق من **Audience** ليستطيع كل الزوار الدخول، لا مستخدمو الاختبار فقط.
   - GitHub → Settings → Developer settings → OAuth Apps.

   وفي الاثنين اجعل **Redirect URI / Callback URL** = `https://<مشروعك>.supabase.co/auth/v1/callback`.

</details>

<details>
<summary><b>2. Vercel: الـ API</b></summary>

اربط المستودع بـ Vercel وأضف المتغيرات (انظر `.env.example`):

- للمتصفح: `VITE_SUPABASE_URL`، `VITE_SUPABASE_ANON_KEY`.
- للخادم فقط: `SUPABASE_URL`، `SUPABASE_SERVICE_ROLE_KEY`، `SUPABASE_JWT_SECRET`، `SCORE_SECRET`، `ADMIN_EMAILS`.
- `APP_URL=https://kinggame.dpdns.org` (أو أضفه إلى `ALLOWED_ORIGINS`)، وإلا رفض الـ API طلبات المتصفح من هذا النطاق.
- اختياري: `VITE_PROJECT_ID` (افتراضي `king-game`)، و`ALLOWED_ORIGINS` لأي نطاق آخر يستدعي الـ API.

> ⚠️ لا تضع مفاتيح الخادم (`SERVICE_ROLE`، `JWT_SECRET`) في متغيرات تبدأ بـ `VITE_`.

> Vercel Hobby يسمح بـ 12 دالة كحد أقصى؛ لذلك دُمجت المسارات القديمة (`badge`/`session`/`gate`/`files`) في `api/app/[id]/[...slug].js` (9 دوال حاليًا).

</details>

<details>
<summary><b>3. Cloudflare Workers: النطاق الرسمي <code>kinggame.dpdns.org</code></b></summary>

- `wrangler.toml` يخدم مجلد `dist` عبر `[assets]` مع fallback للـ SPA.
- أضف في Build variables: `VITE_SUPABASE_URL`، `VITE_SUPABASE_ANON_KEY`، ثم أعد البناء.
- طلبات `/api/*` يمرّرها الـ Worker (`worker/index.js`) إلى `API_ORIGIN` في `wrangler.toml`، فلا حاجة لـ `VITE_API_BASE`.
- **`PROXY_KEY`:** ضع القيمة السرية نفسها في Vercel وفي Cloudflare (Secret) ليُحسب حدّ الطلبات لكل لاعب لا لعنوان Cloudflare.

</details>

<details>
<summary><b>4. GitHub Pages: نسخة احتياطية</b></summary>

يخدم GitHub Pages الواجهة فقط، ويحوّل الزوار إلى النطاق الرسمي. لتعمل لوحة الصدارة عليه عيّن متغيّر المستودع `VITE_API_BASE` إلى عنوان نشر Vercel (النطاق مسموح مسبقًا في CORS).

</details>

## 🧩 King SDK: ألعاب المطوّرين

يرفع المطوّر ملف HTML أو رابط https من صفحة [`/dev`](https://kinggame.dpdns.org/#/dev)، وتُشغَّل اللعبة داخل iframe معزول (ملف: بلا `allow-same-origin`؛ رابط: بأصله فقط، وأي رابط على نطاق الموقع نفسه يُعزل أيضًا).
عبر `KingGame.score / gameOver / save / load` تُحفظ النتيجة الفضلى والتقدّم في حساب اللاعب. ملفات HTML المرفوعة تُخدَّم كـ `text/plain` فلا تُعرَض أبدًا على نطاق الموقع.

> **حدّ معروف:** لوحة الصدارة العامة (`/api/scores`) خاصة بالألعاب الخمس المدمجة؛ نتائج ألعاب المطوّرين تُحفظ في حسابات لاعبيها ولا تظهر في اللوحة العامة.

## 🛡️ الأمان

- التحقق من JWT يفشل مغلقًا؛ لا يُقبل توكن غير موثّق.
- بيانات `/api/app/*` معزولة لكل مستخدم أو جهاز؛ الكتابة في المشترك تتطلب تسجيل دخول، والتعديل للمنشئ أو الأدمن فقط.
- رفع الملفات: تسجيل دخول، 4MB، صور وصوت فقط بفحص المحتوى.
- النتائج: لا تُقبل إلا بتوكن جلسة لعب موقّع، مع مدة يقيسها الخادم وحدود معقولية وrate limit.
- الأدوار محمية في قاعدة البيانات بـ trigger، ولا يكتب المتصفح مباشرة في `game_results`.

## 🗂️ هيكل المشروع

```
api/            دوال Vercel (scores, leaderboard, profile, games-play, app/[id]/*)
worker/         Cloudflare Worker (الأصول الثابتة + تمرير /api)
supabase/       migrations
src/pages       الصفحات والألعاب
src/game        محركات الألعاب (Three.js)
src/components  مكوّنات مشتركة
src/lib         طبقة الـ SDK (auth, db, storage, ...)
src/i18n        نصوص العربية والألمانية والإنجليزية
tests/          اختبارات الـ API
```

## الرخصة

© 2026 MOT1209 — **كل الحقوق محفوظة** (All Rights Reserved) · النص الكامل بثلاث لغات (العربية · English · Deutsch) في ملف [LICENSE](LICENSE): لا يُنسخ هذا المشروع أو يُعدَّل أو يُوزَّع دون إذن كتابي مسبق.

---

<div align="center">

**[kinggame.dpdns.org](https://kinggame.dpdns.org)** · صُنع بواسطة راشد · Alking.ai

</div>
