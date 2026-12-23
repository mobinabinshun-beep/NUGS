# NUGS-ANIM-LESSONS-014 — قانون بازیابی، آموزش مرحله‌ای و جلوگیری از تکرار خرابی

**تاریخ:** 2026-12-23  
**وضعیت:** در main ادغام شد؛ دو فایل اصلی دقیقاً با وضعیت پیش از بازیابی اشتباه من مطابقت دارند.

## 1. اصلاح اشتباه قبلی من
در عملیات قبلی، من checkpoint قدیمی `769206918fb967c6c053a682b5039b03b0ef8233` را به‌عنوان «آخرین نسخهٔ سالم» انتخاب کردم؛ درحالی‌که این کار، تغییرات کاربر و مراحل بازیابی/اصلاحی بعد از آن را کنار زد. این انتخاب بدون تأیید کاربر اشتباه بود.

## 2. اقدام برگشت
فایل‌های زیر دقیقاً از وضعیت مخزن قبل از commit بازیابی اشتباه من، یعنی commit `5bf6dd3fe75ee53c1f14f59712ac80fa81103547`، برگردانده شده‌اند:
- `src/runtime/nu-scene-experience.css`
- `index.html`

این بازگردانی شامل کل CSS و markup آن commit است؛ نه بازنویسی حدسی و نه وصله‌زدن روی CSS فعلی. runtimeها و سایر فایل‌ها دست‌نخورده‌اند.

## 3. قانون طلایی بازیابی از این پس
- «قدیمی‌تر» به معنی «سالم‌تر» نیست.
- هرگز checkpoint را صرفاً با تفسیر STATUS یا نام یک baseline انتخاب نکن.
- ابتدا آخرین commit قبل از عملیات خرابکارانهٔ خودت را پیدا کن؛ diff همان commit را بخوان؛ سپس فقط همان فایل‌هایی را که خودت تغییر داده‌ای به وضعیت پیش از عملیات برگردان.
- هیچ restore، reset، overwrite یا merge روی main بدون diff قابل مشاهده و ثبت دلیل انجام نشود.
- وضعیت ادغام، وضعیت انتشار Pages و تأیید بصری سه چیز جدا هستند؛ یکی جای دیگری گزارش نشود.
- هر اصلاح باید یک تغییر کوچک، یک هدف، یک معیار پذیرش و یک راه بازگشت داشته باشد.
- تا وقتی کاربر رفتار را در مرورگر تأیید نکرده، نسخه «نهایی/سالم» نامیده نشود.

## 4. درس‌های فنی از انیمیشن Tracking
- قاب `.nu-entry-window` مرجع هندسهٔ زون‌هاست؛ baseline باریک و متحرک مرجع عرض زون نیست.
- زون A راست، B وسط و C چپ است؛ مرکز هر زون وسط فاصلهٔ بین دو مرز همان زون است.
- خط بستر/ریل با قاب یکسان نیست: ریل می‌تواند در حال حرکت باشد، درحالی‌که قاب و خطوط تقسیم ثابت‌اند.
- مربع متحرک و مربع ثابت دو نقش بصری متفاوت دارند؛ هرگز از روی نام کلاس یا ترتیب DOM بدون خواندن keyframe و stacking context نقششان را حدس نزن.
- «Tracking» یعنی مختصات هدف مربع در طول حرکت روی محور تعریف‌شده حفظ شود، در حالی‌که حرکت عمودی پرش مستقل از جبران افقی/حرکت بستر تحلیل می‌شود.
- هم‌زمانی صرفاً برابر بودن duration نیست؛ باید فاز، فاصلهٔ مکانی، نقطهٔ شروع، easing و چرخهٔ wrap بررسی شوند.
- افکت‌هایی مثل glow، shadow، filter یا pseudo-element فقط وقتی اضافه شوند که صریحاً در مشخصات پذیرفته شده باشند.

