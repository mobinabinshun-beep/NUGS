# NUGS Box Loop — New Chat Handoff (2026-12-26)

## Owner's current request
Continue the box-loading animation work in a new ChatGPT conversation using the connected GitHub repository. Do not ask the owner to repeat the already documented motion description. The owner rejected Gate 1 as completely wrong and explicitly reported that the repeated animation looks stop-start / stuttering.

## Canonical project context
- Repository: `mobinabinshun-beep/NUGS`
- Only work on `main`; repository policy prohibits creating a new branch/clone/worktree.
- Published page: https://mobinabinshun-beep.github.io/NUGS/
- Active page source: `index.html`
- Active stylesheet: `src/runtime/nu-scene-experience.css`
- Primary owner motion spec: `docs/NUGS-BOX-LOOP-MASTER-001-fa.md`, section `NUGS-CHROME-DINO-CAMERA-001`.
- Current state/history and constraints: `docs/NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md`, `docs/PROJECT_INDEX.md`, `docs/STATUS.md`, `README.md`.
- Ground contact contract: external Documentation repo, `NUGS-GROUND-BASELINE-001-fa.md` (linked from the master spec).

## Owner's intended motion (already documented; do not reinterpret)
- A is a carton box, seen in side profile, aligned to the horizon/ground baseline. Its lid opens.
- B is a smaller, visually related carton that emerges from inside A.
- B travels to the LEFT. The camera follows B so B remains near the center of the viewport, with the continuous horizontal-travel feel of Chrome Dino.
- A stays in world space, therefore appears to move RIGHT relative to the tracking camera and eventually exits/fades.
- B lands on the fixed ground baseline.
- After landing, B grows in three clearly perceptible stages until it reaches A's original size.
- The grown B becomes the next parent A and the next smaller box emerges; repeat continuously.
- No more than two boxes visible at once.
- No guide lines outside the animation window. Debug guides, if needed, must remain inside the window and be hidden in the final view.
- Stage-by-stage review is required, but each presented motion must be continuous and intentional, not a short loop with visible resets.

## Rejected implementation — do not build on top of it
The prior assistant appended a CSS block marked `NUGS-CHROME-DINO-CAMERA-001 / GATE 1` to the END of `src/runtime/nu-scene-experience.css` and changed the stylesheet query key in `index.html`.
- CSS commit: `7442a57ab5913ec447351153904107d9a1bbf56e`
- HTML commit: `23283f6db94b5c8adc52b9f19dc719597a558071`
- Current blob SHAs at handoff: CSS `2479cbc906c0cd52ffa9d974223960d48fe5c8c6`; HTML `e58fe488fea6f0b301e0fc7ec1cb7785364df487`.
- The assistant verified only that strings were present in GitHub files. It did NOT run a real browser, inspect the rendered page, or verify GitHub Pages deployment.
- Owner rejected the result: the repeated animation visibly stops/starts and is wholly unlike the intended motion.

### Concrete defects visible in the committed source
1. The animation uses `6.4s infinite` for A, B and the lid. At the end of the cycle the boxes disappear, then jump back to their start positions. This creates the obvious periodic stop/reset the owner reported.
2. B does not travel left. Its `left` changes from 42% to 50% and then remains at 50%; this is not a leftward run with camera tracking.
3. There is no camera model or coordinated world transform. Only a repeating background gradient on the baseline moves, which is not equivalent to camera tracking.
4. The boxes are plain CSS squares, not convincingly drawn cartons with readable side profile, volume, lid hinge and consistent perspective.
5. The DOM places `.nu-ring-square-a` and `.nu-ring-square-b` as children of `.nu-scene-baseline`, whose height is only 2px. The appended CSS applies large `top: calc(50% + 26px - ...)` values to those children as though their containing block were the full scene window. Their absolute-position coordinates are therefore based on the 2px baseline, not the window. Fix the scene coordinate system before animating.
6. The CSS file already contains many historical override blocks and duplicate keyframes. Appending another competing block is not an acceptable workflow; determine the actual winning cascade and simplify/replace the relevant active rules carefully.
7. Existing debug/guide selectors and pseudo-elements have historical overrides. Do not assume one late `display:none` rule proves the final rendering without browser inspection.

