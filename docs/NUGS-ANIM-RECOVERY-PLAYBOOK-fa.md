# NUGS Recovery Playbook — Entry Window / A-B-C

## اصل بازیابی
قاب پنجرهٔ ورود یک جزء مستقل از viewport است و زون‌های این مرحله فقط در مختصات داخلی آن تعریف می‌شوند. هر تغییر در HTML/CSS/JS باید snapshot سه‌فایلی داشته باشد.

## Snapshot پیش از اصلاح قاب و زون
- ID: ENTRY-WINDOW-THREE-ZONES-PRE-20261223
- Archive path: `03-PROJECT-ARCHIVES/NUGS/2026/ENTRY-WINDOW-THREE-ZONES-PRE-20261223/`
- Source base: `ee7143df60ce404253112b2ce2109a37741e406b`
- Manifest: `RECOVERY-MANIFEST-fa.md`
- Restore all three files together: `SOURCE-index.html`, `SOURCE-nu-scene-experience.css`, `SOURCE-nu-scene-experience.js`.

## مستند مرحله
- `docs/NUGS-ANIM-ZONE-TRACK-002-fa.md`
- تعریف قاب، خط بستر، محور قرمز، دو مرز فیروزه‌ای، زون‌های A/B/C و دلیل انتقال نقش مربع متحرک به B در آن ثبت شده است.

## محدودیت تغییر
مدت چرخهٔ 3.6s و زمان‌بندی پرش عمودی مربع B حفظ شده‌اند؛ مختصات افقی keyframeهای انتهایی برای قفل ماندن مربع روی محور قرمز اصلاح شده است. این مختصات را بدون ثبت snapshot و مستند جدید تغییر ندهید. مرورگر واقعی باید جداگانه بررسی شود؛ موفقیت تست سورس به‌تنهایی پذیرش بصری محسوب نمی‌شود.


## مرحلهٔ 003 — قفل محور و بهینه‌سازی انیمیشن
- مستند: `docs/NUGS-ANIM-ZONE-TRACK-003-fa.md`
- Snapshot پیش از اصلاح: `03-PROJECT-ARCHIVES/NUGS/2026/VERTICAL-CENTER-LOCK-PRE-20261223/`
- در این مرحله حلقهٔ RAF ترکینگ مربع حذف شده و حرکت عمودی مربع B فقط با CSS transform/opacity اجرا می‌شود. نوار بستر ثابت و ممتد است.
- بازیابی باید HTML/CSS/JS را از یک snapshot واحد انجام دهد.


## مرحلهٔ 004 — بازگرداندن حرکت راست‌به‌چپ جهان
- مرجع: `docs/NUGS-ANIM-ZONE-TRACK-004-fa.md`
- Snapshot پیش از اصلاح: `03-PROJECT-ARCHIVES/NUGS/2026/RIGHT-TO-LEFT-WORLD-PRE-20261223/`
- حرکت افقی فقط متعلق به بافت نوار بستر/جهان است؛ مربع B فقط عمودی تلمبه می‌کند و مرکز X آن قفل است.
- بازیابی HTML/CSS/مستندات از یک snapshot واحد انجام شود.


## مرحلهٔ 005 — قاب A/B/C بدون مربع و بدون حرکت پیستونی
- مرجع: `docs/NUGS-ANIM-ZONE-TRACK-005-fa.md`
- مبنا: فرم قاب و زون‌های مرحلهٔ 002؛ این مرحله عمداً هر دو مربع و تمام حرکت‌های وابسته به آن‌ها را حذف می‌کند.
- Snapshot پیش از اصلاح: `03-PROJECT-ARCHIVES/NUGS/2026/SQUARE-FREE-ENTRY-WINDOW-PRE-20261223/`
- هر دو مربع از DOM حذف شده‌اند؛ CSS فاقد selector/keyframe مربع و حرکت بستر است.
- خط بستر، قاب، محور قرمز و مرزهای فیروزه‌ای ثابت‌اند. JS نیز فاقد حلقهٔ RAF و رویداد ترکینگ مربع است.
- پذیرش بصری مرورگر هنوز مستقل از تست ساختاری است.


## مرحلهٔ 013 — پین ثابت نقاط A/B/C
- مرجع: `docs/NUGS-ANIM-TRACK-013-fa.md`
- A در 83.333333%، B در 50% و C در 16.666667% خط بستر پین می‌شوند.
- B دقیقاً محل تقاطع محور قرمز عمودی با خط بستر است.
- نقاط ثابت‌اند؛ حرکت مرحله‌ای/چرخه‌ای و انیمیشن حذف شده است.
- مربع‌ها در DOM حضور ندارند.
- Snapshot پیش از تغییر: `03-PROJECT-ARCHIVES/NUGS/2026/ABC-BASELINE-POINTS-PRE-20261224/`
