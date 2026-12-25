# N.U Game Studio — پروندهٔ یکپارچهٔ محصول، معماری، منابع و مسیر تکمیل

- **شناسهٔ سند:** NUGS-INTEGRATED-STUDIO-ARCHITECTURE-001
- **نسخه:** 1.0.0
- **تاریخ:** 2026-12-25
- **وضعیت:** BASELINE / CONSOLIDATION-PLAN / OWNER-EXECUTION-GATE
- **محصول:** N.U Game Studio (NUGS)
- **ورودی رسمی میزکار:** https://mobinabinshun-beep.github.io/NUGS/studio/
- **مخزن محصول و کد میزکار:** https://github.com/mobinabinshun-beep/NUGS
- **شاخهٔ مرجع بررسی‌شده:** `main`
- **قاعدهٔ دامنه:** این سند معماری محصول NUGS است؛ جایگزین منشورهای حاکمیتی، قراردادهای امنیتی یا مالکیت canonical مخازن تخصصی نمی‌شود.

---

## 0. هدف و تصمیم یکپارچه‌سازی

هدف N.U Game Studio ساخت یک **محیط تولید جامع و کاربردی** است؛ نه یک فرم نمایشی، نه مجموعه‌ای از ابزارهای جدا و نه چند میزکار که داده را میان خود کپی کنند.

Studio باید از یک پروژه و یک صحنهٔ مرجع، تولید و مدیریت انواع خروجی را پشتیبانی کند: تصویر و نقاشی، طراحی دوبعدی، هندسه و مدل‌سازی، لایه و دارایی، انیمیشن و موشن، تدوین تصویر/ویدیو، صدا، رابط و فرم، منطق و محتوای بازی، پیش‌نمایش، آزمون و بسته‌بندی. این دامنه یک چشم‌انداز محصول است؛ وضعیت هر قابلیت در این پرونده با برچسب جداگانهٔ **موجود، پایه/محدود، قرارداد موجود، Candidate، برنامه‌ریزی‌شده یا نیازمند تصمیم** ثبت می‌شود. هیچ عنوان منویی به‌تنهایی اثبات وجود موتور عملیاتی نیست.

### تصمیم‌های پایه

1. **یک Studio، یک پروژه، یک سند داده و یک صحنهٔ authoritative.** چند صفحهٔ مستقل برای نقاشی، مدل‌سازی، ریگ، تدوین یا صدا ساخته نمی‌شود.
2. **یک مالک canonical برای هر نوع کد و داده.** دیگر مخازن فقط قرارداد، manifest، artifact، شواهد یا پیوند می‌دهند؛ منبع را کپی نمی‌کنند.
3. **یک مدل دادهٔ مشترک.** ابزارها به‌جای ساخت فرمت پروژهٔ اختصاصی، موجودیت‌ها و دارایی‌های همان پروژه را می‌خوانند و تغییر می‌دهند.
4. **یک Tool Registry.** دسته‌ها، ابزارها، فرمان‌ها، تنظیمات، shortcutها و وضعیت قابلیت‌ها از یک رجیستری تولید می‌شوند؛ منوها فهرست موازی دستی ندارند.
5. **یک مسیر خروجی.** همهٔ خروجی‌ها از یک Export/Build Graph و قرارداد artifact عبور می‌کنند؛ هر ابزار exporter جداگانه و ناسازگار نمی‌سازد.
6. **Core از UI و Renderer جداست.** منطق پروژه، هندسه، زمان و اعتبار داده نباید به DOM یا Canvas خاص وابسته شود.
7. **Offline-first و local-first.** بازکردن، ویرایش، ذخیره و خروجی پایه باید بدون اتصال شبکه و سرویس اجباری کار کند.
8. **توسعهٔ مرحله‌ای و اثبات‌پذیر.** هر فاز یک خروجی قابل استفاده، آزمون و معیار پذیرش دارد. گسترش دامنه پیش از پایدارشدن پایه ممنوع است.
9. **عدم تکثیر پرونده‌ها.** این سند پروندهٔ یکپارچهٔ معماری/ادغام Studio است. اسناد تخصصی موجود در جای خود canonical می‌مانند و این پرونده فقط خلاصه، وضعیت و پیوند آن‌ها را نگه می‌دارد.
10. **اجرای تغییرات نیازمند دستور مالک است.** ثبت این پرونده به‌تنهایی مجوز refactor، انتقال فایل، ادغام مخازن یا فعال‌سازی موتورهای Candidate نیست.

---

## 1. تعریف محصول و دامنهٔ کاربرد

### 1.1 تعریف

N.U Game Studio یک محیط خلاق و فنی یکپارچه برای تبدیل brief و ایده به دارایی، صحنه، تجربهٔ تعاملی و محصول قابل خروجی است. «جامع» در این تعریف یعنی زیرسامانه‌ها در یک پروژه، مدل داده، سیستم تاریخچه و مسیر خروجی با هم کار کنند؛ نه اینکه همهٔ قابلیت‌های نرم‌افزارهای تخصصی دنیا در نسخهٔ نخست ادعا شوند.

### 1.2 خانوادهٔ خروجی‌های هدف

| خانواده | ورودی/کار | خروجی هدف | وضعیت پایه در شواهد فعلی |
|---|---|---|---|
| تصویر و نقاشی 2D | قلم، شکل، متن، لایه، ماسک، رنگ | PNG/WebP، SVG، تصویر لایه‌دار پروژه | ابزارهای Canvas/SVG پایه؛ raster/export کامل باید با تست تأیید شود |
| طراحی گرافیک و UI | بردار، تایپوگرافی، layout، component | SVG، PNG، CSS/HTML، UI package | بخشی از ابزار/خروجی ثبت شده؛ design system کامل نیست |
| هندسه و مدل‌سازی | نقطه، خط، سطح، حجم، topology | دادهٔ هندسی NUGS، mesh exchange در آینده | spatial core و نمایش شماتیک موجود؛ CAD/3D production کامل نیست |
| انیمیشن دوبعدی | timeline، keyframe، path، easing | SVG animation، GIF/APNG/WebM یا sequence | timeline/keyframe و SVG animation پایه ثبت شده؛ همهٔ codecها موجود نیستند |
| انیمیشن و موشن سه‌بعدی | rig، joint، skin، motion, retarget | animation clips و motion assets | طرح و برخی ورودی‌ها؛ rig/solver/renderer کامل نیست |
| تدوین ویدیو | sequence، track، trim، transition، audio sync | MP4/WebM یا image sequence | نیاز محصول؛ pipeline خروجی ویدیو باید ساخته/انتخاب شود |
| صدا | clip، track، gain، spatial cue، sync | WAV/OGG و mixdown | قرارداد/پیش‌نیازها؛ موتور تولید و تدوین کامل در Studio اثبات نشده |
| بازی و تعاملی | scene، entity، input، rules، UI، asset | build قابل اجرا و بستهٔ بازی | native/game foundation جداگانه وجود دارد؛ اتصال end-to-end Studio هنوز کامل نیست |
| فرم و داده | فرم، فیلد، validation، binding | JSON، فرم تعاملی، دادهٔ پروژه | نیاز معماری؛ باید روی مدل دادهٔ واحد سوار شود |
| اسناد و خروجی فنی | مشخصات، asset manifest، source package | NUGS project، JSON، HTML/CSS/JS، گزارش | پروژهٔ `.nugs` v2 و JSON پایه در سند ثبت شده؛ schema و مهاجرت باید رسمی شوند |

