# NUGS Calibration Loader — Implementation and Team Handoff

**Document ID:** NUGS-CALIBRATION-LOADER-IMPLEMENTATION-001  
**Date:** 2026-12-26  
**Status:** Front-tongue geometry/timing correction committed to `main` on 2026-12-28; browser/Pages visual acceptance pending.  
**Live source:** `index.html`, `src/runtime/nu-box-loop.css`, `src/runtime/nu-box-loop.js`  
**Cold archive:** N.U-Game-Studio-Archive / NUGS-CALIBRATION-LOADER-001 (ارجاع زیرساختی داخلی در نسخهٔ عمومی حذف شده است)

## 1. Owner's final-stage decisions

1. Stabilize the approved box positions and motion mechanics; do not casually retune the path, apex, camera-follow illusion, landing, growth phases, or parent exit.
2. Keep the short front tongue attached to the box. Its hinge is fixed exactly on the front-left top edge; it begins a separate, quick outward opening at the small box's launch, after the rear lid has already started opening. It must rotate as an attached flap and never detach.
3. Remove the visible ground/baseline and its scrolling marks. Keep only the invisible mathematical support coordinate needed to align the boxes.
4. Remove obsolete/unused code from the active animation path. Only the current visible animation and entry lifecycle should consume render work.
5. Cold-store the entry window and box animation separately, so the animation can be reused with a different host/window or in a different repository.
6. On site open, show a dark page and framed calibration window; run the box calibration animation. After page load and one complete calibration cycle, reveal a blinking start lamp and Enter World control. Enter works by click or keyboard Enter.
7. English is the default UI language. EN/FA can be changed inside the entry window and the choice is persisted with localStorage, so it survives future visits.
8. The next world stage uses a fixed camera: no camera movement in this phase. A future 360-degree world may contain objects at all spherical directions, but the renderer must draw only objects inside the fixed camera frustum. Objects outside the visible field are not rasterized; their transforms/positions may be maintained mathematically and evaluated when needed.

## 2. Layer architecture

### A. Entry window / host layer
- `index.html` owns the host markup, bounded window, status, language switch, and Enter World control.
- `src/runtime/nu-box-loop.css` owns the dark backdrop, window frame, minimal controls, and start-lamp blink.
- This layer can be replaced without changing the box animation mechanics.

### B. Box animation layer
- `src/runtime/nu-box-loop.js` owns only the box animation and the small lifecycle bridge to the host controls.
- One canvas and one requestAnimationFrame loop.
- Pixel cells are deterministic and fixed at 3 CSS pixels. No particles, alpha veil, offscreen canvas, or per-pixel state.
- Parent and child positions, jump arc, camera-follow composition, landing, three-stage growth, and parent dissolve timing retain the established values.
- The large box has a rear lid and a short front tongue. They use independent hinge transforms and deliberately different opening timing: the rear lid starts first; the attached short tongue flicks outward in sync with the child's launch.
- The visible ground line and scrolling marks are removed. `scene.ground` remains only as an invisible support/contact coordinate.

### C. World stage (next team)
- After Enter World, the entry gate fades out and a black stage is revealed.
- This commit does **not** implement the celestial 360-degree world renderer.
- The next team owns the spherical world coordinate model, celestial objects, frustum culling, and the transition from this black stage.
- Camera movement is prohibited in this phase. No mouse drag, touch drag, keyboard pan, or camera orbit should be wired.
- World coordinates may cover 360 degrees, but only the fixed camera's visible frustum may incur draw/raster cost. Outside-frustum objects must not create draw calls.

## 3. Stabilized motion parameters

The following values were retained from the active source rather than re-invented:

| Parameter | Value |
|---|---:|
| Loop cycle | 6.4 s |
| Large box size | 40 px desktop / 34 px narrow window |
| Mathematical support baseline | 62% of window height; not drawn |
| Child horizontal world travel | 25% of window width |
| Launch | 0.42 s |
| Landing | 2.44 s |
| Apex phase | 0.58 of jump progress |
| Peak height | 46% of window height |
| Camera-follow easing | smootherstep |
| Parent dissolve band | x=50% to x=65% of window |
| Pixel cell | 3 px |
| Growth plateaus | 25%, 50%, 75%, 100% |

