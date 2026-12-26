> **قانون اجباری مستندسازی و بازاستفاده (برای تمام تغییرات این پروژه)**
>
> 1. تاریخ یا عنوان به‌روزرسانی به‌تنهایی مستند محسوب نمی‌شود. هر درخواست مالک باید به زنجیرهٔ قابل‌بازسازیِ «درخواست دقیق ← رفتار/هندسهٔ موردنظر ← فایل و selector/markup ← کد نهاییِ واقعی ← منطق و پارامترها ← موارد عمداً دست‌نخورده ← commit ← روش و نتیجهٔ آزمون» تبدیل شود.
> 2. کد نهاییِ قابل‌استفادهٔ مجدد (HTML/CSS/JS لازم، keyframeها، مقادیر هندسی، رنگ‌ها، زمان‌بندی، easing، نقطهٔ لنگر/تماس و وابستگی‌ها) باید عیناً در مستند فنی یا فایل نمونهٔ مرجع ثبت شود؛ توضیح کلی یا ارجاع به commit کافی نیست. کد مستند باید با سورس main تطبیق داده شود.
> 3. مراحل از اولین وضعیت واقعی و به ترتیب تغییرات ثبت شوند؛ هر مرحله باید مسئله، تصمیم مالک، تغییر دقیق، دلیل هندسی/حرکتی، کد پیش/پس از تغییر در حد لازم، commit و مرز راستی‌آزمایی را داشته باشد. خطاها و اصلاح مستندات نیز پنهان یا با تاریخ جدید جایگزین نشوند؛ زنجیرهٔ قبلی حفظ و تصحیح شود.
> 4. هر نمونهٔ انیمیشن باید مستقل از نام/صفحهٔ فعلی قابل‌انتقال و اقتباس باشد: ساختار، پارامترهای قابل‌تنظیم، فرمول حرکت، نقطهٔ تماس/محور، محدودیت‌ها و روش تنظیم مجدد مشخص باشند.
> 5. فقط تغییر درخواستی انجام شود. بخش‌های خارج از دامنه دست‌نخورده بمانند و صریحاً فهرست شوند. هیچ تست، انتشار یا تأیید بصری بدون مشاهدهٔ واقعی موفق اعلام نشود.
> 6. پیش از هر اصلاح، سورس main خوانده شود؛ پس از اصلاح، سورس و مستندات از GitHub دوباره خوانده و با هم تطبیق داده شوند. اگر مفهوم هندسی یا رفتاری دوپهلو است، پیش از تغییر کد فقط همان نکتهٔ ضروری از مالک پرسیده شود.

---

# N.U — Entry Window and Calibration Loader

**Document ID:** NU-SPEC-010  
**Version:** 1.1  
**Status:** Entry lifecycle and box-motion source fixes integrated; browser verification pending  
**Date:** 2026-12-23  
**Related:** NU-SPEC-009, NU-ADR-004, NU-TEST-005

## 1. Purpose

Define the restrained entry window and its continuous cardboard-box relay animation before revealing the approved black-void first-person stage.

## 2. Visual contract

- Full-screen black backdrop and the existing restrained entry window.
- Before readiness, the box animation is the only loader content.
- The boxes are small, pixel-like, solid monochrome cardboard forms.
- Use a readable three-quarter / semi-profile view: front face and one side face are both visible, with a consistent horizon-level screen composition.
- No decorative glow, gradients, particles, floor line, platform, ground plane, ground shadow, or other visual effects.
- No camera, world, observer, or screen-depth movement.

## 3. Box relay — authoritative owner choreography

**Hard limit: no more than TWO visible boxes at any moment.** The animation represents one box handing its role to the next; it does not manufacture a growing chain or a crowd of boxes.

1. One larger box is the primary subject.
2. Its cardboard lid opens. The rear/right flap lifts away toward the back/right; the front tongue/flap opens outward toward the viewer. The side tabs articulate as attached carton flaps.
3. Exactly one smaller box springs from inside the open box. It rises first, then follows a smooth curved, diving arc toward the left.
4. While the smaller box travels left, the previous larger box moves out through the right edge and fades completely.
5. The smaller box reaches the central landing position, grows to the primary display size, and takes over as the only main subject. The previous box is already gone.
6. The new primary box opens its own lid and ejects exactly one smaller box. The same handoff repeats indefinitely.

### Continuity and composition rules

- The sequence advances consistently from right to left.
- The incoming box becomes the new center of attention; the previous box never snaps back, reappears, or returns to center.
- The loop must read as one continuous relay, not two squares swapping places or a visible reset.
- At most two box instances may be visible: the outgoing parent and its one incoming child.
- Keep the same three-quarter viewing angle, box construction, scale relationship, and visual direction throughout.
- The apparent landing is a screen-space staging cue only. Do not draw a floor, horizon line, platform, or shadow.
- The box remains a box throughout; do not flatten it into a square or abstract symbol.

