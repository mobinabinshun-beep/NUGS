# N.U / NUGS — Project Identity & Handoff Index

**Project ID:** NU-NUGS-001  
**Document ID:** NU-DOC-INDEX-001  
**Status:** Active browser visual prototype / native foundation started  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**First-contact experience (GitHub Pages):** https://mobinabinshun-beep.github.io/NUGS/  
**Default branch:** main  
**Default interface language:** English (en)  
**Runtime goal:** Offline-first, locally installed desktop runtime; web page is the public development launcher.

## 1. Product definition

NUGS is the browser-accessible development launcher and first integration surface for N.U. The product owner has now approved a direct first-person world-entry experience, initially targeting Polaris, with layered cosmos, atmosphere, weather, land and ocean. The current browser scene remains a prototype, not production 3D gameplay. The approved product mission is docs/missions/NU-MISSION-001-world-experience.md.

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
- `docs/architecture/nu-offline-native-architecture-fa.md`: offline/native architecture decision record.
- `docs/architecture/NU-SPEC-002-blank-surface-and-lighting.md`: canonical blank first-contact contract and lighting-engine specification (JS + native Rust).
- `docs/STATUS.md`: implementation truth table and next steps.
- `docs/missions/NU-MISSION-001-world-experience.md`: product-approved immersive world, Polaris-first entry, atmosphere, camera/movement, terrain, ocean and delivery mission.
- `docs/architecture/NU-SPEC-001-first-contact-and-i18n.md`: first-contact and localization acceptance criteria.
- `docs/architecture/NU-ADR-001-offline-native-first.md`: accepted offline-first native architecture decision.
- docs/architecture/NU-ADR-003-engine-domain-and-budget-architecture.md: canonical engine hierarchy, 50/50 World/Gameplay budget split, shared Camera Engine policy, and English-first language governance.

## 4. User first-contact definition

Current first-contact direction (product-approved; implementation pending):
- Enter directly into a first-person world scene, initially aiming at Polaris using its latitude-dependent apparent direction when observer data is available.
- Compose the cosmic field, translucent atmosphere, weather, horizon, terrain and ocean as distinct layers with single-owner subsystem contracts.
- Separate camera look from player locomotion; support mouse, touch and keyboard, with a radial dead zone, progressive movement speed and camera follow threshold.
- Runtime engines continue through the central Engine Hub and Resource Manager.
- Document locale remains en/ltr; Persian is never auto-selected and requires explicit user choice.
- Location access is permission-based; online weather is optional; offline launch and local fallback remain mandatory.
- Existing CSS/SVG scene remains a prototype, not production 3D gameplay. The former blank first-contact presentation is superseded for this approved scene only; all other architecture and privacy constraints remain active.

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
- Canonical specification: `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` (V1.2).
- Coordinate convention: right-handed XYZ in metres; +X east, +Y above sea level, +Z south; north is -Z.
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


## 21. Approved immersive world mission (2026-12-22)

- Product owner approved replacing the blank first-contact presentation with direct first-person world entry. This is an explicit product decision, not an inferred design change.
- Mission specification: [NU-MISSION-001 — Immersive World, Sky, Earth and Ocean Experience](missions/NU-MISSION-001-world-experience.md).
- Initial orientation targets Polaris at the center using its latitude-dependent apparent altitude when observer data is available; unknown/denied location must use a clearly labeled fallback, never fabricated astronomy.
- The world is defined as a conceptual outer cosmic render boundary, a translucent atmospheric shell, celestial field, near environment, land/horizon and an ocean/underwater vertical domain. The black outer boundary is not a visible wall.
- Existing XYZ contract remains: +X east, +Y above sea level, +Z south, north=-Z; sea level Y=0; underwater Y<0; eye height is separate.
- Camera look and locomotion are separate. Movement uses a radial dead zone, progressive speed and a bounded player-follow radius; mouse, touch and keyboard are required input paths.
- Time, location, weather and ephemeris must preserve provenance. Geolocation is permission-based; online weather is optional; offline operation remains complete for core experience.
- Existing CSS/SVG scene, atmosphere and celestial layers are prototypes. Production renderer, real terrain, ocean, underwater and scientifically validated astronomy remain implementation work.
- This mission supersedes only the previous blank first-contact presentation for the approved scene. Offline-first, no-legacy-copy, single-manager/engine ownership, centralized budgets, English-first localization and honest test reporting remain binding.
- Work branch: `mission/world-experience-001`; no runtime code was changed in this documentation-only batch.


## 22. Repository minimalism and anti-duplication rules (owner-approved)

These rules are mandatory for every future implementation, documentation, asset, test and release change:

10. **No parallel or duplicate branches:** do not create a second branch for the same task, feature, fix or release line. Continue the existing authorized work branch; create another branch only when the owner explicitly requests independent work or repository policy requires a short-lived isolation branch. Close/merge completed work rather than leaving stale branches.
11. **No parallel equivalents:** do not add another engine, manager, service, API, component, data model, pipeline or document when an existing authoritative one can be extended. Search the repository and its registry/index before creating a new artifact. Extend the existing owner and contract; if a genuinely new subsystem is necessary, record why reuse is unsuitable and define a single owner before implementation.
12. **No clones:** do not clone, fork-copy, mirror, vendor, duplicate or reproduce existing project files, modules, assets, generated outputs or legacy code inside this repository. Do not create renamed copies or near-identical variants. Reuse the canonical implementation by reference/import; introduce third-party code only where explicitly permitted by the existing license and architecture rules, with provenance and a documented necessity.
13. **No repository bloat:** add only the smallest useful change that directly serves an approved requirement. Avoid duplicate documentation, unused abstractions, speculative frameworks, redundant assets, generated bundles, checked-in build output, unnecessary dependencies, large fixtures and copied media. Prefer editing the canonical file over adding another file. Keep large generated or cache data out of Git. Every new dependency or large asset requires a clear need, size/provenance review and owner approval.

**Repository size principle:** the repository must contain the minimum clean, working, documented source and assets required to deliver the approved product—not more. Repository size is not a progress metric. Before adding a file/dependency/asset, verify that an existing item cannot serve the need; after changes, review the diff and report added/removed files and the net size impact when measurable. Remove obsolete artifacts only after confirming they are not referenced or required. Do not delete or rewrite history merely to reduce size without explicit owner approval.

**Required pre-change check:** search existing files, engine registry, project index, package/dependency manifests and Git history for an existing equivalent. If found, extend it. If no equivalent exists, document the reason for a new artifact in the same change. PRs must explain why each new file, dependency or asset is necessary and list any intentionally retained prototype/legacy item.

These rules are additive to the existing no-legacy-copy, single-Engine-Hub, single-Resource-Manager and single-owner architecture constraints; they do not authorize a second implementation of those constraints.


## Documentation identity and recovery registry

The canonical documentation catalog, stable document IDs, source-to-document cross-reference map, and source-change archival procedure are maintained in [NU-DOC-REGISTRY-001 — ARCHIVE-INDEX](ARCHIVE-INDEX.md). The initial verbatim source baseline is [NU-ARCHIVE-001](archive/NU-ARCHIVE-001-source-baseline.md). Extend those canonical records; do not create duplicate catalogs or archives.
