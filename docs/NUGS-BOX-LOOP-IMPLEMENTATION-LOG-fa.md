# NUGS Box Loop — Implementation and learning log

- **Record ID:** NUGS-BOX-LOOP-IMPLEMENTATION-LOG-001
- **Date opened:** 2026-12-26
- **Branch policy:** main only
- **Project repository:** mobinabinshun-beep/NUGS
- **Knowledge protocol:** [NU-ANIM-MOTION-NEUTRAL-001](https://github.com/mobinabinshun-beep/Danesh-NU-Library-Repository-NUGS/blob/main/domains/neutral-animation-motion-protocol-fa.md)
- **Behavioral authority:** [NUGS-BOX-LOOP-MASTER-001-fa.md](./NUGS-BOX-LOOP-MASTER-001-fa.md)

## Working rules

1. Re-fetch active files from GitHub main before each source edit.
2. Do not patch rejected Gate 1. Rebuild scene architecture deliberately.
3. Record each stage, exact paths, blob SHAs, commit SHA and real test evidence.
4. Separate source verification, browser rendering, Pages deployment and owner acceptance.
5. Use provisional values only as review parameters; revise them from owner feedback.
6. Never promote a project-specific choice into the neutral knowledge protocol without a reusable definition and examples.

## Stage D0 — recovery and source audit

- **Status:** completed at source/document level.
- **Read:** handoff, master, active index.html, active src/runtime/nu-scene-experience.css, and ground-contact contract in Documentation.
- **Findings:** rejected Gate 1 uses a 6.4s reset loop, has no actual tracking camera, and positions boxes relative to a 2px baseline parent. CSS contains accumulated historical overrides. Do not extend that implementation.
- **Verification:** GitHub source fetched. No browser test performed.

## Stage D1 — reusable direction semantics

- **Owner clarification:** screen-space right-to-left is the Persian-reading analogy and Chrome Dino-like visible leftward travel; screen-space left-to-right is its inverse, the Latin-reading analogy.
- **World/camera distinction:** B travels left in world space; the camera follows; B stays near screen center; stationary A appears to move right on screen.
- **Knowledge destination:** Danesh library domains/neutral-animation-motion-protocol-fa.md, protocol NU-ANIM-MOTION-NEUTRAL-001, section 8.

## Stage D2 — temporary calibration

These are provisional starting points, not final owner-approved geometry:
- 8.0s logical cycle;
- B starts at 55% of A size;
- B travels 2.4 × A width in world space;
- jump apex 1.15 × A height above ground;
- camera follow starts 120ms after launch with smooth interpolation;
- A fades over 650ms after B clears it;
- growth steps 70%, 85%, 100% of A size, 180ms ease-out per step;
- maximum two visible cartons.

## Stage D3 — rebuilt scene and first motion slice

- **Status:** source committed; post-write fetch verification passed; browser/visual review pending.
- **New scene mount:** index.html replaces the old A/B/C square/guide DOM with a dedicated scene root, fixed ground line, world layer, parent carton A and child carton B.
- **New isolated assets:** src/runtime/nu-box-loop.css and src/runtime/nu-box-loop.js. The rejected Gate 1 square selectors/keyframes are not reused.
- **Coordinate model:** world objects use local X; camera translation is a separate world-layer transform. B travels left in world space while remaining near screen center; stationary A moves right on screen and fades.
- **Carton geometry:** front body, side face, top face and hinged lid; B uses the same geometry at 55% scale. The fixed baseline shares the scene coordinate system; the carton support edge aligns to its top edge.
- **Timeline:** elapsed-time requestAnimationFrame controller, not independent CSS infinite keyframes. Lid opens, B emerges and moves left, camera follows, A moves right and fades. The review slice ends with B still slightly airborne; landing, three-stage growth and repeated handoff are deliberately deferred to the next owner-reviewed stage.
- **Temporary values applied:** 2.4 × A width travel; 1.15 × A jump height; 120ms camera follow delay; 650ms intended fade window; B scale 55%. The first slice is a one-pass motion segment and holds; it does not pretend the full repeating cycle is complete.
- **Commits:** CSS 9b40b2d0005e942788dae99296df57801f9dc034; JS 649353733d0bf144bc020f48a13d5e01b24396e0; HTML mount dae4fed8f164b495215a409b40eb85ad7cf22be6; staged-hold correction fb0837e3204310ae524e2be2d9cfaff6c469d415.
- **Post-write source fetch:** index.html blob e8ec9b14dd72fc191e7454fe297e9d58848fe7e0; CSS blob 8e5f9dc6738123fb3cd20d007cfef84ae783754b; JS blob to be re-fetched after the staged-hold correction. New mount and asset references were present.
- **Tests:** source-level checks only (presence of mount, stylesheet/script references, fixed ground, separate camera transform, elapsed-time RAF). No real browser was available/run; no visual acceptance or Pages deployment is claimed.

## Stage D4 — landing, three-step growth and repeated handoff (not started)

- Create a dedicated scene/window containing block for all scene objects.
- Keep the ground baseline fixed in that same scene coordinate space.
- Keep world translation and camera translation separate; calculate screen position from world position minus camera position.
- Draw cartons with side-profile body, visible depth/side plane and a hinged lid; preserve consistent dimensions and support-edge contact.
- Keep optional debug guides inside the animation window and hidden in final presentation.
- Implement the first review slice only: A lid opening, B emerging and moving left in world space, camera follow, A moving right on screen and fading.
- Do not implement landing/growth/repeat until the first slice is reviewed.

## Session checkpoint template

- Stage:
- Goal:
- Files fetched (path + blob SHA):
- Files changed:
- Commit:
- Checks actually run:
- Browser/Pages evidence:
- Owner feedback:
- Open questions:
- One next step:

## Current checkpoint (2026-12-26)

- **Documentation:** direction semantics and provisional values recorded.
- **Source implementation:** not yet changed in this checkpoint.
- **Browser:** not tested.
- **Pages deployment:** not verified.
- **Owner visual acceptance:** pending.


### D3 follow-up verification addendum

- **Final JS correction:** parent carton fade now uses an explicit 650ms elapsed-time interval after the child has cleared the parent; JS commit 4d8651b25b1a36d4773d3942e7722fde73ca1617; final JS blob f694cf8b68c827075f8000936e1f6bfe4dd39156.
- **Math-only trajectory check:** sampled world/camera positions show B remains within approximately 4px of screen center through the tracking segment while A moves right; this is a coordinate calculation, not browser rendering.
- **GitHub checks:** workflow lookup for documentation checkpoint commit 191727f9b95029f73033d1d6c93031b057153187 returned no push workflow runs; combined status returned no status checks. This is not a passing CI result.
- **Published page check:** the published Pages URL was not accessible through the available page-inspection route in this session. Deployment and live rendering remain unverified.

- **Reduced-motion completion fix:** reduced-motion users are placed in the settled hold state without running the timeline; commit d4d2f46cfab2b5afb6c4a8653481b8eda7bb766d; final JS blob c2dd2bac1c910ea8e937408621c8ef6d8ba6ee38.


---

## Owner feedback correction — Stage D5 lightweight visible loop

- **Owner feedback:** published page showed no animation, the subject still looked like a square, and the page needed code cleanup / lower rendering load.
- **Root cause confirmed from source:** prior B/camera motion cancelled almost completely in screen space; the active page also booted unrelated engines and retained historical square/guide CSS overrides.
- **Changed on main:**
  - index.html: reduced to the carton-scene shell and one deferred animation script; removed unrelated engine boot and module imports from this entry route.
  - src/runtime/nu-box-loop.css: replaced accumulated scene styles with a small responsive canvas stylesheet.
  - src/runtime/nu-box-loop.js: replaced DOM square animation with one canvas RAF loop; carton has front/side/top planes, tape seams, hinged lid and ground contact; B visibly travels left before camera follow catches it; A moves right/fades; three distinct growth steps and alternating handoff repeat in an 8.0s loop.
- **Performance controls:** one canvas; one RAF; DPR capped at 1.5; no blur/backdrop filters; no engine boot on this route; pause when tab is hidden; reduced-motion settled frame.
- **Commits:** HTML 6b1e21b73ebd9d0efe581fec3e298956e47431fd; CSS 2878d5ed2be16119302dae45c7157ac2b69b12fb; first canvas JS 4efd3864c58b998ed245fc2869df1a75734b4bc2; JS growth correction 4dfcb0b6f19177c70500f362aff8c195b78bd7ea.
- **Current JS blob:** fa7df96ec3b1ed4751bacb72af3e7fbd92fd7802.
- **Not claimed:** no real browser rendering test, no verified Pages deployment, no visual acceptance. The Pages URL was not accessible through the available inspection route.
- **Next step:** re-fetch all active source files, verify the page references only the lightweight scene, run available source/CI checks, then request visual confirmation from the published page.

- **Loop calibration correction:** finalized the logical cycle at 8.0 seconds (not 11.6); after landing and the three growth steps, the grown child holds at the fixed baseline and becomes the next parent at the seamless cycle boundary. Final JS blob: 8d6e9845ba33e61e3b4e1fab5c1c5d84874bc2ac.


### CI and source verification follow-up

- The first Native Core run after the HTML simplification failed because its old check required an inline script in index.html. The new page intentionally loads a dedicated deferred external script; this was a stale CI assumption, not a syntax error in the canvas controller.
- Updated .github/workflows/native-core.yml to syntax-check src/runtime/nu-box-loop.js and validate the new canvas mount instead of extracting a page-inline script. The workflow path filters now include the carton scene assets on push and pull request.
- Workflow correction commits: b5c80b8b19be47272b6f6476dec8e2413044ff4e and 7ac7c4acc0263a91d0a385f8c7a8c6230a957a4c.
- Final source re-fetch and checks: all 13 source assertions passed; the JS parsed successfully; legacy square selectors and unrelated engine boot are absent from the active page. A coordinate calculation sampled B at about 36–39 px left of center before camera catch-up, while A moves right; this is math/source verification, not browser rendering.
- Native Core run 51894612476: JavaScript syntax, celestial XML validation and native core tests completed successfully; release build was still in progress at the last status read.
- Pages build/deployment run 51894625242: queued at the last status read. Published page and visual rendering remain unverified.


---

## Owner correction — Stage D6: two-tone pixel square loop

- **Rejected visual:** prior 3D carton illustration. Removed; it is not part of the target design.
- **Owner sequence implemented:** large stationary square opens a lid; a 1/4-size square emerges from behind when the lid is about half open and jumps upward; camera/scene follows the small square so the large square is left behind and exits; small square lands and holds; it grows to 50%, 75%, 100%; the scene resets and loops.
- **Style:** two flat colors only (black and off-white), hard-edged pixel silhouette, no 3D faces, textures, gradients on the subject, labels, or shadows.
- **Window restoration:** recovered the prior source dimensions from index.html / src/runtime/nu-scene-experience.css at commit cb4931012e142d0cb5465e14f49e2747c56a5d6b: desktop 440×220; mobile at max-width 480px width calc(100vw - 32px) and height 200px. New isolated scene CSS restores these exact dimensions.
- **Files changed on main:** index.html, src/runtime/nu-box-loop.css, src/runtime/nu-box-loop.js.
- **Commits:** HTML 048601a6c0b3b029e870ca9fa5f3fe899df1a427; CSS 5d3ae51452eb107b6834bb34fc9b671fbc3e24a0; initial JS a9f8eb7ff088cae41c127ba7c0912699e38b45f5; landing/camera alignment fe992c89fdf4acbdb665f6c340f1787e18629298.
- **Current behavior timing:** 6.4s cycle; half-open emergence begins near 0.5s; jump/camera settle and landing at 2.44s; three growth steps follow; reset after a short hold.
- **Verification:** source re-fetch and syntax checks pending. No browser test, live Pages visual confirmation, or owner acceptance claimed yet.
- **One next step:** fetch final files from main, check dimensions and animation source, then inspect Actions state.


### D6 source verification addendum
- **Timing refinement:** lid half-open / child begins emerging at about 0.39s; launch begins at 0.42s; camera catch-up and landing both finish at 2.44s.
- **Pixel-render refinement:** canvas backing resolution fixed to 1:1 CSS pixels (rather than high-DPR upscaling) for hard pixel edges and lower rendering cost.
- **Final JS commit:** e95a8e7c89306a6d7ca01ae4968416582203d435; final JS blob 9feabe1ea52fc93aa0070b9db7e1e5f2db45fbeb.
- **Source verification:** all required assertions for 440×220 desktop and 200px mobile frame, two-color palette, 1/4-size emergence, half-open timing, jump/camera alignment, large-square exit, three growth transitions, 6.4s reset and reduced-motion behavior passed. JavaScript parsed successfully. The RAF controller has one scheduled animation loop (one scheduling call in the loop and one initial kick-off call).
- **Not tested:** no real browser screenshot/visual run and no live Pages verification yet.