## 4. Implementation constraints

- The review implementation is CSS-only and uses exactly two reusable box elements, phase-offset to hand off the primary role.
- No dynamically generated box nodes, unbounded instance creation, canvas, WebGL, image assets, external libraries, sound, network requests, or continuous JavaScript animation loop.
- Use simple solid monochrome faces and flap shapes; prioritize silhouette, perspective, timing, and continuity over effects.
- The two reusable CSS box elements are mounted directly in the existing `index.html` Entry Gate. The shared stylesheet owns presentation; no parallel page or animation runtime is created.
- This animation specification does not change the existing runtime, camera, Resource Manager, Engine Hub, or entry lifecycle.

## 5. Entry lifecycle

1. Show the existing entry gate on page entry and refresh.
2. Keep the loader active while browser loading or existing N.U runtime boot is incomplete.
3. Reveal the sole “Enter World” action only after browser load and N.U runtime readiness.
4. On explicit activation, remove the gate and reveal the existing black-void first-person stage.
5. The gate does not add another camera, renderer, calibration manager, or engine.

The `Enter World` control is hidden until both the browser `load` event and `nu:runtime-ready` have occurred. Activation closes and removes the gate. The box relay remains animated even when the operating system requests reduced motion; this is an explicit owner requirement for this loader, while unrelated application motion policies remain unchanged.

## 6. Provenance and re-engineering boundary

The animation is independently authored for NUGS. Do not copy source code, markup, styles, or branches from historical repositories. Existing project documentation is the source of truth for constraints and integration boundaries.

## 7. Acceptance

- [ ] Never more than two visible boxes.
- [ ] Boxes remain three-dimensional cardboard forms in a consistent three-quarter view.
- [ ] Parent lid, rear/right flap, front tongue, and side tabs open as attached carton parts.
- [ ] One small box emerges from inside, rises, then dives along a curved right-to-left path.
- [ ] The parent exits through the right edge and fades fully before the child becomes the sole primary box.
- [ ] The child lands at center, grows to primary size, and opens to repeat the handoff.
- [ ] No visible reset, snap-back, return to the original box, or growing chain.
- [ ] No floor, line, platform, shadow, glow, gradient, particle, or complex visual effect.
- [ ] Verify the integrated Entry Gate in desktop and mobile browsers.
- [ ] Verify the loop across multiple handoffs without a visible reset.

**Current implementation status:** integrated directly into the main Entry Gate under the owner's explicit instruction. Real-browser and deployed Pages verification remain pending.


## 8. Entry lifecycle and motion defect correction (2026-12-23)

- Removed the preview-only marker and added the documented readiness-gated `Enter World` control.
- The gate now becomes dismissible only after browser load and runtime readiness, and is removed after explicit activation.
- Removed box-specific reduced-motion rules that had frozen the relay. The owner explicitly requires the loader animation to remain active under reduced-motion settings.
- Source commits: HTML `e0fa7246ba729758d7ab8f8580f76b2b81ad4aba`; CSS `024d64f8f220790916d6f13096edb14cf6603d44`.
- Browser/Pages acceptance remains pending.


## 9. Restore the original calibration loader window (2026-12-23)

- **Observed defect:** the Entry Gate card/window had been flattened to a full-viewport transparent container, removing the previously defined framed calibration window.
- **Restored source:** the original .nu-entry-window presentation from the pre-relay NU-SPEC-010 implementation: 440px responsive maximum width, 220px minimum height, 28px padding, thin cyan-tinted border, 18px radius, dark blue translucent background, restrained shadow and backdrop blur.
- **Gate spacing:** restored the 20px outer padding. The current close/readiness transition and Entry Gate lifecycle remain intact.
- **Changed file:** src/runtime/nu-scene-experience.css; commit 8626ac1d63597dad53dfe7c220631a5e855c643c.
- **Intentionally untouched:** both box elements, all box face/flap geometry, all relay keyframes and timing, reduced-motion behavior, calibration/runtime code, readiness gating, and the later Enter World action.
- **Review status:** source correction committed; deployed browser appearance still requires owner review. This restoration does not advance to the post-loader entry phase.


## 10. Owner review phase boundary — defer Enter World (2026-12-23)

