# N.U Atmosphere Engine — 360° Foundation (V6.1)

## هدف
ساخت پس‌زمینه آسمان پیوسته و بدون مرز قابل مشاهده برای لایه اول NUGS. این نسخه فقط محیط جوی را می‌سازد؛ اجرام آسمانی عمداً خارج از محدوده‌اند.

## مرحله ۱ — معماری ۳۶۰ درجه
- ابرهای دور و میانی داخل یک الگوی SVG تکرارشونده با عرض ۱۹۲۰ واحد قرار گرفته‌اند.
- گروه پانوراما دو کاشی همسان را کنار هم نگه می‌دارد.
- انیمیشن از صفر تا جابه‌جایی دقیق یک کاشی حرکت می‌کند؛ فریم پایانی از نظر تصویری با فریم آغازین معادل است.
- این پیوستگی افقی، چرخش ۳۶۰ درجه پانوراما را شبیه‌سازی می‌کند؛ هندسه کروی واقعی یا WebGL نیست.

## مرحله ۲ — پوشش صفحه و نبود لبه
- ریشه اتمسفر با position: fixed و ابعاد viewport تمام صفحه را می‌پوشاند.
- preserveAspectRatio="xMidYMid slice" نسبت تصویرهای متفاوت را پوشش می‌دهد.
- overflow:hidden فقط بیرون قاب نمایش را می‌بُرد؛ مرز tile درون تصویر قابل مشاهده نیست.
- پس‌زمینه مستقل از پیمایش محتوای صفحه باقی می‌ماند؛ کاربر با اسکرول به انتهای آسمان نمی‌رسد.

## مرحله ۳ — لایه‌بندی
1. رنگ پایه آسمان
2. عمق و تیرگی جوی
3. پراکندگی و مه دوردست
4. ابرهای دور، پانورامای پیوسته
5. ابرهای میانی، پانورامای پیوسته با حرکت معکوس
6. حجم نزدیک
7. سایه عمقی
8. مه جوی
9. بافت دانه‌ای
10. قاب‌بندی بسیار ملایم

## مرحله ۴ — کنترل و سازگاری
- API قبلی حفظ شده است: start، setProfile، setQuality، refresh، destroy و getStatus.
- پروفایل‌ها و اتصال به NUResourceManager دست‌نخورده باقی مانده‌اند.
- prefers-reduced-motion و توقف در پس‌زمینه مرورگر رعایت می‌شوند.
- کیفیت پایین می‌تواند بافت و ابر نزدیک را حذف کند.

## مرحله ۵ — محدودیت‌های صریح
- این نسخه یک پانورامای دوبعدی تکرارشونده است، نه آسمان کروی سه‌بعدی با دوربین آزاد.
- کیفیت «بدون مرز» به معنای نبود seam قابل مشاهده در اتصال افقی و نبود انتهای پیمایش است؛ نه نامحدود بودن فیزیکی پیکسل‌ها.
- نمایش SVG filter و انیمیشن باید روی مرورگرهای هدف و دستگاه‌های ضعیف آزموده شود.

## آزمون پذیرش
- [ ] اتصال tile در مرز افقی بدون پرش
- [ ] پوشش کامل موبایل و دسکتاپ، portrait و landscape
- [ ] عدم نمایش نوار خالی هنگام resize و تغییر نسبت تصویر
- [ ] نبود خورشید، ماه، ستاره، سیاره و منبع نور
- [ ] توقف حرکت با reduced motion و هنگام مخفی بودن صفحه
- [ ] حفظ عملکرد پروفایل‌ها و سهمیه Resource Manager
- [ ] بررسی FPS و مصرف حافظه در موبایل واقعی


## N.U Celestial Layer — قرارداد اتصال (V2 Preview)

### هدف و مرزبندی
- فایل پیش‌نمایش: `src/celestial/celestial-layer-preview.svg`
- این SVG یک overlay شفاف است؛ رنگ پایه آسمان، ابرها، مه، scattering و افق را از Atmospheric Foundation نمی‌گیرد و بازنویسی نمی‌کند.
- اجرام، ستاره‌ها، کهکشان و سحابی در این لایه نمایش داده می‌شوند. کانال نور اجرام فقط به‌صورت معنایی تعریف شده و تا زمان ساخت Lighting Adapter نباید اتمسفر را تغییر دهد.