خروجی‌هایی که backend، encoder، renderer یا آزمون واقعی ندارند باید در UI با وضعیت «در نقشه/غیرفعال» مشخص شوند، نه اینکه دکمهٔ ظاهری به‌عنوان قابلیت کامل عرضه شود.

### 1.3 کاربران و جریان اصلی

`ایده/brief → پروژه → صحنه و دارایی → ابزار تخصصی → بازبینی و تاریخچه → اعتبارسنجی → خروجی → آزمون → اصلاح → بستهٔ نهایی`

کاربر باید بتواند در همان پروژه از طراحی یک sprite به ساخت لایه، اتصال به timeline، افزودن صدا، استفاده در صحنهٔ بازی و خروجی گرفتن برسد؛ بدون export/import دستی میان چند میزکار موازی.

---

## 2. ممیزی مخازن و مرز مالکیت

ممیزی این پرونده بر READMEها، ساختار درخت فایل و اسناد شاخص مخازن زیر انجام شده است. این بررسی، **ممیزی هدفمند معماری و مسیرها** است؛ نه ممیزی تک‌تک blobها، branchها، PRها، workflow runها یا محتوای آرشیو عظیم.

### 2.1 ماتریس مرجع canonical

| مخزن | مسئولیت canonical | داده/کد مجاز در آن | آنچه نباید در آن تکرار شود |
|---|---|---|---|
| [NUGS](https://github.com/mobinabinshun-beep/NUGS) | محصول NUGS، وب‌لانچر Studio، کد میزکار، هسته‌های متعلق به محصول، تست و اسناد محصول | `studio/`, `src/`, `native/`, `tests/`, manifest پروژه و اسناد اختصاصی NUGS | کپی runtime از Live-Pack یا ابزارهای مستقل Tools |
| [N.U_G_S_Tools](https://github.com/mobinabinshun-beep/N.U_G_S_Tools) | ابزارهای توسعه/عملیات، factoryها، validatorها و Tool Lifecycle | کد ابزارهای reusable، manifest ابزار، candidate و test همان ابزار | کپی Studio runtime، مدل پروژه یا موتور بازی |
| [NU-Core-Reservoir-NUGS](https://github.com/mobinabinshun-beep/NU-Core-Reservoir-NUGS) | قراردادهای Core و بنیاد دارایی/هویت بصری NUGS | قرارداد دارایی، provenance، manifest و policy core | UI و runtime مستقل Studio یا کپی assetهای محصول |
| [NU-Motor-Reservoir-NUGS](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS) | قرارداد runtime و اجزای مشترک موتور بازی | lifecycle، clock، collision، RNG، asset validation، adapter contract | scene editor و tool UI موازی |
| [Input-Reservoir-N.U.G.S](https://github.com/mobinabinshun-beep/Input-Reservoir-N.U.G.S) | دریافت دستی، قرنطینه، بررسی و handoff ورودی | ورودی خام، manifest، provenance، نتیجهٔ بررسی و handoff مصوب | منبع قابل اجرای کد/دارایی یا runtime |
| [NU-Brain-Repository-NUGS](https://github.com/mobinabinshun-beep/NU-Brain-Repository-NUGS) | پیاده‌سازی مغز MAYA.NUGS، planner، memory، verifier و model profile | کد مغز، schema، training/evaluation و پروفایل مدل | کپی مدل/وزن در Tools یا Studio |
| [Agents_NUGS](https://github.com/mobinabinshun-beep/Agents_NUGS) | رجیستر نقش و قرارداد عامل‌ها | AgentSpec، role، scope، handoff و ارزیابی | runtime مغز یا کد ابزار |
| [AIs_NUGS](https://github.com/mobinabinshun-beep/AIs_NUGS) | رجیستر مدل‌ها و قرارداد capability/adapter | models registry و قرارداد I/O | وزن، planner یا runtime مستقل |
| [Maya_Agent_MAYA.NUGS-M.N-_NUGS](https://github.com/mobinabinshun-beep/Maya_Agent_MAYA.NUGS-M.N-_NUGS) | هویت، مأموریت و هماهنگی MAYA.NUGS-M.N | charter، curriculum، mission/handoff و profile استقرار | کپی وزن مدل یا tool runtime |
| [Danesh-NU-Library-Repository-NUGS](https://github.com/mobinabinshun-beep/Danesh-NU-Library-Repository-NUGS) | دانش، منابع و provenance آموزشی | کتابخانه، catalog، منابع و اعتبارسنجی مرجع | کد محصول یا policy مصوب |
| [NUGS Map](https://github.com/mobinabinshun-beep/NU-Game-Studio-s-representative-repository-NUGS.Map-) | نقشهٔ NUGS، نقش مخازن و routing | شناسه، URL canonical، نقش، وضعیت ممیزی و dependency | کد محصول، فایل دانش یا گزارش QA |
| [Repository / Protocols](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project.) | پروتکل‌ها، قواعد و وضعیت تصویب | متن قواعد و چرخهٔ تصویب | runtime و شواهد آزمون |
| [Repository](https://github.com/mobinabinshun-beep/Repository) | تصمیم‌ها، مجوزها، Change Record و عملیات | سوابق تصمیم و مجوز با ارجاع exact | کپی سورس یا کتابخانهٔ دانش |
| [Manual-Testing-and-Reporting-Log](https://github.com/mobinabinshun-beep/Manual-Testing-and-Reporting-Log) | QA، نقص، شواهد machine/human و پذیرش | گزارش، evidence، repro، retest و وضعیت پذیرش | runtime یا سورس canonical |
| [N.U-Game-Studio-Archive](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive) | snapshot تاریخی، backup و بازیابی | snapshot، manifest، hash، source ref و evidence تاریخی | مرجع فعال توسعه یا نسخهٔ جایگزین source |
| [N.U_and_NUGS_products](https://github.com/mobinabinshun-beep/N.U_and_NUGS_products) | نمایهٔ پورتفولیو (نقش هنوز provisional در README بررسی‌شده) | product ID و پیوندها پس از تأیید | فایل runtime، asset canonical یا ابزار |

**نکتهٔ مهم:** نقش مخازن از اسناد خودشان گرفته شده است. حضور یک مخزن در این جدول به معنی اتصال زنده، اجازهٔ اجرا، همگام‌سازی خودکار یا مجوز انتقال فایل نیست. برای نقش‌های provisional، routing اجرایی تا تأیید مالک انجام نمی‌شود.

### 2.2 جریان ارتباطی بین مخازن

```text
Human brief / manual input
          |
          v
Input Reservoir --(review + explicit handoff)--> NUGS product source
          |                                           |
          |                                           v
          |                                    NUGS Studio UI
          |                                           |
          |                               Shared Project / Scene Model
          |                                  /      |       \
          |                                 v       v        v
          |                              Tools   Core      Motor
          |                              (tools) (assets) (runtime contracts)
          |                                 \       |       /
          |                                  v      v      v
          |                               Validation / Export Graph
          |                                           |
          v                                           v
Danesh (read-only knowledge)                    Candidate artifacts
                                                      |
                                                      v
                                             QA Log + exact SHA evidence
                                                      |
                                                      v
                                           Repository decision/approval
                                                      |
                                                      v
                                          product index / release routing
```

این نمودار معماری ارتباط را نشان می‌دهد، نه integration فعال. هر اتصال باید قرارداد، نسخه، schema، مجوز و آزمون داشته باشد.

### 2.3 زنجیرهٔ MAYA، عامل، AI و ابزار

`Human → MAYA.NUGS-M.N → Agent (Agents_NUGS) → AI Model (AIs_NUGS / NU-Brain) → approved Tool (N.U_G_S_Tools) → artifact → QA`

- MAYA هماهنگ‌کنندهٔ مأموریت است؛
- Agent مسئول اجرای task در محدودهٔ نقش است؛
- AI مدل پردازشی است و به‌تنهایی مجوز یا مأموریت ایجاد نمی‌کند؛
- Tools مالک ToolSpec و چرخهٔ عمر ابزار است؛
- Studio مصرف‌کنندهٔ قابلیت‌های مجاز است، نه میزبان کپی ابزارها؛
- تصمیم و approval انسانی در مرجع ثبت‌شده باقی می‌ماند.

---

## 3. نقشهٔ فایل‌ها و پرونده‌های NUGS

### 3.1 فایل‌های ورودی و اجرای محصول

| مسیر | نقش | وضعیت/قاعده |
|---|---|---|
| `index.html` | ورودی عمومی/launcher | ورودی سایت است؛ میزکار تولیدی نیست |
| `studio/index.html` | **تنها ورودی اجرایی Studio** | فایل اصلی UI و اتصال‌های فعلی؛ تغییرات میزکار فقط از این نقطهٔ canonical هدایت شوند |
| `studio/workbench.html` | نشانی قدیمی سازگار | باید redirect/alias به Studio رسمی بماند؛ میزکار دوم نسازید |
| `src/spatial/nu-spatial-core.js` | هستهٔ فضایی مشترک موجود | Studio آن را با script import می‌کند؛ منطق هندسهٔ فضایی جدید بدون ممیزی این فایل ساخته نشود |
| `native/` | بنیاد بومی Rust | Core مستقل از browser؛ renderer و adapterهای تولیدی هنوز ناقص‌اند |
| `src/core/` | kernel جاوااسکریپت مستقل از میزبان | prototype/reference وب؛ کپی آن در native ممنوع |
| `src/runtime/` | engine hub، resource، language و scene experience | زیرساخت runtime وب و قراردادهای تجربه؛ هر مسئولیت فقط یک مالک |
| `src/engines/` | adapterها و policyهای graphics/audio/lighting/VR/stereo | backend تولیدی برای هر مورد باید جداگانه اثبات شود |
| `src/platform/` | قرارداد adapter میزبان | ورودی سیستم‌عامل/مرورگر باید از این مرز عبور کند |
| `src/world/`, `src/atmosphere/`, `src/celestial/` | دامنه‌های جهان/محیط و نمایش | این‌ها زیرسامانه‌های جهان بازی‌اند؛ نباید به ابزار نقاشی/Studio کپی شوند |
| `tests/` | آزمون‌های محصول | تست‌های مرتبط باید در کنار سورس و با exact commit ثبت شوند |

### 3.2 پرونده‌های معماری موجود

| پرونده | موضوع canonical/تخصصی | رابطه با این سند |
|---|---|---|
| `docs/PROJECT_INDEX.md` | هویت محصول و handoff | درگاه شروع و ارجاع به این پرونده |
| `docs/STATUS.md` | وضعیت و سابقهٔ تغییرات | وضعیت اجرا و شواهد را نگه می‌دارد؛ این سند جای آن نیست |
| `docs/ENGINE-REGISTRY.md` | مالکیت engineهای N.U runtime | مرجع engineهای بازی؛ Studio tool registry را جایگزین نمی‌کند |
| `docs/NUGS-GAME-STUDIO-001-fa.md` | منشور میزکار واحد و دامنهٔ قابلیت‌ها | مرجع تصمیم محصول؛ این پرونده آن را به نقشهٔ منسجم اجرا متصل می‌کند |
| `docs/NUGS-UNIFIED-STUDIO-002-fa.md` | ادغام URLهای Studio و Workbench | سابقه و قرارداد ورودی یگانه |
| `docs/NUGS-STUDIO-UX-EXPORT-002-fa.md` | دسترسی ابزار، پروژه و خروجی | سند UX/Export تخصصی؛ وضعیت هر قابلیت باید با سورس و تست تطبیق داده شود |
| `docs/NUGS-STUDIO-INTERACTION-GEOMETRY-ROADMAP-001-fa.md` | کشوها، دوربین، هندسه و توپولوژی | سند تخصصی تعامل/هندسه؛ این پرونده مرجع ارتباط آن با کل محصول است |
| `docs/NUGS-3D-DRAW-ANIMATION-001-fa.md` | دوربین XYZ، لایه‌های پیوندی، قلم و پالت | مشخصات تخصصی مرحلهٔ اول؛ حدود 2.5D و نیازهای بعدی باید حفظ شود |
| `docs/NUGS-SPATIAL-UNIVERSE-001-fa.md` | قرارداد موجودیت فضایی و مقیاس‌ها | مرجع فضایی؛ renderer کامل 3D از آن نتیجه نمی‌شود |
| `docs/NUGS-ANIM-*`, `docs/NUGS-BASELINE-MOTION-001.md` | تاریخچه و مشخصات حرکت | منابع تخصصی timeline/motion؛ سند جدید فقط ارجاع می‌دهد |
| `docs/architecture/NU-ADR-001-offline-native-first.md` | تصمیم معماری native/offline-first | قید معماری بالادستی؛ Studio وب، runtime نهایی دسکتاپ نیست |
| `docs/archive/` و `docs/source/` | نسخه‌های تاریخی/سرد | فقط برای provenance و بازیابی؛ منبع اجرایی موازی نشوند |

### 3.3 قاعدهٔ نام‌گذاری و شناسه

- سندهای معماری محصول: `NUGS-<DOMAIN>-<NNN>-fa.md`.
- تصمیم معماری: `NU-ADR-<NNN>-<slug>.md`.
- Change Record: `CHANGE-RECORD-<SCOPE>-<NNN>-fa.md`.
- تست/گزارش: شناسهٔ تست یا QA + exact commit SHA.
- کد: نام فایل بر اساس مسئولیت واحد، نه نام ابزار یا صفحهٔ دوم.
- هر قابلیت دارای `feature_id` پایدار؛ هر ابزار دارای `tool_id`؛ هر schema دارای `schema_id` و version؛ هر artifact دارای `artifact_id` و SHA-256.
- نام نمایشی قابل تغییر است؛ شناسهٔ ماشینی تغییر نمی‌کند.
- برای اسناد تاریخی، نام و محتوا بازنویسی نمی‌شود؛ اصلاحیه و ارجاع جدید افزوده می‌شود.

### 3.4 ترتیب تقدم اسناد

1. پروتکل مصوب در مخزن Protocols برای قواعد لازم‌الاجرا؛
2. تصمیم و approval مالک در Repository برای مجوز/دامنهٔ اقدام؛
3. NUGS Map برای نقش مخزن و routing؛
4. سند canonical تخصصی در مخزن صاحب داده/کد؛
5. این پرونده برای اتصال معماری محصول و نقشهٔ یکپارچه؛
6. Change Record و QA برای اثبات تغییر و نتیجه؛
7. snapshot آرشیو فقط برای تاریخچه/بازیابی.

اگر دو سند تعارض داشته باشند، نسخهٔ جدیدتر به‌طور خودکار برنده نیست. مالک canonical، وضعیت تصویب، دامنه و exact evidence تعیین‌کننده‌اند؛ تعارض باید ثبت شود.

---

## 4. وضعیت واقعی Studio بر اساس سورس و اسناد بررسی‌شده

### 4.1 موجود و قابل ردیابی در سورس/مستندات

- یک ورودی رسمی Studio در `studio/index.html`.
- بوم Canvas 2D و ابزارهای ترسیم/انتخاب پایه.
- ساختار لایه و ویژگی‌هایی مانند نمایش، قفل، ترتیب Z و parent/child در تغییرات ثبت‌شده.
- state دوربین با x/y/z و rx/ry/rz و zoom؛ توابع projection و inverse projection در کد Studio.
- import مستقیم `../src/spatial/nu-spatial-core.js`.
- timeline، frame، FPS، duration، keyframe و easing پایه.
- مسیر حرکت و پیش‌نمایش/export SVG animation در دامنهٔ ثبت‌شده.
- ورود فایل BVH برای دادهٔ اسکلت/حرکت؛ ورود فایل به معنی ضبط یا retarget کامل نیست.
- ذخیره/بازکردن پروژهٔ `.nugs` با قرارداد version 2 در UX Export record؛ ذخیرهٔ محلی مرورگر نیز در همان سند ثبت شده است.
- خروجی‌های پایهٔ SVG/HTML و دادهٔ JSON در سابقهٔ Studio.

### 4.2 پایه یا محدود؛ نباید کامل معرفی شود

- مدل دوربین و projection موجود، با وجود محورهای XYZ، معادل موتور سه‌بعدی production با GPU، depth buffer، clipping، mesh editing و نور/متریال کامل نیست.
- نمایش حجم و توپولوژی در سند فضایی به‌عنوان preview/شماتیک مرحلهٔ اول توصیف شده است.
- دادهٔ `z` و parent/child برای لایه‌ها، معادل scene graph کامل و constraint solver مکانیکی نیست.
- BVH intake به معنی capture زنده، body/face/hand tracking، retarget، rigging و skinning کامل نیست.
- timeline و easing پایه به معنی motion graph حرفه‌ای، multi-property track editor یا video NLE کامل نیست.
- Web Audio/graphics/VR policy یا adapterهای scaffold به معنی backend تولیدی همهٔ دستگاه‌ها نیستند.
- Native Rust foundation شامل world/entity، fixed clock، basic gravity، AABB overlap، mission progress، asset path validation، camera data و lighting policy است؛ renderer، collision response کامل، audio driver، OpenXR، save migration و installer هنوز در README native به‌عنوان کار باز ذکر شده‌اند.

### 4.3 قرارداد/مخزن موجود، ولی اتصال Studio اثبات نشده

- Tool manifest و policy fail-closed در Core/Tools.
- Tool lifecycle، command center و factoryهای ابزار در N.U_G_S_Tools؛ بعضی اجزا Candidate/PLAN_ONLY هستند.
- NMIM asset contract و Observation contract در Tools.
- AssetRecord و runtime lifecycle در NU-Motor.
- مدل/عامل و قرارداد delegation در AI/Agent/MAYA repositories.
- ورودی کنترل‌شده و human handoff در Input Reservoir.

این اجزا قابل استفاده به‌عنوان قرارداد یا منبع integration هستند؛ اما تا وقتی adapter، نسخه، آزمون و شواهد اتصال وجود نداشته باشد، نباید به‌عنوان قابلیت متصل‌شدهٔ Studio نمایش داده شوند.

---

## 5. معماری یکپارچهٔ هدف

### 5.1 نمای لایه‌ای

```text
┌──────────────────────────────────────────────────────────┐
│                  NUGS STUDIO — SINGLE UI                 │
│ Canvas / Viewports / Nested Drawers / Inspectors         │
│ Timeline / Monitors / Project / Asset Browser / Export   │
└───────────────────────────┬──────────────────────────────┘
                            │ Commands + Queries
┌───────────────────────────▼──────────────────────────────┐
│                 APPLICATION / WORKSPACE                 │
│ Tool Registry · Panel State · Selection · Undo/Redo      │
│ Project Session · Command Routing · Workspace Layout     │
└───────────────────────────┬──────────────────────────────┘
                            │ domain commands
┌───────────────────────────▼──────────────────────────────┐
│                 SHARED DOCUMENT MODEL                    │
│ Project · Scene · Entity · Layer · Asset · Geometry      │
│ Material · Camera · Timeline · Audio · Form · Metadata   │
└──────────────┬─────────────────┬─────────────────────────┘
               │                 │
┌──────────────▼─────────┐ ┌─────▼─────────────────────────┐
│ DOMAIN SERVICES        │ │ PIPELINE SERVICES             │
│ 2D / Spatial / Topology│ │ Import / Validate / Export    │
│ Animation / Audio     │ │ Build Graph / Package / Cache │
│ Game Logic / UI / Form │ │ Provenance / Artifact Manifest│
└──────────────┬─────────┘ └─────┬─────────────────────────┘
               │                 │
┌──────────────▼─────────────────▼─────────────────────────┐
│              HOST / ADAPTER BOUNDARY                     │
│ Browser · Native OS · Renderer · Input · Audio · Storage │
└──────────────────────────────────────────────────────────┘
```

### 5.2 اجزای مالکیت داخلی NUGS

| جزء | مسئولیت یگانه | نباید انجام دهد |
|---|---|---|
| Studio Shell | layout، canvas host، drawers، inspectors و navigation | مالکیت هندسه یا فایل‌نویسی مستقیم در هر ابزار |
| Project Service | create/open/save, migration, dirty state, recovery | رندر یا تصمیم دربارهٔ ابزار |
| Document/Scene Model | هویت، روابط، ترتیب و دادهٔ پروژه | وابستگی به DOM |
| Tool Registry | تعریف ابزار، دسته، تنظیمات، قابلیت و وضعیت | اجرای آزاد کد یا ایجاد ابزار در runtime از ورودی ناشناس |
| Interaction Router | pointer/touch/keyboard و gesture | تغییر مستقیم مدل بدون command |
| Selection Service | انتخاب واحد بین نماها و پنل‌ها | ساخت clone جدا برای هر viewport |
| Geometry Core | نقطه/خط/منحنی/سطح/حجم و تبدیل‌ها | UI و ذخیره‌سازی محلی |
| Spatial/Topology Service | vertex/edge/face، validation و projection contract | ادعای CAD/solver کامل بدون backend |
| Animation Service | clock، tracks، keyframes، interpolation | اجرای زمان‌بندی بر مبنای FPS نمایش |
| Media Service | metadata و پردازش تصویر/صدا/ویدیو از طریق adapter | وابستگی اجباری به سرویس آنلاین |
| Asset Service | import, catalog, provenance, references | اجرای فایل واردشده |
| Export/Build Service | DAG خروجی، validation، encoder و artifact manifest | exporter موازی در هر ابزار |
| History Service | undo/redo، transaction و recovery | snapshot بی‌ضابطهٔ کل پروژه در هر تغییر کوچک |
| Host Adapters | Canvas/WebGL/native IO/input/audio | مالکیت منطق محصول |

### 5.3 رجیستری واحد ابزار

هر ابزار فقط یک تعریف canonical دارد. UI، جست‌وجو، shortcut، help، command palette، permission check و inspector همگی از همان تعریف ساخته می‌شوند.

قرارداد پیشنهادی:

```json
{
  "schema": "nugs.tool-spec",
  "version": "1.0.0",
  "tool_id": "draw.brush",
  "category_id": "design.2d.paint",
  "label_key": "tool.draw.brush",
  "capability_state": "implemented",
  "activation": "canvas",
  "settings_schema_ref": "nugs.settings.brush.v1",
  "command_ids": ["stroke.begin", "stroke.update", "stroke.commit"],
  "inspector_id": "inspector.brush",
  "required_services": ["document", "geometry", "history"],
  "input_kinds": ["pointer", "pen", "touch"],
  "output_kinds": ["vector-stroke"],
  "test_refs": ["tool-draw-brush"],
  "owner_path": "studio/tool-registry"
}
```

مقادیر `capability_state` حداقل:
- `implemented`: کد و آزمون قابل اجرا وجود دارد؛
- `partial`: بخشی از جریان کار عملی است و محدودیت دارد؛
- `candidate`: پیاده‌سازی نامزد و غیرتولیدی؛
- `planned`: فقط برنامه؛
- `unavailable`: وابستگی/ backend موجود نیست.

Registry از منبع واحد ساخته می‌شود؛ منوی HTML دستی و فهرست ابزار در README منبع حقیقت دوم نیستند.

### 5.4 پنل‌ها و کشوها

کشوهای سلسله‌مراتبی، تنظیمات ابزار و پنل‌های مانیتورینگ سه سیستم مستقل هستند:
- Navigation drawer موقت و context-aware.
- Tool inspector وابسته به tool selection و قابل pin.
- Monitor panel مانند timeline، camera، motion monitor و export queue پایدار و دستی بسته‌شونده.

کلیک خنثی روی بوم فقط navigation drawerهای موقت را می‌بندد؛ انتخاب/drag روی موجودیت، تنظیمات pin شده، timeline و مانیتورینگ را نمی‌بندد. جزئیات تعامل از سند `NUGS-STUDIO-INTERACTION-GEOMETRY-ROADMAP-001-fa.md` پیروی می‌کند.

### 5.5 مدل دادهٔ مشترک پروژه

یک پروژه باید دست‌کم این ریشه‌ها را داشته باشد:

```json
{
  "format": "NUGS-PROJECT",
  "schema_version": 2,
  "project_id": "uuid",
  "name": "Project name",
  "settings": {
    "units": "scene-unit",
    "frame_rate": 24
  },
  "assets": [],
  "scenes": [],
  "timeline": {},
  "workspace": {},
  "provenance": {},
  "extensions": {}
}
```

قواعد:
1. `project_id`, `entity_id`, `asset_id`, `layer_id`, `track_id` شناسه‌های پایدارند.
2. تغییر نام، جابه‌جایی نما یا تغییر UI شناسه‌ها را عوض نمی‌کند.
3. local/world/view/screen space از هم تفکیک می‌شوند.
4. افزونه‌های domain-specific در `extensions` namespace و schema version مشخص دارند.
5. دادهٔ ناشناخته هنگام import حذف خاموش نمی‌شود؛ باید preserve، quarantine یا با گزارش migration رد شود.
6. فایل منبع اصلی حفظ می‌شود؛ preview/thumbnail مشتق‌شده و قابل بازسازی است.
7. هر asset دارای type، hash، source, license/provenance، representation و dependency است.
8. ذخیرهٔ خودکار با checkpoint و recovery انجام می‌شود؛ نه با overwrite بی‌نسخهٔ دادهٔ کاربر.

---

## 6. مدل یکپارچهٔ دارایی، هندسه و صحنه

### 6.1 موجودیت مشترک

هر موجودیت در صحنه دارای هویت، نوع، transform، parent، visibility، lock، metadata و روابط است. نوع موجودیت می‌تواند نقطه، خط، مسیر، shape، mesh، sprite، text، camera، light، audio emitter، video clip، rig، form یا game entity باشد.

### 6.2 هندسه و چندنما

- مختصات جهان XYZ راست‌دست و مختصات محلی هر موجودیت تعریف‌شده باشند.
- دوربین فقط projection را تغییر دهد؛ دادهٔ واقعی هندسه را تغییر ندهد.
- یک خط در نمایی که راستای آن هم‌جهت دید است می‌تواند به نقطهٔ تصویری تبدیل شود؛ شناسه و هندسهٔ اصلی همان خط باقی می‌ماند.
- جابه‌جایی در نمای تک‌نقطه‌ای بدون تعیین عمق/صفحهٔ کار مبهم است؛ UI باید work plane، axis constraint یا مقدار عددی را مطالبه/نمایش دهد.
- انتخاب در تمام نماها به entity ID مشترک وصل باشد.
- topology با Vertex/Edge/Face/Shell/Solid و validation مستقل نگهداری شود.
- تجزیهٔ یک شکل، رابطهٔ parent/child و قابلیت undo را حفظ کند.

### 6.3 نام‌گذاری و تجزیه

نام نمایشی آزاد است؛ symbol کوتاه و شناسهٔ ماشین‌خوان جدا هستند. نمونه:
- موجودیت مادر: نام «سولی»، symbol برابر `SOLI` و ID مستقل.
- اجزای مشتق: `SOLI-A`, `SOLI-B`, `SOLI-C`؛ برچسب کوتاه می‌تواند `As`, `Bs`, `Cs` باشد.
- حذف یا اضافهٔ یک جزء نباید ID اجزای باقی‌مانده را بر اساس شماره‌گذاری مجدد تغییر دهد.
- تجزیه باید برگشت‌پذیر و در history ثبت شود.
- «بی‌نهایت نقطه» در UI به معنی ساختار پویا و قابل توسعه است، نه منابع محاسباتی نامحدود.

### 6.4 اتصال مکانیکی و قیدها

انواع هدف: fixed/rigid، revolute، prismatic، spherical، cylindrical، planar، flexible، spring/damper. هر قید شناسه، endpoint، محور/صفحه، degrees of freedom، محدودیت، وضعیت solver و گزارش conflict دارد. UI می‌تواند طرح این قیدها را نمایش دهد، اما تا زمانی که solver آزموده‌شده وجود ندارد، نباید نتیجهٔ فیزیکی واقعی اعلام شود.

---

## 7. زمان، انیمیشن، صدا و تدوین در یک پروژه

### 7.1 یک clock مرجع

Timeline و animation از frame/timebase پروژه استفاده می‌کنند. FPS نمایشگر، نرخ فریم خروجی و زمان شبیه‌سازی سه مفهوم جدا هستند. شبیه‌سازی حساس از fixed timestep/accumulator استفاده می‌کند؛ playback می‌تواند real-time یا offline render باشد.

### 7.2 مدل track مشترک

Track می‌تواند property یک entity را در زمان کنترل کند: transform، visibility، opacity، color/material، text, camera, audio gain, effect parameter یا event. Keyframeها دارای interpolation/easing و شناسهٔ پایدارند. یک ابزار ویرایش track نباید سیستم keyframe جداگانه بسازد.

### 7.3 تدوین چندرسانه‌ای

برای ویدیو/صوت، timeline از trackهای typed استفاده می‌کند:
- video/image sequence;
- audio;
- animation;
- effect/filter;
- title/text;
- event/marker.

هم‌زمانی بر مبنای timebase مشترک، frame rate مشخص، sample rate صدا و timecode روشن انجام می‌شود. waveform، proxy، thumbnail و preview cache مشتق‌شده‌اند؛ دادهٔ مرجع پروژه نیستند.

### 7.4 مانیتورهای پیوستگی

Gap، dropped frame، timestamp drift، motion jump، path discontinuity، audio clipping، missing asset، form validation و dependency conflict باید در پنل مانیتورینگ پایدار گزارش شوند. اصلاح خودکار destructive نیست و نیاز به preview و تأیید دارد.

---

## 8. معماری Import / Export / Build واحد

### 8.1 یک Graph به‌جای exporterهای جزیره‌ای

تمام عملیات خروجی به شکل nodeهای یک DAG تعریف شوند:

`Source Asset → Decode/Normalize → Domain Transform → Validate → Render/Encode → Package → Verify → Artifact`

هر node ورودی/خروجی typed، نسخه، dependency، resource estimate، timeout، cache key، cancellation و log دارد. ابزارها فقط job را درخواست می‌کنند؛ pipeline مالک اجرای آن است.

### 8.2 قرارداد Artifact

هر خروجی دارای:
- artifact ID و نوع رسانه؛
- project ID و exact source revision;
- hash SHA-256؛
- encoder/renderer و نسخه؛
- زمان و تنظیمات تولید؛
- license/provenance؛
- dependency manifest؛
- validation result؛
- خروجی‌های مرتبط (preview, thumbnail, source map).

### 8.3 خروجی‌های مرحله‌ای

**مرحلهٔ پایه:** `.nugs` project، JSON interchange، SVG، PNG، HTML/CSS/JS مستقل در حدی که آزمون شده باشد.

**مرحلهٔ رسانه:** image sequence، GIF/APNG و سپس WebM/MP4 فقط پس از انتخاب encoder و آزمون browser/native.

**مرحلهٔ بازی:** asset bundle و build بازی از طریق قرارداد NU-Motor و adapter میزبان؛ Studio نباید lifecycle یا runtime را دوباره پیاده‌سازی کند.

**مرحلهٔ حرفه‌ای:** interchange مدل/مش، animation clip، audio mix، video timeline و بستهٔ چندپلتفرمی پس از backend، license audit و QA.

### 8.4 ایمنی ورودی و خروجی

فایل واردشده دادهٔ غیرقابل اعتماد است؛ اجرای script/macro/binary ممنوع. Input Reservoir منبع staging است. فقط فایل بررسی‌شده با manifest و handoff انسانی مشخص می‌تواند وارد پروژه شود. Exporter نباید به ورودی اجازهٔ تغییر policy یا اجرای کد بدهد.

---

## 9. قرارداد ارتباط با مخازن تخصصی

| مصرف‌کنندهٔ Studio | منبع/مالک | الگوی اتصال مجاز |
|---|---|---|
| Tool definitions | N.U_G_S_Tools | نسخهٔ منتشرشده/تأییدشدهٔ ToolSpec؛ نه کپی دستی منوها |
| Asset policy / manifest | NU-Core | schema و validator مشترک؛ کد یا asset فقط با handoff/version مشخص |
| Runtime/game lifecycle | NU-Motor | API/contract adapter؛ عدم کپی lifecycle داخل Studio |
| Input files | Input Reservoir | approved handoff و manifest؛ نه خواندن مستقیم inbox |
| Knowledge | Danesh | read-only، allow-listed، provenance |
| AI model capability | AIs_NUGS + NU-Brain | capability contract و task-scoped adapter؛ no direct authority |
| Agent roles | Agents_NUGS | role/handoff metadata؛ no runtime duplication |
| Mission orchestration | MAYA.NUGS-M.N | task/result contract؛ در وضعیت design-only تا اثبات runtime |
| QA | Manual-Testing-and-Reporting-Log | exact SHA، repro، test run و human acceptance |
| Repository map | NUGS Map | لینک canonical، شناسه و نقش |
| Governance | Protocols + Repository | approved rule، decision و change authorization |
| History/recovery | Archive | immutable snapshot و manifest؛ نه import خودکار |
| Product portfolio | N.U_and_NUGS_products | product ID و لینک خروجی پس از تأیید نقش provisional |

هیچ اتصال زنده در این سند فعال نمی‌شود. ابتدا باید قرارداد و مصرف‌کنندهٔ مشخص، سپس adapter کوچک و آزمون‌پذیر ساخته شود.

---

## 10. جلوگیری از کد موازی و پراکندگی

### 10.1 قواعد سخت

1. پیش از ساخت فایل/ماژول، جست‌وجوی مسیر و API موجود در NUGS و مخزن canonical مربوط اجباری است.
2. اگر مسئولیت در فایل موجود هست، همان فایل توسعه می‌یابد؛ نسخهٔ دوم با نام دیگر ساخته نمی‌شود.
3. هر قابلیت فقط یک owner module دارد؛ بقیه فقط API/contract مصرف می‌کنند.
4. ابزارهای reusable در Tools می‌مانند؛ منطق محصول/scene در NUGS؛ policyهای Core در Core؛ runtime در Motor.
5. کد candidate یا branch آزمایشی تا زمان review/approval به main یا UI عملیاتی منتقل نمی‌شود.
6. هیچ فایل archive/source cold به‌عنوان runtime دوم فعال نمی‌شود.
7. یک schema برای هر مفهوم داده؛ نسخهٔ schema با migration کنترل می‌شود.
8. یک Tool Registry و یک Export Graph؛ هیچ منوی ابزار یا exporter موازی ساخته نمی‌شود.
9. پیش از افزودن dependency، اندازه، مجوز، امنیت، offline compatibility و هزینهٔ نگهداری ثبت شود.
10. حذف/ادغام مخزن یا تغییر role بدون دستور صریح مالک و انتقال اثبات‌شده ممنوع است.

### 10.2 قاعدهٔ ساختار کد Studio

در کوتاه‌مدت، `studio/index.html` تنها entrypoint باقی می‌ماند. شکستن آن به چند فایل صرفاً به‌خاطر طول فایل انجام نشود. وقتی یک مسئولیت با API و تست مستقل تثبیت شد، استخراج تدریجی مجاز است:

```text
studio/
  index.html                 # تنها entrypoint و composition root
  assets/                     # فقط assetهای UI متعلق به Studio
src/studio/
  app/                        # composition root, commands, workspace
  document/                   # project schema, scene, migration
  tools/                      # single tool registry + tool adapters
  interaction/                # pointer, touch, keyboard, gestures
  panels/                     # drawer/inspector/monitor state
  geometry/                   # shared geometry facade; reuse spatial core
  animation/                  # timeline and tracks facade
  media/                      # media metadata and adapters
  pipeline/                   # import/export/build DAG
  persistence/                # local storage, file adapter, recovery
tests/studio/
  contracts/
  interaction/
  document/
  pipeline/
```

این درخت **هدف refactor** است، نه دستور ایجاد فوری تمام فایل‌ها. مسیر `src/spatial/nu-spatial-core.js` پیش از ایجاد `src/studio/geometry` باید ممیزی و reuse شود؛ facade فقط در صورت نیاز واقعی به adapter محصول ساخته می‌شود.

### 10.3 قانون «یک پرونده به نتیجه»

در هر چرخه فقط یک Epic اصلی فعال باشد. Epic دارای:
- هدف و خروجی قابل لمس؛
- scope in/out؛
- owner module و فایل‌های مجاز؛
- baseline commit؛
- acceptance tests؛
- performance budget؛
- rollback؛
- exact commit و evidence.

تا زمانی که Epic فعلی به PASS/ACCEPTED یا BLOCKED مستند نرسیده، Epic جدید آغاز نمی‌شود؛ مگر مالک اولویت را تغییر دهد.

---

## 11. نقشهٔ اجرای هدفمند

### فاز 1 — تثبیت میزکار و دسترسی (اولویت اول)
**هدف:** Studio برای طراحی روزمره قابل استفاده باشد، نه صرفاً دارای منو.

- ممیزی event handlerها و CSS متناقض در `studio/index.html`.
- یک Drawer/Panel state controller؛ کشوهای تو‌در‌تو و ابزارها قابل کشف و کامل.
- inspector تنظیمات ابزار مستقل از drawer navigation.
- click-away فقط روی بوم خنثی و بدون بستن پنل‌های پایدار.
- canvas resize، DPI، pointer/touch/pen و selection behavior.
- آزمون تمام ابزارهای موجود، نه فقط نمایش عنوان آن‌ها.

**خروجی قابل استفاده:** انتخاب ابزار، رسم/ویرایش، تنظیم پارامتر، undo/redo، ذخیرهٔ پروژه و بازیابی بدون مزاحمت UI.

**معیار پذیرش:** هیچ ابزار موجود بدون مسیر دسترسی نباشد؛ پنل تنظیمات ابزار فعال روی بوم باقی بماند؛ کلیک خنثی فقط کشوهای موقت را جمع کند.

### فاز 2 — پروژه و مدل سند پایدار
- schema واحد `.nugs` با version و migration رسمی.
- autosave/checkpoint/recovery و هشدار پروژهٔ dirty.
- command history و undo/redo تراکنشی.
- asset manifest، source provenance و missing dependency report.
- تست round-trip open/save و backward compatibility.

**خروجی:** فایل پروژهٔ قابل انتقال و بازیابی که تمام state واقعی پروژه را حفظ کند.

### فاز 3 — تولید دوبعدی و خروجی پایه
- brush/shape/text/selection/layers/mask و palette.
- ابزارهای raster و vector با data model روشن.
- PNG/SVG و پروژهٔ لایه‌دار.
- ابزارهای UI/layout و خروجی HTML/CSS در محدودهٔ آزموده‌شده.

**خروجی:** محصول گرافیکی واقعی با round-trip و خروجی قابل استفاده.

### فاز 4 — هندسه و دوربین چندنما
- reuse و تثبیت spatial core.
- camera conventions، six orthographic views، perspective و fit.
- entity selection یکپارچه بین viewports.
- work plane/axis constraints و projection line-to-point.
- topology validation و تجزیهٔ برگشت‌پذیر.

**خروجی:** مدل فضایی قابل ذخیره و ویرایش؛ نه صرفاً وایرفریم نمایشی.

### فاز 5 — انیمیشن و تدوین
- trackهای typed و timeline واحد.
- keyframe، easing، interpolation و motion path.
- sequence/image clip و sync.
- مانیتور gap/jump/continuity.
- خروجی sequence و animation format آزموده‌شده.

**خروجی:** انیمیشن دوبعدی/موشن قابل بازبینی و render.

### فاز 6 — صدا، ویدیو و فرم
- audio/video tracks، timebase و waveform/preview.
- encoder backend و cancellation.
- form/data binding و validation.
- خروجی ویدیو/صوت فقط پس از تست روی hostهای هدف.

**خروجی:** پروژهٔ چندرسانه‌ای همگام و قابل خروجی.

### فاز 7 — اتصال به runtime و ساخت بازی
- قرارداد Scene/Asset export به NU-Motor.
- input/runtime adapter و game lifecycle integration.
- build manifest، package و local run.
- تست deterministic و offline-first.

**خروجی:** یک مسیر از Studio به بازی قابل اجرا؛ بدون کپی runtime.

### فاز 8 — قابلیت‌های حرفه‌ای و مقیاس
- rig/skin/retarget، motion capture adapter.
- constraint solver و mechanics.
- WebGL/native renderer، GPU budget و XR.
- collaboration یا network فقط به‌صورت extension اختیاری و پس از امنیت/مالکیت داده.

این فازها ترتیبی‌اند؛ هر فاز می‌تواند به Epicهای کوچک‌تر تقسیم شود، اما ترتیب dependency حفظ می‌شود.

---

## 12. عملکرد، امنیت و کیفیت

### 12.1 بودجهٔ عملکرد

- UI interaction و hover باید بدون layout thrash باشد؛ drawerها با transform/opacity و بدون blur سنگین کل viewport باز شوند.
- فقط پنل فعال محتوا را render کند؛ فهرست‌های بزرگ virtualize شوند.
- محاسبات سنگین با job queue و امکان cancel؛ Worker فقط وقتی profiling ضرورت آن را ثابت کند.
- cacheهای preview/thumbnail مشتق‌شده، bounded و قابل پاک‌سازی باشند.
- render loop در حالت idle متوقف/کم‌مصرف شود.
- memory budget برای پروژه بر اساس asset size و target device تعریف شود.
- خروجی آفلاین نباید به CDN یا سرویس ابری وابسته باشد.

### 12.2 امنیت و اعتماد

- input untrusted؛ فایل اجرایی، macro و script اجرا نشود.
- مسیرهای فایل با path traversal/symlink بررسی شوند.
- schema validation و size limits قبل از decode.
- tool dispatch default-deny و فقط از manifest معتبر.
- Candidate/PLAN_ONLY به UI عملیاتی وصل نشود.
- permission و approval از محتوا/فایل ورودی استنتاج نشود.
- provenance و license برای هر asset و artifact حفظ شود.
- secrets و دادهٔ شخصی در پروژه، log یا manifest قرار نگیرد.

### 12.3 کیفیت

هر تغییر کد باید:
1. exact baseline SHA داشته باشد؛
2. unit/contract tests را اجرا کند؛
3. integration tests مربوط به flow را اجرا کند؛
4. lint/syntax/build را اجرا کند؛
5. در viewport دسکتاپ و موبایل تست شود؛
6. با screenshot یا log پالایش‌شده مستند شود؛
7. read-back از commit و فایل انجام شود؛
8. deployment/browser acceptance جدا از source commit گزارش شود.

---

## 13. گیت‌های پذیرش و تعریف «قابل استفاده»

Studio زمانی «قابل استفادهٔ روزمره» اعلام می‌شود که حداقل این مسیر end-to-end PASS باشد:

1. ایجاد پروژهٔ تازه؛
2. ساخت و نام‌گذاری لایه/موجودیت؛
3. استفاده از حداقل یک ابزار نقاشی و یک ابزار شکل؛
4. تنظیم رنگ/ضخامت/opacity و مشاهدهٔ اثر واقعی؛
5. جابه‌جایی/انتخاب و undo/redo؛
6. ذخیرهٔ `.nugs`، بستن/بازکردن و برابری داده؛
7. ساخت حداقل دو keyframe و playback؛
8. export یک خروجی raster/vector معتبر و بازکردن آن خارج از Studio؛
9. نبود خطای console و حفظ داده در resize/reload؛
10. کارکرد دسترسی ابزار با ماوس و لمس؛
11. اثبات عدم بسته‌شدن inspector/timeline با کلیک خنثی روی بوم؛
12. ثبت exact commit و evidence در QA Log.

برای ادعای «جامع و تولیدی» علاوه بر این پایه، هر خانوادهٔ خروجی باید backend و acceptance مستقل خود را پاس کند. تا آن زمان برچسب capability مطابق وضعیت واقعی باقی می‌ماند.

---

## 14. موارد تعارض/نیازمند تطبیق

1. سند `NUGS-UNIFIED-STUDIO-002` می‌گوید Workbench قدیمی redirect می‌شود؛ این قرارداد باید با فایل واقعی `studio/workbench.html` و deployment جاری دوباره verify شود.
2. اسناد UX و Interaction در توصیف جزئیات drawer تفاوت دارند؛ **هدف نهایی مالک** (کشوهای تو‌در‌تو، hover/touch، تنظیمات پایدار و click-away خنثی) معیار طراحی است، اما کد فعلی تا تست مرورگر تأیید نشده است.
3. `NUGS-STUDIO-UX-EXPORT-002` ثبت می‌کند `.nugs` v2 و localStorage recovery؛ باید schema و round-trip test در سورس فعلی exact-SHA تأیید شود.
4. `src/spatial/nu-spatial-core.js` در Studio وارد می‌شود؛ مرز مالکیت و API آن با `docs/NUGS-SPATIAL-UNIVERSE-001-fa.md` باید در یک قرارداد دقیق ثبت شود تا geometry core دوم ساخته نشود.
5. سند `NUGS-3D-DRAW-ANIMATION-001` محدودیت 2.5D را تصریح می‌کند؛ از آن نباید وجود mesh renderer یا solver کامل نتیجه گرفت.
6. NUGS و NU-Motor هر دو واژهٔ runtime را به‌کار می‌برند اما نقش آن‌ها یکسان نیست: NUGS مالک Studio و محصول/ادغام خود است؛ NU-Motor مالک قرارداد runtime بازی است. اتصال باید adapter باشد.
7. نقش `N.U_and_NUGS_products` در README بررسی‌شده provisional است؛ تا تصویب، فقط مقصد ارجاعی محسوب شود.
8. این بررسی، مخازن و اسناد شاخص را پوشش می‌دهد؛ همهٔ فایل‌های آرشیو 1.3GB، تمام شاخه‌ها و تمام PRها ممیزی نشده‌اند. برای استفاده از یک artifact خاص، exact path/ref/hash و provenance باید جداگانه بررسی شود.

---

## 15. پروندهٔ اجرایی واحد و جلوگیری از بازکاری

برای هر قابلیت، یک رکورد در backlog/issue موجود ثبت شود؛ سند جدید جدا برای همان موضوع نسازید. قالب:

```yaml
epic_id: NUGS-STUDIO-EPIC-001
title: Studio daily-use foundation
status: PLANNED
canonical_repo: mobinabinshun-beep/NUGS
entrypoint: studio/index.html
baseline_ref: main
baseline_sha: REQUIRED_AT_START
owner_modules:
  - studio-shell
  - tool-registry
  - project-service
scope_in:
  - nested-drawer
  - persistent-tool-inspector
  - neutral-canvas-click
  - tool-availability-audit
scope_out:
  - new-3d-renderer
  - video-encoder
  - runtime-rewrite
acceptance:
  - all-existing-tools-discoverable
  - inspector-survives-canvas-click
  - project-roundtrip
  - mouse-touch-keyboard
  - no-console-errors
evidence:
  - exact_commit
  - test_run
  - browser_capture
rollback:
  - revert_exact_commit
```

این قالب فقط نمونهٔ ساختار است؛ issue یا اجرا تا دستور مالک ایجاد/شروع نمی‌شود.

---

## 16. تصمیم‌های باز برای مالک

این پرونده موارد را بدون حدس به‌عنوان تصمیم باز ثبت می‌کند:
- آیا Studio خروجی‌های نهایی را فقط روی desktop native تولید می‌کند یا browser export نیز سطح پشتیبانی رسمی دارد؟
- کدام قالب‌های interchange باید در نسخهٔ نخست الزامی باشند؟
- آیا چند Inspector هم‌زمان می‌توانند pin باشند؟
- کتابخانهٔ دارایی سراسری بین پروژه‌ها باشد یا فقط project-local؟
- چه hostهایی در اولین release رسمی target هستند؟
- سقف پروژه/asset و بودجهٔ حافظه برای دستگاه هدف چیست؟

پیشنهاد فنی تا زمان تصمیم: پروژه و کتابخانه local-first؛ پشتیبانی مرورگر برای طراحی و preview؛ native adapter برای عملیات سنگین؛ خروجی‌ها فقط وقتی advertised شوند که encoder و آزمون معتبر موجود باشد.

---

## 17. مراجع canonical بررسی‌شده

### محصول و سورس
- [NUGS repository](https://github.com/mobinabinshun-beep/NUGS)
- [Studio entrypoint](https://github.com/mobinabinshun-beep/NUGS/blob/main/studio/index.html)
- [Project Index](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/PROJECT_INDEX.md)
- [Studio UX Export](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/NUGS-STUDIO-UX-EXPORT-002-fa.md)
- [Unified Studio](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/NUGS-UNIFIED-STUDIO-002-fa.md)
- [Studio Interaction & Geometry Roadmap](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/NUGS-STUDIO-INTERACTION-GEOMETRY-ROADMAP-001-fa.md)
- [Spatial Universe](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/NUGS-SPATIAL-UNIVERSE-001-fa.md)
- [3D Draw & Animation](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/NUGS-3D-DRAW-ANIMATION-001-fa.md)
- [Offline-first ADR](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/architecture/NU-ADR-001-offline-native-first.md)

### مخازن تخصصی
- [NUGS Map](https://github.com/mobinabinshun-beep/NU-Game-Studio-s-representative-repository-NUGS.Map-)
- [Tools](https://github.com/mobinabinshun-beep/N.U_G_S_Tools)
- [Core Reservoir](https://github.com/mobinabinshun-beep/NU-Core-Reservoir-NUGS)
- [Motor Reservoir](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS)
- [Input Reservoir](https://github.com/mobinabinshun-beep/Input-Reservoir-N.U.G.S)
- [NU-Brain](https://github.com/mobinabinshun-beep/NU-Brain-Repository-NUGS)
- [Agents](https://github.com/mobinabinshun-beep/Agents_NUGS)
- [AI Registry](https://github.com/mobinabinshun-beep/AIs_NUGS)
- [MAYA.NUGS-M.N](https://github.com/mobinabinshun-beep/Maya_Agent_MAYA.NUGS-M.N-_NUGS)
- [Danesh](https://github.com/mobinabinshun-beep/Danesh-NU-Library-Repository-NUGS)
- [Protocols](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project.)
- [QA Log](https://github.com/mobinabinshun-beep/Manual-Testing-and-Reporting-Log)
- [Archive](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive)

---

## 18. وضعیت این پرونده

- [x] فهرست مخازن NUGS مرتبط و نقش‌های canonical شاخص بررسی شد.
- [x] درخت فایل NUGS و فایل‌های اصلی Studio بررسی شد.
- [x] پرونده‌های UX، Unified Studio، Spatial، Geometry و Offline-first با هم تطبیق داده شدند.
- [x] مرز Tools/Core/Motor/Input/Brain/Agents/AI/Knowledge/Map/QA/Archive ثبت شد.
- [x] قواعد جلوگیری از کد موازی و مالکیت واحد فایل/ماژول تدوین شد.
- [x] نقشهٔ مرحله‌ای برای رساندن Studio به یک ابزار قابل استفاده ثبت شد.
- [ ] ممیزی تمام فایل‌ها/branchها/PRها و exact-SHA parity — خارج از این ممیزی هدفمند.
- [ ] آزمون واقعی مرورگر و deployment — هنوز انجام نشده است.
- [ ] اجرای فاز اول — منتظر دستور صریح مالک.

**نتیجه:** این پرونده مرجع یکپارچهٔ معماری و ادامهٔ توسعهٔ N.U Game Studio است. اسناد تخصصی و کدهای canonical در مخازن مالک خود باقی می‌مانند؛ این سند آن‌ها را تکثیر نمی‌کند. تا تعیین تکلیف فاز اول، هیچ refactor یا integration اجرایی از این ثبت نتیجه نمی‌شود.