- **Observed issue:** the readiness-gated Enter World control was being introduced before the owner had approved the two-box animation.
- **Correction:** removed the button markup and its browser/runtime readiness reveal, focus, click-to-close and gate-removal handler from the active page. Removed the corresponding button and closing-transition CSS.
- **Current phase:** retain the original calibration window and background runtime calibration; display only the two-box animation. The Entry Gate must remain present during this owner-review phase. Do not reveal or activate Enter World.
- **Deferred, not discarded:** the prior readiness-gated entry lifecycle is intentionally postponed until explicit owner approval of the animation. Reintroduce it only in that later phase.
- **Commits:** HTML 7f80997d2ce6aa40b887abbfd1bdc2ac8fcf90f8; CSS eea16b684dbf1385093307952ab7c3b797e992ae.
- **Preserved:** loader-window design, calibration/runtime boot, box markup, geometry, animation keyframes/timing and reduced-motion relay behavior.
- **Verification:** source change only; deployed browser appearance remains unverified.


## Iteration 3 — scene bounds and direction baseline (2026-12-23)

- **Owner instruction:** remove animation elements and leave only one line inside the existing Enter World window as a temporary scene baseline. The next direction/scene instructions will come from the owner.
- **HTML:** replaced the two `.nu-box` assemblies and `.nu-box-loader` wrapper with one empty `.nu-scene-baseline` element.
- **CSS:** removed the entire obsolete box animation/face/flap/keyframe/reduced-motion block from this stylesheet. Added only a centered 1px horizontal neutral line, maximum width 240px (72vw responsive).
- **Window preservation:** existing `.nu-entry-gate` and `.nu-entry-window` presentation remains in place. Calibration/runtime and Enter World lifecycle scripts were not changed.
- **Intentionally absent:** boxes, ground line/plane, platform geometry, ground shadow, glow, gradient on the line, particles, and other scene objects.
- **Commits:** index.html `1425cf4ccc47709502d79e3a4da74f8fc7b5c8da`; CSS `19639256dba789ed8290033681566ca7ea5e9dc3`.
- **Acceptance:** source committed; deployed browser appearance not yet verified. This is a scene calibration placeholder, not a finished animation.


## Owner visual iteration — baseline indicator (2026-12-23)

- **Request:** remove the fading line trailing the moving circle; enlarge the circle slightly and render it as an outlined ring.
- **Changed:** `.nu-scene-baseline::before` is disabled; `.nu-scene-baseline::after` is now a 13px outlined ring with a 2px solid stroke, transparent center, and no glow/shadow. Its leftward travel remains continuous and fully opaque.
- **Preserved:** the horizontal baseline, its position, Entry Gate window, calibration/runtime lifecycle, and all box markup, geometry, flap behavior and relay keyframes.
- **Review:** source change only; wait for deployed-page visual inspection and owner feedback.


## Owner visual iteration — calibration ring scale (2026-12-23)

- Increased the outlined moving ring diameter tenfold, from 13px to 130px.
- Preserved its 2px stroke, transparent center, 8px vertical offset, constant opacity, leftward travel and 2.4s duration.
- Fading trail remains disabled. Baseline, loader window and calibration/runtime behavior are unchanged.
- CSS commit: recorded in the accompanying Change Record. Browser/deployment verification remains pending.


## Owner visual iteration — move ring fully above baseline (2026-12-23)

- Positioned the 130px ring with its bottom edge aligned to the baseline center (`top: calc(50% - 65px)`), so the ring travels entirely above the horizontal line rather than straddling it.
- Preserved 130px diameter, 2px outline, transparent center, constant opacity, leftward travel and 2.4s duration. Fading trail remains disabled.
- Baseline, loader window and calibration/runtime behavior are unchanged. Deployed browser verification remains pending.


## Reusable animation record — baseline ring and rolling diameter (source snapshot)

### Active structure and coordinate system

- **Live markup:** index.html contains exactly one `<div class="nu-scene-baseline" aria-hidden="true"></div>` inside the existing `.nu-entry-window`. There is no separate animation page or extra runtime.
- **Baseline:** `.nu-scene-baseline` is a centered, responsive line with `width:min(240px,72vw)`, `height:1px`, `transform:translateY(26px)`. Its center is the local horizontal reference axis; the line's midpoint is `x=50%`.
- **Ring:** `.nu-scene-baseline::after` is a 130px circle, 2px outline, positioned with its lower tangent at the baseline's vertical center (`top:calc(50% - 65px)`). It travels from `left:100%` to `left:0` over 2.4s, linear and infinitely.
- **Neon diameter:** the 2px horizontal diameter is drawn with a linear gradient; outline and diameter use `#25f5e4`, with cyan drop-shadows. Its rotation is animated with the ring.

### Current reusable CSS snapshot (must match source)

