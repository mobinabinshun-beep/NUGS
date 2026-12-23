> **قانون اجباری مستندسازی و بازاستفاده (برای تمام تغییرات این پروژه)**
>
> 1. تاریخ یا عنوان به‌روزرسانی به‌تنهایی مستند محسوب نمی‌شود. هر درخواست مالک باید به زنجیرهٔ قابل‌بازسازیِ «درخواست دقیق ← رفتار/هندسهٔ موردنظر ← فایل و selector/markup ← کد نهاییِ واقعی ← منطق و پارامترها ← موارد عمداً دست‌نخورده ← commit ← روش و نتیجهٔ آزمون» تبدیل شود.
> 2. کد نهاییِ قابل‌استفادهٔ مجدد (HTML/CSS/JS لازم، keyframeها، مقادیر هندسی، رنگ‌ها، زمان‌بندی، easing، نقطهٔ لنگر/تماس و وابستگی‌ها) باید عیناً در مستند فنی یا فایل نمونهٔ مرجع ثبت شود؛ توضیح کلی یا ارجاع به commit کافی نیست. کد مستند باید با سورس main تطبیق داده شود.
> 3. مراحل از اولین وضعیت واقعی و به ترتیب تغییرات ثبت شوند؛ هر مرحله باید مسئله، تصمیم مالک، تغییر دقیق، دلیل هندسی/حرکتی، کد پیش/پس از تغییر در حد لازم، commit و مرز راستی‌آزمایی را داشته باشد. خطاها و اصلاح مستندات نیز پنهان یا با تاریخ جدید جایگزین نشوند؛ زنجیرهٔ قبلی حفظ و تصحیح شود.
> 4. هر نمونهٔ انیمیشن باید مستقل از نام/صفحهٔ فعلی قابل‌انتقال و اقتباس باشد: ساختار، پارامترهای قابل‌تنظیم، فرمول حرکت، نقطهٔ تماس/محور، محدودیت‌ها و روش تنظیم مجدد مشخص باشند.
> 5. فقط تغییر درخواستی انجام شود. بخش‌های خارج از دامنه دست‌نخورده بمانند و صریحاً فهرست شوند. هیچ تست، انتشار یا تأیید بصری بدون مشاهدهٔ واقعی موفق اعلام نشود.
> 6. پیش از هر اصلاح، سورس main خوانده شود؛ پس از اصلاح، سورس و مستندات از GitHub دوباره خوانده و با هم تطبیق داده شوند. اگر مفهوم هندسی یا رفتاری دوپهلو است، پیش از تغییر کد فقط همان نکتهٔ ضروری از مالک پرسیده شود.

---

# Change Record — NU-SPEC-010 Entry Gate Box Relay

- ID: NUGS-ANIMATION-ENTRY-GATE-001
- Date: 2026-12-23
- Branch: `main`
- Status: SOURCE INTEGRATED / DEPLOYED BROWSER QA PENDING

## Scope

1. Preserve a reusable HTML/CSS Animation Lab in `mobinabinshun-beep/N.U_G_S_Tools`.
2. Remove the NUGS-only Animation Lab test record and stale public-lab references.
3. Integrate the box relay directly into the existing NUGS `index.html` Entry Gate.
4. Keep the technical animation contract in NU-SPEC-010 and update the project index/status.

## Repository changes

### NUGS

- `index.html`: replaced the two generic box placeholders with two reusable box assemblies; no parallel page or runtime added.
- `src/runtime/nu-scene-experience.css`: replaced the legacy NU-SPEC-010 animation overrides with a two-phase CSS relay, three-quarter box faces and attached lid/tabs/tongue. Active animation styling has no ground line, platform, ground shadow, gradient, glow or particles.
- `docs/architecture/NU-SPEC-010-entry-window-and-box-calibration-loader.md`: updated integration and acceptance contract.
- `docs/PROJECT_INDEX.md` and `docs/STATUS.md`: updated navigation and work record.
- Removed `docs/NU-TEST-004-animation-lab.md`.
- The root `animation-lab.html` had already been removed from NUGS/main by commit `9d46395d0423734adf61420d64f291035a1b9900`. Its exact editor source was recovered from NUGS/main commit `a15448fb7ed7839312275200e77d6dafc729309f` and moved into Tools; no old repository or branch was used.

### N.U_G_S_Tools

- Recreated the reusable editor at `tools/animation-lab/index.html` because the documented NUGS source page returned 404 on main.
- Added tool README, root README link and this transfer/preservation record.
- The editor supports HTML/CSS editing, isolated sandbox preview, live refresh, manual refresh and reset. Browser edits are local and do not write to GitHub.

## Commit evidence

- NUGS CSS initial integration: `ebb804b322805dd0a42b50ee1f0141bf9c94340d`
- NUGS CSS final flap articulation: `a8d6b87f781829be9460222a25ee783c917982f6`
- NUGS Entry Gate markup initial: `ebbf391648f43691b344a5e292a65494b67eb80d`
- NUGS Entry Gate rear-flap markup: `a777d70dc258dc6230a89f948c4911366ae2d18b`
- NUGS NU-SPEC-010: `731c7515ce75cd7f2aa8f26dc4f35aebb1cce247`
- NUGS Project Index initial: `c91c97fc99edde6267671c866fbe74210f8fdf8e`
- NUGS Project Index final: `8f4eeefba2fba0f846dab33a21968ca445d381a2`
- NUGS Status initial: `15285068ae87195454109945c26cffb23f86e3c1`
- NUGS Status final: `e7b4b7e6222d3a49107dd96358f4f7ac1d254426`
- NUGS lab-only test deletion: `09c1db51fbf149e7c7497acea12eed7eb656562b`
- Tools editor initial preservation: `a395f608f27b85d7e4a736109488f6ec874f2956`
- Tools editor final geometry/flaps: `8dfe245267ae84369b1e0372f95a938b1fe56a18`
- Tools editor migrated from NUGS main history with current starter: `b7bc6226c0d191c58c8a21b7f86a0da83846a9f3`
- Tools guide: `370d7ce7eb378f87bc583240e9181fb7616a9538`
- Tools Change Record: `13ab4389735f56c7210d5a15cf9978ccde5c9fb6`
- Tools README: `ecaa9598a158facddc181ecd377676528426ca7a`

## Verification evidence

