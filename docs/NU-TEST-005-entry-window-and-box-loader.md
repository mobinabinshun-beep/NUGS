> **قانون اجباری مستندسازی و بازاستفاده (برای تمام تغییرات این پروژه)**
>
> 1. تاریخ یا عنوان به‌روزرسانی به‌تنهایی مستند محسوب نمی‌شود. هر درخواست مالک باید به زنجیرهٔ قابل‌بازسازیِ «درخواست دقیق ← رفتار/هندسهٔ موردنظر ← فایل و selector/markup ← کد نهاییِ واقعی ← منطق و پارامترها ← موارد عمداً دست‌نخورده ← commit ← روش و نتیجهٔ آزمون» تبدیل شود.
> 2. کد نهاییِ قابل‌استفادهٔ مجدد (HTML/CSS/JS لازم، keyframeها، مقادیر هندسی، رنگ‌ها، زمان‌بندی، easing، نقطهٔ لنگر/تماس و وابستگی‌ها) باید عیناً در مستند فنی یا فایل نمونهٔ مرجع ثبت شود؛ توضیح کلی یا ارجاع به commit کافی نیست. کد مستند باید با سورس main تطبیق داده شود.
> 3. مراحل از اولین وضعیت واقعی و به ترتیب تغییرات ثبت شوند؛ هر مرحله باید مسئله، تصمیم مالک، تغییر دقیق، دلیل هندسی/حرکتی، کد پیش/پس از تغییر در حد لازم، commit و مرز راستی‌آزمایی را داشته باشد. خطاها و اصلاح مستندات نیز پنهان یا با تاریخ جدید جایگزین نشوند؛ زنجیرهٔ قبلی حفظ و تصحیح شود.
> 4. هر نمونهٔ انیمیشن باید مستقل از نام/صفحهٔ فعلی قابل‌انتقال و اقتباس باشد: ساختار، پارامترهای قابل‌تنظیم، فرمول حرکت، نقطهٔ تماس/محور، محدودیت‌ها و روش تنظیم مجدد مشخص باشند.
> 5. فقط تغییر درخواستی انجام شود. بخش‌های خارج از دامنه دست‌نخورده بمانند و صریحاً فهرست شوند. هیچ تست، انتشار یا تأیید بصری بدون مشاهدهٔ واقعی موفق اعلام نشود.
> 6. پیش از هر اصلاح، سورس main خوانده شود؛ پس از اصلاح، سورس و مستندات از GitHub دوباره خوانده و با هم تطبیق داده شوند. اگر مفهوم هندسی یا رفتاری دوپهلو است، پیش از تغییر کد فقط همان نکتهٔ ضروری از مالک پرسیده شود.

---

# NU-TEST-005 — Two-Box Continuous Carton Relay

**Document ID:** NU-TEST-005  
**Status:** Source-integrated; deployed browser verification pending  
**Date:** 2026-12-23  
**Related spec:** NU-SPEC-010  
**Test page:** https://mobinabinshun-beep.github.io/NUGS/

## Automated source checks