```css
.nu-scene-baseline{width:min(240px,72vw);height:1px;background:#aeb8bf;opacity:1;transform:translateY(26px)}
.nu-scene-baseline{position:relative}
.nu-scene-baseline::before{display:none!important}
.nu-scene-baseline::after{content:"";position:absolute;top:calc(50% - 45.5px);left:100%;width:91px;height:91px;box-sizing:border-box;border:2px solid #25f5e4;border-radius:50%;background:linear-gradient(0deg,transparent calc(50% - 1px),#25f5e4 50%,transparent calc(50% + 1px));filter:drop-shadow(0 0 3px #25f5e4) drop-shadow(0 0 9px #00d9ff);transform:translate(-50%,-50%) rotate(0deg);animation:nu-baseline-ring 2.4s linear infinite}
@keyframes nu-baseline-ring{0%{left:100%;opacity:1;scale:1;transform:translate(-50%,-50%) rotate(15.8deg)}50%{left:50%;opacity:1;scale:1;transform:translate(-50%,-50%) rotate(-90deg)}100%{left:0;opacity:1;scale:1;transform:translate(-50%,-50%) rotate(-195.8deg)}}
```

### Reuse parameters and motion model

| Parameter | Current value | Reuse meaning |
|---|---:|---|
| Baseline width | max 240px / 72vw | Travel reference length |
| Baseline thickness | 1px | Contact/reference line |
| Ring diameter | 130px | Wheel diameter |
| Radius | 65px | Rolling radius |
| Ring stroke | 2px | Outline width |
| Diameter stroke | 2px | Center chord/diameter width |
| Duration | 2.4s | One leftward pass |
| Rotation | -211.6deg | Approx. 240px / 65px × 360deg rolling angle |
| Neon | #25f5e4 / #00d9ff | Main turquoise and glow |

**Important geometric boundary:** the current implementation rotates a full diameter through the ring center; it does not yet model a finite angled joint/cut at a user-defined point on the baseline. Do not invent that geometry. The next owner-defined contact/joint must be recorded with its exact baseline coordinate, angle convention, endpoint/cut shape, and whether that contact point remains fixed or moves with the rolling ring before implementing it.

### Chronological reconstruction of this scene

1. Existing Entry Gate and Entry Window were restored after the full-screen transparent override; the original framed window is preserved (CSS commit `8626ac1d63597dad53dfe7c220631a5e855c643c`).
2. Enter World was deferred during owner review; runtime calibration remains in the background and no later entry action is shown (HTML `7f80997d2ce6aa40b887abbfd1bdc2ac8fcf90f8`, CSS `eea16b684dbf1385093307952ab7c3b797e992ae`).
3. Owner replaced the box scene with one baseline element (HTML `1425cf4ccc47709502d79e3a4da74f8fc7b5c8da`, CSS `19639256dba789ed8290033681566ca7ea5e9dc3`).
4. Baseline moved down to +14px, then +26px (CSS `e208f7726094468fb59dd0e476ce54aebe12d251`, `d6b4887a3b286cc12224b3e113a661e45b68b18`).
5. A moving marker/trail was tried, reversed, then the trail was disabled and the marker became a 13px outlined ring; these were exploratory owner iterations, not a final reusable design.
6. Ring enlarged to 130px and its lower edge aligned with the baseline center (vertical offset -65px).
7. A centered 2px diameter was added, then changed to neon turquoise and coupled to rotation during the 2.4s travel (CSS commit `98131d9ed2dd3179b7ac4912252b06bc9ed55ba0`).
8. The exact current source snapshot above was read from main; browser rendering and deployed Pages appearance remain unverified.


## Owner-defined pass-through contact — baseline midpoint

- **Owner decision:** the diameter must reach the baseline midpoint only while the translating ring passes that midpoint; the midpoint is not a fixed pivot.
- **Geometry:** the ring's lower tangent remains aligned with the baseline. At the instant the ring center is at `left:50%`, the diameter is vertical (`rotate(-90deg)` in CSS screen coordinates); its lower endpoint touches the baseline exactly at `x=50%`. Before and after this instant, the diameter rotates continuously with the rolling ring and the endpoint moves away from the midpoint.
- **Phase alignment:** preserve the existing total rolling rotation of `-211.6deg`. Shift its phase so the midpoint pose is vertical: start `15.8deg`, midpoint `-90deg`, end `-195.8deg`. This is a phase offset, not a change to the travel distance, duration or angular travel.
- **Keyframes:** the exact 0% / 50% / 100% keyframes are included in the reusable CSS snapshot above. The explicit 50% keyframe guarantees the contact pose coincides with the midpoint of the leftward pass.
- **Contact/cut interpretation:** the diameter remains a finite chord ending at the circle circumference; its lower endpoint makes a point contact with the baseline at the specified instant. No permanent joint, hinge, extra line, fixed pivot, or cutout is added.
- **Preserved:** ring 130px, outline/diameter 2px, neon colors and glow, baseline 1px / max 240px / 72vw / +26px, leftward 2.4s linear loop, Entry Window, calibration/runtime and Entry Gate behavior.
- **CSS source commit:** `c480fe5fd6b1a59df8a1f900e53af1c9e6615d71`.
- **Verification boundary:** GitHub source and document read-back are required; deployed browser appearance remains unverified.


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


