# NU-SPEC-006 — Interactive Camera and Render Test Pass

**Status:** Interactive browser visual prototype implemented; browser acceptance pending  
**Date:** 2026-12-22

## Implemented test experience
The existing central Engine Hub manages the existing Scene Experience controller. The first-contact page now presents a visual world preview and camera control panel. Seven modes are exposed: first-person, third-person, 79-degree top, focus-first, focus-third, cinematic and study.

Pointer movement near the viewport edges smoothly steers the preview. Horizontal movement now uses a larger panoramic translation plus yaw-like rotation, rather than a small fixed pixel offset. Pointer leave recenters.

Render distance is a user request capped by the budget delivered by the central manager. It is currently a visual detail/blur proxy, not real 3D geometry LOD.

Mode transitions ease through a short slow/blur phase. Study mode neutralizes the world, hides atmosphere and pauses the scene controller's animation loop. Leaving a paused/hidden state eases back into the camera loop. Reduced-motion preference is respected.

## Engine governance
No new calibration engine, camera manager, renderer manager or atmosphere manager is created. Scene Experience remains registered once in the existing Engine Hub. Atmosphere remains the existing atmosphere engine and its visibility is controlled by Study mode.

## Explicit prototype limitations
- The environment and character are CSS/SVG visual placeholders, not a 3D playable world.
- First-person currently hides the character; it does not yet render a true character-eye camera.
- Third-person uses a silhouette, not the live game character model.
- Top view is a CSS perspective transform, not a 3D camera with a measured 79-degree optical axis.
- Focus uses vignette/blur, not depth-buffer depth-of-field.
- Render distance is not world-space culling, chunk streaming or object LOD.
- Atmosphere contains cloud/haze layers; rain and location/time-driven particles are not yet implemented.
- Browser tests and deployed GitHub Pages behavior must still be verified.

## Test
Open the GitHub Pages URL, switch all seven camera modes, move pointer to each edge and leave, test distance slider, enter/exit Study, hide/show tab, and inspect browser console.


## Interactive world runtime expansion — 2026-12-22

- Scene Experience now supports pointer-lock mouse-look with yaw/pitch diagnostics; click the world preview to capture the pointer and press Escape to release it. Edge-pointer steering remains available without pointer lock.
- Added a small runtime HUD for local clock/date, Earth day phase, yaw and running-engine count.
- Added local-only World Time/Calendar and Earth Environment engines; both are registered with the existing Engine Hub, not a parallel manager.
- Existing camera modes remain: first person, third person, 79-degree top, focus-first, focus-third, cinematic and study. Render-distance control remains capped by the central resource budget.
- Visual world remains CSS-based. The 360-degree control is a prototype visual steering effect, not a true 3D camera projection or full panoramic world. Avatar is illustrative. Earth day phase uses the device-local clock and is not geolocation-based.
- Browser and GitHub Pages verification remains pending, including pointer lock, keyboard Escape, mobile/touch fallback, visual quality, console errors and measured frame rate.


## Reliability refinement — 2026-12-22 (v1.1)

- World Time now schedules ticks against wall-clock second boundaries instead of a drifting fixed interval; it suspends its timer while the document is hidden and immediately refreshes on return.
- Time payload includes local calendar day-of-year, timezone name/offset and milliseconds. Listener exceptions are isolated and surfaced as `nu:engine-error`; status exposes tick/error counts.
- Earth Environment now guards duplicate starts, reuses the shared Time Engine, emits `nu:earth-environment`, and publishes smooth daylight/twilight CSS signals plus explicit source metadata.
- The Earth illumination curve is deliberately a local-clock visual proxy (fixed approximate sunrise/sunset), not solar altitude, season, geolocation or astronomical ephemeris.
- Validation still required in real browsers: background-tab suspension/resume, timezone/DST changes, long-running drift, reduced-motion, mobile thermal behavior and console monitoring. No measured performance or visual acceptance is claimed.

## Input and budget refinement — 2026-12-22

- Camera input now has three routes: mouse pointer-lock, touch drag on the scene surface, and keyboard navigation (arrows/WASD; Shift increases turn/pitch step). Bracket keys decrease/increase requested render distance.
- Touch drag changes yaw/pitch directly and clamps pitch to ±80°. Pointer-lock is requested from a non-touch pointer-down; teardown exits pointer-lock when this scene owns it.
- Keyboard controls ignore form fields. Scene surface uses touch-action:none to avoid browser page gestures while directly manipulating the viewport.
- Render quality now has a conservative floor/cap derived from the scene's actual central-manager budget. If no budget has arrived, the scene uses a low-quality safe fallback rather than silently presenting full quality.
- This remains a CSS presentation prototype: camera projection, real scene geometry, depth-of-field, GPU LOD/culling and physical atmosphere are not implemented. Touch/keyboard behavior, real-device compatibility, measured frame pacing and deployed Pages appearance still require browser/device acceptance.