- [N.U Native Core run #51216033973](https://github.com/mobinabinshun-beep/NUGS/actions/runs/51216033973) — success on source commit `a777d70dc258dc6230a89f948c4911366ae2d18b`.
- Passed steps: JavaScript runtime syntax, celestial preview XML validation, native core tests, release library build.
- These checks do not execute the CSS animation or replace desktop/mobile browser visual acceptance.

## Test procedure

1. Open the main NUGS root page; the animation is part of the actual Entry Gate, not a separate lab route.
2. Watch at least five complete relay handoffs.
3. Confirm there are never more than two visible box instances.
4. Confirm each parent opens its lid, rear flap, side tabs and front tongue as attached carton parts.
5. Confirm exactly one small box springs from inside, rises first, then follows a smooth curved path to the left.
6. Confirm the previous parent exits through the right edge and fades fully.
7. Confirm the incoming box reaches center, grows to primary size, opens and becomes the next source.
8. Confirm the loop has no visible reset, snap-back or return of the outgoing box.
9. Confirm the three-quarter perspective remains stable and both front and side faces remain visible.
10. Confirm no floor, ground line, platform, ground shadow, glow, gradient or particle is visible.
11. Resize to a narrow/mobile viewport and repeat.
12. Enable reduced motion and confirm the two-box relay still animates; the owner requires this loader motion to remain active.

## Acceptance checklist

- [ ] Maximum two visible boxes at all times.
- [ ] Correct monochrome, small, pixel-like cardboard appearance.
- [ ] Correct three-quarter front/side perspective.
- [ ] Lid, rear flap, side tabs and front tongue articulate as attached parts.
- [ ] Small box rises, follows a curved leftward path and lands at center.
- [ ] Outgoing parent exits right and fades completely.
- [ ] Incoming box grows and becomes the next parent.
- [ ] No visual reset or snap-back over at least five cycles.
- [ ] No floor, line, platform, shadow, glow, gradient or particles.
- [ ] Desktop and mobile browser checks pass.
- [ ] Deployed GitHub Pages output matches the source.

**Important:** Source integration is not visual acceptance. Record browser, viewport, cycle count and any defect before marking this test passed.

## Source correction — relay choreography rebuild (2026-12-23)

- The previous CSS review pass was not visually accepted and is superseded by source commit `8ffa8a5aee4684f2aebfe4e322da320133bee9ed`.
- Rebuilt the two-box alternating relay: parent flap opening and rightward exit/fade; one occluded child emerging upward, following a leftward arc, landing at center and growing to become the next parent.
- Keep every acceptance item unchecked until the deployed Entry Gate has been observed through at least five complete handoffs on desktop and mobile. Source integration is not visual acceptance.

### Source geometry refinement

- Added a full-width lid, rear-edge flap, side tabs and front tongue with explicit hinge origins and closed/open transforms. The test checklist remains intentionally unchecked until desktop/mobile visual verification.
- CSS commit: `bca09d97c698f280c822ccce0959664bb3e4c2d3`.


### Entry lifecycle and motion recovery (2026-12-23)

- Removed the production preview-only marker.
- Added `Enter World`, gated on both browser load and N.U runtime readiness; activation closes the gate and reveals the existing black-void stage.
- Removed the box-specific reduced-motion overrides that froze all movement. The loader relay remains animated with the OS reduced-motion preference enabled, as explicitly requested.
- Source commits: HTML `e0fa7246ba729758d7ab8f8580f76b2b81ad4aba`; CSS `024d64f8f220790916d6f13096edb14cf6603d44`.
- Keep acceptance unchecked until actual desktop/mobile browser testing confirms the gate lifecycle and motion.


## Iteration 1 — restore outgoing fade under reduced-motion preference (2026-12-23)

- **Observed defect:** `.nu-box{...;opacity:1!important}` inside `@media(prefers-reduced-motion:reduce)` overrode the relay's opacity keyframes, so the outgoing parent could not fade.
- **Changed:** removed only `opacity:1!important` from that rule. The animation declaration remains, so the owner-required loader motion still runs with reduced-motion enabled.
- **Intentionally untouched:** `@keyframes nu-box-relay-final`, all lid/rear/side/tongue keyframes, box dimensions and transforms, two-box HTML, Entry Gate readiness/close behavior, black-void scene, camera and runtime.
- **Source:** `src/runtime/nu-scene-experience.css`; commit `0809369428ed1d31163a3d126613e46949e6573f`.
- **Checks:** source read-back and Actions/Pages status to be recorded after commit. This does not mark visual acceptance.


## Deployment check boundary — 2026-12-23

- Source read-back from `main`: passed.
- GitHub Actions run for CSS correction commit: none returned; no automated pass claimed.
- Public GitHub Pages retrieval: unavailable during this pass; deployment and rendered appearance remain unverified.
- Keep all visual acceptance checkboxes open until a real browser confirms at least five handoffs on desktop and mobile, including reduced-motion fade.


## Iteration 2 — restore the calibration loader window (2026-12-23)

- **Defect:** the previously defined framed loader window had been replaced by a transparent full-screen .nu-entry-window.
- **Restoration:** recovered the original window dimensions, spacing, border, rounded corners, dark translucent blue background, restrained shadow and backdrop blur; restored the Entry Gate's 20px outer padding.
- **Commit:** CSS 8626ac1d63597dad53dfe7c220631a5e855c643c.
- **Preserved:** box markup and animation/keyframes, calibration process, runtime, readiness logic and Enter World lifecycle.
- **Verification:** source commit only; deployment and rendered browser result are not yet verified. Owner visual review is pending.


## Iteration 3 — hide and defer Enter World during animation review (2026-12-23)

- Removed the Enter World button and its readiness/click handler from active index markup/script.
- Removed its presentation CSS and gate-closing styles. The loader gate now remains visible throughout the animation review stage.
- Browser load and runtime calibration continue independently; they no longer reveal a button.
- Commits: HTML 7f80997d2ce6aa40b887abbfd1bdc2ac8fcf90f8; CSS eea16b684dbf1385093307952ab7c3b797e992ae.
- This is a temporary phase boundary, not deletion of the future entry requirement. Re-add the readiness-gated control only after explicit owner approval of the two-box animation.
- Deployment and real-browser verification are pending.


## Iteration 3 — one-line scene baseline (2026-12-23)

- Replaced both box assemblies with one `.nu-scene-baseline` element inside the existing Entry Window.
- Removed box faces, flaps, animation keyframes, relay rules and box-specific reduced-motion overrides from the active scene stylesheet.
- The line is 1px high, neutral solid color, centered, responsive, maximum width 240px. No ground plane, platform, or shadow is present.
- Preserved the existing Entry Gate/window styles and all calibration/runtime scripts.
- Commits: HTML `1425cf4ccc47709502d79e3a4da74f8fc7b5c8da`; CSS `19639256dba789ed8290033681566ca7ea5e9dc3`.
- Live deployment and visual review remain pending.


## Owner visual iteration — baseline indicator (2026-12-23)

- Removed the fading trail pseudo-element.
- Replaced the 7px filled glowing dot with a 13px outlined ring (2px stroke, transparent center, no shadow).
- Kept the baseline and the ring's leftward travel. Ring opacity is constant throughout the travel.
- Box relay and calibration logic intentionally untouched. Browser/deployment verification pending.


## Owner iteration — ring size

- [ ] Verify the ring renders at 130px diameter (10× the previous 13px) on desktop and mobile.
- [ ] Confirm the 2px outline, transparent center, vertical offset and continuous leftward motion remain intact.
- [ ] Confirm no fading trail reappears.
- Source change only; deployed browser verification is pending.


## Owner iteration — ring travels above baseline

- [ ] Verify the 130px ring moves entirely above the baseline on desktop and mobile.
- [ ] Confirm the ring's lower edge aligns with the baseline center and no trail appears.
- Source read-back required; deployed browser verification remains pending.


## Reusable visual test — rolling ring and diameter

- [ ] Existing Entry Gate window remains framed and centered; no alternate page/runtime appears.
- [ ] Baseline remains 1px and max 240px / 72vw, offset +26px.
- [ ] Ring is 130px diameter with 2px neon turquoise outline.
- [ ] Diameter is 2px, crosses the ring center, and uses the same neon color/glow.
- [ ] Diameter rotates continuously with the ring; no independent drift or visible reset at loop boundary.
- [ ] Ring's lower tangent aligns with the baseline center throughout travel.
- [ ] Check desktop and mobile, and record viewport, browser, observed cycle count and screenshot/evidence.
- [ ] Do not mark visual acceptance from source read-back alone.

**Next geometry acceptance is intentionally blocked pending the owner's precise joint definition:** identify whether the contact point at baseline midpoint is a fixed pivot or a point the rolling ring passes through; specify the diameter endpoint/segment that meets it, the angle, and the angled cut/termination. Once specified, record exact coordinates and CSS/SVG construction here so the mechanism can be reused in other animations.


## Owner-defined geometry test — diameter touches midpoint only on pass-through

- [ ] At 0% the ring starts right of center with diameter at `15.8deg`; it does not touch the baseline midpoint.
- [ ] At 50% the ring center is exactly at `left:50%` and diameter is vertical at `-90deg`; its lower endpoint touches baseline midpoint `x=50%`.
- [ ] At 100% the ring has moved left of center and diameter reaches `-195.8deg`; contact with midpoint has ended.
- [ ] Confirm the midpoint is not a stationary pivot and no extra connector/hinge/line appears.
- [ ] Confirm 130px ring, 2px neon outline/chord, glow, baseline dimensions/offset and 2.4s linear duration remain unchanged.
- [ ] Observe at least three complete loops on desktop and mobile; record browser, viewport and visual evidence. Source read-back alone is not visual acceptance.


## Owner iteration — ring diameter reduced by 30%, midpoint contact retained (2026-12-23)

- **Request:** reduce the moving ring by 30% without changing its rolling/contact mechanism or moving the baseline midpoint contact.
- **File/selector:** `src/runtime/nu-scene-experience.css`, `.nu-scene-baseline::after` and `@keyframes nu-baseline-ring`.
- **Geometry:** diameter changes from 130px to 91px (exactly 70%); radius changes from 65px to 45.5px. The ring remains tangent to the baseline using `top:calc(50% - 45.5px)`. The baseline itself and the crossing coordinate `left:50%` are unchanged.
- **Mechanics:** preserve the 240px nominal travel and 2.4s linear duration. Recalculate the rolling turn for the smaller radius: `240px / 45.5px = 5.2747rad ≈ 302.22deg`. Keep the contact pose at 50% exactly `-90deg`; phase-align the endpoints to `61.11deg` at 0% and `-241.11deg` at 100%. Thus the diameter's lower endpoint touches the same baseline midpoint only at the midpoint crossing; no fixed pivot is introduced.
- **Current reusable CSS snapshot (authoritative; supersedes the earlier 130px snapshot):**

```css
.nu-scene-baseline{width:min(240px,72vw);height:1px;background:#aeb8bf;opacity:1;transform:translateY(26px);position:relative}
.nu-scene-baseline::before{display:none!important}
.nu-scene-baseline::after{content:"";position:absolute;top:calc(50% - 45.5px);left:100%;width:91px;height:91px;box-sizing:border-box;border:2px solid #25f5e4;border-radius:50%;background:linear-gradient(0deg,transparent calc(50% - 1px),#25f5e4 50%,transparent calc(50% + 1px));filter:drop-shadow(0 0 3px #25f5e4) drop-shadow(0 0 9px #00d9ff);transform:translate(-50%,-50%) rotate(0deg);animation:nu-baseline-ring 2.4s linear infinite}
@keyframes nu-baseline-ring{0%{left:100%;opacity:1;scale:1;transform:translate(-50%,-50%) rotate(61.11deg)}50%{left:50%;opacity:1;scale:1;transform:translate(-50%,-50%) rotate(-90deg)}100%{left:0;opacity:1;scale:1;transform:translate(-50%,-50%) rotate(-241.11deg)}}
```

- **Preserved:** baseline width/height/position, midpoint contact coordinate, ring outline/chord thickness (2px), neon colors/glow, leftward direction, 2.4s duration, linear easing, markup, loader window, calibration/runtime and Entry Gate behavior.
- **Untouched:** all unrelated scene, loader, runtime and page styles; no markup or JavaScript changes.
- **CSS commit:** `84bba73c1b083bad09737adc9ec57f70daad0e95`.
- **Verification boundary:** GitHub source and documentation read-back are required; deployed Pages/browser rendering has not been verified by this source-only change.


## Iteration — two squares on the moving ring diameter (2026-12-23)

- Added two 8×8px square markers at ±11.375px along the ring's local diameter, synchronized to the ring's 2.4s travel and rotation.
- Markers remain at least 30.125px above the baseline at the lowest point of their rotation; no baseline crossing is possible with this geometry.
- Squares are flat cyan with no shadow or glow. The existing ring and baseline are unchanged.
- Files: `index.html`, `src/runtime/nu-scene-experience.css`.
- Commits: `b7a3ba473a6b719d157878c89f4852fc6104cda0`, `717c206824a0d375675eadf65e91788425b89d6d`.
- Visual/browser and Pages deployment verification are pending.


## Owner iteration — direct two-carton Entry Gate integration (2026-12-23)

- Source: `index.html` and `src/runtime/nu-scene-experience.css` on `main`.
- Replaced the temporary baseline, rotating ring and two square markers with exactly two CSS carton nodes mounted inside the existing Entry Gate window.
- Added articulated lid, rear flap, side flap and front tongue; three-quarter front/side/top carton faces; 12-second phase-offset relay; child rise and curved leftward travel; parent rightward fade.
- Ground/baseline/platform/shadow visuals are absent from the replacement loader block.
- Protected: Entry Gate frame, calibration scripts and parameters, runtime initialization, readiness and world-entry logic.
- Source/browser verification status: pending post-commit read-back and public browser observation. Do not mark visual acceptance until the live page is inspected.


## Source verification — production carton relay (2026-12-23)

- Read-back on `main`: `index.html` contains exactly two `.nu-carton` nodes; both contain the seven carton face/flap elements.
- Read-back on `src/runtime/nu-scene-experience.css`: carton relay and flap keyframes exist; the former ring, square-marker selectors and their keyframes are absent.
- Entry Gate markup remains inside the existing `.nu-entry-window`; runtime and calibration scripts were not edited.
- NUGS root `animation-preview.html` is absent; its historical Change Record remains.
- GitHub Actions: workflow `N.U Native Core` for HTML commit `af45fbbc634930d2dcf5574c56ae773e4154c010` completed with conclusion `success`. No workflow run was returned for CSS commit `006c6309bdb15a824c0305548af29f510751703a`.
- Public Pages URL could not be inspected with the available browser endpoint. Deployment and visual rendering are **NOT VERIFIED**; no visual acceptance is claimed.
- Next real test: open the published NUGS page, verify at least five complete relay cycles on desktop and mobile, and check that no baseline, floor, platform or ground shadow appears.


## Current visual test — two squares on the moving ring diameter (2026-12-23)

- [ ] Exactly one ring and two square markers appear in the existing Entry Gate.
- [ ] Both squares remain centered on opposite sides of the ring's diameter (±11.375px); neither is attached to the circumference.
- [ ] Squares rotate with the diameter and translate with the ring; no independent timing drift.
- [ ] Ring travel is continuous right-to-left over 2.4s, with no visible reset/pop at loop boundary.
- [ ] Neither square crosses or touches the 1px baseline; calculated minimum clearance is 30.125px.
- [ ] No carton, lid, flap, floor plane, platform or ground shadow is visible.
- [ ] Existing Entry Gate frame and runtime/calibration/readiness behavior remain intact.
- [ ] Inspect at least five complete loops on desktop and mobile; record browser, viewport and visual evidence.
- **Source verification:** HTML and CSS read-back confirms the expected ring and two markers. This does not constitute visual acceptance or proof of deployment.


## Owner correction — preserve baseline line and original pseudo-element ring (2026-12-23)

- [ ] Baseline remains the original 1px horizontal line at the established offset.
- [ ] Moving circle and its 2px diameter/chord are drawn by `.nu-scene-baseline::after`, retaining cyan outline and glow.
- [ ] Two 8×8px square markers are direct children of `.nu-scene-baseline`, positioned at ±11.375px on the rotating diameter.
- [ ] Ring and markers travel right-to-left in phase over 2.4s; midpoint pose remains −90deg.
- [ ] No wrapper-based `.nu-moving-ring` element is present; no ground plane, platform or shadow is introduced.
- [ ] Verify desktop/mobile rendering in a real browser; source read-back alone is not visual acceptance.


## Owner visual correction — markers at circle/diameter intersections (2026-12-23)

- [ ] The center of square A is at local diameter offset −45.5px from ring center.
- [ ] The center of square B is at local diameter offset +45.5px from ring center.
- [ ] Each square center coincides with the intersection of the rotating diameter and the 91px ring circumference.
- [ ] The baseline line, pseudo-element circle/chord, cyan glow, 2.4s timing and angle phases are unchanged.
- [ ] Markers are direct children of `.nu-scene-baseline`; no `.nu-moving-ring` wrapper exists.
- [ ] Check the lower marker at the baseline-contact pose; record whether it visually overlays the baseline. Do not claim no-crossing acceptance until browser inspection confirms the owner's intended contact behavior.
- [ ] Inspect at least five complete cycles on desktop and mobile; source read-back alone is not visual acceptance.
- Source CSS commit: `fd40be92bc7fc95b0d31c2612f8099c9a6b9c5db`.


## Owner correction — perimeter contact without baseline crossing (2026-12-23)

This section supersedes the immediately preceding checklist that placed square centers at ±45.5px; the current accepted source geometry is defined below.

- [ ] Ring radius remains 45.5px; square size remains 8×8px.
- [ ] Square centers are inset 4px from the circumference intersections: local offsets −41.5px and +41.5px.
- [ ] Each square's outward edge reaches the exact diameter/circumference intersection at ±45.5px.
- [ ] At the lower tangent pose, the lower square edge only touches the 1px baseline; no part of either square passes below it.
- [ ] Baseline, pseudo-element ring/chord, glow, 2.4s timing and angle phases remain unchanged.
- [ ] Inspect at least five complete cycles on desktop and mobile; confirm contact/touch behavior visually. Source read-back alone is not acceptance.
- CSS commit: `b7ca106216b94999d3770bc659ae0fee837165d7`.


## Gravity balance marker test — NUGS-ANIM-GRAVITY-001 (2026-12-23)

- [ ] Confirm both markers travel with the rotating diameter/ring without positional drift.
- [ ] Confirm each marker remains screen-upright through the full 360° angular progression (inverse-angle counter-rotation).
- [ ] Confirm the darker/heavier lower edge always faces the fixed downward gravity direction.
- [ ] Confirm the baseline remains horizontal and fixed; no marker crosses it at the lower tangent pose.
- [ ] Confirm ring diameter, glow, marker offsets (±41.5px centers / ±45.5px outward edges), 8×8px dimensions and 2.4s cycle remain unchanged.
- [ ] Inspect at least five complete cycles on desktop and mobile in a real browser.
- Status: SOURCE CHANGE RECORDED; BROWSER VISUAL TEST / PAGES DEPLOYMENT NOT VERIFIED.




## Fivefold marker enlargement — NUGS-ANIM-GRAVITY-002 (2026-12-23)

- [ ] Exactly two square markers remain present; each is 40×40px (five times the previous 8×8px size).
- [ ] The outward anchor/contact points remain at ±45.5px on the ring diameter.
- [ ] Marker centers are inset to ±25.5px: ring radius 45.5px minus square half-size 20px.
- [ ] Verify mathematically/geometrically that the maximum downward extent is 45.5px, so no square crosses the fixed baseline at any angular pose while remaining upright.
- [ ] Confirm counter-rotation, lower weighted edge, fixed baseline, ring/chord, cyan glow and 2.4s cycle are unchanged.
- [ ] Inspect at least five complete cycles on desktop and mobile in a real browser.
- Source CSS commit: `9ec5a4ac87eb9a0d6527afdacfd5fd9018f6db91`.
- Status: source read-back required; browser visual acceptance and Pages deployment are NOT VERIFIED until observed.


## Monochrome markers / ringless diameter — NUGS-ANIM-GRAVITY-003

- [ ] Exactly two 40×40px squares; flat solid `#25f5e4`, with no gradient, shading, contrasting border or inset highlight.
- [ ] Circular ring circumference is absent.
- [ ] Rotating diameter/chord remains visible and traverses the same 100% → 50% → 0% horizontal positions.
- [ ] Diameter angle sequence remains 61.11° → −90° → −241.11°; 2.4s linear infinite cycle and glow remain unchanged.
- [ ] Both square keyframes retain the same positions, angle sequence, ±25.5px offsets and inverse-angle counter-rotation.
- [ ] Baseline remains fixed; neither square crosses it.
- [ ] Confirm Entry Gate HTML, lifecycle, runtime and unrelated CSS are unchanged.
- [ ] Inspect at least five full cycles on desktop and mobile in the deployed browser.
- Baseline checkpoint: [NUGS-ANIM-BASELINE-001](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/blob/main/03-PROJECT-ARCHIVES/NUGS/2026/NUGS-ANIMATION-STEP-BASELINE-20261223-9ec5a4ac/CHECKPOINT-MANIFEST-fa.md).
- Neutral motion protocol: [NU-ANIM-MOTION-NEUTRAL-001](https://github.com/mobinabinshun-beep/Danesh-NU-Library-Repository-NUGS/blob/main/domains/neutral-animation-motion-protocol-fa.md).
- CSS commit: `78762dcd991a1f5304fcf97b74b0d7438f8ff69d`.
- Browser visual acceptance / Pages deployment: NOT VERIFIED.


## Elastic trailing-step motion — NUGS-ANIM-SPRING-001 (2026-12-23)

- **Coordinate contract:** horizontal travel is right-to-left. At every phase, the screen-left marker is the leading marker and lands first on the fixed baseline; the screen-right marker is trailing. The classes/offsets identify opposite sides of the rotating diameter, not permanent foot identities. As the diameter rotates, left/right roles exchange automatically. This is derived from the declared right-to-left direction and fixed baseline; do not ask the owner to restate it.
- **Spring model:** the diameter/chord is the elastic connector. As the leading left marker advances, the right marker lags; the connector stretches, then recoils while the trailing marker catches up. The sequence repeats on the shared 2.4s cycle.
- **CSS implementation:** `src/runtime/nu-scene-experience.css`; only the connector scale animation and marker B's phase/position keyframes were added. Marker A keeps the existing travel keyframes. The connector stretches to 1.24× at 50%, then recoils to 1.06× at 72%; marker B trails at 64% at mid-cycle and catches to 57% at 72%, before both meet the shared end point.
- **Preserved:** exactly two 40×40px solid-color squares, ±25.5px diameter offsets, inverse-angle upright orientation, fixed horizontal baseline, no ring circumference, no added platform/shadow/particles/gradient, existing Entry Gate markup and runtime. No JavaScript or parallel page added.
- **Interpretation boundary:** this is a stylized kinematic spring (phase lag + connector extension/recoil), not a physical mass/spring simulation. Tune only spring amplitude, lag and recoil timing in this block; leave the baseline geometry, colors, marker dimensions, camera, lifecycle and unrelated systems untouched.
- **Verification:** source change recorded. Real-browser motion, no-crossing, continuous loop and GitHub Pages deployment are NOT VERIFIED yet.


## Owner iteration — alternating A/B leap and fully occluded dive (2026-12-23)

- **Request/behavior:** remove the diameter line; A moves first and lands on the fixed baseline. Only after A lands, B leaps from behind, dives into the same landing position and becomes completely hidden behind A at overlap before landing. Then A moves after B lands; B moves after A lands. This A→B→A→B relay is continuous.
- **Implementation:** `.nu-scene-baseline::after` is disabled; the two existing square spans are retained. A/B receive independent keyframes, controlled stacking order, overlap scale/opacity occlusion, a 94px jump apex, baseline-aligned landing and a 4.8s alternating choreography.
- **Preserved:** exactly two 40×40px solid cyan squares, the fixed 1px baseline, Entry Gate markup/window/lifecycle, runtime and all unrelated scene systems. No connector, ring, third square, JS or parallel page.
- **Source commit:** `c25f410c0816cd0f884422011462f3bc5048fa5b`.
- **Acceptance (not yet verified):**
  - [ ] Diameter/connector is completely absent; baseline remains.
  - [ ] A visibly jumps and lands before B starts.
  - [ ] B dives behind A and is fully occluded at overlap, then lands.
  - [ ] A moves only after B lands; the lead role alternates continuously.
  - [ ] No snap, flash, overlap glitch or visible reset across at least five A/B handoffs.
  - [ ] Exactly two squares; no additional visual objects.
  - [ ] Desktop and mobile viewport checks pass.
  - [ ] Deployed GitHub Pages output matches source.
- **Verification boundary:** source read-back and Actions deployment status are separate from browser visual acceptance. Keep every visual checkbox open until observed in a real browser.


## Acceptance update — full-route step-by-step gait (NUGS-ANIM-STEP-BY-STEP-003)

- [ ] A moves A→B, lands, then continues B→C and C→A; it never freezes at B.
- [ ] B starts at A, waits only until A's first landing at B, then follows A→B→C→A one landing behind.
- [ ] At each route anchor the square's lower edge meets the fixed baseline; each leg has a visible leap apex.
- [ ] C→A is an animated return, not a snap/teleport.
- [ ] Both squares keep traversing the complete route over at least five cycles; neither remains parked.
- [ ] Diameter absent; baseline and exactly two 40×40px monochrome squares retained.
- [ ] No visible reset, flash, path truncation or frame discontinuity on desktop and mobile.
- [ ] GitHub Pages deployment and actual browser output verified.

Implementation commit: `f4660cf8a5492b22c007600e96ed3429bab8f20d`. Visual acceptance pending.


## Acceptance update — NUGS-ANIM-STEP-BY-STEP-004 (one-way relay)

- [ ] Distinguish point A/B/C from square A/B in labels and implementation notes.
- [ ] Square A travels right point A→middle point B, then lands.
- [ ] Only after that landing, square B travels right point A→middle point B, then lands.
- [ ] Square A then travels middle point B→left point C; square B follows only after A lands.
- [ ] Square A exits beyond the left edge and fades; square B follows and fades.
- [ ] Both reappear at the right while hidden/offscreen; no visible left-to-right motion occurs.
- [ ] All visible X movement is strictly decreasing; no C→A visible return.
- [ ] Fixed baseline and exactly two existing monochrome squares remain; diameter absent.
- [ ] Observe at least five complete cycles on desktop/mobile and verify deployed GitHub Pages output.

Source commit: `88aacbaa26f9c29a594a46f9b3dcafbf1d1584c2`. Visual acceptance pending.


## Terminology and test gate — NUGS-ANIM-STEP-STOP-004

- Step = one leap/قدم between consecutive route anchors.
- Stop = a short hold/مکث after landing at the anchor; landing is the contact event, not the pause itself.
- Keep the route strictly A(right)→B(midpoint)→C(left), leader square A then follower square B; no visible reverse travel.
- [ ] Observe each Step followed by a distinct Stop at the landing anchor.
- [ ] Confirm the current 7.2s CSS cycle and keyframes retain the intended pause windows; no pause becomes an unintended permanent hold.
- [ ] Observe at least five complete cycles on desktop and mobile in a real browser.
- [ ] Verify the deployed GitHub Pages page matches the main-branch CSS.
- Status: source readback completed; deployment and real-browser checks NOT VERIFIED. Do not close acceptance checkboxes without observation.


## Owner correction — single-square B→C repeat (NUGS-ANIM-STEP-STOP-005, 2026-12-23)
- Only square A performs the repeated leap from route point B (midpoint) to C (left), lands, pauses, then resets invisibly to B.
- Square B is parked at midpoint B; exactly two existing square elements are retained.
- CSS-only override in `src/runtime/nu-scene-experience.css`; no HTML, JavaScript, runtime or Entry Gate lifecycle edits.
- Acceptance remains open until five desktop/mobile cycles and deployed Pages output are observed in a real browser.


## NUGS-ANIM-STEP-STOP-006 — swapped square roles
- [ ] Square B leaps from midpoint B to C, lands and pauses.
- [ ] Square A remains parked at midpoint B.
- [ ] Square B resets to B while invisible; no visible reverse travel.
- [ ] Five cycles verified in deployed browser on desktop and mobile.
- Status: source recorded; real-browser acceptance not yet verified.


## NUGS-ANIM-STEP-STOP-007 — horizontal follow acceptance
- [ ] Frame pans horizontally in sync with square B's B→C movement.
- [ ] Square B remains near the horizontal viewport center during visible travel and hold.
- [ ] Square A remains parked at route point B relative to the scene; no animation role changes.
- [ ] Existing 3.6s timing, leap, landing, hold and invisible reset remain unchanged.
- [ ] Check desktop/mobile and deployed GitHub Pages in a real browser.
- Status: CSS and documentation recorded; visual acceptance/deployment not verified.


## NUGS-ANIM-STEP-STOP-008 — tracking and continuous stage acceptance
- [ ] Background frame remains fixed throughout the tracking cycle.
- [ ] Baseline/stage remains visually continuous across the visible frame; no endpoint appears.
- [ ] Square B remains horizontally centered while the stage tracks beneath it.
- [ ] B jumps from B, lands at C, holds, then resets invisibly to B before repeating.
- [ ] 3.6s cycle and jump apex remain unchanged; verify desktop/mobile in a real browser.
- Status: implementation and docs committed; visual acceptance pending.


## NUGS-ANIM-STEP-STOP-009 — terminal stop at C
- [ ] Square B performs exactly one visible B→C leap.
- [ ] No second leap or hidden reset occurs.
- [ ] Square B lands at C and remains stationary there.
- [ ] Stage tracking completes and holds; background frame remains fixed.
- [ ] Initial 3.6s duration and 94px apex are preserved.
- [ ] Verify desktop/mobile in a real browser and confirm deployed Pages output.
- Status: source and documentation change recorded; visual acceptance/deployment pending.


## NUGS-ANIM-STEP-STOP-010 — repeat after C stop
- [ ] Exactly one B→C leap occurs per pass; no second leap in that pass.
- [ ] Square B lands at C and visibly pauses.
- [ ] Square B resets to B only while fully transparent, then starts the next pass.
- [ ] Stage tracking returns with the hidden reset; background frame remains fixed.
- [ ] 3.6s cycle and 94px apex remain unchanged.
- [ ] Verify repeated passes on desktop/mobile in a real browser and confirm Pages output.
- Status: source/docs recorded; visual acceptance and deployment pending.


## NUGS-ANIM-STEP-STOP-011 — A fade / B tracked anchor handoff
- [ ] مربع A پس از رسیدن به C کاملاً محو شود.
- [ ] مربع B پس از محوشدن A از B به C بپرد.
- [ ] مربع B در C فرود بیاید و مکث قابل مشاهده داشته باشد.
- [ ] بازتنظیم C→B فقط با opacity صفر انجام شود؛ حرکت معکوس دیده نشود.
- [ ] سن با B همگام باشد و قاب پس‌زمینه ثابت بماند.
- [ ] چند چرخه در desktop/mobile و reduced-motion در مرورگر واقعی بررسی شود.
- Status: source/docs/library entry recorded; visual acceptance and Pages deployment pending.


## NUGS-ANIM-STEP-STOP-012 — stationary A / B arc / restart at landing
- [ ] A در C ثابت بماند و هیچ جابه‌جایی نداشته باشد.
- [ ] A در طول پرش B محو شود و در اوج قوس B کاملاً نامرئی باشد.
- [ ] B از B به C در یک قوس پیوسته حرکت کند.
- [ ] فرود B در C مرز شروع چرخهٔ بعدی باشد؛ مکث یا برگشت جداگانه دیده نشود.
- [ ] خط مبنا ثابت بماند.
- [ ] چند چرخه در desktop/mobile و reduced-motion در مرورگر واقعی بررسی شود.
- Status: source/docs updated and read-back pending; visual acceptance and Pages deployment pending.


## NUGS-ANIM-TRACK-008-R1 — restored first-stage tracking
- [ ] Stage/baseline tracks horizontally under square B for the full loop.
- [ ] Entry frame remains fixed.
- [ ] Leading square B remains fully visible during ascent, apex, landing and hold.
- [ ] No opacity fade is applied to the leading square.
- [ ] Loop boundary rebases to the start without stopping tracking.
- [ ] Verify desktop/mobile and multiple cycles in a real browser; confirm Pages deployment.
- Status: CSS and docs recorded; real-browser acceptance and deployment pending.


---

# Current motion verification — NUGS-ANIM-TRACK-008-R1

**Scope:** first-stage horizontal tracking in the real Entry Gate. This section supersedes the older box-relay checklist for the current active source; the historical box-relay tests above remain unchanged.

## Source-derived expected behavior
- Fixed frame: .nu-entry-window has no active animation.
- Tracking stage: .nu-scene-baseline moves horizontally with a 3.6s infinite cycle.
- Leading square: .nu-ring-square-b stays fully visible (opacity:1) through start, ascent, apex, landing, hold and loop handoff.
- Square A: remains at its authored local midpoint position without an independent animation.
- Loop handoff: stage translation and B's local horizontal position compensate at the 99%→100%→0% boundary.
- No fade, permanent stop, reverse travel or extra marker is introduced.

## Browser acceptance — keep unchecked until observed
- [ ] Open the published NUGS root page in a real browser; confirm the current CSS is loaded.
- [ ] Observe at least five complete 3.6s cycles on desktop.
- [ ] Confirm the frame does not translate or resize during Tracking.
- [ ] Confirm B remains visible at the apex, landing and hold; no opacity dip.
- [ ] Confirm B remains at the intended tracked screen position across the loop boundary, with no snap.
- [ ] Confirm Tracking repeats and does not terminate after the first pass.
- [ ] Repeat on a narrow/mobile viewport.
- [ ] Record browser/version, viewport, cycle count and visual evidence.

## Verification record — 2026-12-23
- Source and documentation read from main: completed.
- GitHub Pages build/deploy workflow for source commit 86ddd4227c5bc64de1a54ea9e72e7b6fc049955d: success (run 51309208439).
- Public page retrieval through the available browser/search interface: unavailable.
- Real-browser visual test: NOT RUN. All browser acceptance items remain unchecked.

## NUGS-ANIM-ZONE-TRACK-009 — fixed central display zone
- [ ] قاب در تمام چرخه ثابت بماند.
- [ ] B در مرکز زون نمایشی ثابت بماند؛ قوس پرش و فرود حفظ شود.
- [ ] خط بستر در عرض قاب ممتد باشد و انتهای آن داخل زون دیده نشود.
- [ ] مربع A و خط بستر هنگام نزدیک‌شدن به حاشیه به‌تدریج محو شوند.
- [ ] در مرز 99%→100%→0% پرش یا توقف بصری رخ ندهد.
- [ ] پنج چرخه در desktop و viewport باریک/mobile بررسی شود.
- [ ] اثر overlay روی قاب، متن/محتوای آینده و reduced-motion بررسی شود.
- وضعیت: سورس ثبت شده؛ آزمون مرورگر واقعی و پذیرش دیداری هنوز انجام نشده است.

### تصحیح چرخه — NUGS-ANIM-ZONE-TRACK-009-R1
- [ ] فرود B در انتهای چرخه، نمایش را بی‌مکث از ابتدا آغاز کند.
- [ ] B هنگام rebase در مرکز ثابت بماند.
- [ ] A پیش از rebase در حاشیه کاملاً از دید خارج شود.
- [ ] خط ممتد بستر در بازتنظیم پرش قابل مشاهده نداشته باشد.
- [ ] پنج چرخه در desktop/mobile بررسی شود.
- CSS اصلاح‌شده: 1b8a169b98bccf3a6e06370bc81f6dc9184c5d1a؛ پذیرش دیداری هنوز انجام نشده است.

## NUGS-ANIM-ZONE-TRACK-010 — fade actual elements
- [ ] قاب و پس‌زمینه در طول چرخه بدون veil تیره باقی بمانند.
- [ ] مربع ثابت A هم‌زمان با اوج‌گیری B محو شود.
- [ ] مربع فعال B در مرکز زون قفل بماند و در مسیر لبه‌ای drift نکند.
- [ ] خط بستر در دو انتها تدریجی محو شود.
- [ ] پس از hold فرود، B برای reset محو و A برای دور بعد ظاهر شود.
- [ ] چرخهٔ بعدی بدون پرش و با دو مربع آغاز شود.
- [ ] desktop و mobile و حداقل پنج چرخه بررسی شوند.
- Source commit: 41a0ce96601063985f7bfaa25ca00e936d283e3e. Browser acceptance pending.


## NUGS-ANIM-ZONE-TRACK-011 — equal thirds and restored squares
- [ ] کادر به سه زون هم‌اندازه تقسیم شده باشد: A راست، B وسط، C چپ.
- [ ] مربع A در زون A از نظر مختصات صفحه‌ای ثابت بماند.
- [ ] مربع متحرک B در زون B/مرکز نمایش بماند و Tracking بستر با آن همگام باشد.
- [ ] B از خط بستر اوج بگیرد و در همان نقطهٔ مرکزی B روی خط فرود بیاید.
- [ ] مربع A و خط بستر با نزدیک‌شدن B به اوج به‌تدریج محو شوند؛ قاب تاریک/پوشانده نشود.
- [ ] زون C به‌عنوان ناحیهٔ ظهور در قرارداد مختصات حفظ شود.
- [ ] دقیقاً دو مربع، بدون حذف یا ساخت عنصر تازه.
- [ ] حداقل پنج چرخه در desktop و mobile و مرز reset بررسی شود.
- Source commit: 94df769fa1a3a37595b89cfaa2241ac463913622. Browser visual acceptance: PENDING.


## NUGS-ANIM-TRACK-008-R2 + ZONE-TRACK-012 — integrated first tracking stage
- [ ] مرحلهٔ اول Tracking در همان بلوک فعال اجرا شود، نه با override انتهایی جداگانه.
- [ ] کادر به سه زون مساوی تقسیم شود: A راست، B وسط، C چپ.
- [ ] مربع A در مختصات صفحه‌ای زون A ثابت بماند.
- [ ] مربع B در زون B بالا بپرد و روی خط بستر در مرکز B فرود بیاید.
- [ ] خط بستر B را دنبال کند و B در مرکز زون B قفل بماند.
- [ ] A و خط بستر در اوج B محو شوند؛ قاب تاریک نشود.
- [ ] هر دو مربع در چرخهٔ بعد حاضر باشند؛ پنج چرخه desktop/mobile بررسی شود.
- Source commit: 769206918fb967c6c053a682b5039b03b0ef8233. Browser visual acceptance: PENDING.


## NUGS-ANIM-TRACK-008-R3 — نمایش/سازگاری و cache bust
- [x] query نسخه‌دار به لینک stylesheet فعال اضافه شد تا فایل CSS جدید با URL تازه درخواست شود.
- [x] محاسبهٔ موقعیت مربع A از تقسیم `/3` در `calc()` به `clamp()` تغییر کرد.
- [x] همهٔ مسیرهای JS/CSS ارجاع‌شده در `index.html` از `main` بررسی و موجود بودند.
- [ ] تنظیم GitHub Pages و آخرین deployment در GitHub تأیید شود.
- [ ] صفحهٔ زنده در مرورگر واقعی باز شود؛ Console و Network بررسی شوند.
- [ ] نمایش دو مربع، خط بستر و پنج چرخه در desktop/mobile تأیید شود.
- نتیجه: اصلاحات سورس ثبت شده‌اند؛ تست واقعی مرورگر انجام نشده و علت نهایی صفحهٔ کاملاً خالی هنوز تأیید نشده است.


## NUGS-ANIM-TRACK-008-R4 — بازگردانی مرحلهٔ اول مستند
- [x] رفتار از مرجع TRACK-008-R1 در HANDOFF استخراج شد.
- [x] قاب ثابت؛ بستر 480px/144vw؛ چرخه 3.6s.
- [x] B از 50% به 37.5% و 25% می‌رود؛ اوج 94px؛ فرود و hold تا 99%؛ B همیشه opacity:1.
- [x] بستر 0→12.5%→25% حرکت می‌کند و با مسیر B مختصات صفحه‌ای آن را ثابت نگه می‌دارد.
- [x] A در 50% بستر ثابت و بدون animation مستقل است؛ دو span اصلی حفظ شدند.
- [x] لینک stylesheet با cache key جدید `track008-r4`.
- [ ] اجرای صفحه در مرورگر واقعی و مشاهدهٔ پنج چرخه در desktop/mobile.
- [ ] تأیید Pages deployment و بررسی Console/Network.
- CSS commit: `0c048a285762563c6b907219dbf0740438222929`; HTML commit: `99643bbb528a029f99bbc336c0d823a15aa3b01d`. پذیرش بصری هنوز pending است.


## NUGS-ANIM-TRACK-008-R5 + ZONE-TRACK-013 — تست بازیابی حرکت و سه زون
- [x] قفل !important از مختصات top/left/transform مربع متحرک برداشته شد تا keyframeها قابل اجرا باشند.
- [x] زون A راست: مربع A با جبران حرکت بستر در مختصات صفحه‌ای ثابت می‌ماند.
- [x] زون B مرکز: مربع B در مسیر Tracking افقی screen-space ثابت و در محور عمودی از baseline تا اوج 94px و فرود متحرک است.
- [x] زون C چپ: مرز خروج/ظهور مرحله بعد و انتهای ماسک‌شده بستر تعریف شد؛ span سوم اضافه نشد.
- [x] قاب ثابت، چرخه 3.6s، دو span اصلی و runtime حفظ شدند؛ cache key به r5 تغییر کرد.
- [ ] در مرورگر واقعی desktop پنج چرخه و پیوستگی reset بررسی شود.
- [ ] در viewport موبایل پنج چرخه و سه‌زون بررسی شود.
- [ ] Console/Network و خروجی منتشرشدهٔ Pages تأیید شود.
- وضعیت: source-level integration ثبت شد؛ پذیرش بصری/انتشار هنوز تأیید نشده است.


## NUGS-ANIM-TRACK-008-R6 — بازیابی مربع‌های ناپدیدشده
- علت قطعی از CSS: `.nu-scene-baseline` با `position:relative` و ارتفاع 1px، containing block مربع‌های absolute شده بود؛ `top:calc(50% - 40px)` مربع‌ها را بیرون از ریل و پشت overflow:hidden قاب قرار می‌داد.
- اصلاح: ارتفاع ریل به 80px رسید؛ خط 1px با linear-gradient در y=39..40 رسم می‌شود؛ مربع‌ها 40×40px و top=20px هستند. در اوج، مربع B به top=-34px می‌رود و همچنان در قاب 220px باقی می‌ماند.
- مسیر سه‌زون افقی R5 حفظ شد؛ A/B/C و چرخه 3.6s دست‌نخورده‌اند. HTML ساختاری تغییر نکرد؛ فقط cache key به r6 ارتقا یافت.
- پذیرش مرورگر واقعی و انتشار Pages هنوز باید جداگانه بررسی شوند.


## NUGS-ANIM-TRACK-008-R7 + ZONE-TRACK-012-R1 — مستند بازیابی دقیق و اصلاح زون (2026-12-23)
- مرجع کد صحیح، commit یکپارچهٔ مستندشدهٔ `769206918fb967c6c053a682b5039b03b0ef8233` بود؛ R5/R6 و تعریف ساخته‌شدهٔ ZONE-TRACK-013 مرجع معتبر نبودند و از بلوک فعال کنار گذاشته شدند.
- زون‌ها دقیقاً یک‌سوم کادر و از راست به چپ A=راست، B=مرکز، C=چپ هستند. A مربع ثابت/محو‌شونده است؛ B مرکز لنگر مربع متحرک است؛ C ناحیهٔ چپ/ظهور.
- علت خط عبوری از وسط مربع‌ها و ناپدیدشدن/چشمک: `.nu-scene-baseline{position:relative;height:1px}` containing block مربع‌های absolute شده بود؛ مبنای top و مختصات آن‌ها از ریل یک‌پیکسلی محاسبه می‌شد، نه قاب. در R7، `position:static` برای baseline تعیین شد تا قاب `.nu-entry-window` containing block مربع‌ها باشد؛ خود خط همچنان translateY(26px) می‌شود.
- خط در y=26px پایین‌تر از مرکز قاب است؛ برای تماس دقیق کف مربع با خط، top فرود از `calc(50% - 40px)` به `calc(50% - 14px)` تغییر کرد؛ اوج از `-94px` به `-68px` منتقل شد تا ارتفاع پرش 54px بماند. مکث/فرود B در 48–70%، B opacity:1 در کل چرخه.
- بستر عرض `min(720px,190vw)` و حرکت 0→8.333333%→16.666667% دارد؛ مربع B مختصات محلی 50→41.666667→33.333333% می‌گیرد تا در مرکز زون B بماند. A مسیر جبرانی و fade مستند را دارد. هیچ span یا صفحهٔ تازه‌ای اضافه نشد.
- فقط بلوک CSS انتهایی و cache key به r7 تغییر کردند؛ HTML/runtime و بخش‌های نامرتبط دست‌نخورده‌اند.
- پذیرش بصری واقعی مرورگر و Pages deployment هنوز pending است؛ از روی سورس موفقیت بصری ادعا نمی‌شود.


## NUGS-ANIM-TRACK-008-R8 — تست بازمهندسی containing block
- [x] baseline دیگر transform/translate/rotate/scale/filter/contain/will-change ندارد؛ position:static.
- [x] stage horizontal pan با margin-left روی grid item انجام می‌شود؛ نه transform.
- [x] ارتفاع ریل 104px؛ خط در y=77px؛ کف مربع در فرود y=26px پایین‌تر از مرکز قاب قرار می‌گیرد.
- [x] مربع‌ها نسبت به Entry Window محاسبه می‌شوند؛ A/B/C سه‌زون و B پرش عمودی/Tracking حفظ شده است.
- [x] دو span موجود، HTML/runtime حفظ؛ cache key به r8 تغییر یافت.
- [ ] مرورگر واقعی desktop/mobile، پنج چرخه و محوشدن/فرود بررسی شود.
- [ ] Console/Network و GitHub Pages deployment تأیید شود.
- نتیجه: سورس بازمهندسی شده؛ پذیرش بصری/انتشار هنوز تأیید نشده.


## NUGS-ANIM-TRACK-008-R9
- [x] baseline 1px و position:relative بازیابی شد؛ line y=26px.
- [x] مربع‌ها نسبت به baseline و نه grid item بزرگ محاسبه می‌شوند.
- [x] B مسیر left 50→37.5→25 و top از -40 به -94 و بازگشت به -40 را طی می‌کند؛ opacity=1 در تمام چرخه.
- [x] stage translate 0→12.5→25؛ قاب ثابت.
- [x] A ثابت و در اوج B محو؛ خط بستر هم‌زمان fade.
- [ ] تست واقعی مرورگر desktop/mobile و پنج چرخه.
- [ ] تأیید GitHub Pages deployment.
- وضعیت: اصلاح سورس ثبت شد؛ تأیید بصری pending.


## NUGS-ANIM-TRACK-008-R10
- [x] baseline دیگر containing block مربع‌ها نیست؛ position:static و zero-size.
- [x] خط با ::before و مربع‌ها هر سه نسبت به .nu-entry-window قرار می‌گیرند.
- [x] B در مرکز B ثابت افقی و 54px پرش عمودی دارد؛ opacity همیشه 1.
- [x] A در زون راست محو می‌شود؛ خط هم‌زمان fade دارد؛ زون C سمت چپ رزرو است.
- [x] دو مربع و HTML/runtime بدون افزودن عنصر جدید حفظ شدند؛ cache key r10.
- [ ] مرورگر واقعی desktop/mobile و پنج چرخه.
- [ ] GitHub Pages deployment.
- نتیجه: سورس ثبت شد؛ تأیید بصری pending.


## NUGS-ANIM-TRACK-008-R11 — بازآزمایی هندسهٔ قاب
- [x] قاب تنها containing block است؛ ابعاد border-box صریح 440×220px و padding صفر.
- [x] baseline wrapper صفراندازه/static؛ pseudo line و مربع‌ها نسبت به قاب مختصات می‌گیرند.
- [x] خط در y=136px؛ مربع 40px در حالت فرود top=96px و لبهٔ پایین آن y=136px است.
- [x] اوج B برابر 54px (top=42px)، B در x=50% و opacity=1 در تمام چرخه.
- [x] A در x=83.333% و fade هم‌زمان با اوج B؛ C یک‌سوم چپ رزرو.
- [x] دو span موجود، HTML/runtime حفظ؛ cache key r11.
- [ ] اجرای پنج چرخه در مرورگر desktop و بررسی عدم پرش/ناپدیدشدن.
- [ ] اجرای پنج چرخه در مرورگر mobile و بررسی clipping.
- [ ] Console/Network و GitHub Pages deployment تأیید شود.
- نتیجه: هندسهٔ سورس بازنویسی شد؛ تأیید بصری تا تست واقعی pending.
\n\n## Status reconciliation — 2026-12-24\n\nThis file contains acceptance history for multiple loader generations. Its earlier carton-relay checklist is not proof that the carton animation is active in current main. Use [NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md](NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md) to identify the active TRACK-014 source baseline and the next browser/geometry acceptance gate. Do not mark historical checklist items complete based only on source history.\n

## NUGS-ANIM-STEP-STOP-004 — source integration candidate (2026-12-24)

**Authority:** Documentation NUGS-ANIM-MOTION-SPEC-001 revision 1.9.0, §18; ground-contact semantics: NUGS-GROUND-BASELINE-001 revision 1.0.0.

- [x] Reuse exactly the two existing .nu-ring-square-a / .nu-ring-square-b spans; no new markup, runtime, or parallel page.
- [x] Restore the strict right-to-left A(right)→B(midpoint)→C(left) relay, with A leading and B following one landing later.
- [x] Preserve the 7.2s cycle, landing holds, left exit/fade, and invisible right-side re-entry.
- [x] Keep the diameter/ring absent and the ground baseline fixed.
- [x] Landing geometry uses the baseline wrapper as the squares' containing block: 40px desktop / 34px mobile; each resting square's lower edge meets the 2px baseline. The baseline itself is not moved to compensate.
- [x] Keep monochrome square styling and existing Entry Gate/runtime/zone/point markup.
- [x] Update the stylesheet cache key in index.html.
- [x] Read back both changed source files from the PR branch and verify both keyframes, the 7.2s cycle, two existing square spans, cache key, and removal of the final static-animation override.
- [ ] Verify at least five complete A/B handoffs in a real desktop browser.
- [ ] Verify at least five complete A/B handoffs in a narrow/mobile browser, including clipping and baseline contact.
- [ ] Inspect browser console/network and confirm the deployed Pages stylesheet is the updated cache-busted asset.
- [ ] Owner visual acceptance.

**Status:** Source-level integration candidate only. No browser, Pages deployment, or visual acceptance is claimed. PR: https://github.com/mobinabinshun-beep/NUGS/pull/35.