### Front tongue geometry and timing — owner correction
- Hinge: exactly on the **front-left corner of the box's top edge**; it is not inset down the front side.
- Local anchor: `x - size/2 + 1`, `parentTop`.
- Width: `max(5, round(size*0.34))`.
- Thickness: `max(3, round(size*0.12))`.
- Rotation: `-tongueOpen * PI * 0.34`; the existing rotation direction and maximum angle are preserved.
- The rear lid keeps its existing opening envelope, `ease((t - 0.10) / 1.40)`.
- The short tongue has its own delayed, launch-synchronized envelope: `tongueOpen = ease((t - launch) / 0.16)`, with `launch = 0.42s`. Thus the rear lid starts first; the tongue flicks outward as the small box launches and reaches its open pose over 0.16s.
- The tongue remains mechanically attached at its hinge throughout. It only rotates outward; it is never detached, spawned, or drawn as an independent flying piece.

### Rear lid geometry
- Right hinge: `x + size/2`, at `parentTop`.
- Width: `round(size*1.08)`.
- Thickness: `max(3, round(size*0.14)`.
- Rotation: `open * PI * 0.48`.

## 4. Entry readiness and language

- The animation begins immediately when the page runtime starts.
- Readiness is the conjunction of browser `load` and one completed 6.4-second visual calibration cycle. This is a loader-level readiness gate, not proof that the future world engine has booted.
- When ready, the Enter World button appears with a blinking start lamp.
- Click or Enter activates the same transition.
- The loader emits `nu:calibration-ready` after the browser load + first complete visual cycle, then emits `nu:enter-world` when the player activates entry. The world/runtime layer can subscribe to these events without being coupled to the box animation.
- Language defaults to English; EN/FA toggle is inside the window and saved under `nu-entry-language`.
- If localStorage is unavailable, the UI safely falls back to English for that visit.

## 5. Render-cost policy

- Keep the current one-canvas / one-RAF architecture.
- Do not add a separate fade overlay, particles, per-pixel objects, or a second animation loop.
- Pixel pattern is deterministic. Four-cell groups extinguish in four fixed stages: 1/4, 2/4, 3/4, 4/4; the front progresses right-to-left.
- Only draw the parent while it has remaining visible pixels. The child is drawn in the current window and clipped by the parent opening until it clears the top.
- No visible baseline or decorative marks are drawn.
- Adaptive pixel sizing/resource budgets are deliberately deferred: no verified resource manager API was found in the active loader source. Keep 3px stable until the next team connects the real shared resource manager.

## 6. Cold archive and reuse

The archive stores the host and animation independently:

- `04-RECOVERED-SOURCES/NUGS-CALIBRATION-LOADER-001/01-ENTRY-WINDOW/index.html`
- `04-RECOVERED-SOURCES/NUGS-CALIBRATION-LOADER-001/01-ENTRY-WINDOW/nu-box-loop.css`
- `04-RECOVERED-SOURCES/NUGS-CALIBRATION-LOADER-001/02-BOX-ANIMATION/nu-box-loop.js`
- `SOURCE-MANIFEST.json` records source repo, branch, commits, and blob SHAs.

To reuse only the animation, bring the JS module and provide its required canvas/host controls, or adapt the host binding block. Do not copy the entry-window CSS when a different window is desired. Conversely, the host can use a different animation module without carrying this JS.

## 7. Team continuation path

1. Inspect the active source and this handoff; do not revive the historical CSS experiments or old square/ring demos.
2. Validate the calibration window and two-box animation in desktop and mobile browsers.
3. Confirm front tongue hinge/rotation, box overlap, child emergence, landing, growth, and loop boundary visually.
4. If the box animation is accepted, freeze its geometry and timing as a versioned reusable module.
5. Implement the 360-degree spherical coordinate model with a fixed camera.
6. Add celestial bodies in world coordinates; implement frustum culling before draw submission.
7. Keep camera controls disabled until the owner explicitly changes the phase rule.
8. Test that off-frustum objects incur no raster/draw work and that visible objects enter/leave the frustum without popping.
9. Connect adaptive pixel/detail budgets only through the actual shared resource manager, not guessed device heuristics.

## 8. Verification boundary