### دستگاه مختصات و مرجع کاربر
- دستگاه مختصات جهان: XYZ، واحد متر.
- مرجع فعلی کاربر: X=0.5609m، Z=2.0m و Y=0m به‌عنوان فرض فعلی فایل؛ اگر مقدار Y کاربر بعداً مشخص شود، فقط user-reference تغییر می‌کند.
- سطح دریا/اقیانوس: Y=0m.
- زیر سطح دریا: Y منفی؛ ارتفاع‌های بالاتر از سطح دریا Y مثبت.
- این قرارداد مختصات جهان است؛ مختصات پیکسلی SVG معادل مختصات جهان نیست.

### دوربین اول‌شخص و پروجکشن
- تصویر نهایی باید از دید دوربین اول‌شخص ساخته شود.
- موقعیت دوربین از user-reference و جهت دید از yaw/pitch/roll دوربین گرفته می‌شود.
- نگاشت پیش‌نمایش فعلی equirectangular با گستره افقی 360 درجه است؛ این فایل به‌تنهایی world-to-screen projection واقعی را اجرا نمی‌کند.
- گام اجرایی بعدی، ساخت `NUCelestialCameraAdapter` است تا مختصات XYZ اجرام را با ماتریس دوربین به مختصات صفحه تبدیل کند. مختصات نمونه اجرام در SVG صرفاً anchorهای هنری‌اند و اپمریس نجومی واقعی نیستند.

### اتصال به Atmospheric Engine
1. ترتیب ترکیب: Atmospheric Foundation در پایین، Celestial Overlay در بالا.
2. Celestial Overlay باید transparent بماند و فقط آسمان بالای خط افق تصویری را clip کند.
3. ابرها و haze متعلق به Atmospheric Engine هستند؛ برای عمق واقعی، بعداً می‌توان یک occlusion pass تعریف کرد تا اجرام پشت ابرها کم‌رنگ شوند.
4. کانال‌های `sun-key`, `moon-fill`, `reflected-only` صرفاً قراردادند؛ تا زمان ساخت adapter هیچ تغییر نوری روی اتمسفر اعمال نمی‌کنند.
5. سطح دریا در جهان Y=0 است؛ خط افق 850px در این SVG فقط جایگاه تصویری پیش‌نمایش است و نباید به‌عنوان Y=0 متر تفسیر شود.

### وضعیت و محدودیت
- این فایل پیش‌نمایش XML/SVG با لایه‌بندی و metadata سازگار با N.U است.
- هنوز به موتور اصلی تزریق نشده و camera adapter، occlusion و lighting response runtime پیاده‌سازی نشده‌اند.
- نمونه موقعیت اجرام برای تست هنری است؛ برای آسمان علمی/زمان‌مند باید داده‌های ephemeris و زمان/مکان جهان فراهم شود.

### چک‌لیست پذیرش Celestial V2
- [ ] SVG معتبر و بدون خطای XML
- [ ] لایه شفاف و بدون بازنویسی رنگ/ابرهای اتمسفر
- [ ] اتصال افقی 360 درجه بدون seam در ستاره‌ها
- [ ] camera adapter و تبدیل XYZ به screen-space
- [ ] حفظ Y=0 به‌عنوان سطح دریا و Y منفی زیر آب
- [ ] occlusion اجرام پشت ابرها
- [ ] کانال نور خورشید/ماه بدون نشت به لایه اتمسفر تا زمان فعال‌سازی adapter
- [ ] تست مرورگر، موبایل، resize و کارایی


## N.U Celestial Layer V2 — دوربین شمال‌سو و قرارداد XYZ

