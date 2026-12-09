# 🎮 King Game — منصة الألعاب العربية

منصة ألعاب عربية (RTL): 5 ألعاب ثلاثية الأبعاد، لوحة صدارة، حسابات، لوحة إدارة، وPWA قابل للتثبيت.

**النطاق الرسمي:** https://kinggame.dpdns.org/ (رابط GitHub Pages القديم يحوّل إليه تلقائياً)

## التقنيات

| الطبقة | التقنية |
|---|---|
| الواجهة | React 18 + React Router 6 (HashRouter) |
| البناء | Vite 5 |
| التنسيق | Tailwind CSS 3.4 |
| 3D | Three.js (`src/game/*`، يُحمَّل عند فتح اللعبة فقط) |
| الحسابات وقاعدة البيانات | Supabase (Auth + Postgres) |
| الخادم | دوال Vercel Serverless في `/api` |

## الألعاب

| اللعبة | المسار |
|---|---|
| سباق الدراجات | `/play/moto` |
| Minecraft | `/play/minecraft` |
| المزرعة | `/play/farm` |
| الأرينا | `/play/arena` |
| النجوم | `/play/star` |

## التشغيل محليًا

```bash
npm ci
cp .env.example .env.local   # ثم عبّئ القيم
npm run dev                  # http://localhost:5173
```

| الأمر | الوظيفة |
|---|---|
| `npm run build` | بناء الإنتاج إلى `dist/` |
| `npm run lint` | ESLint (يلتقط المتغيرات غير المعرّفة وأخطاء الـ hooks) |
| `npm test` | اختبارات الـ API (`tests/`) |

## الإعداد (Vercel + Supabase)

1. أنشئ مشروع Supabase ونفّذ بالترتيب في SQL editor:
   `supabase/migrations/0001_king_init.sql` ثم `supabase/migrations/0002_security.sql`.
2. اربط المستودع بـ Vercel، وأضف المتغيرات (انظر `.env.example`):
   - للمتصفح: `VITE_SUPABASE_URL`، `VITE_SUPABASE_ANON_KEY`.
   - للخادم فقط: `SUPABASE_URL`، `SUPABASE_SERVICE_ROLE_KEY`، `SUPABASE_JWT_SECRET`، `SCORE_SECRET`، `ADMIN_EMAILS`.
3. تسجيل الدخول (Supabase → Authentication): فعّل مزوّد **Email**، واضبط **Site URL** وRedirect URLs على نطاق موقعك.
   إن فعّلت «Confirm email» فسيرى المستخدم رسالة «افتح رابط التأكيد ثم سجّل الدخول» بعد التسجيل.
   **استعادة كلمة المرور:** زر «نسيت كلمة المرور؟» يرسل رابطًا يعيد المستخدم إلى `<موقعك>/?recovery=1` ثم إلى صفحة `/#/reset-password`.
   أضف نطاق موقعك (مثل `https://kinggame.dpdns.org/**`) إلى **Redirect URLs** وإلا رفضها Supabase، وعدّل قالب بريد «Reset Password» إن أردت.
   **Google وGitHub:** زرّا «المتابعة باستخدام Google / GitHub» يعيدان المستخدم إلى `<موقعك>/?signin=1` ثم إلى `/#/profile`.
   فعّل المزوّدَين في Supabase → Authentication → Providers، والصق فيهما Client ID وClient Secret من:
   - Google Cloud Console → Credentials → OAuth client (Web).
   - GitHub → Settings → Developer settings → OAuth Apps.
   وفي الاثنين اجعل **Authorized redirect URI / Callback URL** = `https://<مشروعك>.supabase.co/auth/v1/callback`.
4. اختياري: `VITE_PROJECT_ID` (افتراضي `king-game`)، و`ALLOWED_ORIGINS` لأي نطاق آخر يستدعي الـ API من متصفح.

> لا تضع مفاتيح الخادم (`SERVICE_ROLE`، `JWT_SECRET`) في متغيرات تبدأ بـ `VITE_`.