## Required next-chat workflow
1. Connect to GitHub and re-fetch the current `main` versions and blob SHAs of all relevant files before any write.
2. Read the complete master motion spec and the unified state/recovery playbook/ground baseline references. Resolve contradictions using the newest explicit owner instruction; do not resurrect older A/B/C square-only demos.
3. Inspect the actual HTML hierarchy and effective CSS cascade. In particular, fix the coordinate-space/containing-block problem. The box scene should have a dedicated scene/window containing block; ground baseline and boxes should be positioned in that same scene coordinate space, not nested under a 2px line.
4. Design one coherent continuous timeline/state machine for parent A, child B and camera/world movement. Avoid independent infinite CSS animations that reset at different or visible moments. A seamless loop may use a continuous world timeline or JS requestAnimationFrame with elapsed-time modulo and mathematically continuous transforms; ensure position, opacity, scale and camera state are continuous at the loop boundary.
5. Implement only a small, reviewable slice, but make that slice genuinely continuous. Do not present an arbitrary 6-second repeating demo as a camera-follow animation.
6. Validate with an actual browser if a browser-capable tool is available. If not, clearly state that rendered visual inspection is unavailable; do not claim that the owner can see a verified result just because GitHub accepted the files.
7. Separate source commit, Pages deployment, browser visual verification, and owner acceptance in status reporting. Keep commits on `main`.
8. Do not make further source changes until the new conversation has inspected this handoff and the current GitHub state. The rejected Gate 1 should be treated as a failed experiment, not as an accepted baseline.

## New chat opening prompt
«مخزن GitHub من متصل است. ابتدا فایل `docs/NUGS-BOX-LOOP-NEW-CHAT-HANDOFF-2026-12-26-fa.md` را در شاخه main بخوان، سپس مستند مرجع `docs/NUGS-BOX-LOOP-MASTER-001-fa.md` و فایل‌های فعال را از GitHub دوباره دریافت کن. پیاده‌سازی Gate 1 با commitهای 7442a57 و 23283f6 کاملاً رد شده؛ لوپ 6.4 ثانیه‌ای آن استاپ‌استاپ است، B به چپ حرکت نمی‌کند، دوربین واقعی وجود ندارد و مختصات جعبه‌ها نسبت به والد 2px اشتباه محاسبه شده‌اند. هیچ چیز را روی آن وصله نزن. اول cascade و ساختار مختصات را ممیزی کن، سپس راه‌حل پیوسته و واقعی مطابق دستور مالک بساز. فقط main؛ ادعای تست مرورگر/Pages بدون مشاهده واقعی ممنوع.»


## آخرین checkpoint — NUGS-PIXEL-SQUARE-LOOP-006 (2026-12-26)

- **دستور مالک:** نرم‌تر شدن محوشدن/ناپدیدشدن؛ ورود، شروع نمایش و خروج باید روی خود مربع‌ها اعمال شود، نه صرفاً با کاهش شفافیت بصری.
- **تغییر اجرایی:** `src/runtime/nu-box-loop.js` از `globalAlpha` برای محوشدن مربع‌ها استفاده نمی‌کند؛ یک برش هندسی افقی با لبهٔ سخت، سطح خود مربع و درِ مربع بزرگ را مرحله‌به‌مرحله آشکار/حذف می‌کند. خروج مربع بزرگ همچنان با اوج پرش هم‌زمان است.
- **ماسک سراسری:** ماسک گرادیانی حاشیه حذف شد تا ناپدیدشدن مربع‌ها صرفاً با پوشاندن کل قاب انجام نشود.
- **مستند مرجع به‌روز:** `docs/NUGS-BOX-LOOP-MASTER-001-fa.md`، بخش `NUGS-PIXEL-SQUARE-LOOP-006`.
- **Commit کد:** `54ac86a24418fe4f4afed0ac2ce687bae4d86567`.
- **آزمون:** تغییرات سورس باید پس از ثبت دوباره fetch و از نظر ساختاری بررسی شوند؛ مرورگر واقعی و GitHub Pages در این مرحله آزموده نشده‌اند.
- **قدم بعدی واحد:** مشاهدهٔ انیمیشن در مرورگر در اندازهٔ دسکتاپ و موبایل و تنظیم نرمی/جهت برش فقط بر اساس بازخورد دیداری مالک.