## 5. آموزش مرحله‌به‌مرحله از روی کد واقعی
این مراحل باید در بازبینی‌های بعدی به همین ترتیب ارائه و نمایش داده شوند؛ هر مرحله با کد واقعی و لینک commit خودش، نه بازسازی فرضی:
1. **قاب ورودی:** `.nu-entry-gate` و `.nu-entry-window`؛ ابعاد، clipping و مرجع مختصات.
2. **بستر ثابت/متحرک:** `.nu-scene-baseline`؛ تفاوت خط بستر با پنجره و نحوهٔ حرکت.
3. **دو مربع:** `.nu-ring-square-a` و `.nu-ring-square-b`؛ موقعیت، z-index، transform و نقش متحرک/ثابت.
4. **محور و سه زون:** مرزهای A/B/C و محور قرمز؛ همه نسبت به کادر پنجره.
5. **حرکت افقی Tracking:** جبران حرکت بستر و ثابت ماندن مختصات هدف.
6. **پرش و فرود B:** فقط پس از اثبات رابطهٔ افقی و عمودی؛ ترتیب لایه‌ها و زمان‌بندی.
7. **نقاط A/B/C:** overlay مستقل هم‌اندازهٔ پنجره، مراکز زون‌ها، سرعت مشترک، فاصلهٔ ثابت و تغییر رنگ در مرزها.
8. **بهینه‌سازی:** حذف تکرارها فقط پس از تست رگرسیون؛ نه ادغام کورکورانهٔ لایه‌ها.

## 6. موارد ممنوع برای اصلاحات آینده
- افزودن بلوک‌های انتهایی متعدد با `!important` به‌جای اصلاح قانون اصلی.
- انیمیت کردن درصدها نسبت به container اشتباه.
- تغییر هم‌زمان قاب، بستر، مربع‌ها و نقاط در یک patch.
- تغییر نام یا حذف keyframe قبل از یافتن تمام ارجاع‌ها.
- ادعای تست مرورگر از روی بررسی سورس.
- پاک‌کردن کد قبلی یا ساخت baseline تازه بدون ثبت SHA و diff نسخهٔ کاربر.

## 7. نمایش و بازبینی کد
کدهای جاری باید مرحله‌به‌مرحله از همین فایل‌ها خوانده شوند:
- `src/runtime/nu-scene-experience.css`
- `index.html`
- `src/runtime/nu-scene-experience.js`
هر مرحله باید ابتدا «کد موجود»، سپس «توضیح نقش»، بعد «وابستگی‌ها»، و در پایان «معیار تست» داشته باشد. هیچ کدی نباید صرفاً از روی توضیح متنی اختراع شود.

## 8. معیار پذیرش این بازگردانی
- CSS دقیقاً با blob مربوط به commit `5bf6dd3fe75ee53c1f14f59712ac80fa81103547` یکسان باشد.
- HTML دقیقاً با blob همان commit یکسان باشد.
- این PR هیچ runtime یا فایل نامرتبطی را تغییر ندهد.
- مستند حاضر در کنار تغییرات ثبت شود.
- پس از ادغام، مرورگر باید توسط کاربر/محیط واقعی بررسی شود؛ این PR ادعای تأیید بصری ندارد.


## 9. کد واقعی مرحله‌به‌مرحله از نسخهٔ بازیابی‌شده

منبع همهٔ قطعه‌کدهای زیر فایل `src/runtime/nu-scene-experience.css` در commit پیش از بازیابی اشتباه است. این‌ها کد واقعی‌اند، نه نمونهٔ بازنویسی‌شده.

### مرحلهٔ 1 — قاب و پنجره
```css
.nu-entry-gate{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;overflow:hidden;padding:20px;background:#000;opacity:1}
.nu-entry-window{position:relative;z-index:2;isolation:isolate;width:min(440px,calc(100vw - 40px));height:220px;box-sizing:border-box;overflow:hidden;padding:0}
```
نقش: پنجره مرجع clipping و مختصات صحنه است؛ قاب بیرونی کل صفحه را می‌پوشاند.

### مرحلهٔ 2 — سه زون و محور
```css
.nu-entry-zone-lines{position:absolute;inset:0;z-index:1;pointer-events:none}
.nu-zone-boundary-a{left:33.333333%}
.nu-zone-boundary-c{left:66.666667%}
.nu-zone-label-a{left:83.333333%}
.nu-zone-label-b{left:50%}
.nu-zone-label-c{left:16.666667%}
```
نقش: خطوط تقسیم در یک overlay هم‌اندازهٔ پنجره تعریف شده‌اند. برچسب A سمت راست، B وسط و C سمت چپ است.