- GitHub source files were written and fetched again.
- The cold archive files were written and their manifest created.
- No real browser session, mobile viewport, GitHub Pages deployment, runtime console, or visual owner acceptance was performed in this work session.
- The Enter World destination is currently a black stage placeholder. The celestial 360-degree world renderer is intentionally delegated to the next team member.



## 9. Owner-directed localized correction — front tongue hinge and launch flick

- **Observed defect:** the short front tongue's hinge was inset below the top edge (`parentTop + size*0.22`) and it reused the rear lid's opening envelope.
- **Correction:** move only the tongue's hinge anchor to the front-left top corner (`x - size/2 + 1`, `parentTop`); give it a separate `ease((t - launch) / 0.16)` opening envelope so its quick outward flick begins with the child's `0.42s` launch.
- **Attachment invariant:** the tongue remains connected to the box at all times and rotates around that hinge. No detached flap or independent projectile is created.
- **Intentionally untouched:** rear-lid hinge and motion, tongue width/thickness/rotation direction/maximum angle, box body, child trajectory, camera-follow composition, landing, growth plateaus, parent dissolve, cycle duration, canvas/RAF architecture, Entry Gate lifecycle, CSS, and world stage.
- **Source:** `src/runtime/nu-box-loop.js`, function `frontTongue()` and the local `draw()` timing value `tongueOpen`.
- **Verification boundary:** source and handoff text are updated on the isolated correction branch. No deployed browser or mobile visual pass is claimed; owner visual review is still required.


## 10. Follow-up correction — gradual emergence of the attached front tongue

- **Observed defect:** the tongue was already rendered at full length and only changed its angle. This made it seem to pop into view before opening, rather than emerging from inside the box.
- **Correction:** the tongue now has a distinct smooth emergence phase synchronized to the existing child launch: `tongueEmerge = ease((t - launch) / 0.20)`. Its visible length grows continuously from zero to its unchanged full width while its hinge remains fixed at the front-left top edge.
- **Opening phase:** only after emergence completes does the tongue rotate outward: `tongueOpen = ease((t - (launch + 0.20)) / 0.16)`. The rear lid's existing timing remains unchanged.
- **Attachment invariant:** the free edge moves outward as the visible flap extends, but the hinge remains fixed throughout. The flap is never detached or drawn as an independent projectile.
- **Intentionally untouched:** all body geometry, rear lid, jump path, camera follow, landing, growth, dissolve, loop cycle, render architecture, Entry Gate, CSS, and world stage.
- **Verification boundary:** code and documentation updated on a focused branch. A browser/Pages visual review is still required; no visual acceptance is claimed.


## 11. Owner feedback — hide the tongue inside the box before emergence

- **Observed live defect:** although the flap stayed attached, the prior reveal increased its visible length outside the box. This made it look as if the tongue suddenly appeared externally instead of physically sliding out from inside.
- **Correction:** render the full-size tongue underneath the box body and translate it outward from the interior toward the fixed front-left top-edge hinge. The body is drawn over it, naturally hiding the portion that has not cleared the edge yet.
- **Sequence:** the tongue first slides out while remaining closed; after the slide finishes, it rotates outward around the same edge position. The slide and rotation retain separate smooth timing envelopes synchronized to the existing launch.
- **Intentionally untouched:** hinge location at the final open/closed position, tongue dimensions, final rotation angle/direction, rear lid, box body dimensions, child trajectory, camera, landing, growth, dissolve, loop duration, CSS, and entry/world lifecycle.
- **Verification boundary:** this corrects the rendering model in source. The published Pages animation still requires visual confirmation after deployment; no visual acceptance is claimed.


## 12. Owner refinement — circular emergence around the fixed hinge

- **Requested motion:** the tongue must not slide linearly outward and then open. It must emerge by rotating in a circular arc around the same fixed hinge.
- **Correction:** replace the slide-then-pivot sequence with one continuous angular swing. The tongue starts tucked inside the box, extending inward from the hinge; it rotates through a smooth arc of 0.66π over 0.36 seconds, synchronized to the existing 0.42-second launch.
- **Occlusion:** the tongue is drawn beneath the box body. The body hides the part still inside, while the part crossing the front-left edge becomes visible naturally during the rotation.
- **Attachment invariant:** the transform origin remains exactly at x - size/2 + 1, parentTop for the entire movement. No linear translation of the hinge, no detached segment.
- **Intentionally untouched:** tongue width/thickness, hinge point, rear lid, box body, child trajectory, camera, landing, growth, dissolve, loop duration, CSS, and entry/world lifecycle.
- **Verification boundary:** code and documentation updated on a focused branch. Visual confirmation on the deployed Pages site is still pending.


