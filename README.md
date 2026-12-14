# SUD DEMO Player — موقع تشغيل ديموهات CS 1.6

موقع مشاهدة ديموهات Counter-Strike 1.6 داخل المتصفح (WebGL عبر مكتبة `cs-viewer` المبنية على GoldSrc أصلي)،
بتصميم **نظام SUD الموحّد المطابق لموقع sudvotemap.pages.dev** (ترويسة ثابتة، ألوان تركوازية، خط Rubik).

## الترابط مع موقع Votemap

- **روابط متبادلة**: زر «Votemap» في الترويسة والفوتر + زر في موقع votemap يعيد إلى هنا.
- **زر التبرع (CryptoPay)** في الترويسة والفوتر — نفس النافذة المنبثقة في votemap
  (USDT على TRC-20 / BEP-20، رمز QR، نسخ العنوان، تحذير الشبكة).
- **الإعدادات من لوحة votemap**: عنواني المحافظ، تشغيل/إيقاف الزر ولونه تُدار من
  لوحة تحكم sudvotemap وتصل هنا عبر `https://sudvotemap.pages.dev/api/site` (poll كل 15 ثانية).

## التشغيل محلياً

```
python3 -m http.server 8000
```

ثم افتح http://localhost:8000/ (لا يعمل بفتح index.html مباشرة — يحتاج خادم ملفات لأسباب CORS).

## اللوحة (admin.html)

لوحة تحكم بنفس تصميم لوحة sudvotemap — محمية بعنوان IP فقط (بدون كلمة مرور ولا مفاتيح، نفس نظام sudvotemap؛ القيم: env `ADMIN_IPS` + قائمة قابلة للتعديل في KV `adm:ips`). تتحكم فوراً في: نصوص الهيرو، شريط الإعلان الذهبي، سطر الفوتر، زر التبرع (إظهار/إخفاء + لون)، عناوين المحافظ CryptoPay وتيليجرام/الإيميل، وتأثيرات FX الحية (اسم الموقع المتحرك، غلاف الهيرو، خلفية الموقع، ألوان كل نص). الإعدادات تُخزَّن في KV `sud-demo-config` (`site:cfg`) وتصل الصفحة عبر `api/site` (استقصاء كل 15 ثانية).

## إدارة الديموهات (من اللوحة)

قسم «الديموهات» في اللوحة يدير قائمة الديموهات المنشورة بالكامل:

- **رفع ونشر**: ملف `.dem` حتى 40 MiB إلى R2 (`demos/published/<uuid>.dem`) مع قراءة الخريطة والمدة تلقائياً من ترويسة HLDEMO، ثم يُضاف للموقع فوراً.
- **القائمة**: سهم منسدل أو النقر على صف أي ديمو — تنزل معلوماته للنموذج (اللاعب/العنوان، السبب، السيرفر، الخريطة، المدة، الحجم، التاريخ، بواسطة، قائمة اللاعبين).
- **تعديل وحفظ**: الحفظ يحدّث القائمة المُدارة في KV `site:demos` ويظهر على الموقع خلال ثوانٍ.
- **حذف**: من القائمة فقط، أو مع حذف الملف نهائياً من R2 (اختياري).
- المصدر العام للموقع هو `GET /api/demos`؛ إن كانت القائمة المُدارة فارغة يعرض الموقع الديموهات المدمجة كاحتياط آمن.

## ميزات العارض (ESP + الإضاءة)

- **ESP من بعيد**: صناديق اللاعبين وأسماؤهم تظهر الآن حتى مسافة 9000 وحدة (كانت 2600) — أي تظهر للاعبين من بعيد بوضوح، مع صناديق أدنى حجمًا وخطوط أسمك عند المدى البعيد. زر `X` لإظهار/إخفاء ESP.
- **زر الإضاءة ☀**: يبدّل الإضاءة بين عادي (1.1) → ساطع (2.1) → داكن (0.55)، ويُعاد تطبيقه تلقائياً بعد تحميل كل خريطة. اختصار: زر `L` أو السحب على شريط الإضاءة.

## المحتويات

- `index.html` — الموقع (البطاقات + نافذة العرض + رفع ملف محلي + أداة تسجيل MP4 + نافذة التبرع)
- `ext.html` — صفحة رابط خاص لعرض ديمو واحد (بنفس تصميم SUD)
- `admin.html` — لوحة التحكم (IP-gated)
- `functions/api/` — `site.js` (الإعدادات العامة + FX) + `admin.js` (حفظ/عناوين مسموحة/رفع الديموهات) + `demos.js` (قائمة الديموهات العامة وإدارة اللوحة) + `_demos_lib.js` (المكتبة المشتركة: KV + R2 + تحليل HLDEMO)
- `fx.css` — أنماط تأثيرات FX الحية المشتركة بين الموقع واللوحة
- `cs-viewer.js` — مكتبة العارض (مبنية من github.com/Elkhan-Isayev/cs-viewer، MIT) + إضافات SUD: ESP من بعيد، زر الإضاءة، أسماء ثابتة الحجم
- `scripts/upload_r2.py` — رفع مجلد `assets/` إلى Cloudflare R2 (يُستدعى بمتغيرات البيئة R2_ACCOUNT_ID / R2_ACCESS_KEY_ID / R2_SECRET_ACCESS_KEY)
- `scripts/patch_bsp.py` — إدماج كل خامات WAD غير المضمّنة داخل BSP (v30) حتى تظهر الخريطة كاملة بدون ملفات WAD خارجية
- `scripts/dem_info.py` — طباعة الخريطة والمدة الزمنية لأي ملف `.dem`

## الأصول (موجودة على R2، bucket `sud-demos`، المسار `assets/`)

المجموعة الكاملة من ملفات اللعبة الأصلية، محمّلة من **خادم Valve الرسمي المجاني (HLDS، التطبيق 90 عبر Steam)**:

| النوع | المحتوى |
| --- | --- |
| maps/ | كل خرائط CS الرسمية + Half-Life + الخرائط المخصصة (de_amr, de_tuscan32) — **كلها مُدمجة الخامات** |
| models/ | كل النماذج (لاعبين، أسلحة p_/v_/w_) — cstrike + valve |
| sound/ | كل الأصوات — cstrike + valve |

## Development tests

- `scripts/stub_demo_api.py` — local stub of the Pages Functions APIs
  (config, whoami, demos, screens, bans) serving the real `admin.html`/`index.html`.
- `scripts/v109_smoke_test.mjs` — Playwright smoke suite over the stub
  (panel gate, demo cards, upload scan + recorder name-similarity, screens,
  bans, pickers, FX). Requires playwright: `npm i playwright && npx playwright install chromium`.
  Run: `python3 scripts/stub_demo_api.py &` then `node scripts/v109_smoke_test.mjs` (expects 29/29).
