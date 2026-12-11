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

لوحة تحكم بنفس تصميم لوحة sudvotemap — محمية بعنوان IP فقط (بدون كلمة مرور، نفس نظام sudvotemap؛ القيم: env `ADMIN_IPS` + قائمة قابلة للتعديل في KV `adm:ips`). تتحكم فوراً في: نصوص الهيرو، شريط الإعلان الذهبي، سطر الفوتر، زر التبرع (إظهار/إخفاء + لون)، عناوين المحافظ CryptoPay وتيليجرام/الإيميل. الإعدادات تُخزَّن في KV `sud-demo-config` (`site:cfg`) وتصل الصفحة عبر `api/site` (استقصاء كل 15 ثانية).

## المحتويات

- `index.html` — الموقع (البطاقات + نافذة العرض + رفع ملف محلي + أداة تسجيل MP4 + نافذة التبرع)
- `ext.html` — صفحة رابط خاص لعرض ديمو واحد (بنفس تصميم SUD)
- `admin.html` — لوحة التحكم (IP-gated)
- `functions/api/` — `site.js` (الإعدادات العامة) + `admin.js` (حفظ/عناوين مسموحة)
- `cs-viewer.js` — مكتبة العارض (مبنية من github.com/Elkhan-Isayev/cs-viewer، MIT)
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
