# SUD DEMO Player — موقع تشغيل ديموهات CS 1.6

## التشغيل
python3 -m http.server 8000
ثم افتح http://localhost:8000/

(لا يعمل بفتح index.html مباشرة — يحتاج خادم ملفات لأسباب CORS)

## المحتويات
- index.html — الموقع (بطاقات الديموهات + مودال التشغيل + رفع ملف محلي)
- cs-viewer.js — مكتبة العارض ثلاثي الأبعاد (مبنية من github.com/Elkhan-Isayev/cs-viewer، MIT)
- ext_wall.dem, charlie_kirk_wall.dem — ديموهات حقيقية من sudnation.ro/demos
- assets/
  - maps/ — ملفات BSP (de_amr, de_tuscan32) من ds-servers.com
  - env/ — سكاي بوكس (تدرجات بديلة مصنوعة محلياً)
  - models/player/ — نماذج اللاعبين (urban, arctic, terror من ds-servers؛ sas نسخة urban)
  - models/ — نماذج الأسلحة (p_deagle, p_mp5, p_famas, p_hegrenade)
  - sound/ — أصوات بديلة مولّدة برمجياً