## 13. Owner follow-up — start the circular swing inside the box

- **Root cause in the prior arc:** the hinge was fixed, but the flap's starting angle was 0°, so its long axis lay along the top edge rather than pointing into the box. It therefore did not read as a flap physically tucked inside the box before its circular emergence.
- **Correction:** keep the same fixed hinge and the same launch-synchronized 0.36-second swing, but change only the angular interval. The flap now starts at 45° into the box's interior and sweeps clockwise through a 135° arc to a final 180° outward-facing pose: `Math.PI*0.25 + swing*Math.PI*0.75`.
- **Occlusion sequence:** the flap is still drawn before the box body. Its initial inward pose is covered by the body; as the rigid flap rotates around the unchanged hinge, it progressively crosses the front-left edge and becomes visible on the outside. There is no linear translation, scale reveal, or second pivot.
- **Intentionally untouched:** hinge coordinates, tongue dimensions, swing easing and launch time, rear lid, box body, child trajectory, camera, landing, growth, dissolve, loop duration, CSS, canvas/RAF architecture, and entry/world lifecycle.
- **Verification boundary:** this is a geometry correction based on source inspection. It has not been visually verified in a browser or on the deployed GitHub Pages site; owner review remains necessary.


## 14. Owner correction — lower tongue released by the opened upper lid

- **Owner clarification:** the upper lid's existing right-side hinge and opening motion are correct and must remain unchanged. As that lid opens, it releases the lower/front tongue; the tongue then opens in the opposite, mirrored direction and comes to rest along the **left side** of the box, still attached.
- **Upper lid:** no geometry, hinge, angle, or timing change. Its existing opening envelope remains `ease((t - 0.10) / 1.40)`; it reaches its current fully-open pose at 1.50s. The upper lid remains attached at its right hinge.
- **Lower tongue release timing:** remove the previous launch-synchronized trigger. The tongue now waits until 1.50s, when the upper lid has completed its existing opening, then performs its own smooth 0.36s rotation.
- **Lower tongue path:** retain the fixed front-left top-edge hinge and the same width/thickness. Start with the tongue extending inward across the top edge, hidden beneath the body. Rotate it clockwise through a quarter-turn (`swing * PI * 0.5`) so it drops down beside the left wall. The body occludes the tucked portion during the swing; no linear translation, scaling, detachment, or second hinge is used.
- **Final pose:** the upper lid stays open from its right hinge; the lower tongue hangs alongside the left side from its own fixed hinge. Both remain connected to the box.
- **Intentionally untouched:** upper-lid implementation and all its parameters, box body, child trajectory, camera, landing, growth, dissolve, loop duration, canvas/RAF architecture, CSS, entry lifecycle, and world stage.
- **Verification boundary:** source and this handoff are updated on a focused branch. The deployed page has not been browser-tested in this session; owner visual testing is requested before any further tuning.


## 15. Owner test revision — true mirrored circular tongue swing and rightward lid finish

- **Observed issue:** the prior tongue used only a quarter-turn and ended pointing down along the left wall. Although its transform was rotational, the short drop read visually like a drawer. The owner wants a clearly circular, mirrored flap motion. The upper lid should also continue beyond its near-vertical pose and finish horizontally to the right.
- **Upper lid — preserve, then extend:** keep the existing right hinge, width, thickness, draw order, and original opening envelope through its current near-vertical pose at 1.50s. From 1.50s to 1.86s, continue rotating smoothly through the remaining 0.52π so its final angle is π and the lid extends horizontally to the right. It remains attached to the right hinge.
- **Lower tongue — mirrored circular swing:** keep its fixed front-left top-edge hinge and dimensions. It remains tucked under the body while closed. Only after the upper lid finishes its rightward extension (1.86s), swing it counter-clockwise through a full half-circle (π radians) over 0.36s around that same fixed hinge. It starts pointing inward/right across the opening and finishes pointing left, outside the box, as the mirror-opposite of the upper lid's rightward final pose.
- **No drawer motion:** the tongue's hinge origin is never translated; its position is determined solely by rotation around the fixed hinge. No sliding, scaling, detached pieces, or secondary pivot is introduced. The body continues to occlude the tucked flap until its arc clears the box edge.
- **Final pose:** upper lid projects horizontally to the right; lower tongue projects horizontally to the left. Both remain connected at their respective hinges.
- **Intentionally untouched:** hinge coordinates, flap dimensions, box body, child trajectory, camera, landing, growth, dissolve, loop duration, canvas/RAF architecture, pixel pattern, CSS, entry lifecycle, and world stage. The only animation edits are the upper lid's final continuation and the lower tongue's mirrored angular path/release time.
- **Verification boundary:** this revision is committed to a focused branch for owner testing. No browser screenshot or live GitHub Pages visual test has been performed in this session.


