# NUGS-ANIM-ZONE-TRACK-001 — زون‌بندی تمام‌صفحه و ترکینگ دو مربع

- شناسه: NUGS-ANIM-ZONE-TRACK-001
- وضعیت: در main ادغام شد؛ پذیرش بصری مرورگر در انتظار
- تاریخ: 2026-12-23
- دامنه: Entry Gate، کادر تمام viewport، دو مربع
- فایل‌ها: index.html، src/runtime/nu-scene-experience.css، src/runtime/nu-scene-experience.js
- نقطهٔ بازیابی پیش از تغییر: NUGS-ANIM-ZONE-TRACKING-BASE-001

## 1. درخواست مالک و تصمیم‌های تثبیت‌شده

1. مربع‌ها در نسخهٔ فعلی برگشته‌اند؛ این وضعیت باید پیش از تغییرات جدید قابل‌بازیابی باشد.
2. حرکت فعلی از نظر مالک «Step-Stop» نیست؛ با این حال همین حرکت، نسخهٔ مطلوب فعلی است. نام Step-Stop فقط نام تاریخی پیاده‌سازی قبلی است و تعریف رفتاری این مرحله نیست.
3. کادر مرجع، کل صفحه/viewport است؛ نه کارت یا پنجرهٔ داخلی 440px.
4. منطق zoneهای موجود باید روی همان سیستم ترکینگ و روی هر دو شیء اعمال شود.
5. اشیای این مرحله دقیقاً دو مربع هستند و باید تک‌رنگ باشند.

## 2. کادر مختصات و ساختار

- ریشهٔ کادر: #nu-entry-gate، که fixed و inset:0 است.
- کادر داخلی قدیمی: .nu-entry-window؛ اکنون تمام viewport را می‌پوشاند و صرفاً یک لایهٔ سازگار با markup قبلی است، نه یک قاب محدودکننده.
- Stage/خط ترکینگ: .nu-scene-baseline؛ از x=0 تا 100vw و در y=50% viewport، با offset عمودی 26px.
- اشیا:
  - .nu-ring-square-a
  - .nu-ring-square-b
- هر مربع 40×40px است و انیمیشن قبلی Step-Stop-010 عمداً حفظ شده؛ هیچ بازنویسی زمانی/حرکتی در این مرحله انجام نشده است.

## 3. منطق Zone مشترک

کلاس NUSceneExperience اکنون یک تابع مشترک دارد: classifyViewportPoint(x,y).

فرمول:
- cx = viewportWidth / 2
- cy = viewportHeight / 2
- scale = max(1, min(viewportWidth, viewportHeight) / 2)
- dx = (x - cx) / scale
- dy = (y - cy) / scale
- r = sqrt(dx² + dy²)

آستانه‌ها (همان مقادیر موجود در سیستم دوربین):
- dead / center: r <= 0.12
- soft: 0.12 < r <= 0.34
- frame: 0.34 < r <= 0.48
- prewarm: r > 0.48
- prewarm reference radius: 0.62؛ progress = clamp(r / 0.62, 0, 1)

شدت:
- soft: خطی از 0 تا 0.32 در بازهٔ 0.12..0.34
- frame: خطی از 0.32 تا 1 در بازهٔ 0.34..0.48
- prewarm: 1

نکتهٔ مهم: نرمال‌سازی بر اساس نصف ضلع کوتاه viewport است؛ پس zoneها دایره‌ای می‌مانند و مختصات بر مبنای کل صفحه سنجیده می‌شوند، نه اندازهٔ .nu-entry-window قبلی.

## 4. اتصال Zone به دو مربع

- حلقهٔ RAF مستقل Entry Gate هر فریم getBoundingClientRect() هر دو مربع را می‌خواند.
- مرکز مستطیل هر مربع به classifyViewportPoint داده می‌شود.
- نتیجه در object.dataset.zone ثبت می‌شود.
- پیشرفت نرمال در CSS custom property با نام --nu-object-zone-progress ذخیره می‌شود.
- هنگام تغییر zone، رویداد window با نام nu:entry-object-zone منتشر می‌شود.
- detail رویداد شامل object، index، zone، strength، radius، progress و viewport است.
- updatePointerZones نیز از همان classifyViewportPoint استفاده می‌کند؛ بنابراین pointer camera و دو مربع از یک فرمول و یک مجموعه آستانه استفاده می‌کنند.
- حلقهٔ RAF در stop() لغو می‌شود و Map وضعیت zone پاک می‌شود.

