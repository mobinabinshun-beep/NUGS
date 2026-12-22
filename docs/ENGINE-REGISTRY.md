# NUGS Engine Registry & First-Contact Contract

**شناسه:** NUGS-DOC-REG-001  
**دامنه:** مسیر ورود کاربر و موتورهای دیداری پایه  
**مخزن:** https://github.com/mobinabinshun-beep/NUGS  
**صفحه ورود:** https://mobinabinshun-beep.github.io/NUGS/

## تعریف تجربه ورود

صفحه NUGS تجربه نخستین مواجهه کاربر است. قاب اولیه، دید اول‌شخص دارد؛ دوربین با yaw=0 و pitch=0 رو به شمال حقیقی آغاز می‌شود. در قرارداد تصویری، نصف‌النهار شمال در مرکز افقی قاب قرار می‌گیرد. این سند قرارداد معماری و ارجاع تیم است، نه ادعای صحت نجومی یا تکمیل تجربه سه‌بعدی.

## شناسه و مالکیت موتور‌ها

| شناسه | موتور | مالکیت | وضعیت |
|---|---|---|---|
| NUGS-ATM-FOUNDATION-001 | NUAtmosphereEngine | آسمان، ابر، مه، scattering، افق و زمینه جوی | پایه موجود؛ تست دیداری نهایی لازم |
| NUGS-CE-FOUNDATION-001 | NUCelestialEngine | لایه شفاف اجرام، anchor شمال/قطبیس، pan دوربین | یکپارچه‌سازی preview؛ اپمریس در انتظار |
| NUGS-BOOT-001 | index.html / Engine Hub | ترتیب بارگذاری و شروع موتور‌ها | اتصال کد انجام شده |

## اسناد مرجع

- [Atmosphere 360 Foundation](./ATMOSPHERE-360-FOUNDATION.md) — معماری آسمان پیوسته و مرزبندی لایه جوی.
- [Celestial Engine Foundation](./CELESTIAL-ENGINE-FOUNDATION.md) — مختصات XYZ، ناظر، دوربین اول‌شخص، قطبیس و قرارداد overlay.
- [Celestial SVG Preview](../src/celestial/celestial-layer-preview.svg) — پیش‌نمایش XML/SVG.
- [Celestial Runtime](../src/celestial/celestial-engine.js) — موتور بارگذاری و کنترل دوربین.
- [Celestial CSS](../src/celestial/celestial.css) — لایه‌بندی بصری overlay.
- [Runtime entry](../index.html) — نقطه اتصال در صفحه ورود.

## قرارداد مختصات مشترک

- XYZ راست‌دست؛ X شرق، Y بالا، Z جنوب؛ شمال برابر -Z.
- ناظر پیش‌فرض: (0.5609, 0, 2.0) متر.
- سطح مبنای دریا: Y=0؛ زیر آب Y<0؛ بالای آب Y>0.
- Y ناظر، ارتفاع چشم نیست؛ eye-height باید پارامتر جداگانه باشد.
- مختصات X/Z محلی‌اند و بدون ژئودزی/latitude-longitude به مکان زمینی تبدیل نمی‌شوند.
- عرض جغرافیایی برای ارتفاع واقعی قطبیس لازم است؛ نقطه ثابت SVG صرفاً preview anchor است.

## قواعد جلوگیری از انحراف تیم

1. موتور اجرام حق رسم دوباره آسمان، ابر، مه، افق یا scattering را ندارد.
2. هیچ مختصات هنری SVG نباید به‌عنوان مختصات نجومی زنده استفاده شود.
3. هر داده نجومی باید timestamp/UTC، latitude، longitude و منبع/نسخه مدل داشته باشد.
4. occlusion اجرام پشت ابرها باید از طریق قرارداد داده‌ای با اتمسفر انجام شود، نه کپی‌کردن سیستم ابر.
5. روشنایی خورشید/ماه تا تست مستقل Lighting Adapter غیرفعال بماند.
6. تغییر قرارداد XYZ یا datum دریا باید هم‌زمان در هر دو سند موتور و این رجیستری ثبت شود.

## وضعیت آزمون

- بررسی syntax جاوااسکریپت موتور V8.1: PASS.
- بررسی اتصال stylesheet، script و ثبت موتور در Engine Hub: PASS.
- بررسی ساختار متنی SVG: PASS؛ آزمون رندر واقعی مرورگر انجام نشده.
- آزمون visual seam، موبایل، عملکرد، occlusion و صحت اپمریس: PENDING.

## مسیر توسعه

1. آزمون واقعی صفحه ورود و overlay روی اتمسفر.
2. آزمون yawهای 0/90/180/270/359 درجه و pitch.
3. تعیین latitude/longitude/UTC معتبر برای ناظر.
4. افزودن اپمریس خورشید، ماه، سیارات و ستاره‌ها و تبدیل به azimuth/elevation.
5. اتصال occlusion ابر و lighting adapter.
6. تأیید موبایل، reduced motion و بودجه منابع.