## 16. بازگشت اضطراری پس از خرابی نسخهٔ ۱۵

- **گزارش مالک:** پس از ادغام تغییرات مرحلهٔ ۱۵، انیمیشن از کار افتاد و فقط یک مربع سفید دیده شد.
- **علت فنی مشخص‌شده در کد:** تابع `rearLid()` در تغییر مرحلهٔ ۱۵ از متغیر `t` استفاده می‌کرد، در حالی که این متغیر در دامنهٔ آن تابع تعریف یا به آن ارسال نشده بود. این خطا هنگام رسم در هر فریم، اجرای `draw()` را متوقف می‌کرد و چرخهٔ انیمیشن را از ادامه بازمی‌داشت.
- **اقدام اصلاحی:** فایل اجرایی `src/runtime/nu-box-loop.js` عیناً به نسخهٔ موجود در commit پیش از PR شمارهٔ ۴۵، یعنی commit مربوط به وضعیت PR شمارهٔ ۴۴ با شناسهٔ `013ec09e540cb6163f0df853177744a18642def5`، بازگردانده شد. بنابراین هم امتداد اضافی درِ بالایی و هم چرخش نیم‌دایره‌ای زبانهٔ پایینی حذف شده‌اند و رفتار مرحلهٔ ۱۴/PR شمارهٔ ۴۴ دوباره برقرار است.
- **دامنهٔ بازگشت:** فقط فایل اجرایی انیمیشن به نسخهٔ قبل از PR شمارهٔ ۴۵ بازگردانده می‌شود؛ هیچ پارامتر دیگری خارج از تفاوت‌های همان PR عمداً تغییر نمی‌کند. این مستندات نیز برای ثبت علت خرابی و بازگشت اضطراری به‌روزرسانی شده‌اند.
- **تأیید:** بازبینی منبع، وجود ارجاع خارج از دامنه به `t` را در نسخهٔ PR شمارهٔ ۴۵ نشان داد. پس از ادغام بازگشت، باید صفحهٔ GitHub Pages در مرورگر بارگذاری و انیمیشن عملاً بررسی شود؛ تا انجام آن، ادعای تست بصری یا تأیید انتشار نمی‌شود.


## 17. اصلاح اجرایی زبانهٔ جلویی — بازگشت به دستور صریح مالک (2026-12-28)