## اصلاح پس از بازخورد — NUGS-PIXEL-SQUARE-LOOP-007 (2026-12-26)

- **بازخورد:** درِ جعبه با برش بدنه خراب شده بود؛ محوشدن بیش از حد سریع بود.
- **اصلاح:** برش بدنه و در مستقل شدند. در در pass جداگانه و با clip متناسب با گسترهٔ بازشدنش رسم می‌شود تا لولای راست و حرکت چرخشی آن حفظ شود.
- **اصلاح زمان‌بندی:** envelope زمانی تند حذف شد؛ محوشدن هندسی بدنه در بازهٔ فضایی گسترده‌تر 50% تا 65% عرض قاب انجام می‌شود تا با حرکت تدریجی دوربین پخش شود.
- **Commit کد:** `c3437c14f64b73d59f327cd243bd306dc9b28dce`.
- **قدم بعدی:** بازبینی واقعی در مرورگر؛ اگر هنوز سرعت یا برش در نیاز به تنظیم داشت، فقط بر اساس مشاهدهٔ مالک اصلاح شود.

## آخرین checkpoint — NUGS-PIXEL-SQUARE-LOOP-008

- **دستور مالک:** محوشدن نرم جعبه با خاموش‌شدن تدریجی پیکسل‌های خود شکل و کاهش تراکم آن‌ها؛ ترجیح راه‌حل سبک به لایه/ماسک/کد سنگین.
- **تغییر اجرایی:** wipe هندسی بدنه و clip مستقل در حذف شد. بدنه و در با شبکهٔ ۳ پیکسلی رسم می‌شوند؛ الگوی deterministic و ثابت، خانه‌ها را متناسب با مقدار visibility حذف می‌کند.
- **سبک‌سازی:** بدون ذرات، canvas خارج‌صفحه، لایهٔ جدید، alpha veil یا state مجزا برای هر خانه. الگو بین فریم‌ها ثابت است تا پیکسل‌ها چشمک نزنند.
- **حفظ در:** شبکهٔ پیکسلی در پس از انتقال به فضای محلی و اعمال چرخش لولا رسم می‌شود؛ محور و حرکت چرخشی مستقل باقی مانده‌اند.
- **زمان‌بندی:** envelope فضایی قبلی ۵۰٪ تا حدود ۶۵٪ قاب حفظ شده؛ فقط روش محوشدن تغییر کرده است.
- **فایل:** `src/runtime/nu-box-loop.js`.
- **Commit:** `24ef84edac18c3b794043651fbe0dfb7a7e34fbc`.
- **تأیید:** commit در GitHub ثبت شده؛ آزمون نحوی/مرورگر واقعی، Pages deployment و پذیرش دیداری هنوز انجام/تأیید نشده‌اند.
- **قدم بعدی واحد:** مشاهدهٔ محوشدن در مرورگر؛ سپس فقط یک یا دو اصلاح نهایی بر اساس مشاهدهٔ مالک.

## آخرین checkpoint — NUGS-PIXEL-SQUARE-LOOP-009

