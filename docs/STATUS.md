# Current Studio session behavior — 2026-12-30

- Studio starts with a blank active project after every Refresh or page exit. Both NUGS-owned browser autosave keys are cleared on `pagehide` and again at startup; neither is restored automatically.
- The temporary in-page debounce exists only while the current page is open. To continue after Refresh, save a `.nugs` file and explicitly import it again.
- The “restore session” and legacy autosave cleanup controls are not part of the current UI. Downloaded project files remain on the user's device; local cleanup does not affect GitHub repositories.
- Canonical product policy: `docs/NUGS-STUDIO-SESSION-PRIVACY-001-fa.md`.

---
---
# NUGS Studio production-capability implementation — 2026-12-28

- Studio source changes: pressure-aware editable strokes, ink/airbrush presets, selected-layer rename/opacity/blend/reorder, non-destructive image brightness/contrast/saturation/hue.
- Shared spatial core: closed cube mesh plus validated face extrusion, face subdivision and vertex movement; controls are connected in the existing unified spatial drawer.
- Audio: browser oscillator synthesis with material/impact profiles and optional color-to-pitch mapping; PCM16 mono WAV export; browser speech preview.
- Existing canonical files only; no new workspace, parallel engine, branch or repository.
- Regression tests expanded in `tests/studio-project-validation.test.js`; spatial core operations passed isolated V8 tests.
- Studio inline JavaScript syntax: PASS.
- Final source routing commit: `e8ade01cc3febf2e24a06d00d1e63ce6502526b6`; final test commit: `dad598e37e829457ce5bb576c8802b14068b254d`.
- GitHub Actions run `52345995272`: SUCCESS; Studio inline syntax, persistence contract, regression suite, celestial XML, native tests and release build all passed.
- GitHub Pages deployment run `52345994478`: SUCCESS. Live browser inspection and owner acceptance remain pending.
- Browser QA for stylus pressure, blend modes, AudioContext, WAV download, mesh manipulation and undo/redo remains pending.
- Not yet complete: full professional painting engine/color management, full 3D renderer/sculpt/UV/rig/IK, live mocap, multitrack video editing, physical audio engine/mixer, exported TTS assets, Unity/Godot end-to-end build adapters.
- Detailed implementation and architecture records are maintained in an authorized private documentation area; public status intentionally omits its location and internal paths.

---

# N.U Game Studio — Studio UX implementation record (2026-12-28)

- Canonical Studio source: `studio/index.html`; public entry: https://mobinabinshun-beep.github.io/NUGS/studio/
- Mainline code commit: `136a6009310823f94183b36af224bc0dd6455193`.
- RTL workspace shell consolidated to one dominant canvas and a floating right-side drawer.
- Drawer edge indicator: 2px visual rail; attached pointer/touch pull-tab has a separate 36px hit area.
- Desktop hover/focus opens and pointer exit closes; click toggles pinned state; touch uses click/tap.
- Interactive drawer hierarchy is capped at two levels. Tool categories remain inside the single workspace; no parallel workspace or project was added.
- Obsolete category-rail generation, backdrop, and duplicate search listener scaffolding were removed; one drawer navigation path remains.
- Inline JavaScript syntax check: PASS (V8 compile only).
- Browser/device interaction, Pages-served commit identity, full feature QA and owner acceptance: NOT VERIFIED / PENDING.
- Professional 3D mesh/sculpt/rig, live motion capture, video editing/encoding, audio synthesis/TTS, game-engine adapters and complete export graph remain staged work; visible menu presence is not proof of implementation.
- Product UX details: `docs/NUGS-STUDIO-UX-EXPORT-002-fa.md`.
- Integrated architecture and execution gates remain in private canonical records; public status contains no internal infrastructure map or private repository path.

---

## Current work record — monochrome ringless step motion (2026-12-23)

- Detailed internal motion-specification references are intentionally omitted from this public status page.
- Both markers are solid `#25f5e4`, 40×40px; all gradient/shading/border effects removed.
- Circular circumference removed. The diameter/chord remains and follows the exact same left positions, angles, glow, and 2.4s linear cycle. Only the keyframe identifier was renamed to `nu-baseline-diameter-travel`.
- Marker keyframes, ±25.5px offsets, counter-rotation and fixed baseline are unchanged.
- Internal knowledge-library references are intentionally omitted from this public status page.
- Internal archive and recovery-evidence references are intentionally omitted from this public status page.
- CSS commit: `78762dcd991a1f5304fcf97b74b0d7438f8ff69d`.
- Source-level state recorded; Pages deployment and real-browser visual acceptance remain NOT VERIFIED.

## Current work record (2026-12-23) — fivefold walking-marker enlargement

- Work ID: `NUGS-ANIM-GRAVITY-002`; both square markers are now 40×40px (5× the previous 8×8px).
- The ring-contact/outward anchor remains at ±45.5px. To preserve that contact point and guarantee no baseline crossing, marker centers move inward to ±25.5px (40px square half-size = 20px; 45.5 − 20 = 25.5).
- The inverse-angle counter-rotation, fixed downward weighted edge, baseline, 91px ring, 2px cyan outline/chord, glow and 2.4s cycle are unchanged.
- CSS commit: `9ec5a4ac87eb9a0d6527afdacfd5fd9018f6db91`.
- Source geometry is recorded; deployed browser visual acceptance remains NOT VERIFIED.

# N.U / NUGS — Implementation Status

## Current work record (2026-12-23) — gravity-stabilized walking markers

- Detailed internal motion-specification references are intentionally omitted from this public status page.
- Both 8×8px step markers continue travelling on the rotating diameter with the ring, but each marker now counter-rotates by the inverse of the ring angle. Their position follows the rotating diameter while their square faces remain upright relative to fixed downward gravity.
- The lower edge is visually weighted with a darker band/bottom border; the upper edge is lighter. The weighted edge always faces down toward the fixed baseline.
- CSS-only implementation in `src/runtime/nu-scene-experience.css`; commit: `f03e3f85e4b6724c37c60774f83bf5ed70781cf1`.
- The baseline, ring, rotating diameter, glow, marker count, marker size, offsets and 2.4s travel cycle were preserved.
- Source-level change recorded; visual browser acceptance and Pages deployment remain NOT VERIFIED.


## Current work record (2026-12-23) — Entry Gate moving ring with perimeter markers

### Geometry follow-up — perimeter markers with no baseline crossing (2026-12-23)

- The two 8×8px markers are anchored to the ring perimeter by their outward edges at ±45.5px; their centers are inset to ±41.5px so the lower marker touches but does not cross the baseline at the tangent pose.
- CSS-only correction: `b7ca106216b94999d3770bc659ae0fee837165d7`.
- This supersedes the immediately preceding ±45.5px center-offset note. The circle, diameter/chord, glow, baseline and 2.4s animation remain unchanged.
- Real-browser rendering and Pages deployment are still NOT VERIFIED.


- Current Entry Gate composition is the original horizontal baseline plus the animated pseudo-element ring/circle and diameter chord; no `.nu-moving-ring` wrapper is used.
- Exactly two 8×8px square markers remain direct children of `.nu-scene-baseline`; their outward edges meet the two diameter/circumference intersections (±45.5px); centers are inset to ±41.5px to avoid baseline crossing.
- The marker-placement change touched only `src/runtime/nu-scene-experience.css`; HTML, Entry Gate frame, runtime, calibration and readiness logic were not changed in this iteration.
- CSS commit: `fd40be92bc7fc95b0d31c2612f8099c9a6b9c5db`.
- Architecture, test and Change Record entries were updated in the existing files.
- **NOT VERIFIED:** Pages deployment and real-browser rendering. Inspect the lower marker at the baseline-contact pose before accepting the no-crossing behavior.

## Historical work record (superseded) — cardboard Entry Gate relay integration