- **اختلافی که در سورس فعال پیدا شد:** زبانه پس از بازشدن کامل درِ پشتی و با تأخیر 1.50 ثانیه‌ای شروع می‌شد، 0.36 ثانیه می‌چرخید و زاویهٔ مثبت نیم‌پی (90 درجه) داشت. این رفتار با تصمیم صریح بخش 3 همین سند هم‌خوان نبود.
- **اصلاح روی `main`:** لولا در مختصات ثابت گوشهٔ چپِ لبهٔ بالایی باقی ماند: `x - size/2 + 1`. چرخش به `-tongueOpen * PI * 0.34` تغییر کرد و envelope مستقل زبانه به `ease((t - launch) / 0.16)` بازگشت؛ `launch = 0.42s`. بنابراین درِ پشتی با envelope قبلی `ease((t - 0.10) / 1.40)` زودتر شروع می‌شود و زبانه هم‌زمان با پرتاب جعبهٔ کوچک، طی 0.16 ثانیه باز می‌شود.
- **اتصال مکانیکی:** زبانه حول همان لولا می‌چرخد؛ هیچ جابه‌جایی خطی، قطعهٔ جدا، مقیاس‌دهی یا لولای دوم اضافه نشده است. ترتیب رسم زبانه پیش از بدنه حفظ شده تا بخش جمع‌شده زیر بدنه پوشیده بماند.
- **دامنهٔ تغییر:** فقط منطق زبانه و توضیح زمان‌بندی آن در `src/runtime/nu-box-loop.js` تغییر کرد؛ مسیر جعبه، درِ پشتی، پرش، دوربین، فرود، رشد، محوشدن، CSS و چرخهٔ RAF دست‌نخورده ماندند.
- **Commit کد:** `5c65bd68b9eccd8ae4dc04a9d46bfcfa2c0a4d31`; blob فعلی JS: `fd9275654aa2069bcb48169db2d3f9ba8c448730`.
- **بازبینی پس از ثبت:** فایل از `main` دوباره دریافت شد و کنترل‌های ساختاری برای لولای ثابت، زاویهٔ دقیق، زمان‌بندی 0.16 ثانیه، حذف زمان‌بندی قدیمی و ترتیب رسم موفق بودند.
- **مرز تأیید:** این بررسی، تطبیق سورس است؛ مرورگر واقعی، موبایل و انتشار GitHub Pages در این نشست قابل مشاهده/تأیید نشده‌اند. پذیرش دیداری مالک هنوز لازم است.
- **اولویت مستند:** این اصلاح جدید و تصمیم صریح بخش 3، برای رفتار فعلی زبانه بر توصیف‌های قدیمی‌تر بخش‌های 14 و 15 مقدم‌اند؛ بخش 16 فقط علت rollback تاریخی را ثبت می‌کند.


## 18. مرحلهٔ بعدیِ هندسهٔ در و زبانه — فقط مشخصات، بدون تغییر کد (2026-12-28)

- **بازخورد مالک:** شروع و رفتار حرکتی فعلی زبانه برای آغاز کار تأیید شده است؛ ایراد باقی‌مانده این است که قطعات هنوز بیش از حد ضخیم‌اند، در تا وضعیت افقی بیرون بدنه ادامه نمی‌یابد، و زبانهٔ کوچک در وضعیت نهایی کنار مربع قرار نمی‌گیرد.
- **محدودهٔ حفاظت‌شده:** تمام انیمیشن جعبه‌ها و رفتارهای تأییدشدهٔ فعلی ثابت می‌مانند. این ثبت مستند به‌تنهایی هیچ تغییر اجرایی، CSS، زمان‌بندی یا تغییر در مسیر جعبه‌ها ایجاد نمی‌کند.
- **در اصلی:** ضخامت کمتر از نمونهٔ فعلی؛ حفظ شروع و حس حرکتی تأییدشده؛ ادامهٔ چرخش حول لولای متصل تا قرارگیری صفحهٔ در به‌صورت افقی در بیرون بدنه؛ افزودن برگشت کوتاه L‌شکل در سمت داخلی/متصل در، رو به داخل جعبه و رو به بالا در وضعیت نهایی.
- **زبانهٔ کوچک جلویی:** ضخامت کمتر و متناسب با مقیاس کوچک؛ بدون برگشت L؛ ادامهٔ حرکت قوسیِ آینه‌ای حول لولای ثابت تا کنار بدنهٔ مربع، نه پنهان‌ماندن داخل آن و نه حرکت کشویی. اتصال لولا در تمام مسیر حفظ می‌شود.
- **زمان‌بندی زبانهٔ کوچک:** مستقل از زمان‌بندی در اصلی و متناسب با لحظهٔ ضربه/پرتاب مربع کوچک و اندازهٔ زبانه تنظیم خواهد شد؛ هیچ عدد تازه‌ای در این مرحله تعیین نشده است.
- **ترتیب اجرای اجباری:** (1) تثبیت همین مشخصات؛ (2) اصلاح فقط هندسه و ضخامت در اصلی و تأیید مالک؛ (3) اصلاح فقط هندسه و ضخامت زبانهٔ کوچک و تأیید مالک؛ (4) تنظیم جداگانهٔ زمان‌بندی زبانه؛ (5) بازبینی ترکیبی. هر گام باید کوچک و قابل بازگشت باشد.
- **مرجع تفصیلی:** بخش «مرحلهٔ بعدیِ هندسهٔ در و زبانه — ثبت دستور مالک» در `docs/NUGS-BOX-LOOP-MASTER-001-fa.md`.
- **خط قرمز:** موتور canvas/RAF، چرخه، مسیر پرش، دوربین، فرود، رشد، محوشدن، CSS و سایر رفتارهای تأییدشده در این مرحله تغییر نمی‌کنند. هیچ مرحلهٔ بعدی تا تأیید گام جاری آغاز نشود.
- **وضعیت:** مستندات به‌روزرسانی می‌شوند؛ سورس اجرایی عمداً دست‌نخورده باقی می‌ماند. پیاده‌سازی و پذیرش دیداری این هندسه هنوز انجام نشده است.