## Owner iteration — two squares on the moving ring diameter (2026-12-23)

- **Request:** place two squares on the diameter of the moving ring, on opposite sides of its center, without either square crossing the baseline.
- **Files:** `index.html` adds two marker spans inside the existing `.nu-scene-baseline`; `src/runtime/nu-scene-experience.css` positions and animates them.
- **Geometry:** 8×8px squares at local diameter offsets −11.375px and +11.375px from ring center. Both use the same 2.4s linear horizontal travel and angular phases as `nu-baseline-ring` (61.11°, −90°, −241.11°).
- **Baseline clearance:** ring center is 45.5px above the baseline; the farthest square edge can extend 15.375px downward from center, leaving at least 30.125px clearance. The squares therefore remain above the baseline throughout the rotation.
- **Appearance:** flat single-color cyan squares; no square shadow, gradient, particle, or glow.
- **Commits:** HTML `b7a3ba473a6b719d157878c89f4852fc6104cda0`; CSS `717c206824a0d375675eadf65e91788425b89d6d`.
- **Preserved:** ring diameter, travel path, rotation, baseline, loader window, calibration/runtime and Entry Gate behavior. No loading-completion or Enter World behavior was changed.
- **Verification:** source commits only; deployed browser appearance remains pending owner review.


## 8. Production relay implementation — owner iteration 2026-12-23

### Exact production markup

File: `index.html`, inside `.nu-entry-window`:

```html
<div class="nu-scene-baseline" aria-hidden="true">
  <div class="nu-carton nu-carton-a"><div class="nu-carton-shell"><i class="nu-carton-front"></i><i class="nu-carton-side"></i><i class="nu-carton-top"></i><i class="nu-carton-lid"></i><i class="nu-carton-rear-flap"></i><i class="nu-carton-side-flap"></i><i class="nu-carton-front-tongue"></i></div></div>
  <div class="nu-carton nu-carton-b"><div class="nu-carton-shell"><i class="nu-carton-front"></i><i class="nu-carton-side"></i><i class="nu-carton-top"></i><i class="nu-carton-lid"></i><i class="nu-carton-rear-flap"></i><i class="nu-carton-side-flap"></i><i class="nu-carton-front-tongue"></i></div></div>
</div>
```

### CSS ownership and motion parameters

- File: `src/runtime/nu-scene-experience.css`; the production relay block begins at `NU-SPEC-010 — production two-carton relay`.
- Stage: `width:min(320px,82vw)`, `height:156px`, `perspective:850px`; transparent stage, no baseline or ground artwork.
- Carton: 64×56px; front face 48×40px; side face 17×46px; top 49×17px; three-quarter shell rotation `rotateY(-27deg) rotateX(-4deg)`.
- Exactly two reusable DOM carton nodes. The second uses a -6s phase offset in a 12s relay; no nodes are generated at runtime.
- Relay keyframe checkpoints: 0–16% primary center; 22–43% outgoing parent travels right and fades; 50–61% child springs upward; 70–80% child arcs left; 91–100% child returns to center and scales to primary size.
- Lid and three attached flaps use four dedicated keyframes; open at 12–49%, closed while the child is small, then open again at 92–100%.
- Solid monochrome carton faces only; no glow, gradients, particles, floor line, ground plane, platform, or ground shadow.

### Correction isolation

- Changed: Entry Gate inner markup in `index.html`; CSS from the previous temporary baseline/ring/square block to end-of-file in `src/runtime/nu-scene-experience.css`.
- Protected: Entry Gate outer wrapper and window framing; all calibration, Resource Manager, Engine Hub, readiness and world-entry JavaScript; all world/engine styles above the replaced loader block.
- Future motion corrections must name the exact carton selector or keyframe interval. Preserve every unlisted selector, HTML node, runtime script, calibration parameter and lifecycle rule.
- Verification boundary: source read-back and structural checks only until a real browser observes the public Pages deployment.


### Exact production CSS source snapshot

The following block is the complete loader-owned CSS appended after the existing runtime stylesheet. For future corrections, change only the named selector/keyframe interval and retain the rest verbatim.