### مرحلهٔ 3 — بستر و دو نشانگر نقطه‌ای موجود
```css
.nu-scene-baseline{position:absolute;z-index:2;left:0;top:calc(50% + 26px);width:100%;height:2px;transform:none}
.nu-scene-baseline::before{left:16.666667%;animation:nu-point-c-approach 4.8s linear infinite}
.nu-scene-baseline::after{left:50%;animation:nu-point-b-recede 4.8s linear infinite}
```
نقش: این نسخه دو pseudo-element روی بستر دارد؛ این‌ها سه نشانگر مستقل A/B/C نیستند. این تمایز باید حفظ شود.

### مرحلهٔ 4 — مربع‌ها و ترتیب لایه
```css
.nu-ring-square{position:absolute;z-index:3;top:calc(50% - 14px);left:50%;width:40px;height:40px}
.nu-ring-square-a{z-index:3;left:50%;animation:nu-square-a-depart-right 4.8s linear infinite}
.nu-ring-square-b{z-index:4;left:50%;animation:nu-square-b-jump-to-c 4.8s cubic-bezier(.22,.72,.24,1) infinite}
```
نقش: در این snapshot، B از نظر z-index جلوتر از A است. اگر نیاز به «B پشت A در شروع» باشد، باید keyframe و stacking در یک اصلاح جداگانه بررسی شوند؛ نباید این واقعیت کد را با خواستهٔ طراحی یکی فرض کرد.

### مرحلهٔ 5 — پرش B
```css
@keyframes nu-square-b-jump-to-c{
  0%,12%{transform:translate3d(-50%,0,0)}
  30%{transform:translate3d(-50%,-38px,0)}
  43%{transform:translate3d(-50%,-76px,0)}
  57%{transform:translate3d(-50%,-68px,0)}
  76%{transform:translate3d(-50%,0,0)}
  100%{transform:translate3d(-50%,0,0)}
}
```
نقش: پرش با transform عمودی تعریف شده؛ حرکت افقی در این keyframe وجود ندارد.

### مرحلهٔ 6 — حرکت و محوشدن A
```css
@keyframes nu-square-a-depart-right{
  0%,18%{transform:translate3d(-50%,0,0);opacity:1;filter:none}
  28%{transform:translate3d(calc(-50% + 24px),0,0);opacity:1}
  40%{transform:translate3d(calc(-50% + 70px),0,0);opacity:.65}
  42%{transform:translate3d(calc(-50% + 112px),0,0);opacity:0}
  100%{transform:translate3d(calc(-50% + 112px),0,0);opacity:0}
}
```
نقش: A به راست منتقل و محو می‌شود. در نسخهٔ واقعی فایل، مقادیر filter در keyframeهای میانی نیز وجود دارند و باید هنگام هر اصلاح صریحاً لحاظ شوند.

### مرحلهٔ 7 — نقاط سه‌گانهٔ آینده
در snapshot بازیابی‌شده سه عنصر واقعی مستقل وجود ندارند. برای ساختشان باید یک overlay هم‌اندازهٔ `.nu-entry-window` اضافه شود و مختصات هر سه نقطه به همان overlay متصل باشد. این مرحله هنوز پیاده‌سازی نشده است و نباید با دو pseudo-element فعلی اشتباه گرفته شود.

## 10. وضعیت نسخه و نمایش کد
- نسخهٔ فایل‌ها: [CSS](https://github.com/mobinabinshun-beep/NUGS/blob/main/src/runtime/nu-scene-experience.css) و [HTML](https://github.com/mobinabinshun-beep/NUGS/blob/main/index.html)
- commit بازگشت دقیق به وضعیت قبل از recovery: `a09bdf96b13785bfc9d527cdc3ae1f705b6d41e2`
- PR: [#30](https://github.com/mobinabinshun-beep/NUGS/pull/30)
- کد مرحلهٔ بعدی تا زمانی که هر مرحله جداگانه با کاربر مرور و تأیید نشود، نباید ساخته یا روی main اعمال شود.