## 19. شفاف‌سازی دامنهٔ اصلاحات مالک — مکمل، نه جایگزین (2026-12-28)

- توضیحات جدید مالک دربارهٔ هندسهٔ در و زبانه، **مکمل** مشخصات و رفتارهای قبلی است و آن‌ها را به‌طور کلی جایگزین نمی‌کند.
- همهٔ رفتارها، مقادیر، زمان‌بندی‌ها، مسیرها و جزئیات قبلاً تأییدشده معتبر و محفوظ‌اند؛ فقط ویژگی‌هایی که مالک صریحاً اصلاح کرده است در دامنهٔ تغییر قرار می‌گیرند.
- اصلاحات محدود این مرحله: باریک‌ترشدن در و زبانه؛ افزودن برگشت L فقط به در اصلی؛ ادامهٔ چرخش در اصلی تا حالت افقی بیرون بدنه؛ و ادامهٔ قوس زبانهٔ کوچک تا کنار مربع، بدون برگشت L.
- شروع و رفتار حرکتی فعلیِ تأییدشده نباید به‌دلیل اصلاح وضعیت نهایی بازنویسی شود. زمان‌بندی زبانهٔ کوچک نیز فقط در مرحلهٔ مستقل خودش بررسی می‌شود.
- ترتیب اجرا همچنان مرحله‌ای است: در اصلی و تأیید مالک؛ سپس زبانهٔ کوچک و تأیید مالک؛ سپس زمان‌بندی مستقل در صورت نیاز؛ و در پایان بازبینی ترکیبی.
- این شفاف‌سازی صرفاً مستنداتی است و مجوز تغییر سایر اجزا یا رفتارهای تأییدشده را ایجاد نمی‌کند. هیچ سورس اجرایی در این مرحله تغییر نمی‌کند.


## 20. اصلاح اجرایی در اصلی — پیوستگی اندازه و جلوگیری از ظاهرشدن ناگهانی (2026-12-28)

- **ایراد ثبت‌شده از سوی مالک:** درِ بزرگ در بعضی لحظات غایب/نامشخص به نظر می‌رسد و سپس ناگهان بزرگ‌تر دیده می‌شود؛ این پرش دیداری باید رفع شود.
- **اعمال روی main:** هندسهٔ در از ابتدا تا انتهای حرکت با ابعاد ثابت رسم می‌شود و هیچ مقیاس‌دهی زمانی ندارد. ضخامت از 14٪ به 7.5٪ اندازهٔ جعبه کاهش یافت؛ عرض ثابت 1.08 برابر اندازهٔ جعبه حفظ شد.
- برگشت L کوتاه و یکپارچه به لبهٔ لولای در اضافه شد. این برگشت در حالت بسته به داخل جعبه می‌رود و با چرخش نهایی رو به بالا قرار می‌گیرد؛ بخش داخلی آن پشت بدنه رسم و پوشانده می‌شود.
- حرکت آغازین قبلی تا 1.50s بدون تغییر حفظ شد؛ سپس در 0.36s با ادامهٔ نرم همان چرخش به وضعیت افقی بیرون بدنه در سمت راست می‌رسد.
- **فقط در اصلی تغییر کرد.** زبانهٔ کوچک، زمان‌بندی آن، مسیر و اندازهٔ جعبه، دوربین، فرود، رشد، محوشدن، چرخه، CSS و معماری canvas/RAF تغییر نکردند.
- **فایل:** `src/runtime/nu-box-loop.js`.
- **Commit:** `3428290bf28c0b25fda871fd2a4f7d282ff0811b`.
- **بازبینی:** فایل پس از ثبت دوباره دریافت و SHA آن بررسی می‌شود؛ آزمون مرورگر/Pages و تأیید دیداری هنوز انجام نشده است.