## 5. کد CSS نهایی افزوده‌شده

```css
/* NUGS-ANIM-ZONE-TRACK-001
   The Entry Gate viewport is the coordinate frame. The former inner card is
   deliberately promoted to a full-viewport stage; no nested-window clipping. */
.nu-entry-gate{
  padding:0!important;
  place-items:stretch!important;
}
.nu-entry-window{
  position:absolute!important;
  inset:0!important;
  width:100vw!important;
  height:100vh!important;
  height:100dvh!important;
  min-height:0!important;
  display:block!important;
  padding:0!important;
  border:0!important;
  border-radius:0!important;
  background:transparent!important;
  box-shadow:none!important;
  backdrop-filter:none!important;
  overflow:hidden!important;
}
.nu-scene-baseline{
  position:absolute!important;
  left:0!important;
  top:50%!important;
  width:100vw!important;
  height:1px!important;
  transform:translateY(26px)!important;
}
/* Both objects are flat, identical, single-colour forms. */
.nu-ring-square{
  background:#e5e5e5!important;
  border:0!important;
  box-shadow:none!important;
}
.nu-ring-square[data-zone]{--nu-object-zone-tracked:1}
```

## 6. کد JavaScript نهاییِ منطق مشترک و ترکینگ اشیا

```js
classifyViewportPoint(x,y){
 const w=root.innerWidth||1,h=root.innerHeight||1,cx=w/2,cy=h/2;
 const scale=Math.max(1,Math.min(w,h)/2);
 const dx=(x-cx)/scale,dy=(y-cy)/scale,r=Math.hypot(dx,dy),z=this.zoneRadii;
 let strength=0,zone="center";
 if(r>z.dead&&r<=z.soft){
  zone="soft";strength=((r-z.dead)/(z.soft-z.dead))*.32;
 }else if(r>z.soft&&r<=z.frame){
  zone="frame";strength=.32+((r-z.soft)/(z.frame-z.soft))*.68;
 }else if(r>z.frame){zone="prewarm";strength=1;}
 return{
  zone,strength,radius:r,visibleRadius:z.frame,prewarmRadius:z.prewarm,
  progress:clamp(r/z.prewarm,0,1),
  directionX:dx/(r||1),directionY:dy/(r||1),
  viewport:{width:w,height:h}
 };
}
updatePointerZones(x,y){
 const point=this.classifyViewportPoint(x,y);
 this.targetX=clamp(point.directionX*point.strength,-1,1);
 this.targetY=clamp(point.directionY*point.strength,-1,1);
 this.cameraZone=point.zone;this.updateZoneReadout();
 this.root&&this.root.style.setProperty("--nu-zone-progress",String(point.progress));
 this.startCameraLoop();return point;
}
startEntryObjectTracking(){
 if(this.entryObjectRaf||!root.requestAnimationFrame)return;
 const tick=()=>{
  this.entryObjectRaf=0;
  const gate=root.document&&root.document.getElementById("nu-entry-gate");
  if(!gate)return;
  const objects=gate.querySelectorAll(".nu-ring-square-a,.nu-ring-square-b");
  objects.forEach((object,index)=>{
   const rect=object.getBoundingClientRect();
   const point=this.classifyViewportPoint(
    rect.left+rect.width/2,rect.top+rect.height/2
   );
   const key=object.classList.contains("nu-ring-square-a")?"square-a":"square-b";
   const previous=this.entryObjectZones.get(key);
   object.dataset.zone=point.zone;
   object.style.setProperty("--nu-object-zone-progress",String(point.progress));
   if(previous!==point.zone){
    this.entryObjectZones.set(key,point.zone);
    root.dispatchEvent(new CustomEvent("nu:entry-object-zone",{detail:{
     object:key,index,zone:point.zone,strength:point.strength,
     radius:point.radius,progress:point.progress,viewport:point.viewport
    }}));
   }
  });
  this.entryObjectRaf=root.requestAnimationFrame(tick);
 };
 this.entryObjectRaf=root.requestAnimationFrame(tick);
}
```