## Operational input correction — 2026-12-22

- Source audit found the world surface inherited `pointer-events:none`, which prevented its own pointer-down handler from reliably receiving mouse/touch input even though the control panel remained interactive.
- Corrected the existing world surface to receive pointer events while keeping decorative child layers input-transparent and the root overlay click-through. Added an application role, keyboard focus target and an explicit accessible interaction hint.
- This is a source-level hit-testing correction. Pointer-lock permission behavior, touch capture, overlay stacking and keyboard operation still require verification in desktop and mobile browsers.
- No production 3D projection, real depth-of-field, geometry LOD, physical weather or measured FPS capability is implied by this correction.


## Runtime quality refinement — 2026-12-22 (v1.3)

- Camera controller reliability: Home resets camera orientation and pan; resize recomputes panorama offset; window blur clears held pointer/drag steering; pointer-lock failure leaves a visible fallback instruction. Existing input routes and central Engine Hub ownership are unchanged.
- Earth Environment v1.2 uses smoothstep dawn/day/dusk signals rather than a sinusoid with nonzero illumination at the nominal sunrise/sunset boundaries. The fixed local-clock windows are an artistic proxy only; latitude, longitude, date, season, elevation, weather and solar ephemerides are not modeled.
- Acceptance checklist additions: test Home reset after mouse/touch/keyboard input; resize while yaw is nonzero; switch tabs while touch drag/edge steering is active; deny pointer-lock permission and confirm touch/keyboard fallback; inspect dawn/dusk transitions around the documented local hours.
- No browser execution, automated test, screenshot or performance measurement is claimed by this source/documentation update.


## Top camera visual correction — 2026-12-22

- Replaced the previous full-viewport CSS 79-degree tilt, which compressed the entire layered scene and made the overhead view read like a tilted flat card.
- Top mode now uses a dedicated overhead terrain composition: concentric terrain boundaries, centered ground clearing and a compact visible avatar marker oriented by yaw. Sky-only decoration is suppressed in this mode.
- This remains a 2D/CSS top-view presentation. The requested 79° remains a product camera target, but a physically accurate 79° camera cannot be validated until a real 3D scene/camera projection exists.
- Acceptance: compare top mode at desktop and mobile widths; rotate with keyboard/mouse/touch; confirm avatar remains centered and controls remain clickable; inspect transitions into/out of top mode. Browser visual acceptance remains pending.


## Visual declutter and render ownership — 2026-12-22 (v1.4)

- Removed duplicate scene-owned stars, nebula and moon elements; these overlap with the canonical Atmospheric Foundation and Celestial overlay responsibilities.
- Removed the extra vignette and opaque default scene sky gradient. First-/third-person view now leaves the sky transparent to reveal the canonical layers beneath; terrain/ground and third-person avatar marker remain.
- Top view keeps its purpose-built terrain-map background. This is a layer-count and visual-ownership cleanup, not a production renderer optimization claim.
- Acceptance: verify there is one sky/atmosphere owner and one celestial owner; confirm no duplicate moon/star/nebula artwork; inspect first/third/top views at desktop and mobile sizes; measure frame pacing before claiming performance improvement.


## Camera-to-celestial integration correction — 2026-12-22

- Root cause of stationary celestial artwork: NUCelestialEngine already exposed setCamera({yawDeg,pitchDeg}), but the Scene Experience controller never forwarded its live camera state to it. The scene controller moved its own CSS terrain preview while the separately mounted celestial overlay retained its default north-facing camera.
- Connected the existing Scene Experience camera to the existing Celestial Engine. Initial camera state, pointer-lock mouse-look, touch drag, keyboard steering, Home reset and the smoothed edge-steering frame loop now forward yaw/pitch to NUCeIestial.setCamera(); no duplicate camera or celestial engine was added.
- The Celestial Engine's current equirectangular panorama translation now responds to yaw, so celestial artwork should move across the viewport as the view turns. Pitch is still a vertical panorama offset, not a perspective-correct 3D projection. The SVG objects remain art-direction preview anchors, not live astronomical ephemerides. Terrain is still CSS presentation and is not yet a unified 3D world.
- Acceptance required: verify 0°/90°/180°/270°/360° and seam continuity; confirm stars/galaxy/illustrative bodies move with camera; test pointer-lock, touch, keyboard and Home reset; inspect top/study mode, resize and mobile; confirm no duplicate sky ownership. No browser execution or deployed-page verification is claimed by this source update.


