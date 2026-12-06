# SUD DEMO Player — موقع تشغيل ديموهات CS 1.6

موقع مشاهدة ديموهات Counter-Strike 1.6 داخل المتصفح (three.js / WebGL عبر مكتبة `cs-viewer` المبنية على GoldSrc أصلي)،
بتصميم مطابق لموقع sudnation.ro (hero-es، القائمة الجانبية، بطاقات panel-es، خط Exo 2).

## التشغيل محلياً

```
python3 -m http.server 8000
```

ثم افتح http://localhost:8000/ (لا يعمل بفتح index.html مباشرة — يحتاج خادم ملفات لأسباب CORS).

## المحتويات

- `index.html` — الموقع (البطاقات + نافذة العرض + رفع ملف محلي + أداة تسجيل MP4)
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
| sprites/, gfx/, overviews/ | سبرايتات، صور، خرائط مصغرة (radar) |
| env/ | كل السكاي بوكس (.tga/.bmp) بأسماء lowercase + نسخ احتياطية بحالة الأحرف الأصلية (dustUP.tga ...) |
| wads/ | كل ملفات .wad الأصلية (halflife.wad، cstrike.wad، ...) |

ملاحظة: BSP الإقليمي لـ GoldSrc لا يحتوي خامات إلا إذا دُمجت — لذا الخرائط القادمة من خادم Valve
كان ينقصها الخامات (de_amr على سبيل المثال: 32 خامة مفقودة). السكريبت `patch_bsp.py` يدمجها
من الـWADs الأصلية فتصبح الخريطة مكتملة العرض في المتصفح.

## الرفع إلى R2

```
export R2_ACCOUNT_ID=... R2_ACCESS_KEY_ID=... R2_SECRET_ACCESS_KEY=...
python3 scripts/upload_r2.py assets
```

(مسؤول الموقع: المفاتيح المعروضة في أي محادثة تُعتبر مكشوفة — بدّلها من لوحة Cloudflare.)

## الديموهات

`demos/` على R2 فقط — الموقع يعرض الديموهات المدرجة في `DEMOS` داخل `index.html`.
الديموهات الرسمية لآرشيف sudnation.ro: https://sudnation.ro/demos
