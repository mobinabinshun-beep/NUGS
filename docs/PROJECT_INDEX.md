# N.U / NUGS — Project Identity & Handoff Index

**Project ID:** NU-NUGS-001  
**Document ID:** NU-DOC-INDEX-001  
**Status:** Engine/world experience prototype / native foundation started  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**First-contact experience (GitHub Pages):** https://mobinabinshun-beep.github.io/NUGS/  
**Default branch:** main  
**Default interface language:** English (en)  
**Runtime goal:** Offline-first, locally installed desktop runtime; web page is the public development launcher.

## 1. Product definition

NUGS is the browser-accessible development launcher and integration surface for N.U. The root Entry Gate is governed by the owner-approved two-box continuous handoff contract in docs/NUGS-BOX-LOOP-MASTER-001-fa.md. The two boxes take turns jumping from behind to the front; the leading box remains parked until the next box takes over. Baseline/ground layers are distinct, and points/guide lines are temporary calibration aids that must be hidden in the final presentation. The current source implementation must be reported separately from this target behavior; do not assume the loop is already active. Browser/mobile visual acceptance remains pending.

## 2. Non-negotiable architecture decisions

1. Build N.U-owned foundations; do not copy source trees or import code from legacy repositories.
2. Keep the simulation/core independent from browser DOM, network, cloud services, and rendering APIs.
3. Treat browser and desktop operating systems as hosts behind explicit adapters.
4. Offline local play must work without CDN, remote config, telemetry, account checks, or network licensing.
5. Online services, multiplayer, remote translation, and updates are optional extensions—not boot dependencies.
6. One authoritative world simulation feeds mono, stereo, anaglyph, and XR presentation paths.
7. Graphics quality adaptation may reduce presentation cost but must not alter fixed simulation time.
8. The resource manager distributes an internal cooperative budget; browser code cannot reserve physical CPU/GPU cores.
9. English is the default UI language. All user-visible strings must be keyed/localized; no hardcoded Persian in the default interface.
10. Native runtime target platforms: Windows, Linux, macOS. XR native adapter target: OpenXR.

## N.U Game Studio — میزکار تولید یکپارچه

