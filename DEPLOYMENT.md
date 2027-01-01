# دليل النشر على GitHub و Render — صراع التيجان | Crown Clash

> **الحالة: تم النشر بنجاح ✅**
> - **GitHub:** https://github.com/tariq19991/crown-clash
> - **الرابط المباشر (Render):** https://crown-clash-w7is.onrender.com
> - **فحص الصحة:** https://crown-clash-w7is.onrender.com/healthz

هذا الدليل يشرح رفع المشروع إلى GitHub ثم نشره كخدمة ويب مجانية على Render والحصول على رابط لعب أونلاين يعمل على أي نطاق (Domain).

---

## 0) الملفات الجاهزة للنشر

| الملف | الوظيفة |
|---|---|
| `server.js` | يستمع على `process.env.PORT \|\| 3000` وعلى `0.0.0.0`، ويقدّم `/` و `/index.html` و `/engine.js` و `/assets/*` و `/assets/manifest.webmanifest` و `/favicon.ico` و `/healthz`، مع Socket.io على نفس الخادم (WebSocket + polling) |
| `package.json` | يحتوي `"scripts": { "start": "node server.js" }` و `"engines": { "node": "22.x" }` |
| `render.yaml` | ملف Blueprint جاهز: Web Service مجاني، `npm install` للبناء، `npm start` للتشغيل، فحص الصحة `/healthz` |
| `.gitignore` | يتجاهل `node_modules/` والملفات المؤقتة وملفات المثبّت `.exe` ومخرجات البناء |
| `index.html` | يتصل بـ Socket.io عبر `io()` بدون أي رابط ثابت — يستخدم تلقائياً نفس الدومين |

> ملاحظة: ملف المثبّت `CrownClash_Setup_1.0.50.exe` غير مرفوع للمستودع (مستبعد في `.gitignore`) لأنه ملف بناء كبير، وهو غير مطلوب للنسخة الأونلاين على Render.

---

## 1) الرفع إلى GitHub

### الطريقة الأولى: باستخدام Git (موصى بها)

ثبّت Git من <https://git-scm.com/download/win> ثم افتح Terminal داخل مجلد المشروع ونفّذ:

```bat
git init
git add .
git commit -m "Initial commit - Crown Clash 1.0.50"
git branch -M main
```

أنشئ مستودعاً جديداً فارغاً على GitHub باسم `crown-clash` (بدون README أو .gitignore حتى لا يحدث تعارض)، ثم:

```bat
git remote add origin https://github.com/USERNAME/crown-clash.git
git push -u origin main
```

استبدل `USERNAME` باسم حسابك على GitHub.

### الطريقة الثانية: GitHub CLI

```bat
gh auth login
gh repo create crown-clash --public --source=. --remote=origin --push
```

### الطريقة الثالثة: بدون Git (رفع يدوي من الموقع)

1. من GitHub اختر **New repository** → الاسم `crown-clash` → **Create repository**.
2. من صفحة المستودع اختر **uploading an existing file**.
3. اسحب ملفات المشروع من المجلد ما عدا:
   - مجلد `node_modules/` (كبير جداً وغير مطلوب)
   - ملفات `CrownClash_Setup_*.exe`
   - مجلد `installer/_payload_build/` و `installer/payload.zip`
4. اكتب رسالة الالتزام ثم **Commit changes**.

> تأكد من وجود الملفات التالية في جذر المستودع بعد الرفع: `index.html`، `engine.js`، `server.js`، `package.json`، `assets/`، `render.yaml`.

---

## 2) النشر على Render (مجاناً)

### الطريقة الأولى: Blueprint (تلقائية باستخدام `render.yaml`)

1. سجّل الدخول إلى <https://dashboard.render.com> (يمكنك التسجيل بحساب GitHub).
2. اضغط **New +** ثم **Blueprint**.
3. اختر مستودع `crown-clash` واضغط **Connect**.
4. سيتعرّف Render على ملف `render.yaml` ويعرض الخدمة:
   - **Name:** `crown-clash`
   - **Runtime:** Node
   - **Plan:** Free
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/healthz`
5. اضغط **Apply / Deploy Blueprint** وانتظر انتهاء البناء (عادة 1–3 دقائق).
6. بعد النجاح ستحصل على رابط مثل:

   ```
   https://crown-clash.onrender.com
   ```

   هذا هو رابط اللعب الأونلاين — يعمل على الحاسوب والهاتف.

### الطريقة الثانية: إنشاء Web Service يدوياً

1. **New +** → **Web Service** → اختر المستودع.
2. الإعدادات:
   - **Runtime:** Node
   - **Region:** Frankfurt (أقرب للشرق الأوسط) أو أي منطقة تفضلها
   - **Branch:** `main`
   - **Root Directory:** اتركه فارغاً
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
3. أضف متغير بيئة (اختياري لكن مستحسن): `NODE_ENV = production`.
4. **Health Check Path:** `/healthz` (من إعدادات الخدمة → Health Checks).
5. اضغط **Create Web Service**.

> لا تضبط متغير `PORT` يدوياً — Render يوفّره تلقائياً، والخادم يقرأ `process.env.PORT || 3000`.
> إصدار Node: Render يقرأ `"engines": { "node": "22.x" }` من `package.json`. يمكنك أيضاً تحديد `NODE_VERSION=22.x` من تبويب Environment.

---

## 3) التحقق بعد النشر

افتح الرابط `https://crown-clash.onrender.com` وتأكد من:

