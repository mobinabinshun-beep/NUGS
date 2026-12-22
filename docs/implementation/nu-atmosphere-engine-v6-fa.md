# موتور اتمسفر N.U — V6.0.1

وضعیت: پیاده‌سازی اولیه در شاخه آزمایشی؛ نیازمند آزمون بصری روی مرورگر و دستگاه واقعی.

## معماری
موتور اتمسفر یک زیرموتور رندر مستقل است و کالیبراسیون جداگانه انجام نمی‌دهد. پس از کالیبراسیون مرکزی، با شناسه `sky` در `NUResourceManager` ثبت می‌شود و سهمیه را از callback دریافت می‌کند.

## لایه‌ها
- L01: Sky Foundation
- L02: Spatial Depth
- L03: Atmospheric Scattering
- L04: Far Cloud System
- L05: Mid Cloud System
- L06: Near Cloud System
- L07: Shadow & Density
- L08: Atmosphere & Weather
- L09: Surface Texture
- L10: Final Rendering

هیچ خورشید، ماه، ستاره، سیاره یا منبع نور قابل مشاهده‌ای در SVG وجود ندارد.

## پروفایل‌ها
A00 Default Deep Sky (پیش‌فرض)، A01 Neutral، A02 Deep Cinematic، A03 Soft Morning، A04 Overcast، A05 Storm Density، A06 Mist، A07 Midnight Blue، A08 Steel و A09 Minimal.

## کیفیت
سطوح ۱ تا ۱۰ به‌صورت مستقل تعریف شده‌اند و بر شدت بافت، تراکم ابرهای نزدیک/میانی/دور، تاری و حرکت اثر می‌گذارند. مقدار پیش‌فرض ۷ است. بودجه موتور آسمان از مدیر منابع دریافت می‌شود؛ تنظیم دستی کیفیت از API نیز ممکن است.

## اتصال صفحه
`index.html` پس از تکمیل کالیبراسیون، `NUAtmosphere.start(manager)` را فراخوانی می‌کند. پس‌زمینه اتمسفری در یک عنصر ثابت و پشت محتوای صفحه قرار می‌گیرد.

## API
- `NUAtmosphere.start(manager, options)`
- `NUAtmosphere.setProfile("A00" ... "A09")`
- `NUAtmosphere.setQuality(1..10)`
- `NUAtmosphere.refresh(context)`
- `NUAtmosphere.getStatus()`
- `NUAtmosphere.destroy()`

## محدودیت نسخه
مه/ابر/تراکم در این نسخه با SVG و گرادیان/فیلترهای سبک نمایش داده می‌شوند؛ آب‌وهوای واقعی، بارش ذراتی و تولید ابر پویا هنوز پیاده‌سازی نشده است. وضعیت آب‌وهوا فعلاً حالت نمایشی/پروفایل است و به سرویس هواشناسی متصل نیست. انیمیشن حرکت ابرها ساده و CSS-based است.

## آزمون
صفحه `tests/atmosphere-engine.test.html` آزمون‌های ساختار لایه‌ها، پروفایل‌ها، کیفیت و عدم وجود اجرام آسمانی را اجرا می‌کند. آزمون بصری، FPS و مصرف حافظه باید در مرورگرهای هدف انجام شود.