Lifecycle additions:
- constructor: this.entryObjectRaf=0; this.entryObjectZones=new Map();
- start(): calls this.startEntryObjectTracking() after camera loop starts.
- stop(): cancels entryObjectRaf, sets it to 0 and clears entryObjectZones.

## 7. تک‌رنگ‌سازی

- رنگ ثابت هر دو مربع: #e5e5e5.
- حذف گرادیان قبلی.
- حذف border و bottom bevel.
- حذف box-shadow و glow.
- هیچ رنگ جداگانه‌ای بر اساس zone اعمال نمی‌شود؛ zone فعلاً دادهٔ رفتاری/قابل‌مصرف برای مراحل بعدی است.

## 8. موارد عمداً دست‌نخورده

- keyframeهای nu-stage-track-square-b-repeat و nu-square-b-single-leap-repeat.
- مدت 3.6s، easing cubic-bezier(.22,.72,.24,1)، نقاط 12/30/48/72/82/88/99/100 درصد.
- ارتفاع اوج 94px.
- ساختار HTML دو span و ترتیب A/B.
- کالیبراسیون، boot sequence، engine hub، world scene و lifecycle فعلی.
- هیچ Step-Stop جدیدی اختراع یا ادعا نشده است.

## 9. روش آزمون و مرز پذیرش

Source checks:
- کادر داخلی باید 100vw × 100dvh شود.
- stage باید 100vw شود.
- هر دو مربع باید رنگ ثابت #e5e5e5 و بدون border/shadow داشته باشند.
- pointer و هر دو مربع باید از classifyViewportPoint مشترک استفاده کنند.
- رویداد nu:entry-object-zone فقط هنگام تغییر zone منتشر شود.
- resize باید با innerWidth/innerHeight جدید محاسبه شود.
- stop() باید RAF را لغو کند.

Browser acceptance (هنوز انجام‌نشده):
1. صفحهٔ واقعی NUGS را در desktop و mobile باز کن.
2. تأیید کن stage بر کل viewport بنا شده، نه قاب 440px قبلی.
3. تأیید کن دقیقاً دو مربع دیده می‌شوند و هر دو تک‌رنگ‌اند.
4. حداقل پنج چرخهٔ کامل حرکت فعلی را مشاهده کن.
5. در DevTools، dataset.zone هر دو مربع را حین حرکت بررسی کن و تغییرات zone را ببین.
6. بررسی کن console error و RAF loop پس از حذف gate/stop وجود نداشته باشد.
7. نتیجهٔ بصری را فقط پس از مشاهدهٔ واقعی ثبت کن.

## 10. بازیابی

### بازیابی وضعیت درست پیش از این تغییر
از snapshot زیر استفاده کن:
03-PROJECT-ARCHIVES/NUGS/2026/NUGS-ANIM-ZONE-TRACKING-BASE-20261223-STEPSTOP010/

فایل‌های لازم:
- SOURCE-index.html
- SOURCE-nu-scene-experience.css
- SOURCE-nu-scene-experience.js

هر سه فایل را با هم restore کن؛ CSS به‌تنهایی کافی نیست.

### بازیابی وضعیت پس از این تغییر
از snapshot دقیق زیر استفاده کن:
03-PROJECT-ARCHIVES/NUGS/2026/NUGS-ANIM-ZONE-TRACKING-POST-20261223-539368df/

- Merge commit: 539368df072ae62f3cd47131a614f090a42e736d
- PR: https://github.com/mobinabinshun-beep/NUGS/pull/15
- این snapshot شامل HTML/CSS/JS کامل، همین مستند و راهنمای بازیابی است.

### قاعدهٔ محافظت
قبل از هر تغییر آینده، یک snapshot جدید از سه فایل فعال بگیر؛ بعد از تغییر، سورس را دوباره بخوان، blobها را ثبت کن، مستند را با کد واقعی تطبیق بده و سپس browser acceptance را جداگانه ثبت کن.