- **دستور مالک:** خاموش‌شدن پیکسل‌ها از شروع محوشدن تا ناپدیدشدن کامل در چهار مرحلهٔ دقیق ۲۵٪، ۵۰٪، ۷۵٪ و ۱۰۰٪.
- **منطق:** گروه‌های ۲×۲؛ در هر گروه به‌ترتیب ۱، ۲، ۳ و سپس هر ۴ پیکسل خاموش می‌شوند. ترتیب انتخاب ثابت است.
- **جهت حرکت:** جبههٔ خاموشی از راست به چپ پیش می‌رود؛ ستون‌های نزدیک‌تر به لبهٔ خروج زودتر وارد مراحل بعدی می‌شوند.
- **اندازه/تراکم:** خانهٔ پایه فعلاً ۳px ثابت است. موتور مدیریت منابع قابل استفاده در سورس پیدا نشد؛ adaptive sizing یا تشخیص سخت‌افزار به‌صورت حدسی اضافه نشده است.
- **فایل:** `src/runtime/nu-box-loop.js`.
- **Commit:** `72d017ea25d7ca536d9cdeb734fb2d5b4387e9a0`.
- **قدم بعدی:** بررسی دیداریِ چهار مرحله و جهت جبهه در مرورگر؛ سپس فقط تنظیم ظریف اندازهٔ خانه یا گسترهٔ جبهه، در صورت نیاز.


## آخرین checkpoint — NUGS-CALIBRATION-LOADER-IMPLEMENTATION-001 (2026-12-26)

- **فایل‌های فعال:** `index.html`, `src/runtime/nu-box-loop.css`, `src/runtime/nu-box-loop.js`.
- **رفتار:** موقعیت‌ها و زمان‌بندی فعلی تثبیت شدند؛ زبانهٔ جلویی کوتاه به بدنه اضافه شد و با همان easing درِ پشتی، روی لولای خودش باز می‌شود.
- **بستر:** خط و tickهای دیداری حذف شدند؛ support coordinate فقط نامرئی برای محاسبه باقی مانده.
- **Entry lifecycle:** شروع انیمیشن با بازشدن صفحه؛ بعد از load و یک چرخهٔ کامل، چراغ چشمک‌زن و Enter World فعال می‌شوند؛ کلیک یا Enter وارد صفحهٔ سیاه می‌شود.
- **زبان:** English پیش‌فرض؛ EN/FA toggle در پنجره و ذخیره در localStorage.
- **آرشیو سرد:** [NUGS-CALIBRATION-LOADER-001](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/tree/main/04-RECOVERED-SOURCES/NUGS-CALIBRATION-LOADER-001)، با host و animation جدا و SOURCE-MANIFEST.
- **مرحلهٔ واگذارشده:** رندر اجرام 360 درجه، مختصات کروی و frustum culling. دوربین ثابت می‌ماند؛ فقط اشیای داخل میدان دید رسم شوند.
- **مستند ادامه:** `docs/NUGS-CALIBRATION-LOADER-IMPLEMENTATION-001-fa.md`.
- **تأیید:** GitHub source و archive read-back لازم است؛ مرورگر واقعی و Pages هنوز آزموده نشده‌اند.
- **قدم بعدی:** عضو بعدی ابتدا این سند و archive manifest را بخواند و سپس آزمون بصری desktop/mobile را انجام دهد.


### Final integration detail — lifecycle events and exact source snapshot

- موتور لودر دو رویداد عمومی منتشر می‌کند: `nu:calibration-ready` پس از browser load + یک چرخهٔ کامل، و `nu:enter-world` پس از کلیک/Enter. عضو بعدی موتور دنیا را به این رویدادها متصل کند؛ به کد جعبه وابسته‌اش نکند.
- Blob SHAهای snapshot فعال: `index.html` = `bdf8e156ef324be2d210fa3a8cc0ae60e7ebcc56`; CSS = `9b68415177a35eccb0b77191b3d789c76f29938c`; JS = `63482c5fa3fe7bceadce4ed832df3b10cc554fb0`.
- Commitهای فایل‌های فعال: HTML `cc54f048e6a41f11a24994002363c6d799b9064f`; CSS `0701c253dc9053971b72a6fb3a78cdfcd4493219`; آخرین JS/lifecycle `25e566b975c5a5a9f60da4c34593a97304dcb208`.
- آرشیو cold در مخزن `N.U-Game-Studio-Archive` با تطبیق byte-for-byte سه فایل و manifest تأیید شد. مسیر: `04-RECOVERED-SOURCES/NUGS-CALIBRATION-LOADER-001`.
- بررسی نحوی JS با V8 موفق بود؛ این تست جایگزین تست مرورگر نیست.