## 21. اصلاح اندازهٔ در و زبانهٔ L در دو سر آن (2026-12-28)

- **دستور مالک:** به سر دیگر در نیز برگشت/زبانهٔ L‌شکل اضافه شود؛ طول در دقیقاً با عرض مربع جعبه برابر باشد و از دو طرف در امتداد طول، اضافه‌آمدگی نداشته باشد.
- **اعمال روی main:** عرض صفحهٔ در از 1.08 × size به 1.00 × size تغییر کرد؛ بنابراین طول صفحه دقیقاً برابر عرض بدنهٔ مربع است و از آن بزرگ‌تر نیست.
- برگشت L موجود در سمت لولا حفظ شد و برگشت L دوم در انتهای مقابل صفحه اضافه شد. هر دو زبانه به خود صفحه متصل‌اند، ضخامت و طول برگشت یکسان دارند و همراه صفحه حول همان لولا می‌چرخند.
- **محدودهٔ حفاظت‌شده:** زاویه و زمان‌بندی چرخش، ضخامت صفحه، بدنه و اندازهٔ مربع، مسیر جعبهٔ کوچک، زبانهٔ جلویی کوچک و زمان‌بندی آن، دوربین، فرود، رشد، محوشدن، چرخه، CSS و معماری canvas/RAF تغییر نکردند.
- **فایل اجرایی:** src/runtime/nu-box-loop.js.
- **Commit کد:** e540dd3b4abf7467506526aec8934645d5634ed1.
- **مرز تأیید:** تطبیق سورس و ثبت مستند انجام شده است؛ آزمون مرورگر واقعی و پذیرش دیداری هنوز انجام نشده‌اند.

## 22. حذف زبانهٔ اول در اصلی و حفظ زبانهٔ دوم (2026-12-28)

- **دستور مالک:** زبانهٔ اول/سمت لولا حذف شود و فقط زبانهٔ دوم در انتهای مقابل در باقی بماند.
- **اعمال روی main:** رسم زبانهٔ L در سمت لولای در حذف شد؛ زبانهٔ L دوم در انتهای دور از لولا حفظ شده است. ابعاد و اتصال زبانهٔ باقی‌مانده و چرخش در تغییر نکردند.
- **حفاظت:** طول در برابر با عرض مربع باقی ماند؛ زبانهٔ کوچک جلویی، زمان‌بندی‌ها، مسیر جعبه، بدنه، دوربین، فرود، رشد، محوشدن، چرخه، CSS و معماری canvas/RAF دست‌نخورده‌اند.
- **فایل اجرایی:** src/runtime/nu-box-loop.js.
- **Commit کد:** 9386bd2ad1d7491945450f3f3c3ed4f25181f4df.
- **مرز تأیید:** سورس و مستندات بررسی می‌شوند؛ آزمون مرورگر واقعی و پذیرش دیداری هنوز انجام نشده‌اند.

## 23. بازترشدن زبانهٔ متصل به انتهای در اصلی (2026-12-28)

- **دستور مالک:** زبانهٔ باقی‌مانده در انتهای در اصلی بازتر شود و در وضعیت نهایی در امتداد سطح بالایی جعبه قرار بگیرد.
- **اعمال روی main:** زبانه همچنان به همان نقطهٔ انتهایی در متصل است و همراه در حول لولای اصلی حرکت می‌کند؛ فقط زاویهٔ خم آن ۹۰ درجه بازتر شد تا در حالت افقی نهایی در راستای افقی/امتداد بالای جعبه قرار گیرد.
- **حفاظت:** طول و عرض صفحهٔ در، لولای اصلی، زمان‌بندی و مسیر چرخش در، زبانهٔ جلویی کوچک، بدنه و مسیر جعبه‌ها، دوربین، فرود، رشد، محوشدن، چرخه، CSS و معماری canvas/RAF تغییر نکردند.
- **فایل اجرایی:** src/runtime/nu-box-loop.js.
- **مرز تأیید:** تغییر سورس و ثبت مستند انجام شده است؛ آزمون دیداری مرورگر و پذیرش روی GitHub Pages هنوز انجام نشده‌اند.