### مرجع مختصات جهان
- دستگاه مختصات: XYZ راست‌دست، واحد متر.
- مرجع فعلی دوربین/کاربر: X=0.5609m، Z=2.0m و Y=0m به‌صورت مقدار موقت تا زمان تعیین ارتفاع واقعی دوربین.
- سطح آب دریا و اقیانوس: Y=0m؛ Y مثبت بالای سطح آب و Y منفی زیر سطح آب.
- مقدار X/Z موقعیت کاربر است، نه موقعیت اجرام آسمانی؛ اجرام باید در مختصات جهان مستقل تعریف شوند.
- مختصات پیکسلی SVG (از جمله y=850 برای افق پیش‌نمایش) هرگز معادل ارتفاع متری Y=0 نیست.

### دوربین اول‌شخص و جهت آغازین
- حالت نمایش: First-person؛ خروجی باید از موقعیت دوربین کاربر رندر شود.
- جهت آغازین: شمال جغرافیایی، yaw=0°، pitch=0° و roll=0°؛ قرارداد زاویه باید در Camera Adapter ثابت و مستند بماند.
- مرکز افقی پانورامای پیش‌نمایش x=960 نشان‌دهنده راستای شمال در حالت آغازین است.
- ستاره قطبی (Polaris) مرجع بصری شمال سماوی است. آزیموت آن نزدیک صفر است؛ ارتفاع ظاهری آن باید از عرض جغرافیایی ناظر/داده مکان محاسبه شود.
- جایگاه پیکسلی Polaris در SVG صرفاً anchor پیش‌نمایش است؛ موقعیت نهایی باید توسط دوربین و مختصات مکانی تعیین شود. عرض جغرافیایی هنوز در این قرارداد مقداردهی نشده است.

### اتصال دو موتور
- src/atmosphere/atmosphere-engine.js مالک رنگ آسمان، ابرها، مه، scattering و عمق جوی باقی می‌ماند.
- src/celestial/celestial-layer-preview.svg یک overlay شفاف بالای اتمسفر است و نباید پس‌زمینه یا ابرها را بازنویسی کند.
- لایه اجرام فقط در محدوده آسمان بالای خط افق تصویری clip می‌شود؛ خط افق تصویری با سطح دریای جهان یکی نیست.
- برای نسخه اجرایی، NUCelestialCameraAdapter باید موقعیت XYZ اجرام را با yaw/pitch/roll و projection پانورامای 360 درجه به screen-space تبدیل کند.
- ابرپوشانی اجرام با ابرها نیازمند occlusion pass از اتمسفر است؛ تا آن زمان ترتیب لایه‌ها صرفاً overlay است.
- کانال‌های نور خورشید/ماه در پیش‌نمایش معنایی‌اند؛ NUAtmosphereLightingAdapter هنوز فعال نشده و نباید نور اجرام را به اتمسفر تزریق کند.

### اعتبار علمی و محدوده پیش‌نمایش
- خورشید، ماه، سیاره، کهکشان و سحابی در این SVG برای کشف کیفیت بصری anchor هنری هستند، نه موقعیت نجومی زنده.
- برای تطبیق واقعی آسمان با زمان و مکان باید تاریخ/زمان، مختصات جغرافیایی ناظر و داده اپمریس وارد شوند.
- SVG نمای 360 درجه را به‌صورت پانورامای دوبعدی equirectangular نمایش می‌دهد؛ به‌تنهایی دوربین سه‌بعدی آزاد یا جهان فیزیکی را شبیه‌سازی نمی‌کند.

### چک‌لیست مرحله بعد
- [ ] تعیین مقدار Y واقعی دوربین و عرض/طول جغرافیایی ناظر
- [ ] پیاده‌سازی NUCelestialCameraAdapter و تبدیل XYZ به screen-space
- [ ] محاسبه ارتفاع Polaris از عرض جغرافیایی و نگاشت آن به تصویر
- [ ] جایگزینی anchorهای هنری اجرام با اپمریس واقعی در صورت نیاز
- [ ] پیاده‌سازی occlusion اجرام پشت ابرها
- [ ] فعال‌سازی کنترل‌شده کانال‌های نور پس از ساخت Lighting Adapter
- [ ] تست seam پانوراما، چرخش دوربین، موبایل و مرورگرهای هدف


## N.U Celestial Engine V3 — قرارداد نهایی پیش‌نمایش و دوربین

