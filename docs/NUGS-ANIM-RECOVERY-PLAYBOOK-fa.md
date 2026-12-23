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
keyframeهای حرکت مربع B و چرخهٔ 3.6s در این مرحله نباید بدون درخواست صریح تغییر کنند. مرورگر واقعی باید جداگانه بررسی شود؛ موفقیت تست سورس به‌تنهایی پذیرش بصری محسوب نمی‌شود.