- GitHub Actions `N.U Native Core` run [#51216033973](https://github.com/mobinabinshun-beep/NUGS/actions/runs/51216033973) passed on source commit `a777d70dc258dc6230a89f948c4911366ae2d18b`: JavaScript syntax, celestial XML validation, native core tests and release build.

## Verification boundary

- Source commits were accepted by GitHub.
- The exact files must be read back from main.
- GitHub Actions/Pages deployment and real browser rendering, multiple loop handoffs, mobile, reduced-motion and the strict two-box/zero-ground visual constraints are not yet verified by this record.
- Do not mark the animation accepted or production-ready until those checks are performed.

## Rebuild — NU-SPEC-010 relay choreography (2026-12-23)

- Replaced the earlier phase curve with an alternating parent/child relay aligned to the authoritative choreography. The prior review pass was not accepted because the handoff timing and continuity were inadequate.
- CSS commit: `8ffa8a5aee4684f2aebfe4e322da320133bee9ed`.
- The two reusable boxes alternate roles at a half-cycle offset. Parent opens and exits right/fades; child is staged inside/behind it, rises, arcs left, returns to center and grows. The center/full-size pose is loop-boundary compatible.
- Monochrome cardboard, three-quarter front/side view, attached articulated flaps, stationary camera, and no floor/platform/shadow/glow/gradient/particles remain mandatory.
- Automated native-core CI does not validate CSS animation. Real deployed desktop/mobile browser acceptance remains pending; no acceptance claim is made.

### Carton flap hinge correction

- Corrected the lid/rear flap/side tab/tongue geometry and hinge transforms so the carton panels cover the top opening when closed and articulate as attached flaps when opened.
- CSS commit: `bca09d97c698f280c822ccce0959664bb3e4c2d3`.
- Acceptance remains pending real deployed browser observation.


## Entry lifecycle and no-motion defect correction (2026-12-23)

- Defect found: the production markup had no `Enter World` control or readiness-gated close handler, so the Entry Gate could not be dismissed according to NU-SPEC-010.
- Defect found: three box-specific reduced-motion media blocks explicitly forced `animation:none!important` and static transforms. These blocks were removed; the requested box relay now runs even when the OS reduced-motion preference is enabled. Other application reduced-motion rules remain untouched.
- Added a sole `Enter World` button revealed only after both browser load and `nu:runtime-ready`; clicking fades and removes the gate.
- Commits: HTML `e0fa7246ba729758d7ab8f8580f76b2b81ad4aba`; CSS `024d64f8f220790916d6f13096edb14cf6603d44`.
- Source changes are not visual acceptance. Verify normal/reduced-motion, runtime readiness, button activation, desktop/mobile and five animation cycles in a real deployed browser.


## Iteration 1 — reduced-motion fade correction (2026-12-23)

- **File:** `src/runtime/nu-scene-experience.css`.
- **Selector:** `@media(prefers-reduced-motion:reduce) .nu-box`.
- **Defect:** `opacity:1!important` defeated the relay's opacity keyframes, blocking fade-out of the outgoing box.
- **Change:** removed that single declaration; kept the `nu-box-relay-final` animation declaration and all flap animations intact.
- **Untouched by design:** all keyframe percentages/transforms, box geometry, markup, two-instance count, Entry Gate lifecycle, black-void scene, camera/runtime modules and unrelated reduced-motion policies.
- **Commit:** `0809369428ed1d31163a3d126613e46949e6573f`.
- **Verification:** source read-back, Actions and Pages deployment to be checked; visual acceptance remains pending.


## Deployment check boundary — 2026-12-23

- Source files were read back from `main` after the correction.
- GitHub Actions returned no workflow run associated with the correction commit; no CI pass is claimed for this CSS-only change.
- The GitHub Pages URL could not be retrieved by the available page-inspection endpoint during this pass. Deployment of the latest commit and actual browser appearance are therefore **not verified**.
- Next check: open the public NUGS URL in a real browser, verify the outgoing fade with normal and reduced-motion preferences, then observe at least five complete handoffs on desktop and mobile. Record exact browser/viewport and defects before acceptance.

## Iteration 2 — restore the previously defined loader window (2026-12-23)

- **File:** src/runtime/nu-scene-experience.css.
- **Selectors:** .nu-entry-gate, .nu-entry-window.
- **Defect:** the original framed calibration window was overwritten by a full-viewport transparent container.
- **Recovery:** restored the original responsive 440px window, 220px minimum height, 28px padding, cyan-tinted border, rounded corners, dark translucent blue background, restrained shadow and backdrop blur; restored 20px gate padding.
- **Commit:** 8626ac1d63597dad53dfe7c220631a5e855c643c.
- **Intentionally untouched:** box HTML, box geometry, relay keyframes/timing, reduced-motion animation behavior, calibration/runtime logic, readiness state and Enter World action.
- **Status:** source committed; deployed/browser appearance not yet verified. This is a loader-window restoration only and does not authorize progression to the next entry phase.


## Iteration 3 — defer Enter World until animation approval (2026-12-23)

- **Files:** index.html; src/runtime/nu-scene-experience.css.
- **Defect:** Enter World was part of the active Entry Gate before the owner had accepted the animation stage.
- **Change:** removed the button, readiness reveal/focus handler, click-to-close/remove behavior, button styling and closing-transition styles. The calibration gate remains visible while the two-box animation is under review.
- **Intentionally untouched:** calibration/runtime initialization, loader-window appearance, two-box markup, all box geometry/keyframes/timing and reduced-motion relay rules.
- **Deferred:** restore readiness-gated Enter World only after explicit owner approval; it is not part of the current review phase.
- **Commits:** HTML 7f80997d2ce6aa40b887abbfd1bdc2ac8fcf90f8; CSS eea16b684dbf1385093307952ab7c3b797e992ae.
- **Status:** source committed; deployment/browser rendering not yet verified.


## Iteration 3 — reduce Entry Gate scene to one baseline line (2026-12-23)

- **Changed:** `index.html` — replaced the two box structures with one `.nu-scene-baseline` node inside `.nu-entry-window`.
- **Changed:** `src/runtime/nu-scene-experience.css` — removed the box animation and geometry block; added one centered, solid, 1px horizontal line (max 240px / 72vw).
- **Preserved:** loader window framing, calibration/runtime scripts, Entry Gate lifecycle and later Enter World flow.
- **Removed from active scene:** boxes, flaps, ground plane, platform, ground shadow, glow, particles and decorative elements.
- **Commits:** `1425cf4ccc47709502d79e3a4da74f8fc7b5c8da`, `19639256dba789ed8290033681566ca7ea5e9dc3`.
- **Review:** waiting for owner to specify the next scene construction step; deployment/browser rendering has not yet been confirmed.


## Iteration 3 verification correction

- Source read-back caught that the Entry Gate and Entry Window selector block shared the removed animation section and had also been removed in the first CSS cleanup.
- Restored the existing `.nu-entry-gate` and `.nu-entry-window` presentation rules unchanged in value, while keeping all box-specific CSS removed.
- Correction commit: `6b5f8994ba959f2acf61954d4ca6e5dc2312db84`.
- Verified from `main`: one baseline element; no box markup or box animation CSS; Entry Gate and Entry Window styles present. Public Pages rendering is not verified in this source-only check.

## Iteration 4 — lower the scene baseline (2026-12-23)

- **File:** `src/runtime/nu-scene-experience.css`.
- **Change:** shifted `.nu-scene-baseline` down by 14px using `transform: translateY(14px)`.
- **Preserved:** line width, thickness, color, Entry Gate/window framing, markup, calibration/runtime behavior and all entry lifecycle logic.
- **Commit:** `e208f7726094468fb59dd0e476ce54aebe12d251`.
- **Status:** source committed; public deployment and browser appearance remain unverified.

## Iteration 5 — lower the scene baseline further (2026-12-23)

- **File:** `src/runtime/nu-scene-experience.css`.
- **Change:** increased `.nu-scene-baseline` vertical offset from 14px to 26px (an additional 12px downward).
- **Preserved:** line dimensions/color, Entry Gate framing, markup and calibration/runtime behavior.
- **Commit:** `d6b4887a3b286cc12224b3e113a661e45b68b18f`.
- **Status:** source committed; live deployment/browser appearance not verified.

## Iteration 6 — moving noise point on the baseline (2026-12-23)

- **File:** `src/runtime/nu-scene-experience.css`.
- **Change:** added a 5px high-contrast point directly centered on the 1px baseline; it travels continuously from left to right and varies subtly in opacity/size to create a restrained signal-noise effect.
- **Preserved:** baseline position (+26px), line dimensions/color, Entry Gate framing, markup and calibration/runtime behavior.
- **CSS commit:** `181505b63171b985447e3915dc04f5cd30db8ceb`.
- **Status:** source committed; public deployment and actual browser appearance remain unverified.

## Iteration 7 — reverse signal, elevated circle and trail (2026-12-23)

- **File:** `src/runtime/nu-scene-experience.css`.
- **Change:** reversed the moving point to travel right-to-left; changed it to a 7px circular marker positioned 8px above the baseline and added a short fading trail behind it.
- **Preserved:** baseline position, dimensions/color, Entry Gate framing, markup and calibration/runtime behavior.
- **CSS commit:** `2a66511d565897d88871a86d8751e61a27931449`.
- **Status:** source committed; public deployment and actual browser appearance remain unverified.


## Iteration — remove baseline trail and enlarge indicator ring (2026-12-23)

- **File:** `src/runtime/nu-scene-experience.css`.
- **Selectors/keyframes:** `.nu-scene-baseline::before`, `.nu-scene-baseline::after`, `@keyframes nu-baseline-noise`, `@keyframes nu-baseline-trail`.
- **Change:** disabled the fading trail; changed the moving filled dot into a 13px outlined ring with 2px stroke, transparent center, constant opacity and no glow; retained the ring's existing 2.4s leftward travel.
- **Untouched:** horizontal baseline, loader window, calibration/runtime, box animation and all unrelated styles.
- **Commit:** CSS commit recorded in GitHub history; deployment and rendered appearance remain pending owner review.


## Owner iteration — increase calibration ring 10× (2026-12-23)

- **File:** `src/runtime/nu-scene-experience.css`.
- **Change:** increased `.nu-scene-baseline::after` ring diameter from 13px to 130px (10×). Kept the 2px outline, transparent fill, 8px vertical offset, constant opacity, leftward travel and 2.4s duration.
- **Preserved:** disabled fading trail, baseline geometry, loader window, calibration/runtime behavior and unrelated styles.
- **Verification:** source read-back required; deployed rendering and desktop/mobile appearance remain unverified.


## Owner iteration — position ring above line (2026-12-23)

- **File:** `src/runtime/nu-scene-experience.css`.
- **Change:** changed ring vertical position from `top: calc(50% - 8px)` to `top: calc(50% - 65px)`. With a 130px diameter, its lower edge now aligns with the baseline center, keeping the ring above the line throughout its leftward travel.
- **Preserved:** ring size/stroke/fill, constant opacity, 2.4s travel, removed fading trail, baseline, loader window and calibration/runtime behavior.
- **Verification:** source read-back required; deployed browser rendering remains unverified.


## Iteration 3 — diameter added to the moving circular ring (2026-12-23)

- **Request:** draw a diameter across the existing circular ring.
- **File/selector:** `src/runtime/nu-scene-experience.css`, `.nu-scene-baseline::after`.
- **Change:** replaced the ring's transparent fill with a centered 2px horizontal line using a CSS linear gradient. The circle outline and its existing motion are unchanged.
- **Intentionally untouched:** ring diameter (130px), border thickness, position, 2.4s animation, baseline, box animation, loader window, calibration/runtime and Entry Gate behavior.
- **Verification:** source change committed; visual rendering on the deployed site remains to be checked.


## Owner iteration — neon rolling-ring diameter (2026-12-23)

- **Request:** make the circle's diameter visibly neon turquoise and rotate it together with the circle as the ring rolls along the baseline.
- **File/selector:** `src/runtime/nu-scene-experience.css`, `.nu-scene-baseline::after` and `@keyframes nu-baseline-ring`.
- **Change:** changed the ring outline and horizontal diameter to bright neon turquoise (`#25f5e4`), added restrained cyan neon drop-shadows, and animated the diameter's rotation from `0deg` to `-211.6deg` during the existing 2.4s right-to-left travel. The angle corresponds to the 240px travel over a 65px radius (rolling motion).
- **Preserved:** 130px ring diameter, 2px outline/diameter, ring's position above the baseline, baseline dimensions/position, 2.4s loop duration, loader window, calibration/runtime and Entry Gate behavior.
- **CSS commit:** `98131d9ed2dd3179b7ac4912252b06bc9ed55ba0`.
- **Verification boundary:** source read-back is required; public Pages deployment and actual browser appearance are not yet verified.


## Reusable animation record — baseline ring and rolling diameter (source snapshot)

### Active structure and coordinate system

- **Live markup:** index.html contains exactly one `<div class="nu-scene-baseline" aria-hidden="true"></div>` inside the existing `.nu-entry-window`. There is no separate animation page or extra runtime.
- **Baseline:** `.nu-scene-baseline` is a centered, responsive line with `width:min(240px,72vw)`, `height:1px`, `transform:translateY(26px)`. Its center is the local horizontal reference axis; the line's midpoint is `x=50%`.
- **Ring:** `.nu-scene-baseline::after` is a 130px circle, 2px outline, positioned with its lower tangent at the baseline's vertical center (`top:calc(50% - 65px)`). It travels from `left:100%` to `left:0` over 2.4s, linear and infinitely.
- **Neon diameter:** the 2px horizontal diameter is drawn with a linear gradient; outline and diameter use `#25f5e4`, with cyan drop-shadows. Its rotation is animated with the ring.

### Current reusable CSS snapshot (must match source)

```css
.nu-scene-baseline{width:min(240px,72vw);height:1px;background:#aeb8bf;opacity:1;transform:translateY(26px);position:relative}
.nu-scene-baseline::before{display:none!important}
.nu-scene-baseline::after{content:"";position:absolute;top:calc(50% - 65px);left:100%;width:130px;height:130px;box-sizing:border-box;border:2px solid #25f5e4;border-radius:50%;background:linear-gradient(0deg,transparent calc(50% - 1px),#25f5e4 50%,transparent calc(50% + 1px));filter:drop-shadow(0 0 3px #25f5e4) drop-shadow(0 0 9px #00d9ff);transform:translate(-50%,-50%) rotate(0deg);animation:nu-baseline-ring 2.4s linear infinite}
@keyframes nu-baseline-ring{0%{left:100%;opacity:1;scale:1;transform:translate(-50%,-50%) rotate(0deg)}100%{left:0;opacity:1;scale:1;transform:translate(-50%,-50%) rotate(-211.6deg)}}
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


## Documentation standard enforcement and reusable animation reconstruction

- **Owner requirement:** project documentation must preserve the actual reusable code and the complete reasoning/change sequence, not merely dates or update titles. This requirement is now mandatory at the beginning of this Change Record, NU-SPEC-010 and NU-TEST-005.
- **Files updated:** `docs/architecture/NU-SPEC-010-entry-window-and-box-calibration-loader.md`, `docs/NU-TEST-005-entry-window-and-box-loader.md`, this Change Record.
- **Technical record:** NU-SPEC-010 now contains the exact current baseline/ring/diameter CSS snapshot, live markup shape, dimensions, colors, travel duration, rolling-angle calculation, parameter table, known geometric limits and chronological reconstruction. NU-TEST-005 now has reusable desktop/mobile visual checks and explicit pending acceptance criteria.
- **Reconstructed sequence:** restore framed Entry Window → defer Enter World during owner review → replace box scene with one baseline → lower baseline (+14px then +26px) → experiment with marker/trail → remove trail and use outlined ring → enlarge ring to 130px → align its lower tangent with the baseline → add centered diameter → change diameter/outline to neon turquoise and rotate it with ring travel.
- **Reusable source reference:** `src/runtime/nu-scene-experience.css`; current CSS commit `98131d9ed2dd3179b7ac4912252b06bc9ed55ba0`. Exact current CSS is copied into NU-SPEC-010 and must be kept synchronized with source.
- **Preserved:** index markup, existing Entry Window, calibration/runtime scripts, Entry Gate lifecycle and all unrelated styles. No new page, runtime, repository or branch was created.
- **Verification:** all three documentation files were written to `main`. Source/documentation read-back comparison is the next required check. No deployed visual test is claimed.

### Pending owner-defined contact geometry — do not guess

- The owner identified the desired contact location as the midpoint of the lower baseline (`x=50%`).
- The current ring's lower tangent touches the baseline while the ring translates; the current full diameter rotates through the ring center. This does **not** yet create a finite angled diameter-end joint or a clipped/angled termination at the baseline midpoint.
- Before changing geometry, establish whether the midpoint is a **fixed pivot/contact** for rotation in place, or a **crossing point** that the translating rolling ring passes through. The endpoint/cut angle and contact behavior must then be encoded as reusable parameters and documented with exact source code.


## Owner geometry iteration — diameter midpoint pass-through contact

- **Owner decision:** the diameter endpoint reaches the baseline midpoint only as the moving ring passes through the center; no fixed pivot is intended.
- **File/selector:** `src/runtime/nu-scene-experience.css`, `@keyframes nu-baseline-ring`.
- **Change:** phase-aligned the diameter rotation while retaining the same total `-211.6deg` rolling turn: `15.8deg` at 0%, `-90deg` at 50%, `-195.8deg` at 100%. The 50% pose places the diameter vertically so its lower circumference endpoint touches the baseline midpoint as the ring center crosses `left:50%`.
- **Geometry model:** point contact at one instant; no fixed hinge, no persistent connector and no additional scene element. The chord remains clipped naturally by the circular boundary.
- **Preserved:** 130px ring, 2px outline/chord, neon turquoise/glow, baseline, 2.4s linear travel, loader window, calibration/runtime, markup and Entry Gate behavior.
- **CSS commit:** `c480fe5fd6b1a59df8a1f900e53af1c9e6615d71`.
- **Verification:** source change committed; real-browser/Pages appearance not yet verified.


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


## Owner correction — two squares on the moving ring diameter (2026-12-23)

- **Request:** two squares on opposite sides of the diameter of the moving ring; neither may cross the baseline.
- **Markup:** two spans added inside the existing `.nu-scene-baseline` in `index.html`.
- **CSS:** `.nu-ring-square`, `.nu-ring-square-a`, `.nu-ring-square-b`, and `@keyframes nu-ring-square-travel` added to `src/runtime/nu-scene-experience.css`.
- **Placement:** offsets −11.375px and +11.375px along the rotating local diameter; 8×8px each.
- **Motion:** 2.4s linear, same horizontal travel and angle phases as the ring: 61.11° → −90° → −241.11°.
- **Clearance calculation:** ring radius 45.5px; square half-size 4px; offset 11.375px. Worst downward extent = 15.375px from ring center, so minimum baseline clearance = 45.5 − 15.375 = 30.125px.
- **Intentionally untouched:** ring geometry and animation, baseline geometry, loader window, calibration/runtime, readiness and entry behavior.
- **Commits:** HTML `b7a3ba473a6b719d157878c89f4852fc6104cda0`; CSS `717c206824a0d375675eadf65e91788425b89d6d`.
- **Status:** source changes committed; deployment and rendered appearance not yet verified.


## Iteration — replace ring markers with production carton relay (2026-12-23)

- **Files:** `index.html`; `src/runtime/nu-scene-experience.css`; this specification; `docs/NU-TEST-005-entry-window-and-box-loader.md`.
- **Owner request:** implement the two-box carton motion directly in the real Entry Gate; no separate preview page; remove ground line/plane/platform/shadow; retain only two boxes; preserve unlisted systems.
- **Markup delta:** replaced the two `.nu-ring-square` spans with two `.nu-carton` nodes, each containing front, side, top, lid, rear flap, side flap and front tongue.
- **CSS delta:** removed `.nu-scene-baseline::after`, `.nu-ring-square*`, `nu-baseline-ring` and `nu-ring-square-travel`; added carton faces, articulated flap keyframes and `nu-carton-relay` (12s, second box phase -6s).
- **Protected:** outer gate/window framing; all runtime/calibration scripts, readiness and entry lifecycle; all CSS preceding the former baseline section.
- **Not claimed:** visual acceptance or successful Pages deployment until the deployed page is opened in a real browser.


## Commit and verification ledger — 2026-12-23

- Production Entry Gate HTML: `af45fbbc634930d2dcf5574c56ae773e4154c010`.
- Production loader CSS: `006c6309bdb15a824c0305548af29f510751703a`.
- Architecture specification with exact HTML/CSS and protected-scope contract: `edf1046d61974b919794c7ace33eaa9bd73dd544`.
- Test record: `4733d8b7fbae11dced4346fe323f71047a78cda1`.
- This Change Record update: `a501bddb81134c405cd192044aeddd1047279d6e`.
- Animation Lab canonical entry repair in Tools: `2e679435c3f17132c1a0fca5d899c055ffc42b05`.
- NUGS isolated preview retirement record: `b40a55a451d1ba0960f8618630a30bee1336de58`; page deletion: `33174a106f1208e8739436ba06b7db588b4595f1`.
- Source read-back: two carton nodes confirmed; old ring/square CSS absent; retired preview file absent.
- Workflow result: HTML commit's N.U Native Core workflow succeeded; no workflow run associated with CSS commit.
- Public Pages deployment/browser appearance remains **NOT VERIFIED**.



## Owner correction — two squares on opposite sides of the moving ring diameter (2026-12-23)

- Replaced the active carton markup in the existing Entry Gate with one moving ring containing exactly two square markers.
- The squares sit on opposite sides of the ring center along its diameter (±11.375px), not on the circumference.
- The ring, diameter and both squares share one parent transform and one 2.4s linear travel animation. The loop is continuous right-to-left.
- Minimum square-to-baseline clearance is 30.125px; no square can cross the baseline.
- Retained the existing Entry Gate wrapper/window, runtime scripts and calibration/entry lifecycle. No parallel page or runtime was added.
- The baseline remains as the motion reference; no ground plane, platform or ground shadow was added.
- HTML commit: `41294b2990dc4f377e7e650a550902d2cd067763`.
- CSS commit: `651ec7074487da2d5b452141e79451d38655f0c1`.
- Read-back: one `.nu-moving-ring`, two `.nu-ring-square` spans, zero `.nu-carton` nodes; carton CSS/keyframes absent.
- Pages build/deployment workflow was triggered by the CSS commit; verify its final status and public page before claiming deployment or visual success.


## Owner correction — restore established moving line and circle (2026-12-23)

- The previous update unnecessarily changed the established pseudo-element circle/chord into a new `.nu-moving-ring` wrapper and nested the markers inside it. This altered the existing composition and was not required by the request.
- Restored the original `.nu-scene-baseline` line, `.nu-scene-baseline::after` moving circle/chord and synchronized square-marker keyframes. Two square spans are again direct children of the baseline, placed at ±11.375px along the ring diameter.
- No Entry Gate wrapper, runtime script, calibration or lifecycle code was changed.
- CSS restoration: `73f6b2addea55dfc3f55570c1c608855bc3ef29e`.
- HTML restoration: `93d7ee2d348954b3f2c4b1d805514c60ec49d49c`.
- Public Pages deployment and visual rendering are not yet verified.


## Owner correction — square markers moved to ring perimeter (2026-12-23)

- **Request:** place both squares at the intersections of the moving diameter and ring circumference.
- **Files:** `src/runtime/nu-scene-experience.css`; no HTML or runtime changes.
- **Exact delta:** `.nu-ring-square-a` offset changed from `-11.375px` to `-45.5px`; `.nu-ring-square-b` changed from `11.375px` to `45.5px`. The ring radius is 45.5px, so each square center now coincides with a diameter/circumference intersection.
- **Preserved:** horizontal baseline, pseudo-element circle and diameter/chord, 91px ring, 2px outline/chord, cyan glow, 2.4s linear leftward travel, angle phases, Entry Gate frame and runtime/calibration lifecycle.
- **CSS commit:** `fd40be92bc7fc95b0d31c2612f8099c9a6b9c5db`.
- **Verification boundary:** source change recorded; Pages deployment and browser appearance remain NOT VERIFIED. The lower marker's overlap with the baseline at the tangent/contact pose requires visual owner review.


## Owner correction — align square outer edges to ring intersections without crossing baseline (2026-12-23)

- **Reason:** centering an 8×8px square exactly on the ring circumference would extend its lower edge 4px below the baseline at the tangent/contact pose. That conflicts with the earlier no-crossing requirement.
- **Geometry:** ring radius 45.5px; square half-size 4px; square centers inset 4px, so offsets are ±41.5px. The outward square edges reach the two exact diameter/circumference intersections at ±45.5px.
- **Behavior:** at the lower tangent pose, the lower square edge touches but does not cross the baseline.
- **Exact change:** only `.nu-ring-square-a/b` custom-property offsets in `src/runtime/nu-scene-experience.css`; no HTML, runtime, calibration or loader lifecycle changes.
- **CSS commit:** `b7ca106216b94999d3770bc659ae0fee837165d7`.
- **Status:** source recorded; Pages deployment and browser visual acceptance remain NOT VERIFIED.


## Change Record — NUGS-ANIM-GRAVITY-001 (2026-12-23)

- **Request:** keep both walking-step squares oriented toward the fixed baseline/gravity while their positions continue moving with the rotating ring and diameter; represent a heavier lower side and lighter upper side.
- **Changed:** `src/runtime/nu-scene-experience.css`, selectors `.nu-ring-square` and `@keyframes nu-ring-square-travel`.
- **Mechanism:** inverse-angle counter-rotation (`-61.11deg`, `+90deg`, `+241.11deg`) cancels the parent path rotation for marker orientation while preserving the rotated diameter offset for position. A lighter upper face and darker lower band/border visually encode the weighted foot.
- **Commit:** `f03e3f85e4b6724c37c60774f83bf5ed70781cf1`.
- **Preserved:** fixed baseline, animated ring/circle, rotating diameter, cyan glow, exactly two markers, 8×8px size, ±41.5px center offsets, ±45.5px outward reach, 2.4s cycle, Entry Gate markup and runtime.
- **Not claimed:** physical rigid-body simulation, browser visual acceptance, or successful Pages deployment. These remain unverified until inspected.
- **Cross-repository record:** [NU-REPO-LINK-001](https://github.com/mobinabinshun-beep/Documentation/blob/main/01-REGISTERS/REPOSITORY-DOCUMENTATION-ARCHIVE-LIBRARY-LINK-REGISTER-001-fa.md); archive mirror at [N.U-Game-Studio-Archive](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/blob/main/04-OPERATIONAL-EVIDENCE/REPOSITORY-LINK-REGISTER-001-fa.md).




## Change Record — NUGS-ANIM-GRAVITY-002 (2026-12-23)

- **Request:** enlarge both square step markers fivefold without changing their ring contact/anchor positions or allowing them to cross the fixed baseline.
- **Changed:** `src/runtime/nu-scene-experience.css`, only `.nu-ring-square` dimensions and the two `--diameter-offset` values.
- **Size:** 8×8px → 40×40px.
- **Anchor-preserving geometry:** ring radius/outward anchor remains 45.5px. With a 20px half-size, centers are inset to ±25.5px (45.5 − 20 = 25.5px). Thus the outer edge stays on the same ±45.5px contact point; the marker center moves inward as the necessary geometric consequence of enlarging the square.
- **No-crossing bound:** with upright counter-rotation, the maximum vertical projection of the square center is 25.5px and its half-height is 20px; total extent is at most 45.5px, matching the baseline tangent distance.
- **Preserved:** exactly two markers, inverse-angle counter-rotation, weighted lower edge, fixed 1px baseline, 91px ring, 2px cyan outline/chord, glow, 2.4s cycle, HTML, Entry Gate frame and runtime/calibration lifecycle.
- **CSS commit:** `9ec5a4ac87eb9a0d6527afdacfd5fd9018f6db91`.
- **Verification boundary:** source implementation only; deployed browser appearance and Pages publication are not claimed until verified.


## Change Record — NUGS-ANIM-GRAVITY-003 (2026-12-23)

- **Request:** first preserve the current 40px two-marker source as a recovery point; then make the squares monochrome and remove the ring without changing movement.
- **Preserved before edit:** [NUGS-ANIM-BASELINE-001](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/blob/main/03-PROJECT-ARCHIVES/NUGS/2026/NUGS-ANIMATION-STEP-BASELINE-20261223-9ec5a4ac/CHECKPOINT-MANIFEST-fa.md). Exact pre-change CSS snapshot captured from commit `9ec5a4ac87eb9a0d6527afdacfd5fd9018f6db91`; snapshot file and manifest stored in Archive.
- **Changed:** `src/runtime/nu-scene-experience.css`. Removed circular border/radius from `.nu-scene-baseline::after`; retained the diameter line, drawing box, glow, positions, rotations and duration. Renamed keyframe `nu-baseline-ring` to `nu-baseline-diameter-travel` without changing any keyframe values.
- **Markers:** changed only appearance to solid `#25f5e4`; 40×40px dimensions, offsets ±25.5px, positions, counter-rotation and 2.4s cycle retained.
- **Intentionally untouched:** baseline, HTML structure, Entry Gate frame, runtime, readiness logic, square keyframes, geometric anchors and all unrelated styles.
- **Neutral protocol:** [NU-ANIM-MOTION-NEUTRAL-001](https://github.com/mobinabinshun-beep/Danesh-NU-Library-Repository-NUGS/blob/main/domains/neutral-animation-motion-protocol-fa.md); project specification: [v1.4.0](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-ANIMATION-LOADER-MOTION-SPEC-001-fa.md).
- **CSS commit:** `78762dcd991a1f5304fcf97b74b0d7438f8ff69d`.
- **Verification boundary:** source code is updated; real-browser appearance and Pages deployment are not yet verified.


## Elastic trailing-step motion — NUGS-ANIM-SPRING-001 (2026-12-23)

- **Coordinate contract:** horizontal travel is right-to-left. At every phase, the screen-left marker is the leading marker and lands first on the fixed baseline; the screen-right marker is trailing. The classes/offsets identify opposite sides of the rotating diameter, not permanent foot identities. As the diameter rotates, left/right roles exchange automatically. This is derived from the declared right-to-left direction and fixed baseline; do not ask the owner to restate it.
- **Spring model:** the diameter/chord is the elastic connector. As the leading left marker advances, the right marker lags; the connector stretches, then recoils while the trailing marker catches up. The sequence repeats on the shared 2.4s cycle.
- **CSS implementation:** `src/runtime/nu-scene-experience.css`; only the connector scale animation and marker B's phase/position keyframes were added. Marker A keeps the existing travel keyframes. The connector stretches to 1.24× at 50%, then recoils to 1.06× at 72%; marker B trails at 64% at mid-cycle and catches to 57% at 72%, before both meet the shared end point.
- **Preserved:** exactly two 40×40px solid-color squares, ±25.5px diameter offsets, inverse-angle upright orientation, fixed horizontal baseline, no ring circumference, no added platform/shadow/particles/gradient, existing Entry Gate markup and runtime. No JavaScript or parallel page added.
- **Interpretation boundary:** this is a stylized kinematic spring (phase lag + connector extension/recoil), not a physical mass/spring simulation. Tune only spring amplitude, lag and recoil timing in this block; leave the baseline geometry, colors, marker dimensions, camera, lifecycle and unrelated systems untouched.
- **Verification:** source change recorded. Real-browser motion, no-crossing, continuous loop and GitHub Pages deployment are NOT VERIFIED yet.


## Current work record — alternating square leap / dive handoff (2026-12-23)

- Work ID: `NUGS-ANIM-ALTERNATING-DIVE-002`; supersedes the spring-connector choreography `NUGS-ANIM-SPRING-001` for the active loader.
- Owner sequence: A initiates and lands first; B waits, leaps/dive-passes behind A, becomes fully occluded at overlap and lands; A then follows B; B follows A. Repeat continuously.
- Removed the visible diameter/connector completely with `.nu-scene-baseline::after{display:none!important;content:none!important}`. The thin fixed baseline remains as the landing reference.
- Exactly two existing 40×40px solid cyan squares remain. No ring, connector, third object, new markup, JavaScript or alternate page.
- A and B use separate CSS keyframes with explicit overlap, stacking order, scale/opacity occlusion, jump apex (top offset 94px) and landing position (left 50%; bottom edge aligned to baseline). Choreography cycle: 4.8s; A leads the first handoff and roles alternate.
- Source: `src/runtime/nu-scene-experience.css`; commit: `c25f410c0816cd0f884422011462f3bc5048fa5b`.
- Preserved: Entry Gate markup/lifecycle, window dimensions and style, baseline geometry, square color/size, runtime, camera and unrelated systems.
- Verification: source integrated. GitHub Pages deployment and real-browser desktop/mobile review are pending; do not mark visual acceptance until the squares are observed through multiple complete A→B→A handoffs.


## NUGS-ANIM-STEP-BY-STEP-003 — full-route step-by-step gait (2026-12-23)

- Corrects and supersedes the stationary/midpoint-reset choreography in `NUGS-ANIM-ALTERNATING-DIVE-002`. The requirement changes gait only; it must never truncate the existing A→B→C route.
- Route anchors on the existing baseline: A = right end (`left:100%`), B = midpoint (`left:50%`), C = left end (`left:0%`).
- Square A traverses A→B→C→A in a continuous 3.6s cycle. Square B follows the identical route one landing later (`animation-delay:1.2s`). Both continue moving; B is never parked at the midpoint after A lands.
- Every leg is a leap: landing at the anchor aligns the square's lower edge with the existing baseline; the arc reaches `top:calc(50% - 94px)` at its apex and returns to `top:calc(50% - 40px)` at landing.
- The C→A return is also animated, not an instantaneous reset. This preserves the cyclic route and avoids a visible teleport.
- Diameter remains removed; baseline, two existing 40×40px solid monochrome squares, Entry Gate markup/lifecycle, and all unrelated systems are preserved. No new objects, JS, or parallel page.
- Source: `src/runtime/nu-scene-experience.css`; commit: `f4660cf8a5492b22c007600e96ed3429bab8f20d`.
- Verification boundary: source update recorded; deployed browser motion and continuous loop still require real visual acceptance.


## NUGS-ANIM-STEP-BY-STEP-004 — strictly right-to-left relay (2026-12-23)

- Corrects the route-direction error in revision 1.7.0. There is NO visible left-to-right travel and no return from C to point A.
- To avoid ambiguity: **points** are point A (right entrance), point B (baseline midpoint), point C (left exit). **Squares** are square A (leader) and square B (follower).
- Sequence: square A travels point A→B and lands; square B then travels point A→B and lands; square A travels point B→C and lands; square B travels point B→C and lands.
- After both have completed the route, square A jumps out beyond the left edge and fades; square B follows out beyond the left edge and fades. Both reappear at the right entrance while hidden/offscreen and begin the next right-to-left cycle. The only wrap is invisible offscreen repositioning, never a visible reverse movement.
- Every visible horizontal movement has decreasing X (right→left). A leap has an apex at `top:calc(50% - 94px)`; landing aligns the 40px square bottom to the fixed baseline at `top:calc(50% - 40px)`.
- CSS cycle 7.2s; the two existing squares, fixed baseline, size/color, Entry Gate markup/lifecycle and unrelated systems remain. Diameter stays removed.
- Source: `src/runtime/nu-scene-experience.css`; commit: `88aacbaa26f9c29a594a46f9b3dcafbf1d1584c2`.
- Real-browser and deployed-page verification remain pending.


## Terminology correction — NUGS-ANIM-STEP-STOP-004 (2026-12-23)

- Corrected the behavior name from “Step by Step” to **“Step–Stop / قدم–مکث”**.
- Step = قدم/پرش between route anchors. Stop = مکث after landing. Landing/contact and pause/hold are separate events.
- The legacy stable ID `NUGS-ANIM-STEP-BY-STEP-004` and the existing handoff path `docs/HANDOFF-STEP-BY-STEP-004-fa.md` are retained so existing references do not break. New semantic alias: `NUGS-ANIM-STEP-STOP-004`.
- Only the CSS comment and handoff/documentation terminology changed; no keyframe, coordinate, timing, route, HTML or runtime behavior was changed.
- CSS comment-only commit: `4067129021776ee85c0de989a049767777a80e5a`.
- Deployment status: UNVERIFIED (no push workflow run returned for source commit; deployed URL inaccessible through current browser fetch).
- Real browser animation test: NOT RUN; visual acceptance remains pending.


## NUGS-ANIM-STEP-STOP-005 — single-square repeat acceptance
- [ ] Square B remains fixed at midpoint B.
- [ ] Only square A leaps from B to C and lands.
- [ ] A distinct hold follows the landing at C.
- [ ] A resets to B only while fully invisible; no visible reverse travel.
- [ ] Exactly two existing square nodes; no added connector, platform or scene.
- [ ] Verify five cycles on desktop and mobile in a real browser; confirm deployed Pages output.
- Status: source change recorded; real-browser and live deployment acceptance NOT VERIFIED.


## NUGS-ANIM-STEP-STOP-006 — role swap
- Swapped only the active/parked square roles: B moves B→C; A stays at B.
- Reuses the existing leap keyframes and preserves timing, path, HTML and runtime.
- Visual/browser and deployment acceptance remain open.


## NUGS-ANIM-STEP-STOP-007 — horizontal focus on square B
- Added a synchronized horizontal camera/frame pan on `.nu-entry-window` to follow active square B from B toward C.
- Square B remains near the horizontal center during visible travel; the parked square A shifts with the scene frame.
- Reuses the existing 3.6s animation phase points; square trajectory, jump height, landing/hold, hidden reset, markup and runtime remain unchanged.
- Real-browser and deployed-page verification remain pending.


## NUGS-ANIM-STEP-STOP-008 — fixed-frame stage tracking
- Replaced whole-window translation from STEP-STOP-007; the background frame is now stationary.
- Increased baseline width and animated the baseline/stage translation beneath square B to maintain the tracking composition without exposing the baseline end.
- Re-authored B's tracked keyframes: B→C leap, landing/hold at C, fade/hidden reset to B, repeat. 3.6s cycle and apex height retained.
- Desktop/mobile real-browser visual checks remain pending.


## NUGS-ANIM-STEP-STOP-009 — single landing at C and terminal hold
- Removed square B's repeated second leap and invisible reset.
- Square B performs one B→C leap, lands at C, and remains there indefinitely; no subsequent jump cycle.
- Stage tracking completes with the landing and holds its final translated position; the background frame remains fixed.
- Preserves the 3.6s travel duration and 94px apex. Real-browser visual acceptance and Pages deployment remain unverified.


## NUGS-ANIM-STEP-STOP-010 — repeat after the C stop
- Supersedes the permanent terminal hold in 009: after the visible hold at C, the sequence starts again from B.
- Exactly one B→C leap per pass; no second leap within a pass.
- Square B lands and visibly holds at C, then resets to B only while fully transparent and begins the next pass.
- Stage tracking follows the pass and resets with the hidden reposition; background frame remains fixed.
- 3.6s cycle and 94px apex retained. Real-browser and deployed Pages acceptance remain unverified.


## NUGS-ANIM-STEP-STOP-011 — A fade and B tracked anchor handoff
- **Observed request:** A must disappear fully at C; B then leaps from B to C; on landing, C becomes the next cycle's B.
- **Implementation:** A traverses B→C and fades fully. B follows B→C, visibly holds at C, then is hidden while the tracking stage rebases to the next B origin.
- **Reusable library pattern:** `NU-ANIM-TRACK-HANDOFF-001` in Danesh NU Library.
- **Protected:** Entry Gate markup/lifecycle, fixed background frame, two-square count, 3.6s cycle and 94px apex.
- **Verification:** GitHub source/docs read-back required; real-browser visual acceptance and Pages deployment remain unverified.


## NUGS-ANIM-STEP-STOP-012 — stationary A / B arc / restart on landing
- **Supersedes:** incorrect sequence recorded in 011.
- **Correct behavior:** A remains fixed at C and fades in place. B moves from B to C on one jump arc. A is fully invisible when B reaches the arc apex. B lands at C and the cycle restarts immediately at that landing boundary.
- **No extra behavior:** A does not travel; there is no separate hidden return or terminal hold.
- **Tracking baseline:** fixed, preserving A's screen position.
- **Verification:** GitHub read-back required; real-browser visual acceptance and Pages deployment remain unverified.


## NUGS-ANIM-TRACK-008-R1 — restore first-stage tracking
- **Correction:** Later CSS overrides 009–012 were removed from the active stylesheet.
- **Active behavior:** Restore stage tracking from step 008; fixed entry frame; moving baseline under square B.
- **Visibility:** Leading square B remains visible throughout the arc and at landing/hold; no fade-out.
- **Loop:** Tracking remains active for the full 3.6s cycle and restarts at the cycle boundary.
- **Verification:** Source/docs read-back required; real-browser visual acceptance and Pages deployment remain unverified.


---

## Documentation alignment — NUGS-ANIM-TRACK-008-R1 (2026-12-23)

- **Purpose:** align the continuation handoff, status and test record with the actual active CSS on main; no animation code or markup changed in this documentation-only pass.
- **Authoritative source:** src/runtime/nu-scene-experience.css, blob e004f41d70c2a3243204922e6ea5674ac8296d70, commit 86ddd4227c5bc64de1a54ea9e72e7b6fc049955d.
- **Actual active selectors:** .nu-entry-window fixed; .nu-scene-baseline tracks horizontally; .nu-ring-square-b follows nu-square-b-tracked-b-to-c; .nu-ring-square-a remains parked.
- **Actual parameters:** 3.6s infinite cycle; cubic-bezier(.22,.72,.24,1); stage translate 0/12.5%/25%; B left 50%/37.5%/25%/50%; apex calc(50% - 94px); landing calc(50% - 40px); B opacity remains 1 at every keyframe.
- **Documentation changed:** HANDOFF-STEP-BY-STEP-004-fa.md adds an explicit current-authority section and exact active CSS; STATUS.md records source/deployment boundary; NU-TEST-005-entry-window-and-box-loader.md adds the current Tracking acceptance checklist; this Change Record records the complete source-to-test chain.
- **Intentionally untouched:** CSS, HTML, Entry Gate lifecycle, runtime, geometry, square count/size/color, unrelated docs and historical entries.
- **Deployment:** GitHub Pages workflow run 51309208439 on source commit 86ddd4227c5bc64de1a54ea9e72e7b6fc049955d completed successfully; build, deploy and report jobs all passed.
- **Verification boundary:** live page retrieval failed in the available browser interface; no real-browser visual test was run. Browser acceptance remains open; no visual success is claimed.


## Entry Gate source comment alignment — NUGS-ANIM-TRACK-008-R1

- **Changed:** index.html, one HTML comment only; replaced the stale description of a box relay with the active two-square horizontal Tracking description.
- **Preserved:** both existing square spans, parent markup, stylesheet link, Entry Gate lifecycle, scripts, runtime and all rendered behavior.
- **Reason:** keep source comments aligned with the actual active CSS and prevent the superseded box-relay label from misleading future edits.
- **Verification:** source read-back follows this commit; Pages workflow status and live browser visual acceptance are checked separately.

## NUGS-ANIM-ZONE-TRACK-009 — central display zone / fixed B tracking
- **درخواست:** امتداد خط بستر در قاب؛ زون نمایشی با B در مرکز؛ محوشدن تدریجی مربع/خط نزدیک حاشیه؛ کنترل نمایش بر مبنای Tracking و شروع مجدد در فرود.
- **تغییر:** فقط انتهای src/runtime/nu-scene-experience.css؛ بلوک authoritative جدید با شناسه NUGS-ANIM-ZONE-TRACK-009.
- **هندسه:** بستر 720px؛ انتقال 0→8.3333%→16.6667%؛ مختصات محلی B از 50%→41.6667%→33.3333% و بازتنظیم در انتهای چرخه. حاصل جمع انتقال بستر و مختصات محلی B، مرکز صفحه را حفظ می‌کند.
- **زون:** لایهٔ گرادیانی ثابت درون قاب، حاشیه‌ها را تدریجی تیره می‌کند؛ B در مرکز از veil اثر نمی‌گیرد. A و بخش‌های بستر با نزدیک‌شدن به مرز زون از دید خارج می‌شوند.
- **محدوده:** دو span موجود، markup، runtime و Entry Gate lifecycle حفظ شدند. محتوای مستقل برای نقاط A/C در HTML فعلی وجود ندارد و ساخته نشد.
- **Commit:** 3368e7baf688908167eef95d0935fe518e17adb0.
- **Verification:** read-back سورس لازم است؛ deploy Pages و آزمون بصری واقعی هنوز تأیید نشده‌اند.

## NUGS-ANIM-ZONE-TRACK-009-R1 — restart on landing
- **تصحیح رفتاری:** مکث قبلی بین 48% و 99% حذف شد؛ فرود B در 100% مرز آغاز نمایش بعدی است.
- **حفظ مرکز B:** مسیر بستر 0→8.3333%→16.6667% و موقعیت محلی B از 50%→41.6667%→33.3333% تنظیم شد؛ جابه‌جایی صفحه‌ای B در مرکز جبران می‌شود.
- **حاشیه:** گرادیان ثابت تقویت شد تا مربع A پیش از rebase از دید خارج شود؛ B در مرکز opacity:1 می‌ماند.
- **CSS commit:** 1b8a169b98bccf3a6e06370bc81f6dc9184c5d1a.
- **Verification:** هنوز نیازمند Pages build و مشاهدهٔ واقعی در مرورگر است.

## NUGS-ANIM-ZONE-TRACK-010 — fade objects, not frame
- **Correction:** removed the dark edge veil from `.nu-entry-window::after`; frame/background are no longer darkened by the zone mask.
- **Element fade:** parked square A fades as active B rises; A returns during B's invisible reset. Active B holds after landing, then fades for its reset and reappears at the next cycle start.
- **Tracking:** stage counter-translation follows B so its screen-space x-coordinate remains centered; local B path 50%→41.6667%→33.3333%, stage 0→8.3333%→16.6667%, then both rebase together.
- **Baseline:** line ends fade using mask-image rather than an overlay on the frame.
- **Scope:** two existing squares, HTML, runtime and Entry Gate lifecycle preserved.
- **CSS commit:** 41a0ce96601063985f7bfaa25ca00e936d283e3e.
- **Verification:** browser visual acceptance pending.


## NUGS-ANIM-ZONE-TRACK-011 — equal A/B/C zones and two-square choreography
- Replaced the prior 010 tail block with a single authoritative zone contract: equal horizontal thirds, ordered right-to-left A (fade), B (center display/tracking), C (appearance).
- Restored explicit roles: square A is fixed in screen-space zone A; square B is the active jumper and lands on the baseline at the center of zone B.
- Stage translation and local X compensation keep B at the zone-B tracking anchor; A receives matching counter-motion so its screen-space position remains in zone A.
- Square A and baseline opacity fade progressively around B's jump apex; the frame itself receives no dark veil. Baseline end-mask remains element-level.
- Preserved exactly two existing square spans, HTML, Entry Gate lifecycle and runtime.
- CSS commit: 94df769fa1a3a37595b89cfaa2241ac463913622. Browser visual acceptance remains pending.


## NUGS-ANIM-TRACK-008-R2 + ZONE-TRACK-012 — integrate zone choreography into first tracking stage
- Replaced the first active tracking stage block and removed the later appended 009/011 override tail from the active CSS cascade.
- The first tracking stage now directly owns the equal-third A/B/C contract (right-to-left), fixed screen-space A, active jumping/tracked B, and C appearance zone.
- B jumps vertically and lands on the baseline at the center of zone B; stage counter-translation follows B. A counter-moves locally to remain fixed in zone A.
- A and baseline fade at B's apex and return for the next cycle; no dark frame veil. Both existing square spans and runtime preserved.
- CSS commit: 769206918fb967c6c053a682b5039b03b0ef8233. Browser visual acceptance pending.


## NUGS-ANIM-TRACK-008-R3 — debug display and stylesheet compatibility
- Added a version query to the active runtime stylesheet URL in `index.html` to bypass stale browser/CDN cache entries.
- Replaced square A's `calc(... / 3)` position expression with a `clamp()` expression to avoid reliance on CSS division arithmetic support.
- Confirmed all JS/CSS asset paths referenced by `index.html` exist on `main`.
- Repository `.github/workflows` currently contains only `native-core.yml`; no Pages workflow is present there. No push workflow run was returned for the CSS or current HEAD commits.
- **Not verified:** live Pages deployment, browser console/network, and actual visual output. The live page was inaccessible from this session and no real browser was available. Do not mark the blank-page root cause as resolved until browser evidence confirms it.
- CSS commit: `1412939c757c645b74139f0550212ace76831104`; HTML commit: `ea9b8a9456c205b2a47dcdbc1d890b1bd994fd8f`.


## NUGS-ANIM-TRACK-008-R4 — restore documented first-stage tracking
- Restored the exact first-stage contract documented in HANDOFF TRACK-008-R1; removed the later three-zone R2/R3 choreography from the active CSS block.
- Fixed frame; 480px/144vw moving baseline; 3.6s cubic-bezier loop. Baseline translation 0→12.5%→25%; B local left 50%→37.5%→25%, keeping B at the same screen-space anchor.
- B jumps to a 94px apex, lands at C and holds through 99%; B opacity remains 1 at all keyframes. A remains parked at local 50% with no independent animation.
- Preserved both existing square spans, HTML structure and runtime. Added stylesheet cache key `track008-r4`.
- CSS commit: `0c048a285762563c6b907219dbf0740438222929`; HTML commit: `99643bbb528a029f99bbc336c0d823a15aa3b01d`.
- Real-browser visual acceptance and Pages deployment remain pending; no visual success is claimed.


## مرجع اجرایی جاری — NUGS-ANIM-TRACK-008-R5 + ZONE-TRACK-013 (2026-12-23)

این بخش جایگزین R4 به‌عنوان رفتار فعال است؛ تعریف‌های R1 تا R4 صرفاً تاریخچه‌اند.

- **رفع علت ثابت‌ماندن مربع متحرک:** در بلوک R4، ویژگی‌های `left` و `top` در selector مشترک/مربع B با `!important` قفل شده بودند؛ این تقدم CSS مانع اعمال keyframeها می‌شد. در R5 این قفل‌ها برداشته شده و B کلیدهای مستقل `left` و `top` را واقعاً اجرا می‌کند.
- **سه زون افقی هم‌اندازه، از راست به چپ:** زون A = محل مربع ثابت A در یک‌سوم راست؛ زون B = محل نمایش/Tracking مربع متحرک B در یک‌سوم میانی؛ زون C = یک‌سوم چپ، مرز خروج/ظهور مرحله بعد. قاب به veil یا overlay تیره مجهز نمی‌شود.
- **Tracking:** قاب ثابت؛ بستر 480px/144vw با حرکت 0→12.5%→25%؛ مربع B در مختصات محلی 50%→37.5%→25% حرکت می‌کند تا مختصات صفحه‌ای آن در مرکز زون B ثابت بماند، اما حرکت عمودی پرش (اوج 94px و فرود) آشکار است.
- **لنگر A:** مربع A با مختصات محلی 75%→62.5%→50% جبران حرکت بستر را انجام می‌دهد و در زون A ثابت می‌ماند؛ در بخش حرکت B کم‌نور و در پایان چرخه برای دور بعد ظاهر می‌شود.
- **زون C:** با انتهای چپ بستر و ماسک تدریجی لبهٔ بستر تعریف می‌شود؛ عنصر یا span سوم ساخته نشده است. دقیقاً دو مربع موجود، HTML و runtime حفظ شده‌اند.
- **چرخه:** 3.6s، easing برابر cubic-bezier(.22,.72,.24,1)، B همیشه opacity:1؛ هیچ reset قابل مشاهده‌ای وجود ندارد.
- **Cache key:** stylesheet در `index.html` به `track008-r5` ارتقا یافت.
- **آزمون سورس:** پس از commit، فایل‌ها بازخوانی و وجود keyframeها/عدم وجود قفل !important روی مختصات متحرک بررسی شود. آزمون مرورگر واقعی و تأیید خروجی Pages فقط با اجرای واقعی قابل علامت‌زدن است.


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


## NUGS-ANIM-TRACK-008-R8 + ZONE-TRACK-012-R2 — بازمهندسی containing block (2026-12-23)

- **مرجع:** R7 و سوابق STEP-STOP-008 تا STEP-STOP-012؛ فقط بلوک فعال انتهایی بازنویسی شد. تمام مراحل تاریخی حفظ شده‌اند.
- **ریشهٔ هندسی دقیق‌تر:** `position:static` به‌تنهایی کافی نبود؛ `transform:translateY(26px)` روی baseline (و همین‌طور هر translate/rotate/scale/filter/contain یا will-change مؤثر) می‌تواند containing block مربع‌های absolute را به baseline منتقل کند. انیمیشن `translate` مرحله‌ای نیز همین خطر را دارد. پس حتی با position:static، مختصات مربع‌ها نسبت به ریل محاسبه و از قاب خارج می‌شد.
- **راه‌حل:** baseline بدون transform/translate/rotate/scale/filter/contain/will-change و با `position:static` باقی می‌ماند. ارتفاع ریل 104px است؛ خط 1px با background در y=77px قرار دارد. چون ریل در grid content area به ارتفاع 220px وسط‌چین است، خط در y=26px پایین‌تر از مرکز قاب قرار می‌گیرد. بنابراین مربع 40px با top=`calc(50% - 14px)` دقیقاً روی خط فرود می‌آید و مختصاتش نسبت به خود `.nu-entry-window` محاسبه می‌شود.
- **Tracking بدون transform:** حرکت افقی stage با `margin-left` روی grid item ثابت و `justify-self:start` انجام می‌شود: مرکز اولیه `calc((100% - min(720px,190vw))/2)` و انتقال 0→8.333333%→16.666667%. این تغییر layout containing block تازه نمی‌سازد. B از left=50% به 41.666667% و 33.333333% می‌رود تا در مرکز صفحه/زون B بماند و پرش عمودی 54px را اجرا کند.
- **زون‌ها:** A راست، B مرکز، C چپ؛ هرکدام یک‌سوم قاب. مربع A و بستر در اوج B محو می‌شوند؛ قاب overlay/veil ندارد. دو span موجود و HTML/runtime حفظ شده‌اند.
- **چرخه:** 3.6s؛ فرود و مکث B در 48–70%؛ B در کل چرخه opacity:1؛ شروع دور بعد بدون حرکت برگشتی قابل مشاهده.
- **Cache key:** `track008-r8`.
- **آزمون سورس:** پس از ثبت، CSS/HTML و اسناد بازخوانی می‌شوند؛ آزمون مرورگر واقعی و انتشار Pages جداگانه pending است.


## NUGS-ANIM-TRACK-008-R9 — بازیابی هندسهٔ اثبات‌شدهٔ R1 (2026-12-23)
- R8 به‌علت تغییر containing block و ابعاد ریل، باعث جابه‌جایی مربع‌ها از ناحیهٔ دید شد؛ بلوک R8 از حالت فعال کنار گذاشته شد.
- R9 هندسهٔ موجود در commit مرجع R1 را بازیابی می‌کند: baseline با `position:relative;height:1px` و `transform:translateY(26px)`؛ مربع‌ها absolute نسبت به baseline هستند. `top:calc(50% - 40px)` برای مربع 40px، لبهٔ پایین مربع را دقیقاً روی خط بستر قرار می‌دهد.
- قاب `.nu-entry-window` ثابت و overflow:hidden است؛ حرکت افقی baseline با translate 0→12.5%→25% انجام می‌شود؛ مربع B مختصات محلی 50→37.5→25% دارد تا Tracking مرحلهٔ اول را بازسازی کند. B در تمام چرخه opacity:1 است.
- مربع A در نقطهٔ B ثابت است و با اوج B محو می‌شود؛ خط بستر نیز در همان مرحله تدریجی محو می‌شود. هیچ overlay تاریک، span، صفحه یا سیستم جدید اضافه نشده است.
- سه ناحیهٔ منطقی A/B/C همچنان از راست به چپ تعریف‌اند؛ B مرکز نمایش/Tracking، A محل مربع ثابت و fade، C سمت چپ مسیر stage.
- cache key به `track008-r9` تغییر یافت.
- آزمون ساختاری CSS/HTML پس از ثبت انجام می‌شود؛ مرورگر واقعی و انتشار Pages تا مشاهدهٔ مستقیم PENDING هستند.


## NUGS-ANIM-TRACK-008-R10 — حذف وابستگی مختصات مربع‌ها به خط (2026-12-23)

- **علت خرابی R9:** دو span مربع داخل `.nu-scene-baseline` قرار دارند و این عنصر با `position:relative` و `transform` مرجع containing block آن‌ها بود. تغییر translate خط، مختصات محلی مربع‌ها را هم جابه‌جا می‌کرد؛ محاسبهٔ top نیز بر ارتفاع 1px خط متکی بود. این coupling علت اصلی جابه‌جایی/خروج مربع‌ها از قاب بود.
- **ساختار ثابت HTML حفظ شد:** هیچ عنصر، صفحه یا سیستم جدیدی اضافه نشد. wrapper خط `.nu-scene-baseline` اکنون `position:static;width:0;height:0` و بدون transform/translate/contain/filter است. pseudo-element `::before` خط را می‌سازد و چون absolute است، مرجع آن قاب ثابت `.nu-entry-window` است. هر دو span نیز absolute و مستقیماً نسبت به همان قاب قرار می‌گیرند.
- **خط:** مرکز افقی قاب، y=50%+26px، ضخامت 1px؛ از left=50% به 62.5% و 75% می‌رود و در اوج محو می‌شود.
- **زون‌ها:** A راست (83.333%), B مرکز (50%), C چپ (16.667%). مربع A در A ثابت و هم‌زمان با اوج B محو می‌شود. مربع B در مرکز B ثابت افقی است، عموداً از top=50%-14px به 50%-68px (54px پرش) می‌رود و فرود می‌آید؛ opacity آن در کل چرخه 1 است.
- **قاب:** ثابت، overflow:hidden؛ بدون overlay/تاریک‌کردن کادر، بدون زمین/سکو/سایه، بدون glow/gradient/particle در عناصر انیمیشن.
- **Cache key:** `track008-r10`.
- **اعتبارسنجی سورس:** پس از ثبت، CSS/HTML و اسناد بازخوانی می‌شوند. مرورگر واقعی و Pages deployment جداگانه pending هستند؛ تا آن زمان نمایش بصری تأییدشده محسوب نمی‌شود.


## NUGS-ANIM-TRACK-008-R11 — بازسازی قاب و مختصات از مرجع R1 (2026-12-23)

- **مبنای بازنویسی:** choreography اثبات‌شدهٔ R1 در commit `769206918fb967c6c053a682b5039b03b0ef8233` و تعاریف A/B/C؛ از R8/R9/R10 فقط سوابق علت‌یابی نگه داشته شد، نه هندسهٔ فعال.
- **علت ناپایداری نمایش:** R10 قاب را با `display:grid` و ابعاد ضمنی ناشی از padding قدیمی نگه داشته بود؛ پس درصدهای absolute بر padding box بزرگ‌تر و متغیر محاسبه می‌شدند. تعریف قبلی `min-height` نیز ارتفاع دقیق مختصات را تضمین نمی‌کرد. R11 ابعاد قاب را صریح و مستقل از padding می‌کند.
- **قرارداد مختصات:** `.nu-entry-window` تنها containing block است؛ `position:relative; display:block; box-sizing:border-box; width:min(440px,calc(100vw - 40px)); height:220px; padding:0`. wrapper بستر `.nu-scene-baseline` صفراندازه و `position:static` می‌ماند؛ نه transform دارد و نه مختصات فرزندان را تعیین می‌کند.
- **بستر:** pseudo-element خط در `y=50%+26px`، ضخامت 1px و عرض `min(480px,144vw)`؛ حرکت افقی مرکز خط 50→56.25→62.5→75% و بازگشت نرم، با opacity صفر در بخش اوج B. این معادل حرکت stage مرجع است، بدون تغییر containing block.
- **مربع‌ها:** دقیقاً دو span موجود؛ اندازه 40×40px. A در مرکز زون راست (83.333%) ثابت است و با اوج B محو می‌شود. B در مرکز زون میانی (50%) افقی ثابت و عموداً از `top:50%-14px` به `50%-68px` (54px اوج) می‌رود و روی خط در y=136px فرود می‌آید؛ opacity B همیشه 1.
- **سه زون:** A=یک‌سوم راست، B=یک‌سوم میانی، C=یک‌سوم چپ. C مرز ظهور/ادامهٔ مسیر است؛ عنصر جدیدی اضافه نشده.
- **ظاهر:** قاب و عناصر بدون gradient، glow، particle، shadow یا overlay تیره؛ زمین/سکو/سایهٔ زمین اضافه نشده. HTML و runtime و تعداد spanها تغییر نکرده‌اند.
- **Cache key:** `track008-r11`.
- **اعتبارسنجی:** پس از ثبت، CSS/HTML و اسناد از `main` بازخوانی می‌شوند. تا اجرای مرورگر واقعی و مشاهدهٔ Pages، پذیرش بصری/انتشار را نباید تأییدشده دانست.