```css
/* NU-SPEC-010 — production two-carton relay; no floor, baseline, platform or ground shadow. */
.nu-entry-window{position:relative}
.nu-scene-baseline{position:relative;width:min(320px,82vw);height:156px;background:transparent;opacity:1;transform:none;perspective:850px;transform-style:preserve-3d;overflow:visible}
.nu-carton{position:absolute;left:50%;top:67%;width:64px;height:56px;transform-style:preserve-3d;transform-origin:50% 70%;will-change:transform,opacity;animation:nu-carton-relay 12s linear infinite}
.nu-carton-a{z-index:2}
.nu-carton-b{z-index:1;animation-delay:-6s}
.nu-carton-shell{position:absolute;inset:0;transform:rotateY(-27deg) rotateX(-4deg);transform-style:preserve-3d}
.nu-carton-shell i{position:absolute;display:block;box-sizing:border-box;border:2px solid #dedede}
.nu-carton-front{left:0;top:14px;width:48px;height:40px;background:#bdbdbd;border-color:#e4e4e4!important}
.nu-carton-side{left:47px;top:8px;width:17px;height:46px;background:#858585;clip-path:polygon(0 13%,100% 0,100% 87%,0 100%)}
.nu-carton-top{left:0;top:0;width:49px;height:17px;background:#dedede;clip-path:polygon(0 38%,72% 0,100% 28%,28% 100%)}
.nu-carton-lid{left:0;top:0;width:49px;height:9px;background:#e5e5e5;border-color:#f4f4f4!important;transform-origin:4px 5px;animation:nu-carton-lid 12s ease-in-out infinite}
.nu-carton-rear-flap{left:39px;top:-5px;width:21px;height:14px;background:#d0d0d0;transform-origin:0 100%;animation:nu-carton-rear 12s ease-in-out infinite}
.nu-carton-side-flap{left:-8px;top:6px;width:13px;height:19px;background:#a5a5a5;transform-origin:100% 100%;animation:nu-carton-side 12s ease-in-out infinite}
.nu-carton-front-tongue{left:8px;top:5px;width:31px;height:9px;background:#f0f0f0;border-color:#fff!important;transform-origin:50% 100%;animation:nu-carton-tongue 12s ease-in-out infinite}
.nu-carton-b .nu-carton-lid,.nu-carton-b .nu-carton-rear-flap,.nu-carton-b .nu-carton-side-flap,.nu-carton-b .nu-carton-front-tongue{animation-delay:-6s}
@keyframes nu-carton-relay{
  0%,16%{opacity:1;z-index:2;transform:translate(-50%,-50%) translate3d(0,0,0) scale(1)}
  22%{opacity:1;z-index:2;transform:translate(-50%,-50%) translate3d(22px,-1px,0) scale(.99)}
  34%{opacity:.72;z-index:2;transform:translate(-50%,-50%) translate3d(118px,1px,0) scale(.9)}
  43%,49%{opacity:0;z-index:0;transform:translate(-50%,-50%) translate3d(224px,5px,0) scale(.72)}
  50%,53%{opacity:1;z-index:1;transform:translate(-50%,-50%) translate3d(0,18px,-42px) scale(.32)}
  61%{opacity:1;z-index:1;transform:translate(-50%,-50%) translate3d(10px,-48px,-24px) scale(.38)}
  70%{opacity:1;z-index:1;transform:translate(-50%,-50%) translate3d(-48px,-76px,8px) scale(.52)}
  80%{opacity:1;z-index:2;transform:translate(-50%,-50%) translate3d(-76px,-34px,30px) scale(.68)}
  91%{opacity:1;z-index:2;transform:translate(-50%,-50%) translate3d(-36px,-2px,48px) scale(.86)}
  100%{opacity:1;z-index:2;transform:translate(-50%,-50%) translate3d(0,0,64px) scale(1)}
}
@keyframes nu-carton-lid{0%,5%{transform:rotate(0)}12%,24%{transform:rotate(-82deg)}43%,49%{transform:rotate(-82deg)}50%,82%{transform:rotate(0)}92%,100%{transform:rotate(-82deg)}}
@keyframes nu-carton-rear{0%,5%{transform:rotate(0) skewY(-18deg)}12%,24%{transform:rotate(-64deg) skewY(-18deg)}43%,49%{transform:rotate(-64deg) skewY(-18deg)}50%,82%{transform:rotate(0) skewY(-18deg)}92%,100%{transform:rotate(-64deg) skewY(-18deg)}}
@keyframes nu-carton-side{0%,5%{transform:rotate(0)}12%,24%{transform:rotate(-52deg)}43%,49%{transform:rotate(-52deg)}50%,82%{transform:rotate(0)}92%,100%{transform:rotate(-52deg)}}
@keyframes nu-carton-tongue{0%,5%{transform:rotate(0)}12%,24%{transform:rotate(58deg)}43%,49%{transform:rotate(58deg)}50%,82%{transform:rotate(0)}92%,100%{transform:rotate(58deg)}}
@media(prefers-reduced-motion:reduce){.nu-carton,.nu-carton-shell i{animation:none!important}.nu-carton-a{opacity:1;transform:translate(-50%,-50%)}.nu-carton-b{opacity:0}}
```