- ظهور شاشة التحميل ثم القائمة الرئيسية بالإنجليزية (اللغة الافتراضية بعد التثبيت، ويمكن التبديل إلى العربية بزر `ع`).
- فحص الصحة:

  ```
  https://crown-clash.onrender.com/healthz   →  ok
  https://crown-clash.onrender.com/engine.js →  200
  https://crown-clash.onrender.com/assets/manifest.webmanifest → 200 (application/manifest+json)
  ```

- اللعب ضد الذكاء: **Battle → Start Battle vs AI** يعمل بدون إنترنت إضافي.
- الأونلاين: Socket.io يعمل تلقائياً عبر نفس الدومين لأن الاتصال في الواجهة يستخدم `io()` بدون رابط ثابت.
  - الأونلاين **2 ضد 2**، ويكفي أن يمتلك كل لاعب **4 بطاقات** فقط (حتى 8 بطاقات مسموحة).
  - إذا لم يكتمل عدد اللاعبين الحقيقيين خلال **15 ثانية** من أول انضمام للطابور، يُكمل الخادم المقاعد الناقصة ببوتات ذكية تلقائياً (لاعب حقيقي واحد + 3 بوتات، أو 2 + 2، أو 3 + 1، أو 4 لاعبين حقيقيين بدون بوتات).
  - للتجربة: افتح تبويباً واحداً على الرابط، اضغط **Battle → Find Players** وانتظر 15 ثانية — ستبدأ المباراة مع 3 بوتات. ويمكن أيضاً فتح عدة تبويبات/أجهزة للعب مع أصدقاء حقيقيين والبوتات تكمل الناقص.

---

## 4) ملاحظات مهمة عن الخطة المجانية على Render

- **Cold Start:** الخدمة المجانية تنام بعد ~15 دقيقة بدون زيارات، وأول فتح بعدها قد يستغرق 30–60 ثانية للاستيقاظ.
- **WebSockets:** مدعومة على الخطة المجانية، لذا يعمل Socket.io بشكل طبيعي.
- **الحالة في الذاكرة:** الغرف والطوابير محفوظة في ذاكرة الخادم؛ خدمة واحدة (instance) تكفي. إعادة النشر أو إعادة تشغيل الخدمة تُصفّر الغرف الجارية.
- **حفظ اللاعب:** تقدم اللاعب محفوظ في LocalStorage داخل متصفح كل لاعب (`clashCards_save_v1`) وليس على الخادم.
- **النطاق المخصص (اختياري):** من إعدادات الخدمة في Render → **Custom Domains** يمكنك ربط نطاق خاص بك.

---

## 5) التحديثات المستقبلية

بعد ربط GitHub بـ Render مع `autoDeploy: true`، أي `git push` إلى الفرع الرئيسي يعيد النشر تلقائياً:

```bat
git add .
git commit -m "Update game"
git push
```

---

## 6) حل المشاكل الشائعة

| المشكلة | الحل |
|---|---|
| فشل البناء بسبب Node | تأكد من `"engines": { "node": "22.x" }` في `package.json` أو اضبط `NODE_VERSION=22.x` في Render |
| `Cannot find module 'express'` | تأكد من أن `node_modules/` غير مرفوع وأن Build Command هو `npm install` |
| الصفحة تفتح لكن الأونلاين لا يبدأ | تأكد من وجود **4 بطاقات على الأقل** في التشكيلة؛ الطابور ينتظر 15 ثانية ثم يكمل الناقص ببوتات تلقائياً |
| أول زيارة بطيئة | الخطة المجانية تنام؛ انتظر 30–60 ثانية ثم حدّث الصفحة |
| الصور أو الصوت لا تعمل بعد النشر | تأكد من رفع مجلد `assets/` كاملاً (بحجمه ~50MB) ضمن المستودع |
| بطء تحميل كبير | لا ترفع `node_modules/` أو ملفات `.exe` إلى GitHub؛ `.gitignore` يتكفل بذلك |