- ورودی رسمی و یگانهٔ Studio: [N.U Game Studio](https://mobinabinshun-beep.github.io/NUGS/studio/)
- سورس canonical رابط Studio: `studio/index.html`
- مرجع معماری عمومی و وضعیت پیاده‌سازی: اسناد محلی همین مخزن؛ جزئیات نقشهٔ داخلی و پیوندهای زیرساختی در نسخهٔ عمومی منتشر نمی‌شوند.
- این پرونده، درگاه معماری محصول Studio است؛ اسناد تخصصی UX، Spatial، Geometry و Animation در مسیرهای canonical خود باقی می‌مانند و کپی نمی‌شوند.
- آدرس قدیمی Workbench میزکار دوم محسوب نمی‌شود؛ قرارداد آن در [NUGS-UNIFIED-STUDIO-002-fa.md](NUGS-UNIFIED-STUDIO-002-fa.md) ثبت شده است.

## 3. Repository map

- `index.html`: first-contact launcher page / browser integration.
- `src/core/nu-game-kernel.js`: platform-independent JavaScript prototype core.
- `src/runtime/nu-resource-manager.js`: calibration and cooperative budget policy.
- `src/runtime/nu-engine-hub.js`: module registration, lifecycle and budget routing.
- `src/runtime/nu-language-engine.js`: built-in locale and UI translation engine.
- `src/engines/`: browser host adapters for VR, stereo, anaglyph, audio, graphics, interaction, and renderer-independent lighting core.
- `src/platform/nu-platform-adapter.js`: host adapter contract.
- `src/atmosphere/`: atmosphere presentation subsystem.
- `src/celestial/celestial-layer-preview.svg`: V6 transparent 360° celestial visual-preview asset (not loaded by the blank first-contact page).
- `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md`: canonical V1.2 XYZ, sea-level, north-facing first-person camera and celestial handoff contract.
- `native/`: dependency-free Rust native foundation.
- `tests/`: browser and native tests.
- `docs/PROJECT_INDEX.md`: this handoff index.
- `docs/architecture/NU-SPEC-004-geometric-line-primitives.md`: mathematical contract and Studio integration for point distance, infinite lines, rays, and segments.
- `docs/architecture/NU-SPEC-005-geometric-relations-shape-construction.md`: staged contract for 2D/3D line relations, intersections, polygon construction/validation, triangulation, MAYA operations, and acceptance tests; first 2D kernel slice is partially implemented.
- `tests/spatial/geometry-relations.html`: browser acceptance page for orientation, angles, 2D line relations, segment intersections, and polygon validation.
- `src/spatial/nu-spatial-core.js`: shared spatial kernel; 2D relation/polygon APIs are additive to the existing 3D primitive foundation.
- `tests/spatial/geometry-primitives.html`: browser-based acceptance checks for geometric line primitives.
- docs/NUGS-BOX-LOOP-MASTER-001-fa.md: authoritative two-box loop behavior, temporary-guide policy, staged continuation gates, and session handoff template.
- `docs/architecture/nu-offline-native-architecture-fa.md`: offline/native architecture decision record.
- `docs/architecture/NU-SPEC-002-blank-surface-and-lighting.md`: canonical blank first-contact contract and lighting-engine specification (JS + native Rust).
- `docs/STATUS.md`: implementation truth table and next steps.
- `docs/architecture/NU-SPEC-001-first-contact-and-i18n.md`: first-contact and localization acceptance criteria.
- `docs/architecture/NU-ADR-001-offline-native-first.md`: accepted offline-first native architecture decision.
- docs/architecture/NU-ADR-003-engine-domain-and-budget-architecture.md: canonical engine hierarchy, 50/50 World/Gameplay budget split, shared Camera Engine policy, and English-first language governance.

## 4. User first-contact definition

Current first-contact state:
- Interactive world test viewport with camera controls and runtime diagnostics; no story copy or unrequested product content.
- Runtime engines initialize through the central Engine Hub and Resource Manager.
- Document locale is en/ltr; language engine is forced to English at boot.
- Do not invent content. Wait for explicit step-by-step placement instructions.
- Keep capability claims out of the visible page until requested.

## 5. Handoff protocol for future chats

At the beginning of each new work session:
1. Read this index.
2. Read `docs/STATUS.md`.
3. Read the architecture decision record.
4. Inspect the current files in the relevant subsystem before editing.
5. Make changes only in this repository; do not copy from legacy repositories.
6. Update STATUS and the relevant decision record in the same work batch.
7. State exactly what was committed, what was tested, and what remains unverified.

## 6. Naming and document identity

All durable project documents use a stable ID, owner area, status, and last-updated date. Use IDs:
- `NU-ADR-###` for architecture decisions.
- `NU-SPEC-###` for technical specifications.
- `NU-PLAN-###` for plans.
- `NU-STATUS-###` for implementation status.
- `NU-TEST-###` for test records.

Do not create a second competing project index. Extend this index and link new documents here.


## 7. Celestial V6 handoff (2026-12-22)

- Current visual asset: `src/celestial/celestial-layer-preview.svg` (V6).
- Canonical specification: `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` (V1.2).- Coordinate convention: right-handed XYZ in metres; +X east, +Y above sea level, +Z south; north is -Z.
- Observer horizontal reference: X=0.5609m, Z=2.0m. Y=0m is sea level only; camera eye height is still a separate pending value.
- Default first-person heading: north, yaw=0°, pitch=0°, roll=0°. Polaris is centered horizontally as a preview north reference; its runtime elevation must be derived from observer latitude.
- The V6 SVG is a transparent preview overlay. Atmospheric Foundation remains the sole owner of sky, clouds, haze, scattering and horizon.
- The V6 asset is not mounted by `index.html`. Preserve the intentionally blank first-contact page until explicit product approval.
- Runtime camera projection, latitude/time-based astronomy, cloud occlusion, lighting adapter and browser/mobile seam/performance tests remain pending.


## 8. Lighting engine handoff (2026-12-22)

- Canonical specification: `docs/architecture/NU-SPEC-002-blank-surface-and-lighting.md`.
- JavaScript core: `src/engines/nu-lighting-engine.js`; native policy core: `native/src/lighting.rs`.
- The JS lighting core is N.U-authored and renderer-independent. It manages five light types, light lifecycle, validated properties, deterministic selection, layer masks, render channels, color temperature, partial updates, and bounded shadow scheduling under the central resource budget.
- Renderer backends are not yet present. PBR/BRDF shaders, GPU clustered/tiled assignment, shadow maps/cascades, area-light LTC, volumetrics and GPU resource/device-loss handling remain future work.
- Tests: `tests/nu-lighting-engine.test.js` (24 assertions currently committed; run #25 exposed a test-fixture order error and commit `00c5374` corrected it; run #26 (50974442038) was queued at last check, so do not mark the test update passed until it completes).
- The public first-contact page remains a pure black empty surface. No sample lights, geometry, controls, copy, logos, status or demo scene may be mounted until the product owner gives explicit placement instructions.


## 9. Celestial V7 visual-preview handoff (2026-12-22)

- Current preview asset: `src/celestial/celestial-layer-preview.svg` (V7).
- Canonical specification: `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` (V1.3).
- V7 is a transparent upper-hemisphere overlay using equirectangular 360° × 180° metadata. Camera horizon/equator is preview y=540; only the upper hemisphere is drawn by the celestial layer.
- First-person default remains true north / -Z, yaw=0°, pitch=0°, roll=0°; north is x=960. Polaris is a preview bearing anchor; its actual elevation is latitude-derived at runtime.
- XYZ and sea-level contract is unchanged: +X east, +Y up, +Z south, north=-Z; observer X=0.5609m, Z=2.0m; Y=0m is sea level, negative Y underwater. Camera eye-height offset remains pending.
- Atmospheric Foundation continues to own sky, clouds, haze, scattering, depth and horizon. Celestial V7 draws none of those.
- Star tile and Milky Way/nebula artwork are authored for a horizontal wrap; visual seam verification remains pending.
- Sun/moon/planet are art-direction anchors, not live ephemerides or physical world coordinates. Nebula/galaxy art is stylized.
- V7 is not loaded by `index.html`; keep the first-contact page blank unless the product owner separately approves visible scene activation.
- Runtime camera adapter, latitude/time ephemerides, cloud occlusion, lighting adapter and browser/mobile visual tests remain pending.

- Seam refinement: the V7 Milky Way path now uses matching endpoint height/tangents at x=0/1920 and the nebula is rendered from a periodic tile; this is authored continuity, not yet browser-verified.


## 10. Unified runtime governance (2026-12-22)

- Canonical decision: `docs/architecture/NU-ADR-002-unified-runtime-governance.md`.
- `src/runtime/nu-resource-manager.js` owns one cached hardware estimate and the normalized 50% cooperative budget; network identity no longer invalidates the hardware cache.
- `src/runtime/nu-engine-hub.js` remains the only modular engine lifecycle/budget router.
- `index.html` now loads and registers the existing atmosphere engine through the hub. The atmosphere visual root remains hidden pending explicit scene activation, preserving the blank first-contact screen.
- No legacy source files, branches, commits or history were copied into NUGS.


## 11. Celestial Engine V8 / first-contact direction (2026-12-22)

- Canonical visual preview: `src/celestial/celestial-layer-preview.svg` (V8); specification: `docs/CELESTIAL-ENGINE-V8.md`.
- The intended user experience is a first-person camera facing true north on first scene entry; north is world -Z and the north meridian is centered at preview x=960.
- Observer horizontal world reference: X=0.5609m, Z=2.0m. Sea/ocean datum: Y=0m; above water is positive Y and underwater is negative Y. Eye height is a separate unresolved parameter.
- The first-contact URL remains the public first encounter. V8 defines the target visual/camera contract, but the currently deployed page remains blank until the camera adapter, scene activation and product acceptance are complete. Do not claim that V8 is live on GitHub Pages.
- The atmosphere owns sky/clouds/haze/scattering/horizon; celestial preview is transparent and must be composited above atmosphere only in an approved scene.
- Scientific positions require geographic latitude/longitude and date-time; preview object positions are art-direction anchors only.


## 11. Camera and render preview (2026-12-22)

- Canonical specification: `docs/architecture/NU-SPEC-005-camera-modes-and-render-governance.md`.
- Controller: `src/runtime/nu-scene-experience.js` (v1.2.0).
- Styles: `src/runtime/nu-scene-experience.css`.
- Existing Engine Hub registration in `index.html` remains the only coordinator path.


## 12. Celestial Engine V8.2 handoff (2026-12-22)

- Canonical preview: `src/celestial/celestial-layer-preview.svg` (V8.2); canonical visual/integration record: `docs/CELESTIAL-ENGINE-V8.2.md`.
- Runtime loader remains `src/celestial/celestial-engine.js`; stylesheet remains `src/celestial/celestial.css`. The loader version is aligned to V8.2.
- The V8.2 SVG is a transparent celestial-only preview. Atmospheric Foundation remains sole owner of sky, clouds, haze, scattering and horizon.
- First-person default is north / -Z with yaw/pitch/roll 0°. Observer reference remains X=0.5609m, Z=2.0m; Y=0m is sea/ocean datum, negative Y is underwater; eye height remains separately unresolved.
- Polaris screen anchor is preview-only; runtime altitude requires observer latitude. Sun/Moon/planet/Milky Way/nebula artwork remains illustrative, not live ephemeris.
- V8.2 preview is not permission to change the intentionally blank first-contact page. Runtime scientific ephemerides, full XYZ camera projection, cloud occlusion, lighting adapter and browser/mobile acceptance remain pending.


## 13. Runtime activation audit note (2026-12-22)

- Source inspection shows `index.html` registers Atmosphere, Celestial and Scene Experience with the Engine Hub and calls `hub.startAll()`. This appears to start the celestial asset; the public first-contact page must not be described as blank/unmounted until verified in a browser.
- Legacy decorative sky classes (`nu-world-stars`, `nu-world-nebula`, `nu-world-moon`) remain in `src/runtime/nu-scene-experience.css` and may visually duplicate the canonical Celestial overlay.
- Actual deployed appearance, stacking and duplicate-layer behavior remain unverified. Keep the current first-contact definition as a product decision, but reconcile it with runtime wiring before the next release.


## 12. Celestial V8.3 unified handoff (2026-12-22)

- Canonical preview: `src/celestial/celestial-layer-preview.svg` (V8.3); canonical handoff: `docs/CELESTIAL-ENGINE-V8.3.md` (NUGS-DOC-CE-0083).
- Canonical XYZ/camera spec: `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` V1.5.
- First-contact URL: https://mobinabinshun-beep.github.io/NUGS/; repository: https://github.com/mobinabinshun-beep/NUGS.
- Provisional observer reference: X=0.5609m, Y=0m (sea-level datum placeholder, not eye height), Z=2.0m. Y<0 underwater; Y>0 above sea level.
- Default first-person orientation: true north / -Z, yaw/pitch/roll 0°. Polaris altitude must be latitude-derived; preview y=230 is not universal.
- Atmosphere owns sky/clouds/haze/scattering/horizon; Celestial is transparent overlay only. Current full camera projection, cloud occlusion, live ephemerides and visual acceptance remain pending.
- Source audit found `index.html` starts Atmosphere, Celestial and Scene Experience; legacy Scene Experience CSS still includes separate stars/nebula/moon. Verify deployed first-contact appearance and reconcile duplicate visual ownership before marking the first-contact experience accepted.
- Team reading order: PROJECT_INDEX → STATUS → ATMOSPHERE-360-FOUNDATION → NU-SPEC-003 → CELESTIAL-ENGINE-V8.3.


## 15. Interactive world runtime expansion (2026-12-22)

- Scene/camera controller: `src/runtime/nu-scene-experience.js`; styles: `src/runtime/nu-scene-experience.css`.
- Local time/calendar engine: `src/world/nu-time-engine.js`.
- Earth day-phase engine: `src/world/nu-earth-engine.js`.
- Both are registered in the existing Engine Hub from `index.html`. No parallel manager or duplicate camera controller was created.
- Browser visual test entry: https://mobinabinshun-beep.github.io/NUGS/
- Prototype limitations and outstanding verification are documented in `docs/STATUS.md` and `docs/architecture/NU-SPEC-006-interactive-camera-render-test-pass.md`.

## 16. Celestial Engine V8.4 — first-person preview handoff (2026-12-22)

- Canonical visual asset remains the existing path `src/celestial/celestial-layer-preview.svg`, upgraded in place to V8.4. No duplicate preview or parallel engine was created.
- Canonical technical contract: `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` V1.6. Visual/integration record: `docs/CELESTIAL-ENGINE-V8.3.md` (document path retained for continuity; current content V8.4).
- World coordinates: right-handed metres; +X east, +Y up, +Z south, north=-Z. Sea/ocean datum Y=0m; Y<0 underwater; Y>0 above sea level.
- Provisional observer: X=0.5609m, Y=0m datum placeholder, Z=2.0m. Camera eye-height offset remains a separate pending value.
- First-person scene entry faces true north/-Z, yaw/pitch/roll 0°, with north at preview x=960. Polaris screen elevation is latitude-dependent; preview y=230 is not universal.
- Atmospheric Foundation remains sole owner of sky, clouds, haze, scattering, atmospheric depth, horizon and lighting. Celestial remains transparent and upper-hemisphere only.
- World vertical bands are specified as upper sky / middle land-horizon / lower sea-ocean. This metadata does not mean the celestial overlay renders land or water; those belong to world/terrain/water presentation.
- Sun, Moon, planet, Milky Way and nebula remain visual art-direction anchors, not a simultaneous physical sky or ephemeris.
- Full camera-space projection, eye-height handling, cloud occlusion, scientific ephemerides, lighting adapter and browser/mobile seam/performance acceptance remain pending.
- Team reading order: PROJECT_INDEX → STATUS → ATMOSPHERE-360-FOUNDATION → NU-SPEC-003 → CELESTIAL-ENGINE-V8.3.


## 17. Runtime reliability refinement (2026-12-22)

- World Time Engine v1.1: aligned timer scheduling, hidden-tab suspension/resume, calendar/timezone metadata and listener-error diagnostics.
- Earth Environment Engine v1.1: idempotent lifecycle, shared time subscription, smooth daylight/twilight signals and explicit local-clock proxy metadata.
- Canonical implementation and test boundaries: `src/world/nu-time-engine.js`, `src/world/nu-earth-engine.js`, and `docs/architecture/NU-SPEC-006-interactive-camera-render-test-pass.md`.
- These are reliability improvements to the existing engines, not proof of browser acceptance or scientific solar accuracy.

## 18. Runtime input and quality refinement (2026-12-22)

- Existing Scene Experience controller and stylesheet were refined in place; no parallel camera or resource manager was introduced.
- Inputs: mouse pointer-lock, touch drag, keyboard arrows/WASD; bracket keys adjust requested render distance.
- Scene quality now respects the budget delivered by the existing Engine Hub and defaults conservatively before budget delivery.
- Canonical implementation: src/runtime/nu-scene-experience.js and src/runtime/nu-scene-experience.css.
- Canonical acceptance boundary and limitations: docs/architecture/NU-SPEC-006-interactive-camera-render-test-pass.md. Browser, mobile, deployment and performance acceptance remain pending.


## 19. Runtime quality refinement — 2026-12-22

- Scene Experience controller advanced in place to v1.3.0: Home resets yaw/pitch/pan; viewport resize preserves panorama alignment; window blur clears stale edge-steering/touch-drag state; pointer-lock failure displays a fallback hint.
- Earth Environment advanced in place to v1.2.0 with smooth local-clock dawn/day/dusk curves. This remains a fixed local-time visual proxy, not a geographic or scientific solar model.
- No duplicate manager/controller was added. Browser/device acceptance and deployed Pages verification remain pending.


## Top camera refinement — 2026-12-22

- Top-view styling now uses an overhead terrain/map composition rather than tilting the entire viewport. See src/runtime/nu-scene-experience.css and docs/architecture/NU-SPEC-006-interactive-camera-render-test-pass.md.
- Still a CSS prototype; true 3D 79-degree projection awaits the production world renderer.


## 20. Visual ownership and declutter — 2026-12-22

- Scene Experience no longer creates its own stars, nebula, moon or full-screen vignette. Atmospheric Foundation owns sky/clouds/haze/scattering/horizon; Celestial owns celestial bodies/sky overlay.
- First-/third-person scene background is transparent, preventing a second opaque sky gradient from covering canonical sky layers. Scene retains only terrain/ground and the conditional avatar marker; top mode retains its terrain-map background.
- This removes redundant decorative DOM and expensive blur/gradient/filter layers. Performance gains require device measurement and are not quantified.


## Camera-to-celestial integration correction — 2026-12-22

- Root cause of stationary celestial artwork: NUCelestialEngine already exposed setCamera({yawDeg,pitchDeg}), but the Scene Experience controller never forwarded its live camera state to it. The scene controller moved its own CSS terrain preview while the separately mounted celestial overlay retained its default north-facing camera.
- Connected the existing Scene Experience camera to the existing Celestial Engine. Initial camera state, pointer-lock mouse-look, touch drag, keyboard steering, Home reset and the smoothed edge-steering frame loop now forward yaw/pitch to NUCeIestial.setCamera(); no duplicate camera or celestial engine was added.
- The Celestial Engine's current equirectangular panorama translation now responds to yaw, so celestial artwork should move across the viewport as the view turns. Pitch is still a vertical panorama offset, not a perspective-correct 3D projection. The SVG objects remain art-direction preview anchors, not live astronomical ephemerides. Terrain is still CSS presentation and is not yet a unified 3D world.
- Acceptance required: verify 0°/90°/180°/270°/360° and seam continuity; confirm stars/galaxy/illustrative bodies move with camera; test pointer-lock, touch, keyboard and Home reset; inspect top/study mode, resize and mobile; confirm no duplicate sky ownership. No browser execution or deployed-page verification is claimed by this source update.


## Camera-to-world motion correction — 2026-12-22

- Shared camera yaw/pitch now drives both the Celestial Engine and Atmospheric Foundation through Scene Experience.
- Celestial Engine V8.5 uses equirectangular viewBox navigation across a three-tile 360° panorama; Atmospheric Foundation V6.1 offsets cloud depth layers with parallax while retaining ambient cloud drift.
- Canonical files: src/runtime/nu-scene-experience.js, src/celestial/celestial-engine.js, src/atmosphere/atmosphere-engine.js, src/atmosphere/atmosphere.css.
- This improves visible sky response but does not claim true 3D projection or live astronomical positions. See NU-SPEC-006 for acceptance requirements.


## 20. Shared world-camera correction — 2026-12-22

- Scene Experience V1.6 sends one yaw/pitch camera state to the existing Celestial and Atmospheric engines and emits a nu:camera-change event.
- Atmospheric Foundation V6.2 uses a three-tile SVG panorama and shared equirectangular viewBox for all atmospheric layers, not cloud-only parallax. Gradient, depth, cloud, haze, shadow and texture layers move with camera yaw/pitch.
- Celestial Engine V8.6 retains the same equirectangular camera contract and publishes camera diagnostics on its overlay root.
- The previous cloud-only CSS camera offset is disabled to prevent double motion. Cloud drift animation remains separate.
- Limitation: terrain and character remain CSS placeholders; no true 3D perspective renderer or unified world geometry is claimed. Browser/device acceptance and deployed Pages state remain pending.

## 17. Canonical engine-domain architecture (NU-ADR-003)

- The Calibration Engine is the sole authority for capability estimation, cached calibration, the cooperative N.U workload budget, allocation, runtime monitoring and corrective/fixing policy. Individual engines must not run independent hardware calibration loops.
- The Language Engine is a shared project service. English (en) is the default for the project, website, launcher and engine-facing text. Persian (fa) must never be selected by automatic locale detection or inferred preference; enable it only after an explicit user request. Other supported locales are opt-in. All visible strings use localization keys and bundled dictionaries remain available offline.
- The usable N.U workload budget is split at baseline into World Engine 50% and Gameplay Engine 50%. This is a cooperative scheduling target, not an OS-level reservation. Essential host/runtime overhead is accounted for before deriving the usable N.U budget. Temporary rebalancing is allowed only under Calibration Engine control, must preserve a documented reason and must return to the baseline when pressure ends.
- World Engine owns environmental/world-state domains: time, calendar, seasons, observer location, world events and historical observances, cosmos/celestial bodies, lighting, atmosphere/weather/clouds, environmental detail and ambient sound. Duplicate ownership (for example repeated lighting entries) is prohibited; clouds belong to Atmosphere.
- Gameplay Engine owns game simulation and experience domains: player/system interactions, economies, actions/reactions, gameplay rules, behavior and game events.
- Camera Engine is a shared cross-domain service, not a third 50% pool. Its work is charged to World and/or Gameplay according to the data and processing it consumes; the Calibration Engine/Hub accounts for that work without double-counting. Camera modes are extensible and include first-person, third-person, 79-degree overhead, focus variants, cinematic and study.
- Existing modules must be mapped into these domains through the single Engine Hub. Do not create duplicate managers or engines merely to match the new names. This is the target architecture; implementation migration and acceptance are tracked separately in STATUS.
- Canonical detailed decision: docs/architecture/NU-ADR-003-engine-domain-and-budget-architecture.md.


## 21. Hierarchical rendering economy and camera zones (NU-ADR-003 / NU-SPEC-007)

- The Calibration Engine performs a fresh capability calibration on every normal page entry/reload while the background/world renderer remains incomplete. This is explicitly temporary; cached-profile reuse and user-controlled calibration cadence become the intended policy after the renderer and world are complete.
- The stable N.U rendering budget is split 50/50 between Macro Rendering and Micro Rendering. Each tier splits 50/50 between World and Gameplay. Four leaf domains therefore receive 25% each of the stable rendering budget before their child engines divide their parent's allocation.
- Camera is a shared helper with no independent budget. It classifies objects as visible, prewarm (guard band) or math-only. First-person target horizontal FOV is 45 degrees; other view modes define their own frusta.
- The Scene Experience forwards render-pressure signals to game-kernel physics, which eases movement scale only for motionControlled bodies and preserves fixed simulation time. Actual renderer-backlog measurement and player-body activation remain pending.
- The terrain/building collision engine and full 3D visibility/LOD renderer are not yet implemented. The current Scene Experience exposes a policy scaffold only; no true object-level culling, chunk streaming or camera collision acceptance is claimed.
- Canonical details: `docs/architecture/NU-ADR-003-engine-domain-and-budget-architecture.md` and `docs/architecture/NU-SPEC-007-camera-visibility-zones-and-temporary-render-policy.md`.


## 10. Shared support-engine handoff

- Camera, Lighting and Audio share four virtual budget entries each: Macro World, Macro Gameplay, Micro World and Micro Gameplay. They do not own independent fixed pools.
- Audio v2 policy is in src/engines/nu-audio-engine.js; canonical behavior is specified in docs/architecture/NU-SPEC-008-spatial-audio-and-environmental-soundscape.md.- Audio audibility is 360-degree and listener-centred, with near/far/very-far/inaudible zones, distance attenuation, occlusion and budget-capped priority voice selection.
- Environmental mix descriptors use biome, settlement, population/activity, weather, wind and day phase. Real audio assets and world/game source adapters remain pending.
- AudioContext unlock is deferred to explicit user interaction; first-contact boot stays silent.


### Cross-domain support-engine accounting

Camera, Lighting and Audio each receive virtual allocations from all four rendering leaves. Each engine must enforce its own per-leaf workload cap, not merely sum the four values into one unrestricted pool. Audio v2 uses listener-centred audibility and environment descriptors; its canonical specification is NU-SPEC-008.


## 22. Calibration economy and speed scheduling

- Calibration and allocation authority: `src/runtime/nu-resource-manager.js`; every current page entry forces fresh calibration by explicit temporary policy.
- Hierarchy: stable render budget (50% of capability score) → Macro/Micro (50% each) → World/Gameplay (50% each per tier) → weighted child engines.
- Shared pacing governor: `src/runtime/nu-speed-engine.js`; normalized 100% pacing envelope split 50% visual / 50% audio. It is a scheduler contract, not another hardware pool.
- Camera visibility zones and limitations: `docs/architecture/NU-SPEC-007-camera-visibility-zones-and-temporary-render-policy.md`.
- Spatial sound and speed handoff: `docs/architecture/NU-SPEC-008-spatial-audio-and-environmental-soundscape.md`.
- Canonical ownership and accounting: `docs/architecture/NU-ADR-003-engine-domain-and-budget-architecture.md`.


## Concentric camera zones

- Runtime input and calibrated viewport metrics: `src/runtime/nu-scene-experience.js` and `src/runtime/nu-resource-manager.js`.
- Canonical zone geometry, interaction rules and progressive-render boundary: `docs/architecture/NU-SPEC-007-camera-visibility-zones-and-temporary-render-policy.md`.


## 23. Cosmos Lab WebGL user-test slice (2026-12-22)

- Standalone test entry: `cosmos.html`; GitHub Pages route: `https://mobinabinshun-beep.github.io/NUGS/cosmos.html`.
- Runtime implementation: `src/cosmos/nu-cosmos-preview.js`; dependency-free WebGL 1 point-cloud renderer with perspective projection, deterministic procedural star positions, drag/touch camera look, wheel/keyboard zoom, density cycling and fullscreen.
- This route is intentionally separate from the main launcher so the user can test the new 3D GPU slice without replacing the existing first-contact experience.
- The star field is procedural and is not an astronomical catalogue. This preview does not claim ephemerides, physically based lighting, Milky Way structure, atmosphere, clouds, or production renderer readiness.
- Automated core checks: `tests/nu-cosmos-preview.test.js`; workflow: `.github/workflows/native-core.yml`.
- Manual browser/device acceptance is tracked in `docs/NU-TEST-002-cosmos-preview.md`; do not infer it from CI alone.


## Root entry scope — locked boundary (2026-12-22)

- Root URL is the N.U engine/world first-contact experience, not a game page.
- Current test target: place the viewer inside the spherical environment and let them experience camera orientation/modes, calibrated camera zones, atmosphere, celestial/lighting behavior and runtime resource management.
- The temporary island/collectible/minigame implementation was removed. It was undefined gameplay and did not represent the product.
- No game UI, character movement, mission, quest, pickups, economy, tutorials or additional layout is to be introduced until the owner completes and confirms the root-page composition.
- The Open World game is a separate future experience. Its launcher/menu and gameplay must not be mounted on the root first-contact page.
- Keep defined engines and their existing integration; remove only duplicated or unapproved experiments after checking dependencies and documenting the decision.


## 12. Cache-first calibration handoff (2026-12-23)

- Canonical decision: `docs/architecture/NU-ADR-004-calibration-cache-first.md`; it supersedes the temporary force-on-every-entry policy in NU-ADR-002.
- Normal launcher entry reuses a valid cached device profile. Fresh calibration occurs only on cache miss/expiry/environment mismatch or explicit recalibration.
- Explicit recalibration uses the existing Resource Manager `recalibrate()` operation; no second calibration engine or cache was added.
- Browser acceptance checklist: `docs/NU-TEST-003-calibration-cache.md`. Deployed Pages verification remains pending.


## 24. Black void / first-person camera stage (NU-SPEC-009)

- Current root-page presentation: pure black void only; no stars, atmosphere, celestial artwork, clouds, geometry, controls, text, or HUD.
- The existing Scene Experience remains the single camera input owner. First-person is the default; observer translation is not enabled for this stage.
- Atmosphere and Celestial remain registered but disabled at startup; no engine or asset was deleted.
- Canonical contract: docs/architecture/NU-SPEC-009-black-void-first-person-stage.md.
- Manual acceptance procedure: docs/NU-TEST-004-black-void-first-person.md. Deployment and browser/touch checks are pending.

- Scene Experience camera listener cleanup syntax was corrected in place after CI identified a pre-existing parse error; no parallel controller was introduced. Follow-up CI is pending.


## 25. First-contact entry window and box calibration loader (NU-SPEC-010)

- The root entry now shows one centered dark window over the black background while browser loading and the existing N.U runtime boot/calibration are in progress.
- A lightweight CSS-only box animation runs until both browser load and the existing runtime-ready event have completed.
- The only visible text is the single action “Enter World”. Activating it removes the gate and reveals the existing black-void first-person stage.
- Historical launcher styling was inspected as a visual reference; old repository code was not copied. The new markup, styles and lifecycle hook were authored independently.
- Canonical contract: docs/architecture/NU-SPEC-010-entry-window-and-box-calibration-loader.md.
- Change Record: docs/CHANGE-RECORD-NU-SPEC-010-ENTRY-GATE-RELAY.md.
- Manual acceptance: docs/NU-TEST-005-entry-window-and-box-loader.md. Browser and deployment verification remain pending.
- Reusable editor/tool: internal tooling details are intentionally omitted from this public project index.


- The two-box relay is integrated in the real root Entry Gate; no separate public lab page is used. Internal editor/tool locations are intentionally omitted from this public index.
\n\n## Entry Loader — authoritative state reconciliation (2026-12-24)\n\n- Unified current-state record: [NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md](NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md).\n- Current source state is TRACK-014: two static, co-located square elements and fixed A/B/C points; no square animation is active.\n- Earlier carton-relay, moving-ring, Tracking and moving-marker implementations remain historical unless explicitly reactivated by a new owner instruction.\n- The first continuation task is to verify square-to-baseline geometry in desktop/mobile before adding motion.\n

## Entry baseline motion — BASELINE-MOTION-001

- The existing entry baseline line has a continuous left-to-right visual flow.
- Canonical motion record: `docs/NUGS-BASELINE-MOTION-001.md`.
- Implementation: `src/runtime/nu-scene-experience.css`.
- The baseline geometry and A/B/C points remain fixed; square elements and entry markup are unchanged.
- Browser visual acceptance remains pending.

## Regression prevention — REGRESSION-001

The two square elements are persistent scene content. A request to animate the baseline line does not authorize hiding, removing, replacing, or modifying either square. Keep changes scoped to the named target and verify unrelated scene elements remain visible.


## Visual drawing and animation workshop — NUGS-VISUAL-STUDIO-001

- Beginner-oriented visual workshop: `studio/index.html`.
- Persian-first, touch-friendly tools: freehand, square, circle, line, select/move, color choices, simple start/end motion, SVG/HTML export.
- Specification, limitations and owner acceptance steps: `docs/NUGS-VISUAL-STUDIO-001-fa.md`.
- This is an isolated tool page; it does not alter the Entry Gate, scene objects, guide lines, baseline, or runtime.
- Browser and mobile acceptance remains pending.

## NUGS-VISUAL-STUDIO-002 — مسیر چندنقطه‌ای

- کارگاه مستقل `studio/index.html` از مسیر تک‌قطعه‌ای به مسیر چندایستگاهی و مدار بسته ارتقا یافت.
- هر شکل مسیر مستقل دارد؛ خروجی SVG/HTML مسیر را به‌صورت حرکت چندنقطه‌ای صادر می‌کند.
- راهنمای نسخه و آزمون پذیرش: `docs/NUGS-VISUAL-STUDIO-001-fa.md`.
- صحنهٔ اصلی N.U.G.S تغییری نکرده است.


## NUGS-VISUAL-STUDIO-003 — کارگاه طراحی و حرکت

- ابزار مستقل `studio/index.html` بازسازی اساسی شد.
- ابزارهای شکل، قلم، نوشته، تنظیمات صفحه و محور، لایه‌ها و مسیرهای چندنقطه‌ای مستقل را ارائه می‌دهد.
- خروجی‌ها: پروژهٔ JSON قابل بازکردن، SVG، HTML متحرک و JavaScript.
- مستند ویژگی‌ها، محدودیت‌ها و آزمون پذیرش: `docs/NUGS-VISUAL-STUDIO-001-fa.md`.
- صحنهٔ اصلی N.U.G.S در این مرحله دست‌نخورده باقی مانده است؛ تست مرورگر و پذیرش مالک در انتظار است.


## NUGS-VISUAL-STUDIO-004 — کتابخانهٔ نمونه‌های تولید و مرجع حرکت

- کارگاه studio اکنون فهرست نمونه‌های آماده برای مرجع NUGS A/B/C، پرش مربع، اسکلت آزمایشی 2D و مکعب ایزومتریک دارد.
- رفتار محوشدن تدریجی مربع A پس از عبور از مرز فیروزه‌ای و بازظهور در مرکز چرخهٔ بعدی به preview و SVG/HTML اضافه شد.
- قرارداد دقیق رنگ‌ها و اجزای SVG مالک، آزمون پذیرش و مرز قابلیت‌های واقعی در docs/NUGS-VISUAL-STUDIO-001-fa.md ثبت شده است.
- این نسخه پایهٔ گسترش است؛ هنوز نرم‌افزار هم‌سطح Krita/After Effects/Blender یا سامانهٔ ضبط واقعی موشن‌کپچر نیست.


## NUGS-WORKBENCH-001 — کارگاه یکپارچهٔ تولید

- ورود: `studio/workbench.html` (پیوند از `studio/index.html`).
- شامل ابزارهای پایهٔ نقاشی، لایه‌ها، تایم‌لاین و کلیدفریم، مسیر حرکتی چندنقطه‌ای، نمونه‌های آماده، حجم ایزومتریک، ریگ 2D ابتدایی، ورود BVH و خروجی JSON/SVG/HTML.
- جزئیات، محدودیت‌های فنی و آزمون پذیرش: `docs/NUGS-VISUAL-STUDIO-001-fa.md`.


## NUGS-WORKBENCH-002 — نمونهٔ مرجع A/B/C و fade
- کارگاه پیشرفته در `studio/workbench.html` نمونهٔ NUGS را با مختصات مرجع، خط‌های ثابت فیروزه‌ای/سبز و مربع‌های متحرک قرمز/فیروزه‌ای بازسازی می‌کند.
- مربع A بعد از عبور از مرز فیروزه‌ای محو می‌شود و در ابتدای چرخهٔ بعدی به مرکز بازمی‌گردد.
- خروجی SVG و HTML شامل انیمیشن keyframeهای حرکت و opacity است.
- SVG خام صاحب پروژه برای بازبینی و بازنویسی آینده در `docs/references/NUGS-ABC-ANIMATION-REFERENCE-001.svg` محفوظ است.
- کتابخانهٔ نمونه‌ها و محدودیت‌های 3D/موشن‌کپچر در `docs/NUGS-VISUAL-STUDIO-001-fa.md` مستند شده‌اند.


## N.U Game Studio — میزکار واحد بازی‌سازی
- تصمیم محصول: یک میزکار، یک صحنه و یک بوم عملیاتی؛ ابزارها در کشوهای سلسله‌مراتبی سمت راست. ساخت میزکار جداگانه ممنوع است.
- فایل محیط یکپارچه: `studio/workbench.html`.
- سند محصول و معماری کامل: `docs/NUGS-GAME-STUDIO-001-fa.md`.
- در این مرحله shell واحد، بوم بزرگ و کشوهای ابزار در `studio/workbench.html` اعمال شده‌اند؛ قابلیت‌های حرفه‌ای 3D، پارچه، موشن‌کپچر زنده، نگاشت صوتی، اقتصاد بازی و installerها در نقشهٔ توسعه‌اند و هنوز کامل پیاده‌سازی نشده‌اند.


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


## NUGS-UNIFIED-STUDIO-002 — میزکار واحد رسمی
- ورودی واحد: `studio/index.html`؛ URL رسمی: https://mobinabinshun-beep.github.io/NUGS/studio/ .
- URL قدیمی `studio/workbench.html` اکنون به میزکار واحد هدایت می‌شود؛ دو میزکار جداگانه وجود ندارد.
- دو مود ناوبری، ژست دو انگشتی pan/zoom/rotate، زوم و کنترل ۹ نقطه‌ای چرخش اضافه شده‌اند.
- آرشیو صفحهٔ نقاشی قبلی: `docs/archive/NUGS-STUDIO-INDEX-ORIGINAL-2026-12-24.html`.
- کد سرد Workbench: `docs/source/NUGS-UNIFIED-WORKBENCH-COLD-001.html`.
- سند معماری/ارتباط فایل‌ها/محدودیت‌ها/آزمون‌ها: `docs/NUGS-UNIFIED-STUDIO-002-fa.md`.
- کپی اتوماسیون نهایی مشروط به تکمیل ابزارها و آزمون پذیرش است و هنوز ساخته نشده.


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


## NUGS-SPATIAL-UNIVERSE-001 — Studio spatial foundation
- Owner direction: one scale-independent Studio from point and geometry through topology, atom, atmosphere, planet, galaxy and universe.
- Canonical specification and verification boundary: `docs/NUGS-SPATIAL-UNIVERSE-001-fa.md`.
- Shared spatial data core: `src/spatial/nu-spatial-core.js` (`NUSpatialEntity/1`, local right-handed XYZ, mesh and hierarchy validators).
- Integrated creation tools live in the existing single workspace: `studio/index.html`; no second Studio/workbench was created.
- Current rendering is schematic Canvas 2D. Full GPU 3D, physical simulation and real-world scale conversion remain pending.


## NUGS-STUDIO-UX-EXPORT-002 — Studio usability and portability
- Canonical implementation remains `studio/index.html`; no second workspace was created.
- Drawer: persistent 320px desktop panel, tool search, expandable groups, responsive full-width mobile layout; removed hover-only 56px collapse.
- Canvas/animation: corrected shape placement, line direction, circle constraint, destination-out eraser, scaled camera pan, current-frame key editing and easing presets.
- Project portability: `.nugs` v2 JSON package, `.nugs/.json` import, drag/drop, local autosave, startup auto-restore and manual restore.
- Exports currently active in source: PNG/JPG/WebP, animated SVG, XML envelope, CSS snapshot, JavaScript data module and HTML/SVG document. GIF and video controls are disabled.
- Canonical specification, limits and acceptance checklist: `docs/NUGS-STUDIO-UX-EXPORT-002-fa.md`.
- V8 syntax and a two-frame GIF encoder smoke test passed; real browser/Pages and owner acceptance remain pending.


## NUGS-3D-DRAW-ANIMATION-001 — XYZ camera, linked layers, brushes and palettes
- Studio source remains `studio/index.html`; spatial data model remains `src/spatial/nu-spatial-core.js`.
- Added camera state `x/y/z`, `rx/ry/rz`, perspective projection, approximate inverse picking and front/back/top/bottom/left/right/isometric views.
- Added layer Z sorting, spacing control, parent-child links, cycle prevention and dotted relationship connectors.
- Added Normal/Soft/Highlighter/Blur brush modes; image-derived, base and user palettes; user palette persists locally.
- Drawer is a right-side overlay with right-to-left motion; canvas expands to the workspace width. Added initial fa/en/nl language selector and section-level translation.
- Full specification, tests and limitations: `docs/NUGS-3D-DRAW-ANIMATION-001-fa.md`.
- V8 syntax check passed. Real browser interaction, full localization and the full mesh/sculpt/rig/physics engine remain pending.


## 13. روال توسعه

- تغییرات این مخزن مستقیماً و به‌صورت ترتیبی روی شاخهٔ موجود `main` انجام می‌شوند.
- پیش از تغییر، همین Index، وضعیت پروژه، مشخصات مرتبط و فایل هدف از `main` خوانده شوند.
- تغییرات باید محدود و قابل بازبینی باشند؛ پس از هر ثبت، فایل دوباره خوانده شود.
- اگر تغییر مستقیم و ایمن روی `main` ممکن نیست، کار متوقف می‌شود تا دستور مالک دریافت شود.
- این سند عمومی فقط قاعدهٔ کلی توسعه را نگه می‌دارد و شامل شناسه‌ها، سوابق رخدادها یا جزئیات عملیاتی داخلی نیست.


## NUGS-STUDIO-SESSION-PRIVACY-001 — نشست سبک و پروژهٔ فعال واحد (2026-12-27)
- تعریف مالک: یک پروژه در هر نشست؛ پروژه‌های متعدد فقط به شکل فایل قابل‌انتقال، بدون بارگذاری هم‌زمان در مرورگر.
- autosave به sessionStorage همان زبانه محدود شده؛ NUGS v2 برای ادامه در نشست/دستگاه دیگر استفاده می‌شود.
- جایگزینی پروژه و شروع پروژهٔ خالی تأیید می‌خواهند؛ پاک‌سازی localStorage قدیمی فقط با اقدام صریح کاربر انجام می‌شود.
- هشدار حریم خصوصی: فایل و sessionStorage رمزنگاری نشده‌اند؛ secrets در پروژه قرار نگیرد.
- پیاده‌سازی: `studio/index.html`; آزمون: `tests/studio-project-validation.test.js`.
- سند مرجع، راهنمای کاربر، معیارهای پذیرش و محدودیت‌ها: [NUGS-STUDIO-SESSION-PRIVACY-001](NUGS-STUDIO-SESSION-PRIVACY-001-fa.md).
- آزمون lifecycle واقعی مرورگر و benchmark حافظه هنوز باز است.

## Studio navigation consolidation — 2026-12-28
- The single Studio entry remains `studio/index.html`; no alternate workbench or duplicate project surface was introduced.
- Primary actions and export actions are separated into one compact header and four named command groups.
- Category rail labels are short Persian terms; the full section title is visible in the selected panel.
- Repeated project controls and roadmap-only placeholder panels were removed from the primary navigation. Implemented tools and their existing control IDs remain in place.
- Session/privacy guidance is collapsible; legacy autosave cleanup is no longer a primary action.
- Real-browser and owner visual acceptance remain pending.


- Localization boundary: Studio currently exposes Persian as the active interface language. English and Dutch remain disabled until complete localization is verified; standard technical format names remain unchanged.

## 19. S.S — Adrenaline Engine: external human heart model (2026-12-30)

- Canonical specification: [NU-SPEC-HEART-001-fa.md](S.S/NU-SPEC-HEART-001-fa.md).
- Scope: complete, intact human heart; external anatomical view; major vessels and coronary vessels; dark surgical-field presentation with focused lighting.
- The specification is stored as the semantic source for a future XML scene/model description. XML generation, schema validation, engine integration and visual acceptance remain pending; this documentation commit does not claim they are implemented.


## NUGS Studio — drawer position and maturity read-back (2026-12-31)
- The right-side drawer was already viewport-anchored; its pull tab was incorrectly fixed at vertical center. The canonical tab now sits below the header near the right edge; the 2px rail and separate 36×68px hit target remain.
- Five obsolete centered tab rules were removed and a regression guard added. CI run `52910633847` passed for test commit `fef1e124fb08bab73418083e20dd3dd7687c519f`.
- Pages run `52910886587` successfully deployed main commit `50fe1b2f3212ba99b907b5fc11eb496dbcf53a12`. Full browser/touch visual acceptance remains NOT VERIFIED; duplicate CSS selector cleanup remains open.
- Weighted product maturity toward the full professional Studio target is estimated at ~28% (24–32% range). See [UX/Export maturity audit](NUGS-STUDIO-UX-EXPORT-002-fa.md#24-اصلاح-جایگاه-زبانه-و-ممیزی-بلوغ-میزکار--2026-12-31).