- Replaced the two generic loader squares in the existing Entry Gate with two reusable three-quarter cardboard box assemblies and attached lid/flap geometry.
- The CSS relay uses a half-cycle phase offset: one box is the source while the other is its emerging child; roles alternate without generating additional box nodes.
- Replaced the previous active NU-SPEC-010 styling, removing the ground line, gradient, glow and ground-shadow treatment.
- Internal editor/tool locations are intentionally omitted from this public status page; no public lab page is retained in NUGS.
- Source integration and Change Record are committed. GitHub Pages and real-browser visual acceptance remain pending.
- GitHub Actions `N.U Native Core` run [#51216033973](https://github.com/mobinabinshun-beep/NUGS/actions/runs/51216033973) passed on Entry Gate source commit `a777d70dc258dc6230a89f948c4911366ae2d18b`: JavaScript syntax check, celestial XML validation, native core tests and release build. This does not validate CSS motion or browser appearance.

**Document ID:** NU-STATUS-001  
**Last updated:** 2026-12-23  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**Public entry:** https://mobinabinshun-beep.github.io/NUGS/

| Area | Current state | Truthful boundary |
|---|---|---|
| First-contact page | Owner-approved black void only; existing first-person camera input surface retained; Atmosphere and Celestial registrations disabled for this stage | GitHub Pages deployment and browser/touch acceptance remain unverified |
| Language engine | 11 locale codes; common launcher strings extended with local translations | Not every arbitrary game-content string is translated; no remote provider is required |
| Resource calibration | Cache-first device profile reuse on normal entry; fresh estimate on cache miss/expiry/environment mismatch or explicit recalibration; 50% stable budget and hierarchical allocation | Cooperative policy only; not OS-level CPU/GPU reservation; deployed browser acceptance pending |
| Engine hub | Module registration, lifecycle, explicit four-leaf parent routing and budget callbacks | Production lifecycle hardening remains |
| JS game kernel | World, fixed simulation, basic physics, gameplay, AI hooks, animation state, camera, asset catalog, save adapter, UI model | Prototype/reference implementation |
| VR / stereo / anaglyph | WebXR session adapter and output/compositor contracts | No complete native OpenXR or production renderer |
| Audio / graphics / interaction | Audio v2 spatial audibility and environment-mix policy; browser host adapters | Real world/game source feeds, local sound assets, listener transform and native device backends pending |
| Lighting | Browser JS and dependency-free native Rust cores; five light kinds, validated data, deterministic selection, layer masks, central budget and bounded shadow scheduling; shared four-domain budget attribution | GPU shaders, PBR, shadow maps/cascades and native graphics-device backend remain unimplemented |
| Native Rust core | Dependency-free world, fixed clock, gravity integration, AABB overlap, mission progress, asset manifest validation, camera, backend traits | Initial foundation only; native tests, release build, and JavaScript syntax checks passed in GitHub Actions for commit 49a6434 |
| Native persistence | Host file-store interface only | Versioned serialization, atomic save slots, migration and recovery remain |
| Native rendering | Graphics device trait | Vulkan/Direct3D/Metal backend and renderer remain |
| Native audio/input/XR | Host traits | WASAPI/CoreAudio/PipeWire, SDL/native input and OpenXR implementations remain |
| Desktop packaging | Not implemented | Windows/Linux/macOS installers remain future work |
| Offline acceptance | Requirement and ADR documented | Must be tested with network disabled |

## Latest work record (2026-12-23)

- Applied NU-ADR-004: normal launcher entry no longer forces a fresh hardware estimate; it reuses a valid cached profile through the existing Resource Manager.
- Updated NU-ADR-002 to mark the old force-on-entry policy as superseded; added NU-ADR-004 and NU-TEST-003; indexed both through the existing Project Index.
- The existing explicit `recalibrate()` path remains the only forced recalibration route. No parallel calibration engine/cache was created.
- Source-level review confirms the launcher call no longer passes `force:true`. Real GitHub Pages reload/cache/network acceptance has not yet been run.

## Latest work record (2026-12-22)\n\n- Removed the temporary island/minigame from the root entry and replaced it with a spherical environment visual for testing existing camera and engine behavior. No gameplay, objectives, collectibles, player movement or unapproved game layout belongs on the landing page.\n- The first-contact layout remains provisional and under the product owner’s control. A native lighting-test fixture was corrected; workflow validation is pending.

- Extended the existing renderer-independent lighting core in place (no duplicate engine): partial light updates now preserve unspecified fields; per-light enable/disable, clear, channel filtering, and 1000–20000 K color-temperature controls were added. Light metadata records supported photometric unit labels; the renderer remains responsible for physically correct unit interpretation.
- Expanded `tests/nu-lighting-engine.test.js` to 24 assertions covering partial updates, channel filtering, warm color temperature, runtime toggles and clearing. The first CI attempt exposed a test-order mistake (the fixture removed `lamp` before testing partial updates); the fixture was corrected in commit `00c5374`. The follow-up CI run #26 was queued at last check; final result pending.
- Reconfirmed the first-contact `index.html` remains intentionally empty: English document metadata, black viewport, no visible text, buttons, sample scene, logo, or status UI. The runtime boots behind the blank surface; no extra content was added.
- Canonical lighting/first-contact contract remains `docs/architecture/NU-SPEC-002-blank-surface-and-lighting.md`; team navigation remains `docs/PROJECT_INDEX.md`. The JS and Rust lighting cores are N.U-authored and renderer-independent. Neither draws pixels without a backend.


- Re-audited the first-contact entry: `index.html` remains a pure black, empty viewport with `lang=en`, `dir=ltr`; no Persian UI text, labels, buttons, status panels, or decorative content are emitted. Runtime boot remains invisible.
- Audited the existing N.U Lighting Engine instead of creating a duplicate. JS core was advanced to v1.1 with CPU-side directional diffuse and spotlight-cone influence helpers, while retaining point attenuation, deterministic light selection, layer filtering, and bounded shadow scheduling.
- Expanded `tests/nu-lighting-engine.test.js` with spotlight forward-cone, behind-cone rejection, and directional response assertions. The test file was updated but has **not** been executed in this work batch; do not mark the new assertions as passing until CI confirms.
- Confirmed the dependency-free native Rust lighting policy core already exists at `native/src/lighting.rs` and is exported by `native/src/lib.rs`. It remains renderer-independent and does not render pixels.
- Consolidated document ownership: `docs/PROJECT_INDEX.md` is the single navigation index; `docs/STATUS.md` is the implementation truth table; `NU-ADR-001` is the accepted offline-native decision; `NU-SPEC-002` is the blank-entry and lighting contract. Canonical team-facing documents are English. Persian explanatory notes are not page UI.
- No new visible page content, sample scene, or placeholder lighting demo was added. Actual lighting remains invisible until a renderer and scene are intentionally connected.

- Confirmed `index.html` is a pure black, empty first-contact surface with `lang=en`, `dir=ltr`; runtime starts invisibly and explicitly sets English. No visible Persian text or controls are present in the page source.
- Strengthened the lighting scheduler: zero budget means zero selected lights; shadow workload scales with N.U budget; deterministic tie-breaks; batch capacity validation; renderer cleanup guard.
- Added `native/src/lighting.rs`, a dependency-free Rust lighting policy core exported from `native/src/lib.rs`; it includes four unit tests and is designed to work without GPU/network/browser.
- Updated `tests/nu-lighting-engine.test.js` to cover the added budget and validation cases. GitHub Actions execution must be checked before calling tests passed.
- Canonical team handoff remains the English README, project index, status and architecture specs. Persian-named architecture notes are supplemental documentation, not the launcher UI.

## Next implementation order

1. Verify blank black first-load page and silent runtime boot in deployed GitHub Pages.
2. Run native CI; fix compiler/test failures before extending the core.
3. Add versioned local save format, migration, atomic writes and recovery.
4. Implement deterministic collision response and event scheduling.
5. Implement native filesystem, input, audio, graphics, XR and window adapters.
6. Build renderer and asset pipeline; connect mono/stereo/anaglyph/XR.
7. Package a no-network desktop build and test installation, saves, and launch with network disabled.


## Celestial preview work record (2026-12-22)

- Upgraded `src/celestial/celestial-layer-preview.svg` to V4: transparent overlay, north-centered first-person preview metadata, XYZ convention, sea-level semantics, Polaris anchor, seamless star pattern, nebula/galaxy and illustrative sun/moon/planet artwork.
- Added `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` and indexed it in `docs/PROJECT_INDEX.md`.
- The atmosphere engine remains the sole owner of sky color, clouds, haze and atmospheric effects.
- The preview is **not mounted in the live runtime**. The first-contact page remains intentionally blank per the product index.
- Camera adapter, latitude-derived Polaris projection, live ephemerides, cloud occlusion and lighting adapter are pending. SVG screen positions and sample world coordinates are art-direction placeholders, not scientific positions.
- No browser visual regression, seam, mobile, or performance test has been run for this change.

### Next celestial implementation order

1. Validate SVG/XML and preview rendering independently.
2. Define camera eye-height offset separately from sea-level Y=0.
3. Implement and test `NUCelestialCameraAdapter` using XYZ and yaw/pitch/roll.
4. Add observer latitude/location/time for Polaris and ephemerides.
5. Add atmosphere cloud-occlusion output and a controlled lighting adapter.
6. Obtain explicit approval before mounting any visible scene on the first-contact page.


## Celestial V5 visual preview record (2026-12-22)

- Upgraded `src/celestial/celestial-layer-preview.svg` from V4 to V5: transparent full-viewport overlay, layered star field, subtle Milky Way/nebula artwork, Polaris north reference, and art-direction samples for sun, moon and planet.
- V5 removes fabricated physical XYZ coordinates from the illustrative bodies. Their positions are preview anchors only; they are not astronomical ephemerides.
- Canonical coordinate/camera contract updated in `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` (V1.1) and linked from `docs/PROJECT_INDEX.md` and `docs/ATMOSPHERE-360-FOUNDATION.md`.
- Observer horizontal reference remains X=0.5609m, Z=2.0m. Y=0m means sea level; negative Y is underwater. Actual camera eye height is not yet specified.
- Default first-person orientation is north / -Z, yaw=0°, pitch=0°, roll=0°. Polaris preview anchor is centered horizontally; runtime elevation must be calculated from observer latitude.
- The overlay does not own sky, clouds, haze, scattering, horizon or lighting. The atmosphere engine remains authoritative for those layers.
- The preview is not loaded by `index.html`; the public first-contact page remains intentionally blank.
- No XML parser/browser screenshot, 360° seam, mobile, performance or live camera test has been run in this work batch. Do not mark visual acceptance complete.

### Next celestial work

1. Run XML validation and render the standalone SVG in target browsers.
2. Compare the overlay against the V6.1 atmosphere at matching viewport dimensions and confirm visual seam at 0°/360°.
3. Specify camera eye-height offset separately from sea-level Y=0.
4. Implement and test `NUCelestialCameraAdapter` with XYZ and yaw/pitch/roll.
5. Add observer latitude/location/time and ephemerides if scientific sky placement is required.
6. Add atmospheric cloud occlusion and controlled lighting adapters.
7. Obtain explicit product approval before mounting any visible scene on the first-contact page.


## Celestial V6 visual-preview record (2026-12-22)

- Upgraded `src/celestial/celestial-layer-preview.svg` from V5 to V6 in place; the existing asset path remains stable for team handoff.
- V6 adds refined layered star accents, a soft Milky Way band, restrained nebula/galaxy artwork, sun/moon/planet preview artwork, namespaced SVG IDs, transparent compositing and metadata for the canonical XYZ / north-facing camera contract.
- Updated `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` to V1.2, indexed the V6 asset/spec in `docs/PROJECT_INDEX.md`, and added the atmosphere handoff to `docs/ATMOSPHERE-360-FOUNDATION.md`.
- Observer horizontal reference remains X=0.5609m, Z=2.0m. Y=0m is sea level, not eye height. Negative Y is underwater.
- Default first-person heading remains north / -Z with yaw=0°, pitch=0°, roll=0°. Polaris is centered horizontally in the preview; runtime elevation remains latitude-derived.
- Atmospheric Foundation continues to own sky, clouds, haze, scattering and horizon. Celestial preview is transparent and does not inject lighting.
- The V6 asset is **not mounted** in `index.html`; GitHub Pages first-contact remains intentionally blank under the current approved product contract.
- The GitHub commits record the asset and documentation updates. No browser XML parser, screenshot, visual seam, mobile, camera-runtime, occlusion, lighting or FPS test has been executed in this work batch. Do not mark visual acceptance complete.

### Next celestial work order

1. Run XML validation and standalone rendering in target browsers.
2. Compare the overlay against the current atmosphere at matching viewport dimensions; verify the 0°/360° seam.
3. Specify camera eye-height offset separately from sea-level Y=0.
4. Implement `NUCelestialCameraAdapter` for XYZ and yaw/pitch/roll projection.
5. Add observer latitude/location/time and ephemerides if scientific sky placement is required.
6. Implement atmospheric cloud occlusion and controlled lighting adapters.
7. Obtain explicit product approval before mounting any visible scene on the first-contact page.


## Celestial V7 preview work record (2026-12-22)

- Replaced the existing celestial preview asset in place with V7; stable path remains `src/celestial/celestial-layer-preview.svg`.
- V7 uses a transparent overlay, 360° × 180° equirectangular metadata, upper-hemisphere clipping at preview horizon y=540, north-centered first-person defaults, and a latitude-dependent Polaris contract.
- Improved visual preview with a periodic star tile, repeated Milky Way/nebula art-direction bands, restrained sun/moon/planet anchors, namespaced SVG IDs and disabled semantic light channels.
- Kept the atmosphere engine as sole owner of sky, clouds, haze, scattering, atmospheric depth and horizon. No celestial content was mounted in `index.html`; first-contact remains blank.
- Kept observer reference X=0.5609m, Z=2.0m; Y=0m is sea level only, negative Y underwater; eye-height remains unresolved.
- Updated `NU-SPEC-003`, `PROJECT_INDEX.md` and the atmosphere handoff document in the same work batch.
- Validation still required: XML parser, browser rendering, horizontal seam, desktop/mobile comparison, performance, runtime camera, ephemeris, cloud occlusion and lighting adapter. Do not mark visual acceptance complete.

### Next celestial work order
1. Run XML validation and standalone SVG rendering in target browsers.
2. Compare V7 over the V6.1 atmosphere and inspect the 0°/360° seam.
3. Specify camera eye-height offset and observer latitude/longitude.
4. Implement `NUCelestialCameraAdapter` and latitude/time-based ephemerides.
5. Add cloud occlusion and controlled atmospheric lighting through separate adapters.
6. Obtain explicit approval before mounting V7 in the first-contact page.

- Follow-up seam refinement: made the Milky Way path periodic at both horizontal boundaries and moved nebula artwork into a 1920px repeating pattern with edge-fading shapes. Visual seam validation remains pending.


## Unified runtime governance work record (2026-12-22)

- Confirmed the existing Resource Manager, Engine Hub, modular language engine, VR/stereo/anaglyph, audio, graphics, interaction, lighting, game kernel and Atmospheric Foundation; no duplicate engines were created.
- Updated the hardware cache identity to exclude network connection quality, so network changes do not force hardware recalibration.
- Connected the existing Atmospheric Foundation to the launcher through the existing Engine Hub. The atmosphere is initialized and centrally budget-managed but its visual root remains hidden to preserve the approved blank first-contact viewport.
- Added `docs/architecture/NU-ADR-002-unified-runtime-governance.md` and indexed it in the single project index.
- Browser execution, GitHub Pages deployment, network-transition tests and visual verification have not been performed in this work batch. Do not mark them passed.
- The 50% value is a cooperative N.U workload budget, not a physical reservation of CPU/GPU cores or system memory. Native Windows/Linux/macOS packaging and production graphics/audio/XR backends remain future work.


## Interactive view prototype work record (2026-12-22)

- Added `src/runtime/nu-scene-experience.js` and its stylesheet; registered it with the existing Engine Hub.
- Added first-person, third-person, focus-first, focus-third, cinematic and study presentation modes, view transition ramp, and a render-distance preview control.
- Revealed the existing Atmosphere Foundation for the first visual test; it remains the only sky/cloud/haze renderer.
- Added canonical specification `docs/architecture/NU-SPEC-004-interactive-view-render-experience.md` and indexed it in `docs/PROJECT-ENGINE-INDEX.md`.
- Current scene geometry/avatar are illustrative CSS placeholders, not production 3D assets. Focus is a vignette/softening effect, not true depth of field. Render distance is a visual scale policy, not chunk streaming/LOD. Study mode currently suppresses presentation but is not yet wired to pause the game kernel simulation.
- No browser/Pages visual acceptance test has been executed in this work batch. Verify deployed page and console before treating as passed.


## Camera/render preview update (2026-12-22)
- Added the 79-degree top-down view and subtle pointer-edge panning to the existing Scene Experience controller; refined smooth transitions.
- Updated the canonical interactive-view specification and project engine index.
- Existing modes retained: first person, third person, focus first/third, cinematic, study and render-distance control.
- The prototype uses CSS terrain/avatar presentation. Production 3D camera, actual world/avatar integration, real LOD/chunk streaming, depth-of-field, full game simulation pause and native VR rendering remain unimplemented.
- No browser or deployed Pages acceptance test has been run in this batch; user testing is required.


## Camera and render preview expansion (2026-12-22)

- Expanded the existing Scene Experience controller to v1.2.0: seven camera/presentation modes, edge-pointer easing, render-distance control capped by the Engine Hub budget, network-tier readout, reduced-motion handling and smooth pause/resume transitions.
- Expanded the visual test scene and responsive controls. First/third/top/focus/cinematic/study modes are exposed in the browser preview.
- Added canonical specification: `docs/architecture/NU-SPEC-005-camera-modes-and-render-governance.md`.
- This is a visual prototype: CSS terrain/player, CSS 79-degree view and CSS focus. Real 3D camera, LOD/chunk streaming, depth-buffer DOF, simulation pause and measured frame-time governor are not claimed as complete.
- Browser/Pages deployment tests have not yet been run in this work batch.


## Celestial Engine V8.2 visual-preview update (2026-12-22)

- Replaced the canonical standalone asset `src/celestial/celestial-layer-preview.svg` with V8.2: refined star/halo gradients, nebula texture, Milky Way band, Polaris north marker and Sun/Moon/planet art-direction anchors.
- Aligned runtime engine and stylesheet version labels to V8.2; retained the existing public API and runtime loading path.
- Added canonical handoff document `docs/CELESTIAL-ENGINE-V8.2.md`; project index updated with the authoritative asset/spec and unchanged first-contact policy.
- Preserved transparent overlay ownership: atmosphere owns sky/clouds/haze/scattering/horizon; celestial layer owns only celestial artwork. Semantic light channels remain disabled.
- Preserved XYZ: +X east, +Y up, +Z south, north=-Z; observer X=0.5609m, Z=2.0m; sea datum Y=0m; negative Y underwater. Eye height remains pending.
- This is a quality-discovery preview, not a live astronomical sky. Latitude/longitude/date-time, ephemerides, full camera projection (including roll), cloud occlusion and lighting adapter remain pending.
- Validation still required: XML parser, browser rendering, 0°/360° visual seam, mobile/desktop comparison, resize, performance and GitHub Pages acceptance. Do not mark visual acceptance complete. The public first-contact page remains unchanged/blank under the current product contract.


### Runtime activation audit note — 2026-12-22

- Source inspection of `index.html` shows Engine Hub registration and `hub.startAll()` for Atmosphere, Celestial and Scene Experience. The Celestial loader therefore appears wired to start at runtime; do not state that the public page is blank or that the celestial asset is unmounted without a deployed-browser check.
- `src/runtime/nu-scene-experience.css` also contains legacy decorative star/nebula/moon presentation classes. These may duplicate the canonical Celestial overlay. Their runtime visibility and stacking must be checked before visual acceptance.
- The source-level activation path is confirmed by inspection; the actual GitHub Pages appearance has not been browser-verified in this work batch. Resolve the product decision and remove duplicate decorative sky ownership in a separately tested change.


## Interactive camera/render test pass (2026-12-22)

- Added a seven-mode visual camera preview under the existing central Engine Hub.
- Increased edge-pointer camera sweep and added yaw-like panoramic steering.
- Changed scene RAF loop to stop scheduling while paused and resume after the transition delay.
- Study mode hides atmosphere and pauses the scene presentation.
- Limitations and browser acceptance checklist: `docs/architecture/NU-SPEC-006-interactive-camera-render-test-pass.md`.
- This is a CSS/SVG visual prototype, not yet a playable 3D scene. Browser and deployed-page verification remain pending.


## Celestial V8.3 work record (2026-12-22)

- Updated canonical preview metadata to V8.3 in `src/celestial/celestial-layer-preview.svg`; preserved transparent overlay, 360°×180° declaration, upper-hemisphere clip, north-facing first-person defaults, Polaris latitude dependency and disabled light channels.
- Added `docs/CELESTIAL-ENGINE-V8.3.md` as the unified team handoff; advanced `NU-SPEC-003` to V1.5; linked the handoff from the atmosphere foundation and project index.
- Observer reference remains provisional (X=0.5609m, Y=0m datum placeholder, Z=2.0m). Eye height is separate and pending. Y<0 is underwater; Y>0 is above sea level.
- Source audit: `index.html` wires Atmosphere, Celestial and Scene Experience to Engine Hub. Legacy Scene Experience CSS still has independent star/nebula/moon visuals; duplicate ownership must be resolved. Deployed first-contact appearance requires browser verification.
- No XML parser/CI, browser screenshot, 360° seam, mobile, performance, ephemeris, camera-projection or cloud-occlusion test was run in this work batch. Do not mark visual acceptance complete.


## Interactive camera and world runtime expansion (2026-12-22)

- Expanded the existing Scene Experience controller in place with pointer-lock mouse look, yaw/pitch camera steering, edge-pointer fallback, live local clock/date, engine-count and yaw diagnostics.
- Added N.U-owned local time/calendar engine at `src/world/nu-time-engine.js` and Earth day-phase engine at `src/world/nu-earth-engine.js`; both are loaded and registered once through the existing Engine Hub.
- Extended the existing scene styles with a runtime HUD and day/night brightness response. Existing first/third/top-79/focus/cinematic/study modes and render-distance control remain.
- First-person/third-person and top-down views are presentation prototypes. Scene/avatar are CSS placeholders; mouse-look rotates the visual scene, not a production 3D world camera. Focus is not depth-buffer DOF; render distance is not world-space LOD/chunk streaming; Earth phase follows device-local time, not geographic solar ephemeris.
- The 50% budget remains cooperative N.U workload policy, not physical reservation of hardware resources.
- Browser runtime, pointer-lock compatibility, mobile/touch, visual screenshots, performance/FPS, GitHub Pages deployment and console tests are still pending. Do not mark visual acceptance as passed.


## Celestial V8.4 preview update (2026-12-22)

- Updated the existing canonical SVG asset `src/celestial/celestial-layer-preview.svg` in place to V8.4; no parallel engine, duplicate preview path or new camera controller was created.
- Refined the transparent upper-hemisphere composition with periodic 360° star, dust, Milky Way and nebula tiles. Atmospheric Foundation remains the sole owner of sky, clouds, haze, scattering, horizon and lighting.
- Recorded the unified world contract: +X east, +Y up, +Z south, north=-Z; sea/ocean datum Y=0m; negative Y underwater; positive Y above sea level. Observer remains (0.5609, 0, 2.0)m with eye height pending.
- Default preview camera remains first-person, facing north/-Z at yaw/pitch/roll 0°. Polaris is latitude-dependent; its fixed SVG anchor is preview-only.
- Updated the existing canonical documents: NU-SPEC-003 V1.6, the Celestial V8.4 integration record, PROJECT_INDEX and ATMOSPHERE-360-FOUNDATION.
- Updated only the existing engine/style version labels to V8.4; runtime camera behavior remains the existing partial panorama pan.
- Validation in this work batch: source structure reviewed; no live browser render, XML CI run, screenshot, 0°/360° seam test, mobile test, camera-space projection, cloud occlusion, ephemeris or lighting test has been executed. Do not mark visual acceptance as passed.


## Reliability refinement — 2026-12-22

- World Time Engine advanced to v1.1: drift-corrected second-boundary scheduling, hidden-tab timer suspension, immediate visibility-resume refresh, richer local calendar/timezone metadata, isolated listener failures and runtime diagnostics.
- Earth Environment Engine advanced to v1.1: idempotent lifecycle, shared-clock subscription, smooth daylight/twilight signals and a documented local-time visual-proxy boundary. It is not a geolocated or scientific solar model.
- Both engines retain the existing Engine Hub registration; no parallel scheduler or resource manager was introduced.
- Browser execution, DST/timezone edge cases, background-tab recovery, mobile behavior and GitHub Pages deployment are not yet verified. These remain acceptance gates, not completed claims.

## Runtime quality refinement — 2026-12-22

- Scene Experience input was extended in place: mouse pointer-lock, touch-drag yaw/pitch, and keyboard navigation (arrows/WASD; bracket keys adjust requested render distance). Pitch is clamped and pointer-lock is released during teardown.
- Render detail is now capped by the scene's central Engine Hub budget, with a conservative low-quality fallback before a budget is available.
- Added touch-safe and keyboard-focus styling. These are source-level changes; no browser/device test or measured FPS claim is made in this work batch.
- The world remains a CSS-based visual prototype. True 3D projection, production renderer, depth-buffer focus, geometry LOD/culling, scientifically located sun/sky and weather simulation remain unimplemented.
- Canonical test boundary: docs/architecture/NU-SPEC-006-interactive-camera-render-test-pass.md.


## Operational input correction — 2026-12-22

- Corrected a scene hit-testing defect: the visual world surface now explicitly accepts pointer/touch events; decorative children remain input-transparent and the overlay root remains click-through.
- Added an accessible role, keyboard focus target and a clear mouse interaction hint to the world surface.
- This improves the existing Scene Experience prototype without adding another camera controller or resource manager.
- Source and documentation were updated together. No live browser, mobile device, pointer-lock, accessibility audit, Pages deployment or FPS test has been executed in this work batch; runtime acceptance remains pending.


## Runtime quality refinement — 2026-12-22 (v1.3)

- Scene Experience input hardening: added a Home-key camera reset, viewport-resize yaw alignment, blur-safe pointer/drag reset, and an explicit pointer-lock failure fallback message. Existing mouse, touch and keyboard routes remain under the same controller.
- Earth Environment v1.2 now uses smooth dawn/day/dusk transitions (05:00–07:00 and 17:00–19:00 local-clock proxy windows) instead of a sinusoidal curve that began daylight at 50% at sunrise/sunset. This is a presentation curve, not astronomical solar altitude.
- No new manager, renderer, scheduler or calibration path was introduced.
- Source-level changes only in this batch. Browser interaction, timezone/DST behavior, visual screenshots, accessibility, measured frame pacing and GitHub Pages deployment remain unverified.


## Top camera visual correction — 2026-12-22

- Replaced the old full-screen 79° CSS tilt with a dedicated overhead terrain composition (contour rings, centered ground clearing, compact avatar marker, yaw orientation).
- Top mode now suppresses sky-only decoration to avoid a distorted horizon/space view in the overhead camera.
- This improves visual direction only; it is not a true 3D 79° camera. Desktop/mobile browser acceptance remains pending.


## Visual declutter and render-cost reduction — 2026-12-22 (v1.4)

- Removed the Scene Experience's duplicate stars, nebula and moon decorations. The Atmospheric Foundation and Celestial overlay remain the sole owners of sky/celestial presentation.
- Removed the extra full-screen vignette and the Scene Experience's competing opaque sky gradient in first/third-person views; the scene background is transparent so the canonical sky layers remain visible.
- Kept terrain silhouettes/ground and the optional third-person avatar marker because they communicate the active camera/world view. Overhead mode retains its dedicated terrain-map composition.
- This reduces redundant DOM layers, gradients, blur/filter work and competing visual layers. No numeric FPS/GPU saving is claimed; measure on target devices.
- Browser screenshots, visual acceptance and deployed Pages state remain unverified.


## Camera-to-celestial integration correction — 2026-12-22

- Root cause of stationary celestial artwork: NUCelestialEngine already exposed setCamera({yawDeg,pitchDeg}), but the Scene Experience controller never forwarded its live camera state to it. The scene controller moved its own CSS terrain preview while the separately mounted celestial overlay retained its default north-facing camera.
- Connected the existing Scene Experience camera to the existing Celestial Engine. Initial camera state, pointer-lock mouse-look, touch drag, keyboard steering, Home reset and the smoothed edge-steering frame loop now forward yaw/pitch to NUCelestial.setCamera(); no duplicate camera or celestial engine was added.
- The Celestial Engine's current equirectangular panorama translation now responds to yaw, so celestial artwork should move across the viewport as the view turns. Pitch is still a vertical panorama offset, not a perspective-correct 3D projection. The SVG objects remain art-direction preview anchors, not live astronomical ephemerides. Terrain is still CSS presentation and is not yet a unified 3D world.
- Acceptance required: verify 0°/90°/180°/270°/360° and seam continuity; confirm stars/galaxy/illustrative bodies move with camera; test pointer-lock, touch, keyboard and Home reset; inspect top/study mode, resize and mobile; confirm no duplicate sky ownership. No browser execution or deployed-page verification is claimed by this source update.


## Camera-to-world motion correction — 2026-12-22

- Root cause: the camera controller changed its own CSS terrain preview, while the independent sky/celestial presentation layers did not share a robust camera viewport update. The earlier celestial adapter translated a clipped SVG group; this was insufficiently reliable as a visible camera projection.
- Celestial Engine V8.5 now advances the equirectangular viewBox across its three-tile 360° panorama from camera yaw and adjusts vertical view from pitch.
- Atmospheric Foundation V6.1 now accepts the same camera yaw and offsets far, mid and near cloud layers with depth-scaled parallax. Existing cloud drift animation is retained through the independent CSS translate property.
- Scene Experience V1.5 forwards the same yaw/pitch state to both existing engines. No duplicate camera, atmosphere or celestial engine was added.
- This is still a panoramic 2D camera presentation, not perspective-correct 3D geometry. Celestial objects remain illustrative preview anchors; scientific ephemerides and a unified 3D terrain/world renderer remain unimplemented.
- Acceptance: test yaw 0/90/180/270/359/360, confirm stars and celestial artwork move continuously, confirm cloud parallax and drift coexist, test pitch up/down, Home reset, pointer lock, touch, keyboard, top/study modes, resize and mobile. Browser/deployed Pages acceptance remains pending.


## Shared world-camera correction — 2026-12-22 (V1.6)

- Root cause: camera yaw was forwarded to the celestial panorama, but atmospheric camera movement only translated selected cloud layers. The base sky gradient, depth, haze, shadow and other atmosphere layers therefore remained screen-locked.
- Atmospheric Foundation V6.2 tiles every owned SVG atmosphere layer across three adjacent 1920-unit panorama segments and drives the complete atmosphere through a shared 360×180 equirectangular SVG viewBox. Both yaw and pitch use the same camera state as Celestial V8.6.
- Removed competing cloud-only camera translation to prevent a second, inconsistent camera offset. Existing cloud drift animation remains.
- Scene Experience V1.6 broadcasts the normalized camera state as nu:camera-change in addition to forwarding it to the existing sky and celestial adapters.
- This corrects shared panoramic motion for sky, clouds, haze, shadow, texture and celestial preview artwork. Terrain/character remain CSS placeholders, not unified 3D geometry.
- Acceptance: rotate through 0/90/180/270/359/360; confirm all layers move without blank seams; pitch up/down; inspect mobile, reduced motion and resize. Browser execution and live Pages verification remain pending.


## Full-scene camera motion correction — 2026-12-22

- Root cause refined: the atmospheric cloud pattern repeated identically every 1920 SVG units, so changing the equirectangular viewBox often showed the same cloud arrangement. In addition, the CSS terrain preview did not consume the yaw-shift variable produced by the camera controller.
- Atmospheric Foundation advanced to V6.3: cloud pattern now spans a distinct 3840-unit panorama with a second 180-degree cloud sector, making yaw changes visually distinguishable while retaining the existing 360-degree viewBox camera and three-tile seam strategy.
- Scene Experience CSS now pans the wide far/mid terrain silhouettes and ground opposite camera yaw. Top-down map mode is excluded and retains its own yaw-oriented composition.
- This remains a 2D panoramic/CSS presentation. No true 3D world-space rotation or physical camera projection is claimed.
- Acceptance: rotate in 15° increments through a full 360°; verify clouds, galactic artwork, ridge silhouettes and ground respond; check no blank edge at 0°/360°; compare all camera modes and mobile widths. Browser and deployed Pages acceptance remain pending.


## Placeholder terrain removal — 2026-12-22

- Removed the invented ridge silhouettes, ground disc and top-view terrain rings from the Scene Experience. These were visual placeholders, not defined or approved world/terrain content.
- Removed the camera-yaw translation that existed only to move those placeholder terrain layers. Camera yaw continues to drive the atmosphere and celestial presentation through their existing adapters.
- The top camera mode remains a camera mode, but no fabricated overhead terrain/map is displayed. The actual terrain, mountains, ground materials, scale and world coordinates remain undefined and are not represented in the UI.
- The atmospheric cloud-panorama improvement is retained; it does not define landforms or terrain.



## Canonical engine architecture decision (2026-12-22)

Decision record: docs/architecture/NU-ADR-003-engine-domain-and-budget-architecture.md (accepted target architecture).

- Calibration Engine: single authority for host capability estimation, calibration/cache, resource allocation, monitoring and fixing. No per-engine hardware calibration.
- Language Engine: shared localization service. English is the project/site default. Persian is never auto-selected and is enabled only on explicit user request. Other locales are opt-in; user-facing strings remain keyed and local dictionaries remain offline-capable.
- World Engine: baseline allocation 50% of the usable N.U cooperative budget. Owns time/calendar/seasons/location, world events and historical observances, cosmos/celestial bodies, lighting, atmosphere/weather/clouds, environmental detail and ambient sound.
- Gameplay Engine: baseline allocation 50% of the usable N.U cooperative budget. Owns interactions, economies, actions/reactions, gameplay rules, behavior and game events.
- Camera Engine: shared cross-domain service with no independent third budget. Charge camera work to World, Gameplay or both according to the work/data consumed; prevent double counting. Modes remain extensible.
- The 50/50 split is a cooperative scheduling policy, not physical CPU/GPU/RAM reservation. The host/runtime safety overhead is outside the split. Calibration Engine may temporarily rebalance under pressure with a recorded reason and baseline restoration.
- Existing modules are to be mapped into these domains through the existing single Engine Hub; do not create duplicate engines. Documentation decision is accepted; runtime budget grouping/migration and browser/native acceptance are not yet claimed complete.

### Architecture alignment work still required
1. Audit Engine Hub registrations and map each existing engine/subsystem to World, Gameplay, shared Camera or platform/core services.
2. Implement explicit parent-domain accounting so World and Gameplay receive the baseline split and child engines share their parent's allocation without double-counting.
3. Attribute Camera Engine workload to the relevant parent domain(s), with bounded shared accounting.
4. Ensure the Language Engine boots in English regardless of browser locale or stored Persian preference; Persian requires an explicit user action/request.
5. Add tests for 50/50 accounting, temporary rebalance/restoration, no duplicate allocations, language boot behavior and offline locale availability.
6. Verify cache reuse, recalibration, network degradation, browser/device behavior and native-host parity before marking acceptance.


## Hierarchical calibration and camera policy work record (2026-12-22)

- Updated the canonical budget model to two nested 50/50 splits: Macro/Micro Rendering, then World/Gameplay inside each tier. Each of the four leaf domains receives 25% of the stable N.U rendering budget; child engines divide only their own parent leaf.
- Reworked the existing Resource Manager to expose group/domain allocation trees and require child engines to register under an explicit rendering parent. The Engine Hub now forwards parent-domain metadata.
- Changed normal launcher boot to force a fresh browser capability calibration on every page entry/reload. Cache read/write remains available to other controlled calls, but normal entry bypasses the cached profile. This is a temporary development burden until the background/world renderer is complete and user-controlled render/calibration controls can replace it.
- Mapped existing modules into macro-world, macro-gameplay, micro-world and micro-gameplay leaves. Language is a shared service outside the rendering budget; runtime UI labels were switched to English.
- Added a camera visibility-policy scaffold: mode-specific frusta, 45-degree first-person horizontal FOV, a 15-degree guard band, and visible/prewarm/math-only classification. A bounded motion-scale API is connected from Scene Experience to game-kernel physics; measured render-backlog input and actual player-body activation remain pending.
- Important boundary: current browser calibration estimates exposed capabilities; it is not a GPU stress benchmark or physical CPU/GPU reservation. The current scene remains a panoramic/CSS prototype. World-object culling, a real render queue, measured movement-pressure source, terrain/building collision and the full 3D renderer are not complete.
- Added hierarchical allocation browser assertions. GitHub Actions and real browser/device acceptance must be checked before claiming tests passed.


### Follow-up correction — stable hierarchy and camera attribution (2026-12-22)

- Network tier changes no longer shrink the base hierarchical allocations; they remain quality/network signals and cannot distort the defined 50/50 macro/micro and World/Gameplay ownership ratios.
- Increased stored budget precision so the 50% stable budget matches the evaluated capacity without three-decimal rounding drift.
- Added four virtual Camera workload entries, one in each leaf domain. The shared camera receives separate World and Gameplay pool totals; it does not create an independent budget.
- Expanded browser assertions for camera visibility classes and split camera pools. Automated execution and real browser acceptance remain pending.


### Movement-governor foundation (2026-12-22)

- Connected the Scene Experience render-pressure event to the platform-neutral game kernel.
- Physics now exposes a smoothed motion-scale target for bodies explicitly marked motionControlled; gravity and the fixed simulation timestep are unchanged.
- The governor is bounded between 0.65 and 1.0. It only activates when a renderer supplies pressure through the Scene Experience API; no actual renderer backlog/FPS source or player movement body is connected yet.
- Added browser-test assertions for gradual movement scaling and fixed-step preservation. Real browser/device acceptance remains pending.


### Budget callback lifecycle correction (2026-12-22)

- Resource Manager now notifies every registered child callback whenever hierarchical allocations are recalculated, including calibration and network-tier changes.
- Engine Hub records the new allocation without redundantly calling setBudget a second time; resource-managed engines receive one authoritative budget callback from the manager.
- Browser assertions now verify callback delivery across registration and allocation.


### Diagnostics exposure (2026-12-22)

- Resource Manager status now exposes group budgets, domain budgets and the full allocation tree for diagnostics and future user-facing controls.
- Camera changes now publish the active frustum/guard-band policy so world renderers can consume the same camera visibility contract.


### Mode-specific camera composition (2026-12-22)

- Camera policy now publishes distinct composition priorities: first-person forward world, third-person avatar/near-ground with horizon at 0.34 and reduced sky, overhead ground/world-map priority, and study reading-surface mode.
- Browser assertions cover third-person and overhead policy metadata. Actual 3D framing remains dependent on the future world renderer.


### Verification snapshot (2026-12-22)

- The Resource Manager browser-test script was executed in an isolated JavaScript runtime with a minimal mocked DOM/storage host: all 22 assertions passed, including exact budget ratios, callback lifecycle, camera zones, camera budget attribution, and gradual movement scaling. This is not a real target-browser test.
- GitHub Actions JavaScript syntax checks, resource-manager test-page script syntax, and the updated Celestial V9 XML metadata validation passed in native-core run 51131740609.
- That workflow failed during the Rust native-core test step and skipped the release build; the Rust source tree was not modified in this work batch. Native test/build acceptance is therefore not passed.
- GitHub Pages deployment for the latest source/docs state was still in progress at the last status check. Do not claim the public site has received or visually accepted this update until deployment completes and the browser is checked.


## Shared audio, lighting and camera workload update (2026-12-22)

- Camera, Audio and Lighting are shared support engines, not extra fixed budget pools. Each receives four virtual allocations from Macro World, Macro Gameplay, Micro World and Micro Gameplay.
- Existing Audio Engine was upgraded in place to v2.0: listener-centred 360-degree near/far/very-far/inaudible classification, distance attenuation, left/right pan, partial/full occlusion, priority-based voice selection, local AudioBuffer injection, loop synchronization and explicit user-gesture unlock.
- Environmental mix descriptors now respond to biome, settlement, population/activity, weather, wind and day phase. This is a soundscape policy/mix description; actual city/weather/wildlife sound assets and world-state feeds are not yet connected.
- Audio budget is combined from its four virtual entries. It does not create a fifth pool or take a fixed share outside the hierarchical economy.
- Browser audio playback remains opt-in after a user gesture. No sound is emitted automatically at first contact.


### Per-domain audio and lighting enforcement (2026-12-22)

- Audio source voice selection is capped separately by Macro World, Macro Gameplay, Micro World and Micro Gameplay allocations; zero global or leaf budget prevents playback from that pool.
- Lighting sources now declare World/Gameplay ownership and Macro/Micro tier. Light selection is independently capped by the matching leaf allocation; legacy single-budget callers retain a Micro World fallback.
- Isolated JavaScript smoke checks passed for audio zones, occlusion, pan, ambient mix, zero-budget silence, and lighting per-domain selection. JavaScript syntax checks passed for audio, lighting and launcher boot; the committed audio test script syntax is valid.
- GitHub Actions run 51135976193 was still executing the JavaScript check at last inspection; run 51136040471 was queued for the latest audio-test correction. Do not mark CI or Pages deployment complete until those runs finish.
- Actual browser audio playback, listener transform, city sound assets, world-state event feed, geometry occlusion and native audio remain pending.


### Shared environment synchronization (2026-12-22)

- Audio and Lighting subscribe to the existing Earth Environment event and initialize from the current Earth phase at startup. Audio updates its ambient day-phase descriptor; Lighting exposes daylight/twilight/phase to its renderer packet.
- This establishes a common day/night signal. Full weather, settlement/city activity, world geometry, sound assets and graphics/atmosphere orchestration remain dependent on future world-state providers.
- Isolated runtime smoke checks passed for audio/lighting domain caps and syntax. GitHub Actions run 51136533134 completed: JavaScript syntax, the Audio Engine 13-assertion test, the Lighting Engine 27-assertion test and Celestial SVG validation passed. The run then failed in the pre-existing Rust lighting test deterministic_selection_prefers_near_and_stable_id (maximum light count reached); native Rust files were not changed in this work batch. The release build was skipped. GitHub Pages deployment for the latest documentation commit remains pending.


## Hierarchical calibration and render pacing update (2026-12-22)

- Confirmed and made explicit the temporary entry rule in the launcher: `calibrate({force:true, reason:"page-entry-temporary-policy"})` runs on every page entry/reload and bypasses a valid cached profile. Resource Manager status now reports calibration source/reason and the four-level allocation policy.
- Formalized the budget economy: the stable N.U render envelope is 50% of the device capability score; Macro and Micro each receive 50% of that envelope; World and Gameplay each receive 50% within each tier. Each of the four leaves therefore starts at 25% of the stable N.U envelope before weighted child-engine allocation.
- Added the shared Speed Engine (`src/runtime/nu-speed-engine.js`) and registered it in Engine Hub. It receives a normalized 100% pacing envelope and publishes 50% visual / 50% audio allowances. This is scheduling metadata, not a second hardware reservation.
- Existing Camera, Lighting and Audio allocations remain attributed to their World/Gameplay and Macro/Micro parent leaves. Camera is not a separate resource pool; Audio audibility remains 360-degree and independent of visual frustum.
- Camera policy already classifies targets as visible, prewarm or math-only for the active view mode. The full object-level no-draw enforcement is still pending a real 3D render-target registry, streaming/LOD and renderer queue adapter.
- The background/world render policy remains temporary until the world is complete and user controls are available. At that point entry calibration should switch to cached-profile reuse unless explicitly requested or invalidated.
- No claim is made that GPU/CPU time is physically reserved or that the Speed Engine has completed real task time-slicing; those require renderer/audio queue integration and measured device tests.


## Calibrated concentric camera interaction (2026-12-22)

- Resource Manager capability samples now include viewport width/height, physical screen dimensions and device pixel ratio.
- Scene Experience refreshes live viewport metrics on resize and exposes the calibration viewport in camera policy/status.
- Implemented four concentric pointer zones: 12% central dead zone, 12–34% soft steering, 34–48% progressive frame acceleration, and 48–62% bounded pre-render guard band (radii normalized to half the shorter viewport dimension).
- Added subtle concentric on-screen guides and a live zone readout. Pointer-lock mode uses a virtual pointer and follows the same zone logic; touch drag remains direct.
- This implements camera input zoning, not world object streaming. Coarse-to-fine pre-render, actual GPU queue measurement, and object-level no-draw enforcement remain renderer dependencies.
- Updated NU-SPEC-007 as the canonical interaction and viewport calibration contract. Browser/mobile/Pages acceptance remains pending.


## Cosmos Lab WebGL preview — 2026-12-22

- Added a standalone user-test route at `cosmos.html`; the existing main launcher is not replaced.
- Added `src/cosmos/nu-cosmos-preview.js`: WebGL 1 GPU point rendering, deterministic seeded 3D star positions, perspective/view matrices, pointer/touch look, wheel and keyboard zoom, density control, fullscreen and WebGL-unavailable fallback.
- Added `tests/nu-cosmos-preview.test.js` for deterministic star generation, finite geometry, perspective matrix and camera view translation.
- Added `docs/NU-TEST-002-cosmos-preview.md` with scope, limitations, automated checks and manual browser/device acceptance steps.
- Updated the native-core workflow to syntax-check and run the Cosmos core test on relevant PRs.
- Current status: implementation committed to feature branch; GitHub Actions and real-browser/Pages acceptance pending. The point cloud is procedural, not a scientific star catalogue or a production astronomy/renderer system.


## Product boundary correction — main entry is not the game (2026-12-22)

- The NUGS root page is the first-contact engine/world experience, not a playable game and not the Open World game launcher.
- Removed the temporary island, player marker, collectible fragments, beacon objective, WASD movement loop, touch movement pad and quest HUD from the root scene.
- The active experience is now a spherical interior/hamster-sphere visual environment for testing the already-defined camera modes, calibrated concentric pointer zones, atmosphere/lighting layers and render/resource behavior.
- Do not add gameplay, missions, economy, character controls, quests, tutorial text, menus or an assumed game layout until the owner completes and explicitly approves the root-page layout and game specification.
- Open World is the eventual game direction; its game content and launcher entry are separate future work and must not be inferred from this engine test surface.
- Existing camera, calibration, atmosphere, celestial, lighting, audio and runtime modules remain in place. No source was copied from other repositories.
- This change intentionally removes only the undefined game experiment; it does not delete defined engine systems or the standalone Cosmos Lab preview route.


## Latest work record (2026-12-23) — NU-SPEC-009

- Applied the requested first stage: the root page is configured to display only a pure black void.
- Reused the existing Scene Experience camera surface. No new camera or rendering engine was created.
- Atmosphere and Celestial remain registered in the existing Engine Hub but are disabled at startup for this stage; their source files and assets are retained.
- Hidden all Scene Experience visual children, controls, and runtime HUD while keeping the full-screen camera input surface.
- Observer translation is not introduced. The existing camera look path remains the only intended movement.
- Added docs/architecture/NU-SPEC-009-black-void-first-person-stage.md and docs/NU-TEST-004-black-void-first-person.md.
- Browser deployment, refresh, touch input, and runtime acceptance have not yet been verified.

- Corrected an existing missing listener-cleanup registration in the shared Scene Experience controller after the first Actions run exposed a JavaScript syntax failure. This retains the existing camera and removes event listeners through its existing cleanup list. Follow-up CI is pending.


## Latest work record (2026-12-23) — NU-SPEC-010

- Added the first-contact entry window before the black-void scene. It uses the existing runtime-ready signal and waits for both browser load and N.U runtime readiness.
- Added a CSS-only repeating box-open / box-emerge / fade / close animation. No new engine, renderer, calibration manager, external dependency, image or network request was introduced.
- After readiness, the only visible text is “Enter World”. Explicit activation removes the window and reveals the existing black void.
- Historical N.U Launcher calibration styling was inspected for visual direction; no old source files or code were transferred.
- Added NU-SPEC-010 and NU-TEST-005 and indexed them in PROJECT_INDEX.
- GitHub Pages deployment, browser visual acceptance, mobile/touch, keyboard and reduced-motion checks remain pending.


## Entry Gate relay integration (2026-12-23)

- Owner explicitly approved direct integration; no additional animation approval gate remains.
- The root Entry Gate owns the animation. The two-box relay is implemented in the existing shared stylesheet and existing markup location.
- Internal editor/tool locations are intentionally omitted from this public status page; no public lab page is retained in NUGS.
- Runtime and camera architecture remain unchanged. Real browser, mobile and deployed Pages verification remain pending.

## Loader motion correction (2026-12-23)

- Updated the temporary visual-review loop: source box opens; a smaller cube emerges on its right; it travels horizontally right-to-left into center, grows to full size, and opens as the next box while the source shrinks/fades.
- Removed the prior toward-viewer / vertical-pop choreography from the active preview override.
- Motion is CSS-only on the screen plane; camera and observer remain stationary.
- Browser visual acceptance and Pages deployment verification remain pending.


## Loader choreography refinement (2026-12-23)

- Reworked the preview to use an illustrative invisible-floor baseline.
- The centered box rests on the baseline; its lid opens upward toward the top of the display.
- A smaller cube springs upward, travels left toward the baseline, while the old box subtly drifts right and fades away.
- The incoming cube reaches the baseline as the previous box disappears, then scales up at center to become the next box.
- No toward-viewer depth motion is used. The apparent follow is a restrained screen-space tracking effect within the loader; world camera remains unchanged.
- Owner visual approval and deployed Pages verification are pending.


## Latest loader refinement — repeating carton relay (2026-12-23)

- Removed the illustrative floor/baseline entirely; it was descriptive only and must not appear.
- Added a slight semi-profile perspective.
- Added a cardboard lid/flap sweep intended to travel left, upward, then right in a semicircular opening gesture.
- Incoming box springs upward from inside, follows a curved arc, and advances left; predecessor subtly drifts right and fades.
- Incoming box lands at the central focal point, scales to full size, and takes over the predecessor's role so its own lid opens and ejects the next box.
- Loop intent is continuous right-to-left progression with central focus; no forward/depth jump and no world camera movement.
- CSS update commit: a366a3901354efda207cee0bad407ef453627da3.
- Owner visual approval and live Pages verification remain pending.


## Continuity correction (2026-12-23)

- Owner identified visible teleport/reset of the first box as unacceptable.
- Latest CSS pass removes the old box's visible return-to-center and holds the predecessor off-stage after it fades; incoming box moves from right toward the centered focal point.
- Lid choreography now distinguishes the floating rear/right lid and carton flaps, plus an inner tongue that extends outward only after the lid is raised.
- No floor or baseline is shown.
- CSS commit: dfac2d841863a2e35aa692a747ad39028158b523.
- This remains an unapproved animation iteration. Because the current markup has only two box elements, a genuinely seamless indefinitely chained relay may require staggered/recycled instances; do not claim final continuity until browser-tested and owner-approved.


## Box relay review implementation (2026-12-23)

- Internal editor/tool locations are intentionally omitted from this public status page; no public lab page is retained in NUGS.
- The preview uses exactly two reusable box elements with phase-offset CSS animation; no growing chain or dynamically created boxes.
- Replaced conflicting motion descriptions in `docs/architecture/NU-SPEC-010-entry-window-and-box-calibration-loader.md` with the current authoritative two-box choreography, three-quarter view, carton flaps, right-to-left handoff, and strict simplicity constraints.
- Updated `docs/NU-TEST-005-entry-window-and-box-loader.md` with a focused owner-review procedure.
- Internal editor/tool locations are intentionally omitted from this public status page; no public lab page is retained in NUGS.

## NU-SPEC-010 choreography rebuild (2026-12-23)

- Replaced the previous review animation timing because it did not satisfy the documented handoff: the outgoing parent and incoming child could both disappear at the handoff, the child path was discontinuous, and the box could visually reset.
- Rebuilt the Entry Gate motion as a 14-second, two-instance alternating relay. One instance is the open parent while the other is the single small child; their roles exchange at the half-cycle.
- The parent opens its lid and attached carton flaps, drifts out through the right edge and fades. The child is occluded behind the parent at emergence, rises, follows a curved leftward arc, returns to center and scales to full size. The full-size center pose is identical at the loop boundary.
- Retained exactly two markup instances, the monochrome three-quarter cardboard construction, fixed camera and zero-floor/effects constraints. No JavaScript animation loop, new renderer or generated nodes were added.
- Source commit: `8ffa8a5aee4684f2aebfe4e322da320133bee9ed`.
- This is a source-level correction, not visual acceptance. Desktop/mobile deployed-browser testing across five handoffs remains pending; do not mark NU-TEST-005 accepted yet.

### Carton construction correction (2026-12-23)

- Corrected the carton net geometry so the lid spans the top opening, the rear flap hinges from the rear edge, and both side tabs and the front tongue are attached along their respective box edges.
- The closed flaps lie over the top opening; their opening poses articulate away from the opening as connected cardboard panels. No decorative effects or ground elements were introduced.
- CSS source commit: `bca09d97c698f280c822ccce0959664bb3e4c2d3`.
- Browser inspection is still required; this source correction is not a visual pass.


## Entry Gate lifecycle and motion recovery (2026-12-23)

- Removed the preview-only marker from the production Entry Gate markup.
- Added the documented readiness-gated `Enter World` control: it appears only after both browser `load` and `nu:runtime-ready`; activation fades/removes the gate and exposes the existing black-void first-person stage.
- Found and removed three box-specific `prefers-reduced-motion` rules that forcibly set the boxes to `animation:none`/static transforms. The box relay now remains animated on systems with reduced-motion enabled, as explicitly required by the owner; unrelated application motion policy is unchanged.
- HTML commit: `e0fa7246ba729758d7ab8f8580f76b2b81ad4aba`; CSS commit: `024d64f8f220790916d6f13096edb14cf6603d44`.
- Source readback and structural checks are pending. Real browser and Pages verification remain pending; do not mark acceptance.


## Iterative visual-review implementation — 2026-12-23

- The owner directly instructed that the animation be implemented in the real Entry Gate and published for review; the former document-only/no-implementation gate is superseded.
- First source correction: removed the reduced-motion rule's forced `.nu-box` opacity of `1!important`, which blocked the outgoing box's fade keyframes. The relay animation itself remains active for reduced-motion users.
- No keyframe timing, box geometry, markup, entry lifecycle, black-void stage, camera/runtime modules or unrelated styles were changed in this correction.
- Detailed motion baseline and revision history are retained in the private canonical motion record. Iterative review is authorized; visual acceptance remains pending.
- Real-browser and deployed Pages verification remain required before claiming the visible result is correct.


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


## Active motion definition — NUGS-ANIM-STEP-BY-STEP-003

The active path is A (right) → B (middle) → C (left) → A, with all three legs animated. Square A starts first; square B follows the same complete route one landing later. The previous 4.8s midpoint-only/occlusion choreography is superseded because it interrupted route traversal. CSS source commit: `f4660cf8a5492b22c007600e96ed3429bab8f20d`. Browser verification pending.


## Active motion — NUGS-ANIM-STEP-BY-STEP-004

Strictly right-to-left relay: square A point A(right)→B(midpoint), square B A→B, square A B→C(left), square B B→C. Then square A exits/fades beyond left; square B follows; both reappear invisibly at right. No visible left-to-right movement and no C→A return. Source commit: `88aacbaa26f9c29a594a46f9b3dcafbf1d1584c2`. Browser/deployment verification pending.
## Current terminology and verification — NUGS-ANIM-STEP-STOP-004 (2026-12-23)

- Correct behavior name: **Step–Stop / قدم–مکث**. Step = قدم/پرش از یک نقطه به نقطهٔ بعد؛ Stop = مکث کوتاه در نقطهٔ فرود. فرود و مکث دو مفهوم جدا هستند.
- Stable historical ID remains `NUGS-ANIM-STEP-BY-STEP-004`; the corrected semantic alias is `NUGS-ANIM-STEP-STOP-004`. The handoff filename is intentionally unchanged for continuity.
- The current CSS route remains strictly A(right)→B(midpoint)→C(left), with A leading B; both exit/fade left and re-enter hidden from the right. No route/keyframe values were changed in the terminology correction.
- CSS comment-only commit: `4067129021776ee85c0de989a049767777a80e5a`.
- Deployment check: no push workflow run was returned for animation commit `88aacbaa26f9c29a594a46f9b3dcafbf1d1584c2` or current documentation head. The GitHub Pages URL could not be fetched in this session. Deployment is UNVERIFIED.
- Real-browser animation test was not executable in the available session; desktop/mobile five-cycle acceptance remains OPEN. No visual success is claimed.



## Latest work record — NUGS-ANIM-STEP-STOP-005 (2026-12-23)
- CSS-only: square A repeats midpoint B → left C with a visible leap, landing and hold; hidden reset to B.
- Square B remains parked at midpoint B. Exactly two existing square nodes remain.
- No visible rightward return; baseline, Entry Gate markup, lifecycle and runtime unchanged.
- Source change recorded; Pages deployment and real-browser visual acceptance remain NOT VERIFIED.


## Latest role swap — NUGS-ANIM-STEP-STOP-006
- Square B performs the existing B→C leap, landing, hold and hidden reset.
- Square A is parked at midpoint B.
- Trajectory, timing and scene/runtime structure are unchanged.
- Browser visual acceptance and Pages deployment remain unverified.


## Latest scene focus — NUGS-ANIM-STEP-STOP-007
- Added horizontal frame-follow synchronized to active square B's existing 3.6s B→C animation.
- Square B is kept near horizontal center by panning the entry-window frame; square A remains parked relative to the scene.
- Square path, leap, landing, hold, hidden reset and cycle timing are unchanged.
- Deployment and real-browser visual acceptance remain unverified.


## Tracking correction — NUGS-ANIM-STEP-STOP-008
- Fixed the entry frame in place; removed camera animation from `.nu-entry-window`.
- The baseline/stage is extended and pans beneath square B so the line/frame edge does not run out during tracking.
- Square B stays horizontally centered, leaps from B, lands and holds at C, then resets invisibly to B before the next leap.
- Existing 3.6s cycle retained. Real-browser visual acceptance remains pending.


## آخرین اصلاح Tracking — NUGS-ANIM-STEP-STOP-009
- مربع B فقط یک پرش B→C انجام می‌دهد؛ پرش دوم و بازگشت نامرئی حذف شدند.
- پس از فرود در C، مربع B در همان نقطه ثابت می‌ماند؛ سن نیز در موقعیت نهایی Tracking متوقف می‌شود.
- انیمیشن یک‌باره با حفظ مدت ۳٫۶ ثانیه و ارتفاع اوج اجرا می‌شود.
- سورس/مستندات بازخوانی می‌شوند؛ آزمون بصری مرورگر و وضعیت انتشار جداگانه بررسی می‌شوند.


## اصلاح چرخهٔ Tracking — NUGS-ANIM-STEP-STOP-010
- پس از مکث مربع B در C، چرخه از B دوباره شروع می‌شود.
- هر دور دقیقاً یک پرش B→C دارد؛ پرش دوم حذف است.
- بازتنظیم C→B فقط در حالت کاملاً نامرئی انجام می‌شود.
- Tracking سن با مربع هماهنگ است؛ کادر ثابت و چرخه ۳٫۶ ثانیه‌ای حفظ شده‌اند.
- آزمون واقعی مرورگر/انتشار هنوز تأیید نشده است.


## اصلاح Tracking و تحویل لنگر — NUGS-ANIM-STEP-STOP-011
- مربع A مسیر B→C را کامل می‌کند و پس از رسیدن به C کاملاً محو می‌شود.
- پس از محوشدن A، مربع B از B به C می‌پرد؛ در C فرود و مکث می‌کند.
- پس از مکث، B فقط در حالت نامرئی به B چرخهٔ بعد reb​​ase می‌شود؛ در نتیجه C چرخهٔ قبلی، B چرخهٔ بعدی است.
- سن با مربع B حرکت می‌کند و هنگام بازتنظیم نامرئی به مبدأ برمی‌گردد؛ قاب ثابت می‌ماند.
- الگوی قابل‌استفادهٔ مجدد در کتابخانهٔ Danesh ثبت شد: NU-ANIM-TRACK-HANDOFF-001.
- تست مرورگر واقعی و انتشار Pages هنوز تأیید نشده‌اند.


## اصلاح توالی ثابت A و پرش B — NUGS-ANIM-STEP-STOP-012
- این اصلاح، توصیف و اجرای نادرست 011 را supersede می‌کند.
- مربع A در نقطهٔ C ثابت می‌ماند؛ هیچ حرکت افقی یا قوسی ندارد و هنگام پرش B در همان‌جا محو می‌شود.
- مربع B از نقطهٔ B به C در یک قوس می‌پرد؛ در اوج قوس A باید کاملاً محو شده باشد.
- B در C فرود می‌آید و همان مرز فرود/۱۰۰٪ چرخه، نمایش از ابتدا تکرار می‌شود؛ مکث یا بازگشت جداگانه اضافه نشده است.
- سن/خط مبنا ثابت است تا موقعیت A تغییر نکند.
- کد و کتابخانه بازخوانی شدند؛ مرورگر واقعی و انتشار Pages هنوز تأیید نشده‌اند.


## بازگشت به مرحلهٔ اول Tracking — NUGS-ANIM-TRACK-008-R1
- اصلاحات CSS مراحل 009 تا 012 از کد فعال کنار گذاشته شدند؛ مرحلهٔ اول Tracking (008) دوباره مبنای اجراست.
- سن/بستر دوباره زیر مربع B حرکت می‌کند و قاب ورودی ثابت می‌ماند.
- مربع پیشرو B در طول مسیر، فرود و مکث کاملاً قابل مشاهده است؛ opacity آن در اوج یا فرود صفر نمی‌شود.
- چرخه در مرز انتهایی به مختصات شروع برمی‌گردد؛ حرکت Tracking در تمام چرخه فعال است.
- تغییر فقط در بلوک CSS انیمیشن و اسناد ثبت شد؛ آزمون مرورگر واقعی و انتشار Pages هنوز تأیید نشده‌اند.


## Current authoritative motion state — NUGS-ANIM-TRACK-008-R1 (2026-12-23)

- Active source: src/runtime/nu-scene-experience.css; source blob e004f41d70c2a3243204922e6ea5674ac8296d70.
- Active block: fixed .nu-entry-window, horizontally translated .nu-scene-baseline, visible leader .nu-ring-square-b; cycle 3.6s, easing cubic-bezier(.22,.72,.24,1).
- B keyframes retain opacity:1 at every authored stop; stage translates 0 → 12.5% → 25%, while B's local left changes 50% → 37.5% → 25% → 50% to hand off at the cycle boundary.
- A remains parked at local left:50%; no independent animation. No later 009–012 override appears after the active 008-R1 block.
- Current source commit: 86ddd4227c5bc64de1a54ea9e72e7b6fc049955d.
- GitHub Pages workflow run 51309208439: build, deploy and report-build-status jobs all completed successfully.
- NOT VERIFIED: live page retrieval and real-browser visual checks (desktop/mobile, multiple cycles). Actions success is not visual acceptance.
- Scope for future edits: change only the B path keyframes or stage tracking keyframes as required; preserve fixed frame, B visibility, cycle continuity, two existing squares, markup and runtime.

## وضعیت جاری — NUGS-ANIM-ZONE-TRACK-009
- CSS انتهایی main اکنون زون مرکزی ثابت، بستر 720px، Tracking جبرانی B و لایهٔ محوشدن حاشیه‌ها را تعریف می‌کند.
- B در مرکز زون باقی می‌ماند؛ عناصر ثابت/بستر که به لبه نزدیک می‌شوند زیر veil تدریجی محو می‌شوند.
- A/C در سورس فعلی نقطه/محتوای مستقل DOM ندارند؛ مورد جدیدی برای آن‌ها جعل یا اضافه نشده است.
- Commit سورس: 3368e7baf688908167eef95d0935fe518e17adb0.
- وضعیت deploy و آزمون دیداری desktop/mobile باید جداگانه از Actions و مرورگر واقعی تأیید شود.

## اصلاح مرز چرخه — NUGS-ANIM-ZONE-TRACK-009-R1
- مکث انتهایی حذف شد؛ فرود B در 100% چرخه، شروع فوری نمایش بعدی است.
- اوج در 30%؛ پایان مسیر بستر در 16.6667% و موقعیت محلی B در 33.3333% در 100% است. B در مختصات صفحه‌ای مرکز باقی می‌ماند.
- veil حاشیه تقویت شد تا A پیش از rebase به‌طور مؤثر از دید خارج شود.
- CSS commit: 1b8a169b98bccf3a6e06370bc81f6dc9184c5d1a.

## وضعیت اصلاح جدید — NUGS-ANIM-ZONE-TRACK-010
- پوشش تیرهٔ pseudo-element قاب حذف شده است؛ عدم نمایش از opacity خود مربع‌ها و mask خط بستر انجام می‌شود.
- مربع فعال B مرجع Tracking است و جابه‌جایی بستر موقعیت صفحه‌ای آن را در مرکز قاب جبران می‌کند.
- A با اوج‌گیری B محو و در پایان reset بازنمایانده می‌شود؛ B پس از فرود hold کوتاه دارد، سپس برای reset محو می‌شود.
- CSS commit: 41a0ce96601063985f7bfaa25ca00e936d283e3e.
- نتیجهٔ بصری/موبایل تا مشاهدهٔ مرورگر واقعی تأیید نشده است.


## وضعیت فعال — NUGS-ANIM-ZONE-TRACK-011
- قرارداد سه‌زون مساوی در کادر: A راست (محو)، B وسط (نمایش/Tracking)، C چپ (ظهور)؛ ترتیب نام‌گذاری از راست به چپ.
- مربع A در زون A ثابت می‌ماند؛ جبران مختصات بستر مانع حرکت صفحه‌ای آن می‌شود. مربع A و خط بستر در زمان اوج مربع متحرک B تدریجی محو می‌شوند.
- مربع B متحرک، اوج عمودی 94px و فرود روی خط بستر در مرکز زون B دارد؛ stage با حرکت آن همگام است و مختصات صفحه‌ای B را در مرکز نگه می‌دارد.
- چرخه 3.6s؛ دقیقاً دو مربع موجود؛ HTML/runtime/Entry Gate بدون تغییر.
- CSS commit: 94df769fa1a3a37595b89cfaa2241ac463913622. آزمون مرورگر واقعی و پذیرش desktop/mobile هنوز انجام نشده است.


## وضعیت فعال — NUGS-ANIM-TRACK-008-R2 + ZONE-TRACK-012
- تعریف A/B/C و choreography دو مربع مستقیماً در بلوک مرحلهٔ اول Tracking ادغام شد؛ لایهٔ مستقل 011 دیگر در انتهای CSS فعال نیست.
- A راست و ثابت در مختصات صفحه؛ B مرکز و مربع متحرک/مرجع Tracking؛ C چپ و زون ظهور.
- B از خط بستر اوج می‌گیرد و در مرکز B روی خط فرود می‌آید؛ stage و A با جبران مختصات محلی، جایگاه صفحه‌ای موردنظر را حفظ می‌کنند.
- A و خط بستر در حوالی اوج B محو می‌شوند؛ قاب بدون veil تیره است. دو مربع و runtime حفظ شده‌اند.
- CSS commit: 769206918fb967c6c053a682b5039b03b0ef8233. پذیرش دیداری مرورگر: PENDING.


## دیباگ آخرین نمایش — NUGS-ANIM-TRACK-008-R3 (2026-12-23)
- لینک CSS فعال در `index.html` cache-bust شد: `?v=20261223-track008-r3`.
- محاسبهٔ `left` مربع A که از تقسیم `/3` داخل `calc()` استفاده می‌کرد، با `clamp()` جایگزین شد تا وابستگی به پشتیبانی arithmetic تقسیم در CSS حذف شود.
- CSS commit: `1412939c757c645b74139f0550212ace76831104`; HTML commit: `ea9b8a9456c205b2a47dcdbc1d890b1bd994fd8f`.
- فایل‌های JS/CSS متصل از HTML در `main` موجودند. در `.github/workflows` فقط `native-core.yml` دیده شد؛ workflow اختصاصی Pages وجود نداشت. اجرای push برای commitهای جدید پیدا نشد.
- سایت زنده و console مرورگر از این نشست قابل مشاهده نبودند؛ پس ریشهٔ صفحهٔ کاملاً خالی و پذیرش دیداری هنوز **NOT VERIFIED** است.


## وضعیت فعال — NUGS-ANIM-TRACK-008-R4 (2026-12-23)
- مرجع اجرا مستقیماً از قرارداد مستند TRACK-008-R1 در HANDOFF بازیابی شد؛ سه‌زون و choreography متأخر R2/R3 دیگر در CSS فعال نیستند.
- قاب ثابت؛ بستر 480px/144vw با Tracking؛ مربع B مسیر B→C با اوج 94px، فرود و مکث تا 99%؛ B در تمام چرخه opacity:1 و با جبران حرکت بستر در مرکز صفحه ثابت است.
- مربع A روی 50% بستر پارک است؛ دو مربع موجود و runtime/HTML حفظ شده‌اند.
- CSS commit: `0c048a285762563c6b907219dbf0740438222929`; HTML commit: `99643bbb528a029f99bbc336c0d823a15aa3b01d`.
- Browser/Pages verification: PENDING؛ سورس بازخوانی می‌شود اما تأیید بصری ادعا نشده است.


## وضعیت جاری NUGS-ANIM-TRACK-008-R5 + ZONE-TRACK-013
- سورس فعال: بازیابی حرکت واقعی مربع B با رفع !importantهای مسدودکنندهٔ left/top؛ سه زون مساوی A راست، B مرکز، C چپ در همان بلوک authoritative ادغام شدند.
- مربع A در زون A با counter-motion بستر ثابت می‌ماند؛ مربع B پرش عمودی قابل مشاهده دارد و در مرکز زون B Tracking می‌شود؛ C مرز چپ/ظهور مرحله بعد است.
- HTML structure و runtime دست‌نخورده؛ فقط cache key stylesheet به track008-r5 تغییر کرده است.
- Browser visual test و تأیید deployment تا مشاهده/گزارش واقعی PENDING هستند.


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


## وضعیت فعال NUGS-ANIM-TRACK-008-R8 + ZONE-TRACK-012-R2
- بلوک فعال CSS از روی R7 بازمهندسی شد؛ خط بستر دیگر containing block مربع‌ها نیست، حتی از طریق transform/translate.
- baseline: position:static، بدون transform/translate/filter/contain/will-change؛ height:104px و خط در y=77px؛ مربع‌ها absolute نسبت به قاب ثابت Entry Window.
- Tracking افقی stage با margin-left روی grid item (بدون transform) انجام می‌شود؛ B در زون B مرکز می‌ماند و پرش عمودی دارد؛ A و خط در اوج B محو می‌شوند؛ A/B/C سه‌یکم راست به چپ.
- دو span، HTML، runtime و بخش‌های نامرتبط حفظ شده‌اند؛ cache key برابر track008-r8.
- سورس و مستندات پس از commit بازخوانی می‌شوند. تست مرورگر واقعی و تأیید Pages هنوز PENDING است.


## وضعیت فعال NUGS-ANIM-TRACK-008-R9
- هندسهٔ اثبات‌شدهٔ R1 بازیابی شد؛ R8 grid/static ریل از حالت فعال خارج شد.
- baseline یک‌پیکسلی position:relative و transform:translateY(26px) است؛ مربع‌های 40px با top=calc(50% - 40px) نسبت به baseline قرار می‌گیرند و روی خط می‌نشینند.
- قاب ثابت؛ بستر 0→12.5%→25% حرکت دارد؛ B با left=50→37.5→25% مسیر را دنبال می‌کند و همیشه دیده می‌شود؛ A ثابت و در اوج B محو می‌شود.
- Cache key track008-r9. مرورگر واقعی/Pages هنوز تأیید نشده.


## وضعیت فعال NUGS-ANIM-TRACK-008-R10
- وابستگی مختصات مربع‌ها به baseline حذف شد: baseline wrapper استاتیک و صفراندازه است؛ خط pseudo-element و هر دو مربع مستقیماً نسبت به قاب ثابت position می‌گیرند.
- زون A راست، B مرکز، C چپ؛ مربع B در B ثابت افقی و 54px پرش عمودی دارد؛ A و خط در اوج B محو می‌شوند.
- قاب بدون حرکت/تاریک‌سازی؛ دو مربع و HTML/runtime حفظ؛ cache key برابر track008-r10.
- تست ساختاری پس از ثبت؛ مرورگر واقعی و Pages هنوز pending.


## وضعیت فعال NUGS-ANIM-TRACK-008-R11
- بلوک فعال R10 با بازسازی هندسهٔ ثابت R11 جایگزین شد؛ مرجع choreography، R1 است.
- قاب مختصات صریح 440×220px (با عرض واکنش‌گرا)، border-box و padding صفر دارد؛ تنها containing block مربع‌ها و خط است.
- baseline wrapper صفراندازه و static است؛ خط pseudo-element مستقل و مطلق نسبت به قاب است.
- مربع A در 83.333% (زون راست) ثابت و هنگام اوج B محو می‌شود؛ مربع B در 50% (زون وسط) پرش 54px دارد و همیشه قابل مشاهده است؛ زون چپ C رزرو شده است.
- قاب/خط/مربع‌ها بدون gradient، glow، particle، shadow یا overlay تیره؛ دو span و runtime حفظ شده‌اند. Cache key: track008-r11.
- بازخوانی سورس و مستندات پس از ثبت لازم؛ تست مرورگر واقعی desktop/mobile و تأیید Pages همچنان pending تا اجرای واقعی.


## Recovery audit — 2026-12-23 — NUGS-ANIM-TRACK-RECOVERY-013

- Audited the project handoff documents before editing: `docs/PROJECT_INDEX.md`, `docs/STATUS.md`, and the motion specification links embedded in the canonical Entry Gate CSS.
- Found that the later appended zone-marker overrides did not use the actual stage geometry. The markers were children of a 1px-high `.nu-scene-baseline` and their percentages were calculated against the moving bed width, not the visible Entry Window's zone boundaries. This explains why their apparent zone placement did not match the requested thirds.
- Found contradictory history: STATUS describes R11 as the active state, but its referenced source commit/blob does not contain the claimed R11 block. Do not treat that status line as proof of the deployed implementation.
- Recovery action: restore the last explicitly documented integrated Tracking source checkpoint `769206918fb967c6c053a682b5039b03b0ef8233` for the Entry Gate CSS and markup, removing the later experimental marker overrides and preserving the existing two-square stage/runtime.
- The recovered checkpoint uses the actual Entry Window as the visible frame, an extended tracking baseline, and compensating local square positions for B tracking. It is the last source checkpoint in STATUS with an explicit integrated motion contract.
- No three-marker implementation is claimed complete in this recovery commit. Correct marker geometry must use the visible Entry Window's zone boundaries and must not use the 1px baseline as the containing block.
- Browser/mobile acceptance and Pages deployment are still pending. Source restoration is not visual acceptance.


## Lessons and user-state restoration — NUGS-ANIM-LESSONS-014 (2026-12-23)

- Corrected my previous recovery mistake: the older baseline checkpoint was not the user's last accepted state.
- Restored `src/runtime/nu-scene-experience.css` and `index.html` exactly from pre-recovery commit `5bf6dd3fe75ee53c1f14f59712ac80fa81103547`.
- See `docs/NUGS-ANIM-LESSONS-014-fa.md` for the required staged learning sequence, exact recovery rule, animation coordinate model, and safeguards against repeating this mistake.
- No new animation behavior was invented in this restoration. Browser visual acceptance remains pending.
\n\n## Entry Loader — consolidated state (2026-12-24)\n\n- Canonical synthesis: [NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md](NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md).\n- Active source is the static TRACK-014 baseline: fixed Entry Window, red center axis, equal A/B/C zones, fixed baseline, two co-located static squares, and three pinned points.\n- The historical NU-SPEC-010 cardboard-carton relay and intermediate ring/Tracking variants are not active in current HTML/CSS.\n- Source-level state is identified; desktop/mobile browser and deployed Pages visual acceptance remain pending.\n- Next engineering gate: resolve the square/baseline vertical geometry and the co-located A/B square roles before introducing the next motion phase.\n

## Current Entry Gate motion — NUGS-ANIM-OWNER-CHANGE-002

- Owner's required behavior: square A remains fixed at B (50%) in front; square B starts at B (50%), passes behind A, jumps left to C (16.666667%), and holds at C.
- Previous incorrect start at 100% is superseded. Layer order: A z-index 5; B z-index 4.
- The 7.2s duration and established desktop/mobile jump heights are retained; the intermediate horizontal point is 33.333333%.
- Frame, baseline, reference points, guides, dividers, HTML and runtime are unchanged.
- CSS correction commit: `7db113f0d4f2b45590f47daac23acf4815a661bc`.
- Owner's exact correction, prior error, cause and prevention rule are recorded in `docs/NUGS-BOX-LOOP-MASTER-001-fa.md`.
- Browser visual acceptance and Pages deployment remain unverified.


## وضعیت فعال زون‌ها — NUGS-ANIM-ZONES-003

- A راست/آبی: مربع A به سمت راست حرکت می‌کند و محو می‌شود.
- B میانی/قرمز: مربع B در مسیر Tracking حرکت می‌کند؛ انیمیشن رفت‌وبرگشت 7.2s و بی‌نهایت است.
- C چپ/سبز: مربع B در حرکت برگشت از چپ به راست ظاهر می‌شود.
- خطوط عمودی A/C در کل ارتفاع صفحه قرمز و هم‌هویت با محور B هستند؛ خطوط A/C و جداکننده‌های داخل پنجره مستقل و بدون تغییر باقی مانده‌اند.
- stylesheet cache key در `index.html` به `20261224-anim-zones-003` تغییر یافت.
- CSS commit: `ba46b24c67651ac798ea6dbb23184022e579786f`; HTML cache-bust commit: `2a18ed0b759adf1de420e3465c3042a415129b1d`.
- تست مرورگر واقعی/Pages هنوز تأیید نشده است.


## اصلاح رنگ خطوط تمام‌صفحه — NUGS-ZONE-COLORS-004

- دستور مالک: خط C سبز و خط A آبی باید تمام ارتفاع viewport را بپوشانند؛ خطوط قرمز جانبی اضافه اشتباه‌اند.
- CSS: C در 16.666667% سبز، B در 50% قرمز، A در 83.333333% آبی؛ خطوط داخلی پنجره مستقل و بدون تغییر.
- cache key: `20261224-zone-colors-004`.
- تست مرورگر واقعی و پذیرش دیداری هنوز انجام نشده است.


## Entry Gate source audit — NUGS-ENTRY-DEBUG-005 (2026-12-24)

- Refreshed the Entry Gate stylesheet cache key in `index.html` from `20261224-zone-colors-004` to `20261224-entry-debug-005`; commit: `4b67fc7374b088b6377ab2adc6c2a46f18ab80c4`.
- Audit found layered historical CSS overrides. The final `NUGS-ANIM-ZONES-003` rules currently override earlier square-animation declarations: A exits/fades in one 7.2s iteration; B follows an alternate-direction 7.2s path. This effective behavior is not yet equivalent to the canonical alternating two-square handoff in `NUGS-BOX-LOOP-MASTER-001-fa.md`.
- No square keyframes, guide positions, baseline geometry, HTML structure or runtime code were changed in this audit.
- Gate 1 geometry/contact acceptance is still open; do not infer correct motion from source declarations alone. GitHub Pages deployment and real-browser visual acceptance are NOT VERIFIED.


## Motion authority reconciliation — NUGS-ENTRY-DEBUG-005

- Historical motion revisions remain in the private canonical record. Where sequences conflict, the owner-defined `NUGS-BOX-LOOP-MASTER-001` remains the current behavior authority.
- The final CSS zone-tracking block is not the newer Master alternating behind-to-front handoff. The older Step–Stop block in the same CSS file is overridden and must not be reactivated by assumption.
- Ground contact meaning is independently fixed by `NUGS-GROUND-BASELINE-001` v1.0.0: square support edge meets the fixed baseline. Geometry and visual acceptance remain pending.


## Entry Gate geometry source calculation — NUGS-ENTRY-DEBUG-005

- Corrected the earlier containing-block interpretation: the square spans are positioned relative to their direct parent `.nu-scene-baseline` (height 2px), not the Entry Window.
- Effective desktop placement `top:calc(50% - 40px)` gives −39px; a 40px square's bottom edge lands at +1px, the baseline center. Mobile `top:calc(50% - 34px)` gives −33px; a 34px square also ends at +1px.
- Source geometry therefore aligns the support edge to the baseline center in both CSS size modes. Browser visual acceptance and Pages deployment remain NOT VERIFIED.


## NUGS-VISUAL-STUDIO-001 — کارگاه تصویری

- ابزار مستقل در `studio/index.html` اضافه شد؛ زبان رابط فارسی و کنترل‌ها تصویری/درشت هستند.
- ابزارها: نقاشی آزاد، مربع، دایره، خط، انتخاب و جابه‌جایی، رنگ‌ها، ثبت شروع/پایان، پیش‌نمایش حرکت، خروجی SVG و HTML و کپی کد.
- اصلاح پیش‌نمایش: حرکت از مختصات شروع به مختصات پایان؛ خروجی SVG نیز با همان جهت انتقال ساخته می‌شود.
- مستند آزمون و محدودیت‌ها: `docs/NUGS-VISUAL-STUDIO-001-fa.md`.
- این صفحه مستقل است و صحنهٔ اصلی را تغییر نمی‌دهد.
- تست مرورگر واقعی و پذیرش مالک هنوز انجام نشده است.


## NUGS-VISUAL-STUDIO-002 — مسیر چندنقطه‌ای و مدار

- ابزار تصویری به ثبت چند ایستگاه برای هر شکل ارتقا یافت.
- هر شکل مسیر مستقل دارد؛ لمس بوم در حالت افزودن نقطه، ایستگاه مسیر را ثبت می‌کند.
- مدار بسته از آخرین نقطه به شروع برمی‌گردد و تکرار می‌شود؛ مسیر باز یک‌بار اجرا می‌شود.
- پیش‌نمایش مسیر و خروجی SVG/HTML از نقاط مسیر استفاده می‌کنند.
- مستند و آزمون‌های تصویری: `docs/NUGS-VISUAL-STUDIO-001-fa.md`.
- آزمون مرورگر واقعی و پذیرش مالک هنوز انجام نشده است.


## NUGS-VISUAL-STUDIO-003 — بازسازی کامل کارگاه تصویری (2026-12-24)

- نسخهٔ آزمایشی قبلی کارگاه با یک محیط فارسی و واکنش‌گرا بازسازی شد.
- ابزارهای طراحی: انتخاب، مستطیل، بیضی، دایره، خط، قلم آزاد، چندضلعی و نوشته.
- لایه‌ها: انتخاب، نمایش/پنهان، قفل، جلو/عقب، تکثیر و حذف.
- محورهای X/Y، شبکه، مرکز و اندازهٔ صفحه قابل تنظیم است.
- مدار حرکت چندنقطه‌ای مستقل برای هر لایه با مسیر باز/بسته، مدت، تأخیر، easing و تکرار loop/once/ping-pong اضافه شد.
- نقطه‌های مسیر قابل انتخاب، جابه‌جایی و حذف هستند.
- ذخیره/بازکردن JSON، خروجی SVG، HTML متحرک و JavaScript اضافه شد.
- اشکال شناخته‌شدهٔ انتهای مسیر باز و کلید ثبت مسیر اصلاح شدند.
- مستند کامل و آزمون پذیرش: `docs/NUGS-VISUAL-STUDIO-001-fa.md`.
- تست واقعی مرورگر و موبایل هنوز انجام نشده؛ صحنهٔ اصلی تغییر نکرده است.


## NUGS-VISUAL-STUDIO-004 — مرجع حرکت A/B/C و کتابخانهٔ نمونه‌ها (2026-12-24)

- درخواست مالک: توسعهٔ تدریجی کارگاه به محیط تولید تصویر/موشن/3D و ابزارهای ریگ و موشن‌کپچر، با رابط تصویری و کتابخانهٔ نمونه‌های آماده.
- کد SVG ارسالی مالک به‌عنوان مرجع نگهداری و مستند شد.
- نمونهٔ قابل بارگذاری NUGS A/B/C در studio اضافه شد: خطوط عمودی ثابت فیروزه‌ای (A) و سبز (C)، محور قرمز مرکزی (B)، مربع قرمز با مسیر عمودی چندایستگاهی و مربع فیروزه‌ای با مسیر افقی.
- محوشدن تدریجی مربع A پس از محدودهٔ مرز فیروزه‌ای و بازظهور آن در مرکز چرخهٔ بعدی به preview و SVG/HTML export افزوده شد.
- کتابخانهٔ اولیه: مرجع NUGS A/B/C، پرش مربع، اسکلت آزمایشی 2D، مکعب ایزومتریک 3D.
- اسکلت 2D موشن‌کپچر واقعی نیست و مکعب چندوجهی نمونهٔ 2.5D است؛ موتور واقعی 3D/ضبط mocap هنوز ساخته نشده.
- جزئیات قرارداد رنگ/حرکت، محدودیت‌ها و آزمون پذیرش در docs/NUGS-VISUAL-STUDIO-001-fa.md ثبت شد.
- تست واقعی مرورگر و موبایل هنوز نیازمند تأیید مالک است؛ صحنهٔ اصلی تغییر نکرده است.


## NUGS-WORKBENCH-001 — کارگاه یکپارچهٔ تولید (2026-12-24)

- محیط مستقل `studio/workbench.html` اضافه شد و از صفحهٔ `studio/index.html` قابل ورود است.
- ابزارهای پایهٔ طراحی، قلم‌مو/پاک‌کن، لایه‌ها، ویژگی‌های شکل، تایم‌لاین فریم‌محور، کلیدفریم transform/opacity، مسیر چندنقطه‌ای، نمونه‌های آماده و خروجی JSON/SVG/HTML پیاده شدند.
- ابزارهای ابتدایی ریگ 2D و حجم ایزومتریک و ورود/خواندن فرادادهٔ BVH افزوده شد.
- محدودیت‌های 3D واقعی، موشن‌کپچر زنده، retargeting، ماسک پیکسلی و تدوین حرفه‌ای در `docs/NUGS-VISUAL-STUDIO-001-fa.md` ثبت شده‌اند؛ این‌ها هنوز کامل نیستند.
- کارگاه قبلی و صحنهٔ اصلی حفظ شده‌اند. آزمون پذیرش مالک در انتظار است.


## NUGS-WORKBENCH-002 — مرجع SVG و محوشدن مربع A (2026-12-24)
- نمونهٔ NUGS در `studio/workbench.html` با دو خط مرزی ثابت A/C و دو مربع متحرک A/B بازسازی شد.
- چرخهٔ 3 ثانیه‌ای / 90 فریم: B مسیر عمودی چندایستگاهی؛ A از مرکز به راست.
- محوشدن A پس از عبور از مرز فیروزه‌ای x≈775 آغاز می‌شود، تا فریم 64 کامل می‌شود و در فریم 90 با شروع چرخه در مرکز ظاهر می‌شود.
- خروجی SVG/HTML اکنون keyframeهای transform و opacity را صادر می‌کند.
- فایل مرجع خام محفوظ: `docs/references/NUGS-ABC-ANIMATION-REFERENCE-001.svg`.
- کتابخانهٔ فعلی شامل NUGS، پرش، ریگ 2D، مکعب ایزومتریک، عنوان و مدار است. موتور 3D واقعی و موشن‌کپچر زنده هنوز موجود نیست.
- مستند جزئیات و آزمون پذیرش: `docs/NUGS-VISUAL-STUDIO-001-fa.md`. وضعیت پذیرش: منتظر آزمون بصری مالک.


## NUGS-GAME-STUDIO-001 — تصمیم میزکار واحد و یکپارچه (2026-12-24)
- دستور مالک: فقط یک میزکار بازی‌سازی، یک بوم مرکزی و کشوهای سلسله‌مراتبی سمت راست؛ ساخت میزکارهای جداگانه ممنوع.
- `studio/workbench.html` بازآرایی شد: بوم اصلی در ستون بزرگ و ابزارها/ویژگی‌ها/لایه‌ها/حرکت در کشوی واحد سمت راست. در موبایل کشوها زیر بوم قرار می‌گیرند.
- کنترل‌های موجود با شناسه‌های قبلی نگهداری شدند؛ گروه‌های جدید مدل‌سازی/مواد، موشن‌کپچر، صدا، خروجی و بلوپرینت به‌صورت بخش‌های نقشهٔ محصول اضافه شدند.
- قابلیت‌های کامل 3D/sculpt/cloth/live mocap/audio synthesis/game economy/build installers هنوز پیاده‌سازی نشده‌اند؛ به‌عنوان قابلیت موجود معرفی نمی‌شوند.
- سند جامع نیازمندی‌ها، معماری، فرمت‌ها، کتابخانهٔ نمونه‌ها، نگاشت صوتی و آزمون پذیرش: `docs/NUGS-GAME-STUDIO-001-fa.md`.
- آزمون نحوی JS موفق؛ آزمون مرورگر/لمس و پذیرش بصری مالک هنوز لازم است.


## Owner-approved two-square-only animation — NUGS-TWO-SQUARES-ONLY-001 (2026-12-24)

### Owner instruction and intent
- Owner supplied an SVG animation reference and clarified: «هدف فقط انیمیشن دو مربع است بدون هیچ خطی داخل همون پنجره واقع در صفحه».
- The entry window is to show only two animated outlined squares. No guide lines, zone dividers, baseline, points, labels, or other line elements are to appear inside that window.
- Use the project's visual color identities from the supplied reference: red square `#ff435e`; neon turquoise square `#42e7ee`.
- Both animations use the supplied SVG motion paths, 3-second duration, linear motion, and indefinite repetition. Preserve the supplied path coordinates and square geometry.

### Before this change
- `index.html` placed guide lines, A/B/C labels, the animated baseline, two HTML square spans, and three point markers inside `.nu-entry-window`.
- CSS included multiple historical/overriding square-animation implementations and independent window guide/divider rules.
- The effective display did not match the owner's new two-square-only reference.

### Implementation
- Replaced only the contents of the existing `.nu-entry-window` with one inline SVG containing the two animated outlined squares.
- Red square: supplied vertical multi-point `animateMotion` path; stroke `#ff435e`.
- Turquoise square: supplied horizontal multi-point `animateMotion` path; stroke `#42e7ee`.
- Removed the window's former guide/label/baseline/point markup from the active entry-window content. No other visual lines are drawn inside the window.
- Kept the existing outer entry window, its placement, dimensions, border, surrounding page, runtime scripts, and other page systems.
- CSS makes the SVG fill the existing window and sets its interior background to `#080e19`.
- HTML stylesheet cache key: `20261224-two-squares-001`.

### Reusable source and history
- Canonical SVG source: `docs/references/NUGS-TWO-SQUARES-ONLY-001.svg`.
- Active implementation: inline SVG in `index.html`; sizing/background in `src/runtime/nu-scene-experience.css`.
- Reference SVG is retained as source material for review, reuse, and future rewriting; do not overwrite it when iterating.
- Owner's intent, pre-change structure, implementation scope, and verification state are recorded here.

### Verification
- GitHub source files were written in separate commits; post-write fetch verification is the next required check.
- Browser visual acceptance, mobile/desktop inspection, and GitHub Pages deployment are not claimed until actually observed.
- No changes were made to the entry window's outer position or size.


## NUGS-UNIFIED-STUDIO-002 — ادغام دو ابزار و ناوبری (2026-12-24)
- `/studio/` اکنون میزکار canonical است و کد Workbench را اجرا می‌کند؛ `/studio/workbench.html` به `/studio/` هدایت می‌شود.
- کشوهای باریک سلسله‌مراتبی راست، بوم بزرگ و کنترل‌های قبلی Workbench حفظ شده‌اند.
- دو مود انتخاب/تغییر شیء و حرکت دوربین، ژست دو انگشتی pan/zoom/rotate، zoom +/-/1:1 و پد ۹ نقطه‌ای چرخش 2D اضافه شد.
- نسخهٔ قدیمی صفحهٔ نقاشی: `docs/archive/NUGS-STUDIO-INDEX-ORIGINAL-2026-12-24.html`؛ snapshot سرد Workbench: `docs/source/NUGS-UNIFIED-WORKBENCH-COLD-001.html`.
- سند جزئیات و آزمون پذیرش: `docs/NUGS-UNIFIED-STUDIO-002-fa.md`.
- نسخهٔ اتوماسیون نهایی عمداً تا تکمیل قابلیت‌ها و آزمون پذیرش ساخته نمی‌شود؛ فایل سرد فعلی صرفاً snapshot مطالعه است.
- آزمون واقعی مرورگر/لمس و پذیرش مالک هنوز انجام نشده است.


## Owner correction and motion transfer — NUGS-ANIM-REFERENCE-TRANSFER-001 (2026-12-24)

### Owner instruction and clarified meaning
- مالک توضیح داد SVG قبلی «نمونهٔ دستی/آزمون برای یادگیری رفتار انیمیشن» بوده است، نه طرح نهایی پنجره و نه مجوز حذف اجزای صحنهٔ اصلی.
- دستور مالک: نقش هر مربع از رنگ و جایگاه تعریف‌شدهٔ پروژه تشخیص داده شود و منطق حرکت نمونه روی همان مربع موجود اعمال شود.
- تعریف مالک دربارهٔ چرخه: «لوپ با به پایان رسیدن مربع آبی و ناپدید شدنش به پایان نمایش و تکرار مجدد چرخه نمایش برمیگرده».
- ابهام اعلام‌شدهٔ مالک: مسیر/جایگاه عمودی مربع آبی و اینکه حرکت افقی آن دقیقاً روی خط بستر باشد هنوز قطعی نیست.

### Role mapping from the existing project contract
- A: مربع آبی در زون راست، رنگ پروژه #2583ff؛ حرکت افقی به راست و محوشدن.
- B: مربع قرمز در محور/زون میانی، رنگ پروژه #ff173b؛ پرش عمودی چندمرحله‌ای و بازگشت به خط شروع.
- این نگاشت از قرارداد موجود NUGS-ANIM-ZONES-003 و کلاس‌های nu-ring-square-a / nu-ring-square-b گرفته شده است؛ رنگ‌ها از هویت رنگی پروژه می‌آیند، نه از رنگ تقریبی نمونه.

### Before this change
- آخرین تغییر اشتباه، محتوای پنجرهٔ اصلی را با SVG دو مربعی جایگزین کرده و خطوط زون، برچسب‌ها، خط بستر و نقاط A/B/C را از DOM فعال خارج کرده بود.
- CSS انتهایی نیز SVG را تمام‌پنجره کرده و پس‌زمینهٔ داخلی را به #080e19 تغییر داده بود.
- مرجع SVG خام مالک در docs/references/NUGS-TWO-SQUARES-ONLY-001.svg محفوظ بود و فقط به‌عنوان نمونهٔ حرکت قابل استفاده است.

### Applied implementation
- ساختار اصلی پنجره از snapshot پیش از جایگزینی (parent commit 50132efe58aae17dff385bf39ab9b5c9b513dcad) بازیابی شد: خطوط/برچسب‌های A/B/C، محور و خط بستر، دو مربع اصلی و سه نقطه.
- مربع A آبی از موقعیت تعریف‌شدهٔ زون راست به سمت راست حرکت می‌کند و در انتهای مسیر محو می‌شود.
- مربع B قرمز در محور میانی پرش عمودی چندایستگاهی انجام می‌دهد و تا انتهای چرخه به موقعیت آغازین بازمی‌گردد.
- هر دو حرکت با ساعت مشترک 3 ثانیه‌ای و تکرار بی‌نهایت هم‌زمان شده‌اند؛ پایان/ناپدیدشدن A مرز قابل‌مشاهدهٔ پایان چرخه است و در آغاز چرخهٔ بعدی A در موقعیت آغازین ظاهر می‌شود.
- حرکت A در راستای افقی تعریف شده و مختصات عمودی آن تغییر داده نشده است؛ بنابراین تماس دقیق آن با خط بستر هنوز ادعای تأییدشده نیست و برای بازبینی مالک باز می‌ماند.
- ارتفاع پرش B بر اساس مقیاس ارتفاع پنجره از مسیر نمونه تبدیل شده و در موبایل مقدار متناسب جداگانه دارد.
- خطوط، قاب، خط بستر، نقاط و جایگاه پنجره حفظ شده‌اند؛ runtime و فایل‌های دیگر صحنه تغییر نکرده‌اند.
- cache key فایل CSS در index.html به 20261224-reference-motion-transfer-001 تغییر کرده است.

### Retained source and owner boundary
- SVG آزمایشی خام بدون تغییر در docs/references/NUGS-TWO-SQUARES-ONLY-001.svg نگهداری می‌شود؛ منبع مرجع برای بازبینی و بازنویسی است، نه کد فعال صفحه.
- تعریف مالک، وضعیت قبل، نگاشت نقش/رنگ، تغییر اعمال‌شده و ابهام خط بستر در این رکورد ثبت شده است.
- هیچ تصمیمی دربارهٔ تغییر خط بستر یا جابه‌جایی عمودی مربع آبی بدون دستور/پذیرش بعدی مالک گرفته نشده است.

### Verification boundary
- پس از commit، فایل‌های تغییرکرده باید دوباره از GitHub خوانده و تطبیق داده شوند.
- آزمون دیداری مرورگر، موبایل/دسکتاپ و انتشار Pages جداگانه‌اند و تا مشاهدهٔ واقعی تأییدشده محسوب نمی‌شوند.


## NUGS-SPATIAL-UNIVERSE-001 — هستهٔ فضایی Studio (2026-12-25)
- تعریف مالک: یک محیط یکپارچه از نقطه و هندسه تا توپولوژی، اتم، اتمسفر و یونیورس.
- وضعیت قبل: Studio بر پایه Canvas 2D و مکعب ایزومتریک 2.5D بود؛ ابزارهای فضایی عمومی/سلسله‌مراتبی وجود نداشتند.
- پیاده‌سازی: `src/spatial/nu-spatial-core.js` با قرارداد موجودیت XYZ، سازنده‌های point/line/surface/volume/topology/atom/atmosphere/universe و اعتبارسنج مش و سلسله‌مراتب اضافه شد.
- رابط: کشوی ساخت موجودیت‌های فضایی در همان `studio/index.html` اضافه شد؛ ذخیره JSON و خروجی SVG/HTML از ساختار موجودیت پشتیبانی می‌کنند.
- نتیجه: هستهٔ داده و پیش‌نمایش شماتیک فعال در کد؛ رندر سه‌بعدی GPU و شبیه‌سازی‌های فیزیکی هنوز ساخته نشده‌اند.
- بررسی: نحو JavaScript هسته و اسکریپت Studio موفق؛ اجرای مرورگر، تست موبایل/دسکتاپ و پذیرش مالک باز است.
- سند مرجع: `docs/NUGS-SPATIAL-UNIVERSE-001-fa.md`.


## NUGS-STUDIO-UX-EXPORT-002 — دسترسی، بوم، انیمیشن، پروژه و خروجی (2026-12-25)
- تعریف مالک: کشوها و ابزارهای واضح و قابل جست‌وجو، بوم درست، انیمیشن دستی، استخراج کد، ذخیره/ورود مجدد پروژه و خروجی رسانه.
- وضعیت قبل: کشوی 56px وابسته به hover، نبود جست‌وجو، خطای هندسهٔ شکل/خط، پاک‌کن نقاشی‌کننده با پس‌زمینه، انیمیشن خطی محدود، پروژهٔ JSON پایه و خروجی SVG/HTML محدود.
- تغییر: کشوی ثابت 320px با search و گروه‌ها؛ اصلاح هندسهٔ Canvas، پاک‌کن compositing، gesture scaling، keyframe/easing؛ فرمت NUGS v2 با autosave/import/drop؛ خروجی PNG/JPG/WebP/GIF/MP4 یا WebM/animated SVG/XML/CSS/JS/HTML.
- آزمون: نحو اسکریپت V8 موفق؛ encoder GIF با نمونهٔ دو فریمی GIF89a تولید کرد؛ درون‌یابی linear/ease-in بررسی شد.
- مرز تأیید: مرورگر واقعی، Pages، آزمون موبایل/دسکتاپ و پذیرش مالک هنوز انجام نشده است.
- سند مرجع: `docs/NUGS-STUDIO-UX-EXPORT-002-fa.md`.

- تکمیل تکمیلی در همین شناسه: پروژهٔ autosave هنگام شروع بعدی Studio به‌طور خودکار بازیابی می‌شود تا render اولیه، ذخیرهٔ قبلی را بازنویسی نکند.


## NUGS-3D-DRAW-ANIMATION-001 — دوربین XYZ، لایه‌های متصل، قلم و پالت (2026-12-25)
- تعریف مالک: توسعهٔ میزکار چندبعدی با کنترل دوربین X/Y/Z، نماهای مختلف، عمق و اتصال لایه‌ها، قلم فیدینگ/هایلایت/محو، پالت سه‌سطحی، بوم فراگیر و زبان یکپارچه.
- بررسی پیش از تغییر: دوربین فقط دوبعدی بود؛ z لایه در ترسیم مصرف نمی‌شد؛ لایه‌ها مستقل بودند؛ پالت فقط ثابت بود؛ کشو فضای ثابت می‌گرفت؛ زبان رابط تک‌زبانه بود.
- اعمال: دوربین پرسپکتیو سبک و نماهای روبرو/پشت/بالا/پایین/چپ/راست/ایزومتریک؛ z-sort و parent-child با خطوط اتصال و جلوگیری از حلقه؛ قلم Normal/Soft/Highlighter/Blur؛ پالت پایه/استخراج تصویر/شخصی؛ کشوی شناور راست‌به‌چپ؛ انتخاب زبان fa/en/nl.
- نتیجه: سورس JavaScript با V8 بررسی نحوی شد؛ بررسی ایستا برای کنترل‌ها و مسیرهای جدید موفق بود.
- محدودیت: این milestone موتور کامل WebGL mesh، sculpt، rig/skin، IK، physics/collision یا ترجمهٔ کامل همهٔ متن‌ها نیست. جزئیات و backlog: `docs/NUGS-3D-DRAW-ANIMATION-001-fa.md`.
- پذیرش: آزمون تعاملی مرورگر/موبایل و تأیید مالک هنوز باز است.


## Studio project-load integrity — 2026-12-26

- Source commit: `bda271ae45d63fff5220bbb35d471975add58902` on `main`.
- اصلاح مسیر «بازکردن پروژه»: فایل‌های legacy JSON و فایل‌های NUGS اکنون از همان `restoreProjectData` استفاده می‌کنند؛ مسیر قدیمی دیگر `items` را بدون اعتبارسنجی مستقیماً جایگزین نمی‌کند.
- اعتبارسنجی ورودی پیش از mutation انجام می‌شود: نوع/schema و نسخهٔ شناخته‌شده، آرایهٔ لایه‌ها، شناسه و نوع غیرخالی و یکتای لایه‌ها، مقادیر عددی هندسه، ابعاد غیرمنفی و مقادیر عددی دوربین بررسی می‌شوند.
- بازیابی، وضعیت دوربین، فریم، FPS، مدت، انتخاب لایه و BVH (در صورت وجود در فایل legacy) را از مسیر واحد اعمال می‌کند؛ history پس از import به‌صورت مستقل reset می‌شود.
- Readback از `main` تأیید کرد مسیر قدیمی مستقیم به `items=d.items||[]` نمی‌نویسد و هر دو ورودی به تابع واحد متصل‌اند.
- CI و Pages برای این SHA در زمان ثبت این یادداشت در صف اجرا بودند؛ نتیجهٔ نهایی در همین سابقه تکمیل می‌شود. آزمون واقعی مرورگر و round-trip هنوز انجام نشده است.

- Test coverage added: `tests/studio-project-validation.test.js` exercises versioned NUGS restore, legacy JSON/BVH restore, duplicate-ID rejection, unsupported-version rejection, and the guarantee that invalid input does not partially mutate active state.
- CI workflow now runs this test after Studio inline-script syntax validation. Triggered workflow run #543 (SHA `1ed29dcda6c3233a7123facc33d757f86f9e4f34`); status was queued at the time of this update. Pages run #1129 was also queued. Do not mark either successful until final conclusions are available.


## NUGS portable project format alignment — 2026-12-26

- Source commits: `552117ce3185dc145ff2982dc10f7eedc52ceb40`, `b21adc410a187af75c4018aaeb508d20ec909c9b`.
- اصلاح عدم تطابق قرارداد: «ذخیرهٔ NUGS» و autosave اکنون `format: NUGS-PROJECT`, `version: 2` تولید می‌کنند، مطابق سند UX/Export.
- importer از NUGS v2 پشتیبانی می‌کند و برای سازگاری، autosave قدیمی `NUGS-Studio-Project` نسخهٔ ۱ و JSON قدیمی Workbench را نیز می‌پذیرد؛ نسخه/فرمت ناشناخته رد می‌شود.
- BVH بخشی از snapshot نسخهٔ ۲ است و در بازیابی پروژهٔ بدون BVH پاک می‌شود تا دادهٔ پروژهٔ قبلی به پروژهٔ تازه نشت نکند.
- تست رگرسیون برای NUGS v2، legacy v1، legacy Workbench/BVH، رد نسخهٔ ناشناخته، شناسهٔ تکراری و عدم mutation ناقص توسعه یافته است. نتیجهٔ اجرای CI جدید باید از run نهایی گرفته شود.

- Final regression verification for the complete source/test batch: `N.U Native Core` run #547, SHA `42377b1ec3ccb8c4d43a303c14d16a8ddfeeda62`, SUCCESS; Studio inline JavaScript/persistence step, `tests/studio-project-validation.test.js`, celestial XML validation, native tests and release build all passed. [Run #547](https://github.com/mobinabinshun-beep/NUGS/actions/runs/52004175598).
- The current documentation-head Pages run #1137 (SHA `90fcfe0edd7ef28f0d5818be9ef66d7a9d4a82f1`) was still pending at last check; deployment completion and real-browser acceptance are not claimed.


## Studio single-active-project session model — 2026-12-27

- Owner direction: one active project per Studio session; other projects remain portable files and must not consume browser memory/render resources until explicitly imported.
- Source commits: `e5e060e2b10eaa3d16eaba512b4d6e97c9b40d67` (session-scoped autosave and replacement flow), `c9350001f52cab7fb89806faa5c22ea07fb093e3` (new-project refresh fix), `d99bcea9812eca9819585a18680ad4e8bc5efb42` (privacy notice), `0ef675ff8edf2c46a3286f359b89d8dd4f38bbd6` (regression coverage).
- Autosave now uses tab-scoped `sessionStorage`; it is restored only in that tab session. The persistent legacy `localStorage` snapshot is not auto-read and is deleted only after explicit user confirmation.
- Importing a new file now asks before replacing a non-empty active project. Starting a blank project asks before clearing the current project and its session snapshot.
- UI explains single-active-project behavior, portable NUGS handoff, session-scoped temporary save, and that NUGS/session data is not encrypted. A new explicit action clears the legacy persistent autosave.
- New canonical policy/guide: `docs/NUGS-STUDIO-SESSION-PRIVACY-001-fa.md`.
- Automated regression tests were expanded for sessionStorage-only autosave, explicit legacy cleanup, replacement confirmation and privacy copy. Browser lifecycle, cross-tab behavior, large-project memory benchmark and real-device acceptance remain pending until run and observed.

- Verification update: `N.U Native Core` run #555 passed on source/test SHA `69784e7ccd831a855784ef2f72fd296fc379e6c3`; JavaScript syntax, Studio persistence/session contract, Studio regression test, native tests and release build all succeeded. [CI run #555](https://github.com/mobinabinshun-beep/NUGS/actions/runs/52009586233).
- GitHub Pages run #1153 for current documentation head `f71aa83af53f37e68c77475254f596fa28527c6c` was still in progress at last check. Browser/device acceptance and memory benchmarks have not been performed.


## Studio operational hardening — 2026-12-28

- Source reviewed on `main`: `studio/index.html` (pre-change blob SHA `3ee36e360287d4b789cd5207509a0264f5846dc0`).
- Added keyboard shortcuts: Ctrl/⌘+S saves the canonical NUGS v2 file; Ctrl/⌘+Z undo; Ctrl/⌘+Shift+Z and Ctrl/⌘+Y redo. Shortcuts are ignored while focus is in input, textarea, select or editable content.
- Main operation and autosave status outputs now use accessible live-region semantics; keyboard focus styling and a compact shortcut hint were added.
- Both visible project-save controls share one canonical save handler.
- Documentation corrected against executable source: GIF/video are disabled; XML is a JSON-in-XML envelope; JavaScript is a data module without frame evaluator; CSS is a limited snapshot; undo/redo tracks layer-array snapshots only.
- Automated source-contract checks were added for keyboard shortcuts and accessible status announcements.
- Verification boundary: this entry records implementation intent only. Do not mark CI, Pages deployment, browser/device acceptance or owner acceptance successful until independently observed for the resulting commit.


## Studio navigation and terminology consolidation — 2026-12-28
- Current source reviewed on `main`: `studio/index.html`, pre-change blob SHA `3ee36e360287d4b789cd5207509a0264f5846dc0`.
- Removed roadmap-only panels and inactive placeholder controls from primary navigation; did not claim or add their backend functionality.
- Merged brush-mode settings into the existing brush/appearance group.
- Reorganized project actions and exports into a compact command hierarchy; removed repeated visible aliases from the header.
- Shortened category-rail labels, exposed the active section title, and added accessible active-state semantics.
- Moved session/privacy explanation and legacy-autosave cleanup into a collapsible section.
- Corrected the Project Index export summary: GIF/video are disabled in the current source.
- Static source-contract tests were added. Browser/device interaction, deployed visual inspection and owner acceptance remain pending until observed.


### Read-back correction for navigation consolidation
- Final Studio source blob after preserving the exact privacy notice and keeping unavailable GIF/video controls inside a collapsed disclosure: `2a6e13046647d8b7ac8f47195b5503f64da6a289`.
- Updated project-validation test blob: `88710e224ae7129881b85a84c0179e51147e55f7`.
- Source commit: `c6dae60078e5a24ae5171fb83aeaf3a51089cbf5`; test commit: `a2bbe9c0a0911cbe871ea6f88f5db9df4bddbf00`.
- The first CI attempt exposed a stale assertion about the privacy wording; the copy was restored to the canonical phrase and the test was aligned with the shared save handler. The subsequent CI run #568 was in progress at this read-back; no PASS claim is made.


### Final UI wording and localization boundary
- Final source blob: `4d1acd2e21f73b991cb0570cd6c20f6fd50288b8`; final test blob: `31ada4ee79254ce1a538a3f94683cd7469c13d27`.
- The final category-rail rebuild now uses the short-label dictionary, not the full section titles. Regression coverage asserts this exact final rebuild path.
- English and Dutch choices are disabled until complete localization exists; the Studio remains Persian-first instead of exposing a mixed-language interface.
- GIF/video remain available only in the collapsed disabled “در دست توسعه” disclosure.
- Latest CI for test commit `be7a979b9f632002f8e68f7452a0a3deffb724a7` had not yet appeared in the workflow query at the time of this record; do not infer PASS from the earlier successful run #568.


### CI verification — navigation consolidation
- [x] GitHub Actions run #572 succeeded for test commit `be7a979b9f632002f8e68f7452a0a3deffb724a7`: [run #572](https://github.com/mobinabinshun-beep/NUGS/actions/runs/52218414391).
- Passed steps: JavaScript runtime syntax, Studio inline JavaScript/persistence contract, Studio project validation, celestial preview XML, native core tests and release build.
- The successful run includes the final source blob `4d1acd2e21f73b991cb0570cd6c20f6fd50288b8` and test blob `31ada4ee79254ce1a538a3f94683cd7469c13d27`.
- GitHub Pages deployment and visual browser acceptance were not confirmed by this workflow result.

## Studio drawer visibility correction — 2026-12-28

- چند selector مخفی‌سازی سراسری روی containerهای اولیهٔ فرمان/نشست وجود داشت؛ آن‌ها به فرزندان مستقیم `body` محدود شدند. چون router کنترل‌های فرزند را منتقل و container اولیه را حذف می‌کند، این guard به‌تنهایی علت خالی‌بودن کل کشو را ثابت نمی‌کند.
- مخفی‌سازی به عناصر مستقیم `body` محدود شد تا نوار فرمان پس از route شدن به دستهٔ «پروژه و خروجی» قابل مشاهده بماند.
- آزمون regression موجود برای این قرارداد گسترش یافت؛ source و test روی `main` موجود ثبت شدند.
- سورس `studio/index.html` و آزمون regression از GitHub دوباره‌خوانی شدند. GitHub Actions run `52353489078` روی test commit `860ce20755286191bc6e93cd412f0c8f1ef6c0c9` موفق شد: syntax، قرارداد Studio/persistence، regression، XML، native tests و release build همگی PASS. GitHub Pages run `52353486984` برای همان commit با موفقیت build و deploy شد؛ آزمون مرورگر واقعی، بررسی نمایش محتوای همهٔ دسته‌ها و پذیرش مالک هنوز `PENDING / NOT-VERIFIED` هستند.


## Studio RTL drawer content visibility — 2026-12-31

- Updated the existing canonical drawer shell so opening it restores the active workspace category and one visible second-level tool group.
- Added explicit visibility rules for the category body and its open group; retained the two-level maximum, right-side overlay, hover navigation, touch/keyboard activation, and 2px visual edge rail with a separate usable pull tab.
- Existing tool nodes, IDs, event handlers, project state, persistence, and export paths were preserved; no parallel workbench, registry, schema, or backend was created.
- Regression assertions were added to the existing Studio project-validation test.
- Final source commit: `d1dc63c7ba5a014d31bdb718b568aa0db7fda626`; final test commit: `4979f5ba13b43fe796426f17de539fe2e078a1ea`.
- GitHub Actions run `52895645229` succeeded: JavaScript syntax, Studio contract/persistence, regression, XML, native tests and release build all PASS.
- Pages deployment for the latest mainline commit is pending final job confirmation; browser/touch visual acceptance remains NOT VERIFIED.
- Professional 3D mesh/sculpt/rig, live motion capture, full audio synthesis/editing, video NLE, and engine-grade Unity/Godot integration remain separate incomplete capabilities; this navigation correction does not mark them complete.


## Studio drawer handle position correction and maturity audit — 2026-12-31

- Root cause in the source: the drawer panel was right-anchored, but its 36px pull handle used `top:50%` and `translateY(-50%)`, placing the handle in the visual center of the canvas.
- The canonical handle is now positioned at `calc(header height + 12px)` near the upper-right edge. Its 2px visual rail and separate 36×68px hit target remain; when open, the handle follows the exposed drawer edge.
- Removed five obsolete centered handle rules. Regression coverage now rejects any remaining centered `#nugsDrawerToggle` rule in the source.
- Source commit: `2742c41bb70108240b8ddf495b16fdc562843c5f`; test commit: `fef1e124fb08bab73418083e20dd3dd7687c519f`.
- GitHub Actions run `52910633847` succeeded: JS syntax, Studio contract/persistence, regression, XML validation, native tests and release build all PASS.
- Pages run `52910886587` successfully built and deployed main commit `50fe1b2f3212ba99b907b5fc11eb496dbcf53a12`, which contains this source/test correction. Browser/touch visual acceptance remains NOT VERIFIED.
- CSS debt remains: 54 `#unifiedDrawer` selector blocks and 23 `#nugsDrawerToggle` selector blocks remain in the single stylesheet. The immediate conflicting centered rules are removed; full CSS cascade consolidation is a separate, not-yet-completed standardization task.
- Evidence-based weighted maturity estimate toward the complete professional Studio target: approximately 28% (reasonable range 24–32%). This is a scope-weighted engineering estimate, not a code-line or control count. See [Studio UX/export maturity audit](NUGS-STUDIO-UX-EXPORT-002-fa.md#24-اصلاح-جایگاه-زبانه-و-ممیزی-بلوغ-میزکار--2026-12-31).