## Current owner override — moving ring with two diameter squares (2026-12-23)

This section supersedes the later two-carton implementation sections above for the current Entry Gate iteration. Historical carton design details remain as history and are not active source.

- **Active files:** `index.html` and `src/runtime/nu-scene-experience.css`.
- **Markup:** one `.nu-moving-ring` inside the existing `.nu-scene-baseline`; exactly two `.nu-ring-square` children.
- **Placement:** square centers at `x = 50% ± 11.375px`, `y = 50%` of the ring. They sit at opposite ends of the ring's rotating diameter, not on the circumference.
- **Dimensions:** ring 91×91px, 2px outline; diameter 2px; squares 8×8px.
- **Motion:** 2.4s linear infinite; center travels from `left:100%` through `left:50%` to `left:0`; rotation phases 61.11° → −90° → −241.11°. Both squares are children of the ring, so travel and rotation are shared without timing drift.
- **Clearance:** maximum downward square extent is 11.375px + 4px = 15.375px from ring center. With the center 45.5px above the baseline, minimum clearance is 30.125px; neither square intersects the baseline.
- **Appearance:** existing cyan ring and diameter retained; squares are flat solid cyan with no individual shadow/glow/gradient. No ground plane, platform or ground shadow is introduced. The 1px baseline remains as the explicitly requested motion reference.
- **Protected:** Entry Gate wrapper/window, all runtime scripts, calibration parameters, readiness and entry lifecycle; all CSS before the NU-SPEC-010 loader block.
- **Future corrections:** change only the named `.nu-ring-square-a/b`, `.nu-moving-ring` or `@keyframes nu-moving-ring-travel` values. Leave every unlisted selector and all runtime/loader logic unchanged.
- **Commits:** HTML `41294b2990dc4f377e7e650a550902d2cd067763`; CSS `651ec7074487da2d5b452141e79451d38655f0c1`.
- **Verification boundary:** GitHub source read-back confirms one ring and two square spans, no carton markup or carton animation CSS. Pages workflow and live browser visual verification are tracked separately; source verification is not visual acceptance.

### Exact active loader CSS

```css
.nu-scene-baseline{position:relative;width:min(240px,72vw);height:1px;background:#aeb8bf;opacity:1;transform:translateY(26px);overflow:visible}
.nu-moving-ring{position:absolute;top:calc(50% - 45.5px);left:100%;width:91px;height:91px;box-sizing:border-box;border:2px solid #25f5e4;border-radius:50%;transform:translate(-50%,-50%) rotate(61.11deg);animation:nu-moving-ring-travel 2.4s linear infinite}
.nu-moving-ring::before{content:"";position:absolute;left:0;right:0;top:50%;height:2px;transform:translateY(-50%);background:#25f5e4}
.nu-ring-square{position:absolute;top:50%;width:8px;height:8px;background:#25f5e4;transform:translate(-50%,-50%)}
.nu-ring-square-a{left:calc(50% - 11.375px)}
.nu-ring-square-b{left:calc(50% + 11.375px)}
@keyframes nu-moving-ring-travel{
  0%{left:100%;transform:translate(-50%,-50%) rotate(61.11deg)}
  50%{left:50%;transform:translate(-50%,-50%) rotate(-90deg)}
  100%{left:0;transform:translate(-50%,-50%) rotate(-241.11deg)}
}
```


## Owner correction — restore original baseline/ring composition (2026-12-23)

This correction supersedes the immediately preceding moving-ring implementation details above. Restore the established `.nu-scene-baseline` line and its `::after` circle/chord animation exactly; the two `.nu-ring-square` spans are direct children of the baseline and use the synchronized `nu-ring-square-travel` keyframes. Do not wrap the circle and squares in a new `.nu-moving-ring` element. Preserve the 91px ring, 2px outline/chord, cyan glow, baseline position/width, 2.4s leftward motion and square offsets ±11.375px. Runtime, Entry Gate frame and calibration logic remain untouched.

- CSS restoration commit: `73f6b2addea55dfc3f55570c1c608855bc3ef29e`.
- HTML restoration commit: `93d7ee2d348954b3f2c4b1d805514c60ec49d49c`.
- The original ring/chord is again drawn by `.nu-scene-baseline::after`; square markers remain independent siblings animated in phase with it.
- Source read-back and Pages/browser visual verification are separate; do not claim visual acceptance until inspected.