### فایل و جایگاه در ترکیب
- فایل پیش‌نمایش XML/SVG: \`src/celestial/celestial-layer-preview.svg\`.
- این فایل یک overlay شفاف است و باید بعد از Atmospheric Foundation در ترتیب رندر قرار گیرد.
- مالک رنگ پایه آسمان، ابرها، مه، پراکندگی نور جوی و افق فقط \`NUAtmosphereEngine\` است.
- Celestial Engine فقط ستاره‌ها، اجرام، سحابی و کهکشان را رسم می‌کند؛ هیچ مستطیل پس‌زمینه یا هندسه ابری در این لایه مجاز نیست.
- محدوده clip در y=850 فقط مرز تصویری پیش‌نمایش است و با سطح آب جهان ارتباط متری ندارد.

### قرارداد مختصات XYZ
- دستگاه مختصات راست‌دست و واحد متر است.
- برای ثابت ماندن قرارداد دوربین: +X شرق، +Y بالا، +Z جنوب و جهت شمال برابر -Z تعریف می‌شود.
- موقعیت مرجع کاربر: X=0.5609m، Z=2.0m.
- Y موقعیت کاربر در فایل فعلی مقدار 0m و صرفاً placeholder سطح دریاست؛ ارتفاع واقعی دوربین هنوز جداگانه باید تعیین شود.
- سطح آب دریا/اقیانوس: Y=0m؛ Y مثبت بالای سطح آب و Y منفی زیر سطح آب است.
- مختصات پیکسلی SVG یا anchorهای هنری، مختصات فیزیکی جهان نیستند. مقادیر world-x/y/z اجرام تا زمان ورود داده واقعی صرفاً نمونه‌های art-direction هستند.

### دوربین اول‌شخص و جهت آغازین
- نوع دوربین: First-person؛ مبدأ دوربین از مرجع کاربر و جهت آن از yaw/pitch/roll خوانده می‌شود.
- وضعیت آغازین: forward=north، yaw=0°، pitch=0°، roll=0°.
- با قرارداد محورهای این سند، شمال برابر -Z است؛ این قرارداد باید در هر Camera Adapter و موتور جهان یکسان بماند.
- مرکز افقی پیش‌نمایش x=960 نشان‌دهنده راستای شمال در حالت آغازین است.
- Polaris مرجع جهت شمال سماوی است؛ آزیموت آن نزدیک صفر است اما ارتفاع آن باید از عرض جغرافیایی ناظر محاسبه شود.
- y=230 برای Polaris فقط anchor بصری پیش‌نمایش است و نباید در runtime به‌عنوان ارتفاع قطعی استفاده شود. عرض جغرافیایی/مکان ناظر هنوز وارد نشده است.

### پانورامای ۳۶۰ درجه و اتصال اتمسفر
1. پس‌زمینه ستاره‌ای از pattern افقی 1920 واحدی ساخته شده و نقاط لبه چپ/راست به‌صورت جفت تعریف شده‌اند تا اتصال tile در مرز افقی پیوسته بماند.
2. در نمای equirectangular، 360 درجه افقی معادل یک دور کامل است؛ مرکز x=960 در yaw=0 راستای شمال است.
3. تغییر yaw باید از طریق \`NUCelestialCameraAdapter\` انجام شود؛ جابه‌جایی مستقل و تصادفی اجرام در SVG ممنوع است.
4. اجرام نزدیک/قابل‌تشخیص باید از مختصات جهان به مختصات دوربین و سپس screen-space تبدیل شوند. anchorهای فعلی صرفاً برای کشف کیفیت بصری‌اند.
5. برای ادغام واقعی با ابرها، Atmospheric Engine باید depth/occlusion mask صادر کند تا اجرام پشت ابرها به‌درستی پوشیده شوند؛ تا قبل از آن overlay بودن به معنی عبور بصری اجرام از ابرهاست.
6. کانال‌های \`sun-key\`، \`moon-fill\` و \`reflected-only\` صرفاً سیگنال معنایی‌اند و تا زمان پیاده‌سازی Lighting Adapter غیرفعال می‌مانند.

### وضعیت پیاده‌سازی و مرز ادعا
- V3 پیش‌نمایش بصری با XML metadata، ستاره‌های تکرارشونده، anchor شمال، و نمونه‌های خورشید/ماه/سیاره/کهکشان/سحابی را فراهم می‌کند.
- این فایل به‌تنهایی محاسبه نجومی، حرکت دوربین، world-to-screen، occlusion یا نورپردازی runtime را اجرا نمی‌کند.
- برای آسمان واقعی و زمان‌مند، تاریخ/زمان، عرض و طول جغرافیایی ناظر و داده ephemeris لازم است.
- این پیاده‌سازی پانورامای دوبعدی equirectangular است؛ کره سه‌بعدی واقعی یا دوربین آزاد WebGL محسوب نمی‌شود.

### مراحل بعدی و آزمون پذیرش
- [ ] تعیین ارتفاع واقعی Y دوربین و مکان جغرافیایی ناظر.
- [ ] پیاده‌سازی \`NUCelestialCameraAdapter\` برای تبدیل XYZ به screen-space و چرخش yaw/pitch/roll.
- [ ] محاسبه ارتفاع Polaris از عرض جغرافیایی و حذف anchor عمودی ثابت در runtime.
- [ ] اتصال افق/عمق و occlusion mask از Atmospheric Engine.
- [ ] جایگزینی مختصات هنری اجرام با ephemeris در صورت هدف‌گذاری آسمان علمی.
- [ ] تست seam ستاره‌ها در مرز 0°/360° و پس از چرخش کامل دوربین.
- [ ] تست شفافیت overlay، کیفیت SVG filter، موبایل، resize، reduced-motion و FPS.
- [ ] فعال‌سازی نور خورشید/ماه فقط پس از تکمیل Lighting Adapter و آزمون نشت نور به لایه اتمسفر.


## Canonical celestial handoff — supersession note (2026-12-22)

The authoritative current celestial coordinate/camera contract is now **NU-SPEC-003**:
`docs/architecture/NU-SPEC-003-celestial-camera-xyz.md`.

- Current visual asset: `src/celestial/celestial-layer-preview.svg` (V4).
- The older V2/V3 notes in this file are retained as historical design records; where they differ from NU-SPEC-003, NU-SPEC-003 is authoritative.
- The V4 asset remains a transparent preview only. It is not mounted in `index.html`.
- Atmospheric ownership is unchanged: `NUAtmosphereEngine` owns sky, clouds, haze and atmospheric scattering; the celestial overlay owns only celestial artwork.
- First-contact page remains blank by the accepted product contract in `docs/PROJECT_INDEX.md`.


## Celestial V5 handoff — canonical reference (2026-12-22)

- The current celestial preview asset is `src/celestial/celestial-layer-preview.svg` (V5).
- The authoritative XYZ, sea-level, first-person camera and north/Polaris contract is `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` version 1.1.
- The observer horizontal reference is X=0.5609m, Z=2.0m. Y=0m is sea level only; eye height remains a separate unresolved camera parameter.
- The preview is transparent and does not own the atmosphere's sky, clouds, haze, scattering or horizon. It is not mounted in `index.html`.
- The star pattern is designed for horizontal 360° tiling; seam continuity still requires browser visual testing.
- V5 removes invented physical XYZ positions from art-directed sun/moon/planet artwork. These are preview anchors, not ephemerides.
- Runtime camera projection, latitude-derived Polaris placement, ephemerides, cloud occlusion and lighting adapter remain pending.
- The first-contact page remains intentionally blank; do not activate visible layers there without explicit product approval.


## Celestial V6 — atmosphere handoff (2026-12-22)

**Canonical companion specification:** `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` (V1.2).  
**Current overlay:** `src/celestial/celestial-layer-preview.svg` (V6).

- The atmospheric engine remains the sole owner of sky color, clouds, haze, scattering, atmospheric depth and horizon treatment.
- The celestial overlay is transparent and owns only celestial artwork. It must not draw a sky background, cloud geometry, haze, scattering or horizon.
- Composite order for a future scene is atmosphere first, celestial overlay second. Correct rendering of stars/objects behind clouds requires a future atmospheric occlusion/depth pass.
- World axes: right-handed XYZ metres; +X east, +Y up, +Z south; north is -Z. Sea/ocean level is Y=0m; negative Y is underwater.
- Observer horizontal reference is X=0.5609m, Z=2.0m. Y=0m remains a sea-level placeholder and is not the camera eye height.
- Default first-person orientation is north / -Z, yaw=0°, pitch=0°, roll=0°. The preview's x=960 is the north bearing.
- Polaris is a north-celestial reference. Its x position is centered in the preview, but its runtime elevation must be computed from observer latitude; preview y=230 is not a physical or universal screen coordinate.
- The star pattern is designed for horizontal 360° repetition. Seam continuity remains unverified until tested in target browsers.
- V6 is preview-only and is not mounted in `index.html`. The GitHub Pages first-contact surface remains blank under the current product contract.
- Runtime camera adapter, scientific ephemerides, cloud occlusion, lighting adapter and browser/mobile performance validation remain pending.

### V6 acceptance status

- [x] Asset and canonical specification registered in the repository.
- [x] Transparent-overlay ownership contract documented.
- [x] XYZ, sea-level and north-facing first-person defaults documented.
- [ ] XML parser validation and standalone browser render.
- [ ] 0°/360° visual seam validation.
- [ ] Compare overlay against current atmosphere at desktop and mobile sizes.
- [ ] Implement camera projection and latitude-derived Polaris elevation.
- [ ] Implement cloud occlusion and controlled lighting adapters.
- [ ] Explicit product approval before any first-contact page activation.


## Celestial V7 integration boundary — 2026-12-22

- Companion asset: `src/celestial/celestial-layer-preview.svg` (V7).
- Companion specification: `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` (V1.3).
- The atmosphere engine remains authoritative for all atmospheric pixels: sky gradient, clouds, haze, scattering, atmospheric depth and horizon.
- V7 is a transparent celestial-only overlay; it must not add a background, cloud shapes, haze, scattering or horizon.
- Preview projection is equirectangular 360° × 180°; preview y=540 is the camera horizon/equator. Celestial artwork is clipped to y=0..540, the upper hemisphere. This is a screen-space convention, not a conversion of world Y=0m into pixels.
- Future composite order: atmosphere first, celestial overlay second. Correct object/cloud overlap still requires a dedicated atmospheric depth/occlusion pass.
- Celestial light channels remain disabled. The celestial layer does not change atmosphere profile colors or illumination.
- V7 remains standalone and is not mounted in the first-contact page. The blank first-contact contract is unchanged.
- Star and galactic bands are authored for horizontal periodicity; visual seam verification is pending in actual browsers.

- V7 seam refinement: the celestial Milky Way curve is authored with matching horizontal boundary position/tangents; nebula art uses a 1920px periodic tile. These measures reduce likely wrap seams but do not replace browser visual validation.


## Celestial Engine V7.1 — canonical handoff

The current coordinate, camera, Polaris, projection, compositing and team handoff contract is maintained in [CELESTIAL-ENGINE-V7.1.md](./CELESTIAL-ENGINE-V7.1.md). The matching XML/SVG quality-discovery preview is [celestial-layer-preview.svg](../src/celestial/celestial-layer-preview.svg). Keep this atmosphere document as the authority for sky/cloud/haze ownership; the celestial document is the authority for observer coordinates, camera and celestial rendering. The preview is not a live ephemeris or a production camera adapter.


## Celestial V8 handoff — 2026-12-22

- Current companion preview: `src/celestial/celestial-layer-preview.svg` (V8).
- Canonical camera/XYZ specification: `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` V1.4; complete integration document: `docs/CELESTIAL-ENGINE-V8.md`.
- Atmosphere remains sole owner of sky color, clouds, haze, scattering, atmospheric depth and horizon. Celestial V8 is transparent artwork only.
- World axes remain +X east, +Y up, +Z south, north=-Z. Sea/ocean level is Y=0m; negative Y is underwater. Observer horizontal reference remains X=0.5609m, Z=2.0m; eye height is separate.
- First-person north-facing preview: yaw/pitch/roll 0°, north at x=960. Polaris vertical position is preview-only until latitude-based camera projection exists.
- V8 star and nebula artwork is periodically tiled; Milky Way endpoints are authored for wrap continuity. Browser seam validation remains pending.
- V8 remains a visual preview and is not mounted in index.html. First-contact scene activation requires the camera adapter, integration tests and product acceptance.


## اتصال به موتور اجرام کیهانی
موتور اجرام در سند [CELESTIAL-ENGINE-FOUNDATION.md](./CELESTIAL-ENGINE-FOUNDATION.md) تعریف شده است. این موتور یک overlay شفاف بالای اتمسفر است و مالکیت آسمان، ابرها، مه، افق و scattering را تغییر نمی‌دهد. ترتیب بارگذاری در `index.html`: CSS اتمسفر، CSS اجرام؛ سپس موتور اتمسفر و موتور اجرام؛ در مرحله boot ابتدا سرویس‌های اصلی و سپس Celestial Engine از طریق Engine Hub فعال می‌شوند.


## Celestial V8.2 composition handoff (2026-12-22)

- Canonical overlay asset: `src/celestial/celestial-layer-preview.svg`; integration contract: `docs/CELESTIAL-ENGINE-V8.2.md`.
- Composite order for a separately approved scene is Atmosphere Foundation first, Celestial Overlay second. The celestial SVG is transparent and must not draw sky color, clouds, haze, scattering or horizon.
- Atmospheric cloud occlusion/depth output is not yet available; until implemented, celestial art can appear in front of cloud pixels. No lighting signal is enabled.
- The atmosphere's world sea-level convention is documented by the celestial contract as Y=0m; this is a world datum and not the SVG horizon pixel row.
- This handoff does not authorize mounting the scene on the public first-contact page. Browser seam, mobile, composition and performance tests remain pending.


## Celestial V8.3 handoff — 2026-12-22

The canonical celestial preview is `src/celestial/celestial-layer-preview.svg` (V8.3), governed by `docs/CELESTIAL-ENGINE-V8.3.md` and `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` V1.5. Atmosphere remains the only owner of sky color, clouds, haze, scattering, atmospheric depth, horizon and lighting. Celestial is a transparent upper-hemisphere overlay. World sea level is Y=0m; negative Y is underwater; positive Y is above sea level. The provisional observer reference is (0.5609, 0, 2.0)m; Y=0 is not eye height. First-person default faces north (-Z), yaw/pitch/roll 0°, with north at preview x=960. Polaris screen elevation is latitude-dependent; its fixed SVG y is preview-only. Current runtime panorama pan is partial, not a complete 3D camera. Legacy Scene Experience sky decorations and the deployed first-contact surface require reconciliation/browser verification. No ephemerides, cloud occlusion, or visual seam acceptance is claimed.


## Celestial V8.4 — atmosphere handoff and vertical world contract (2026-12-22)

- Canonical celestial overlay: `src/celestial/celestial-layer-preview.svg` (V8.4), loaded through the existing `src/celestial/celestial-engine.js` path.
- Render ownership is strict: Atmospheric Foundation owns sky color, cloud layers, haze, scattering, atmospheric depth, horizon treatment and atmospheric lighting. Celestial owns only transparent celestial artwork.
- Composite order for an approved scene is Atmosphere first, Celestial second. The Celestial SVG clips artwork to the upper hemisphere and does not draw a sky background, clouds, haze, scattering, horizon, land or ocean.
- World vertical convention: upper = sky, middle = land/horizon, lower = sea/ocean. Sea/ocean surface is world Y=0m; Y<0 is underwater and Y>0 is above sea level. The atmosphere SVG's screen-space horizon coordinate must never be treated as a metre coordinate.
- First-person default faces true north/-Z, yaw/pitch/roll 0°, north centered at preview x=960. Observer reference remains X=0.5609m, Y=0m sea-datum placeholder, Z=2.0m; eye height is a separate pending offset.
- Polaris altitude requires observer latitude. Preview anchor is illustrative. Full camera projection, cloud occlusion and lighting adapter remain pending.
- The celestial overlay's star/dust/galactic tiles are authored for horizontal 360° repetition; browser seam verification remains an open test.