## Camera-to-world motion correction — 2026-12-22 (V1.5 integration)

- Scene Experience sends one normalized yaw/pitch camera state to both existing sky presentation engines on initialization and every camera update.
- Celestial Engine uses viewBox navigation across three adjacent equirectangular tiles. Camera yaw changes the horizontal view origin; pitch changes the vertical view origin. This avoids relying on a transform applied to the clipped celestial group.
- Atmospheric Foundation applies depth-scaled horizontal parallax to far/mid/near cloud layers using CSS translate, which composes separately from the existing cloud-drift transform animation.
- Validate 0°, 90°, 180°, 270°, 359°, 360° seam continuity; stars, Milky Way and illustrative bodies; cloud depth parallax; pitch limits; pointer-lock/touch/keyboard/Home; mobile/resize; and top/study mode.
- Limitation: this is a shared 2D equirectangular/panoramic presentation adapter, not a perspective-correct 3D camera. It does not yet rotate terrain geometry or compute live astronomical ephemerides. Browser and deployed Pages acceptance are pending.


## Shared world-camera correction — 2026-12-22 (V1.6)

### Root cause
Camera yaw was forwarded to the celestial panorama, but atmospheric camera movement only translated selected cloud layers. The base sky gradient, depth, haze, shadow and texture layers stayed fixed to the viewport, making the world appear stationary.

### Implementation
- Atmospheric Foundation V6.2 tiles each top-level SVG atmosphere layer into left/center/right adjacent panorama copies. Definitions remain shared; duplicate element IDs are stripped from the two copies.
- Camera yaw selects the horizontal equirectangular view origin across the 360° panorama; pitch selects the vertical view origin. The entire atmospheric SVG is driven through one viewBox.
- Cloud-only CSS camera translations are disabled to avoid applying yaw twice. Independent cloud drift animation remains intact.
- Celestial Engine V8.6 reports the same yaw/pitch camera state on its overlay root.
- Scene Experience V1.6 forwards one camera object to both existing engines and emits nu:camera-change.

### Acceptance tests
1. Compare camera at yaw 0°, 90°, 180°, 270°, 359° and 360°.
2. Confirm base sky gradient, far/mid/near clouds, haze, shadow, texture, stars and Milky Way all move with the camera.
3. Confirm no blank panorama seams at 0°/360° and no doubled cloud movement.
4. Test pitch limits, Home reset, mouse pointer-lock, touch drag, keyboard, resize, mobile and reduced-motion.
5. Check browser console for SVG DOM/ID/clip-path errors and confirm only one atmosphere and celestial owner exists.

### Explicit boundary
This is a unified 2D equirectangular panorama camera, not perspective-correct 3D geometry. Terrain/avatar remain CSS placeholders and do not yet rotate as world-space 3D objects. No browser/device execution or live Pages acceptance is claimed by this source update.


## Full-scene camera motion correction — 2026-12-22

### Cause
Two visual layers concealed camera motion even when the shared yaw value changed: the atmospheric cloud pattern repeated identically every 1920 SVG units, and the CSS terrain/ground did not use the controller's existing yaw-shift variable.

### Correction
- Atmospheric Foundation V6.3 expands its cloud pattern to 3840 units and introduces a distinct second 180-degree cloud sector. The shared equirectangular viewBox continues to provide the same normalized 360-degree camera heading.
- Scene Experience applies the yaw-shift to wide terrain ridges and ground, moving the environment opposite the camera. The overhead map remains separately oriented and is not translated by this first-person panorama rule.
- No new camera, sky engine or manager is introduced.

### Acceptance
1. Rotate by 15-degree increments and compare 0°, 90°, 180°, 270°, 359° and wrap to 0°.
2. Confirm cloud formations, celestial artwork, ridge silhouettes and ground all visibly respond to yaw.
3. Confirm no blank viewport edges at the 0°/360° seam.
4. Repeat in first, third, focus, cinematic, top and study modes; test mouse, touch, keyboard, resize and mobile.
5. Inspect console and confirm one atmosphere/celestial owner.

### Boundary
This is improved shared 2D panorama and CSS terrain motion, not a unified 3D world renderer. Browser and live Pages acceptance are still required.


## Scope correction — terrain not yet defined

The earlier CSS ridge silhouettes, ground surface and overhead concentric terrain artwork were unapproved placeholders and have been removed from the runtime. No mountains, terrain, ground plane, map rings or landform appearance should be shown until their world-space definition is specified and implemented. The yaw-shift path used solely by those layers has also been removed. Camera yaw remains connected to the existing atmosphere and celestial engines. The top mode is retained without fabricated terrain artwork.