### النسخة التجريبية على GitHub Pages
Vercel هو النشر الأساسي لأن الـ API يعيش هناك. GitHub Pages يخدم الواجهة فقط؛ لتعمل لوحة الصدارة عليه
عيّن متغيّر المستودع `VITE_API_BASE` إلى عنوان نشر Vercel (النطاق مسموح مسبقًا في CORS).

> Vercel Hobby يسمح بـ 12 دالة كحد أقصى؛ لذلك دُمجت المسارات الشكلية القديمة (`badge`/`session`/`gate`/`files`) في `api/app/[id]/[...slug].js` (9 دوال حاليًا).
### النطاق الرسمي `kinggame.dpdns.org`
لتعمل الواجهة والـ API على هذا النطاق:
- **Supabase:** اجعل **Site URL** = `https://kinggame.dpdns.org`، وأضف `https://kinggame.dpdns.org/**` إلى **Redirect URLs**.
- **Vercel (الـ API):** عيّن `APP_URL=https://kinggame.dpdns.org` (أو أضفه إلى `ALLOWED_ORIGINS`)، وإلا رفض الـ API طلبات المتصفح (CORS) من هذا النطاق.
- **Cloudflare:** أضف في Build variables: `VITE_SUPABASE_URL`، `VITE_SUPABASE_ANON_KEY`، ثم أعد البناء. طلبات `/api/*` يمرّرها الـ Worker (`worker/index.js`) إلى `API_ORIGIN` في `wrangler.toml`، فلا حاجة لـ `VITE_API_BASE`.
- **`PROXY_KEY`:** ضع القيمة السرية نفسها في Vercel وفي Cloudflare (Secret) ليُحسب حدّ الطلبات لكل لاعب لا لعنوان Cloudflare.

> Cloudflare Workers: `wrangler.toml` يخدم مجلد `dist` عبر `[assets]` (مع fallback للـ SPA)، وأمر النشر اليدوي `npm run deploy`. الـ API نفسه يعمل على Vercel ويمرّره الـ Worker.

## King SDK (ألعاب المطوّرين)
المطوّر يرفع ملف HTML أو رابط https من صفحة `/dev`، وتُشغَّل اللعبة داخل iframe معزول (ملف: بلا `allow-same-origin`؛ رابط: بأصله فقط، وأي رابط على نطاق الموقع نفسه يُعزل أيضًا).
عبر `KingGame.score/gameOver/save/load` تُحفظ النتيجة الفضلى والتقدّم في حساب اللاعب. ملفات HTML المرفوعة تُخدَّم كـ `text/plain` فلا تُعرَض أبدًا على نطاق الموقع.
**حدّ معروف:** لوحة الصدارة العامة (`/api/scores`) خاصة بالألعاب الخمس المدمجة؛ نتائج ألعاب المطوّرين تُحفظ في حسابات لاعبيها ولا تظهر في اللوحة العامة.

## الأمان (ملخص)

- التحقق من JWT يفشل مغلقًا؛ لا يُقبل توكن غير موثّق.
- بيانات `/api/app/*` معزولة لكل مستخدم/جهاز؛ الكتابة في المشترك تتطلب تسجيل دخول، والتعديل للمنشئ أو الأدمن فقط.
- رفع الملفات: تسجيل دخول، 4MB، صور/صوت فقط بفحص المحتوى.
- النتائج: لا تُقبل إلا بتوكن جلسة لعب موقّع، مع مدة يقيسها الخادم وحدود معقولية وrate limit.
- الأدوار محمية في قاعدة البيانات بـ trigger، ولا يكتب المتصفح مباشرة في `game_results`.

## هيكل المشروع

```
api/            دوال Vercel (scores, leaderboard, profile, games-play, app/[id]/*)
supabase/       migrations
src/pages       الصفحات والألعاب
src/game        محركات الألعاب (Three.js)
src/components  مكوّنات مشتركة
src/lib         طبقة الـ SDK (auth, db, storage, ...)
tests/          اختبارات الـ API
```

## الرخصة
MIT

**KING GAME — by Rashid / Alking.ai**