## Owner correction — square centers on ring circumference intersections (2026-12-23)

This is the newest active marker-placement correction and supersedes earlier ±11.375px offsets recorded above. Keep the existing `.nu-scene-baseline` horizontal line, its `::after` moving circle/chord, glow, baseline geometry, 2.4s leftward loop and phase angles unchanged. The two 8×8px square marker centers now sit at the two intersections of the rotating diameter and the ring circumference: local diameter offsets `-45.5px` and `+45.5px` (ring radius 45.5px). Both markers remain direct children of `.nu-scene-baseline` and use the same synchronized `nu-ring-square-travel` keyframes. Do not reintroduce `.nu-moving-ring` or change HTML/runtime/calibration.

- Exact CSS change: only `.nu-ring-square-a/b` custom-property values changed from ±11.375px to ±45.5px.
- CSS commit: `fd40be92bc7fc95b0d31c2612f8099c9a6b9c5db`.
- Visual/browser and Pages verification remain pending; source read-back is not visual acceptance.


## Owner correction — perimeter-edge alignment with baseline clearance (2026-12-23)

This newest correction supersedes the immediately preceding ±45.5px square-center placement. The 91px ring radius remains 45.5px and each square remains 8×8px. To satisfy both owner constraints—markers at the diameter/circumference intersections and no square crossing the horizontal baseline—the **outward edge** of each square is aligned with the corresponding circumference intersection; each square center is inset 4px toward the ring center. Therefore the local center offsets are `-41.5px` and `+41.5px`, with the 4px half-size bringing the outward edge to exactly ±45.5px. At the lower tangent/contact pose the square's lowest edge touches the 1px baseline but does not pass below it. Keep the existing baseline, pseudo-element ring/chord, glow, 2.4s travel, angle phases and synchronized keyframes unchanged.

- Exact CSS delta: only the two `--diameter-offset` values changed to ±41.5px.
- CSS commit: `b7ca106216b94999d3770bc659ae0fee837165d7`.
- HTML, runtime, calibration and readiness code remain untouched.
- Browser/Pages rendering remains NOT VERIFIED; owner visual review is still required.
\n\n## Status reconciliation — 2026-12-24\n\nThis specification preserves the historical cardboard-carton relay contract and its owner iterations. It must not be read as a description of the currently active loader source. The current main source is the static square/A-B-C baseline documented in [NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md](../NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md). Historical carton, ring and Tracking snapshots remain provenance only unless the owner explicitly reactivates them.\n


## Owner superseding phase — NUGS-CALIBRATION-LOADER-IMPLEMENTATION-001 (2026-12-26)

این بخش، قرارداد اجرایی تازهٔ مالک برای فاز فعلی است و هر بند قدیمی متعارض دربارهٔ «فقط CSS»، نبود canvas، یا نبود چرخهٔ RAF را برای این پیاده‌سازی supersede می‌کند؛ تاریخچه حذف نشده است.

- پنجرهٔ ورودی (HTML/CSS) از موتور انیمیشن جعبه (JS/canvas) مستقل نگه داشته می‌شود.
- یک canvas و یک RAF برای انیمیشن دو جعبه مجاز است؛ ذره، overlay محوشدن، canvas خارج‌صفحه و per-pixel state مجاز نیست.
- مکانیک و پارامترهای موجود تثبیت شده‌اند؛ زبانهٔ کوتاه جلویی جعبهٔ بزرگ با envelope بازشدن درِ پشتی ولی لولای مستقل افزوده شده است.
- خط بستر و tickهای دیداری حذف شده‌اند؛ support coordinate نامرئی می‌تواند برای محاسبه باقی بماند.
- EN پیش‌فرض است؛ EN/FA در پنجره قابل تغییر و با localStorage ماندگار است.
- Enter World بعد از browser load و یک چرخهٔ کامل کالیبراسیون فعال می‌شود؛ کلیک و Enter هر دو پذیرفته‌اند.
- پس از ورود، black stage فعلاً placeholder است؛ رندر 360-degree celestial world به مرحلهٔ بعد واگذار شده است.
- قانون مرحلهٔ بعد: دوربین ثابت و غیرقابل‌کنترل؛ فقط اجسام داخل frustum رندر شوند. موقعیت اشیای بیرون دید می‌تواند در داده/ریاضیات بماند، اما draw/raster هزینه نگیرد.
- مرجع جزئیات، پارامترها، مسیر ادامه و مرز تست: `docs/NUGS-CALIBRATION-LOADER-IMPLEMENTATION-001-fa.md`.
- snapshot سرد مستقل: مخزن `N.U-Game-Studio-Archive`، مسیر `04-RECOVERED-SOURCES/NUGS-CALIBRATION-LOADER-001`.
