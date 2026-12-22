# NU-SPEC-007 — Spherical World, Natural Environment & First-Contact Experience

**Document ID:** NU-SPEC-007  
**Mission ID:** NU-MISSION-WORLD-001  
**Status:** Approved product direction; implementation not yet accepted  
**Date:** 2026-12-22  
**Owner:** N.U Product / World Runtime  
**Target surface:** Existing browser website / GitHub Pages first-contact page  
**Canonical repository:** mobinabinshun-beep/NUGS

## 1. Mission

Turn the current browser prototype into a coherent, explorable natural world. A player opens the existing website and enters a continuous environment whose sky, atmosphere, celestial bodies, weather, horizon, ocean, landforms and natural systems respond to observer location, date, time, season and camera direction.

This specification records the product owner's direction. It does not claim that the described systems already exist or are production-ready.

## 2. Player and first-contact experience

- The visitor is the player/observer, not an administrator looking at a dashboard.
- The existing website remains the first runtime surface for the current milestone. Do not silently replace it with a separate app or require a desktop installer before the browser experience can be tested.
- On an approved scene entry, the world is already composed around the observer and rendered as one continuous view; the player should not first see a debug dashboard, engine list, or unrelated menu.
- The first orientation target is **Polaris (the North Star)**, centered in the view. The camera heading is true north. Its pitch/elevation must be computed from observer latitude and the celestial projection, not hard-coded to one screen coordinate.
- If reliable observer coordinates are unavailable, do not fabricate astronomical accuracy. Use an explicitly identified fallback/manual observer location and keep the approximation visible only as diagnostic metadata, not as misleading astronomy.
- The horizon is the visual transition between upper atmosphere/sky and lower sea/ocean, with landforms interrupting it where the active biome/terrain calls for it.

## 3. Spherical-world model

The product uses two nested conceptual spherical volumes:

1. **Outer dark cosmic enclosure:** a dark enclosing environment that contains the distant universe and provides the far boundary/background of the experience. It is a world-composition concept, not a visible opaque black wall and not a claim that physical space is literally a black shell.
2. **Inner translucent atmospheric shell:** a blue, transparent atmospheric volume between the observer and the distant cosmos. Its appearance changes continuously with solar elevation, atmospheric conditions, haze, clouds and weather. Daylight scattering can brighten and tint the shell; at night the atmospheric contribution becomes subdued so stars and distant celestial objects remain visible.

The player is spawned at the local observer origin near the centre of the experience's coordinate frame. This origin is **not** the physical centre of Earth. The local ground/sea datum and camera eye height are separate values.

The sky shell must not be implemented as an opaque blue sphere that hides the cosmos. It is a physically motivated compositing/atmospheric effect. The outer cosmic background remains visible through the atmosphere according to the atmosphere model and lighting.

## 4. World layers and ownership

Render and simulation ownership must remain explicit:

| Layer | Responsibility | Primary owner |
|---|---|---|
| Deep cosmos | Distant star field, galaxies/nebulae and far background | Celestial / Cosmic presentation |
| Atmosphere | Sky scattering, day/night color, haze, clouds, fog, horizon and atmospheric depth | Atmospheric Foundation |
| Celestial bodies | Polaris, Sun, Moon, planets and astronomical placement | Celestial engine + ephemeris adapter |
| Weather | Cloud state, precipitation, wind, humidity/visibility and local weather inputs | Future Weather / Climate domain |
| Ocean and water | Sea surface, waves, depth, underwater rendering and water cycle | Future Water / Ocean domain |
| Land and biomes | Terrain, coastlines, islands, mountains, forests and biome transitions | Future Terrain / Biome domain |
| Player and camera | Observer position, orientation, input and locomotion | Existing Scene Experience, later authoritative camera/player runtime |
| Time and seasons | Civil time, date, timezone, solar/lunar cycles and seasonal parameters | Existing World Time + future astronomical/climate services |

No two systems may independently paint the same sky, stars, horizon, or water surface. Atmosphere remains the sole owner of atmospheric pixels; celestial artwork remains a transparent overlay; terrain and water own their own geometry/materials.

## 5. Vertical and coordinate contract

Retain the existing right-handed world convention:

- Units: metres.
- +X: east.
- +Y: up.
- +Z: south.
- North: -Z.
- Sea/ocean datum: Y=0m.
- Y>0: above sea level.
- Y<0: underwater.
- Camera eye height is an explicit offset above the player/ground datum; Y=0 must not be reused as eye height.
- Observer coordinates currently recorded in NU-SPEC-003 are provisional horizontal reference values only; they are not astronomical body positions and must not be treated as a permanent player spawn without product/world-origin review.

The lower part of the view may be occupied by ocean when the observer faces open water. The upper part is sky. Their apparent screen split is determined by camera pitch, curvature, terrain elevation and horizon geometry; do not hard-code a fixed 50/50 screen split.

## 6. Ocean, water and the endless horizon

The ocean is a first-class world system, not a flat decorative gradient.

- At sea level, the ocean surface is the Y=0 datum.
- Above the surface, the player sees the sea plane/surface, horizon, sky and weather.
- Below the surface (negative Y), the renderer transitions to underwater optics, attenuation, scattering, depth tint, particles and appropriate sound treatment.
- The far horizon should read as a continuous meeting of sky and sea, subject to curvature, waves, weather and visibility.
- Coastlines, islands, cliffs and terrain interrupt the water horizon and connect land to the sea without visible seams.
- The water cycle is a later simulation domain connecting evaporation, atmospheric moisture, clouds, precipitation, runoff, rivers, lakes and ocean replenishment. Do not fake a complete water cycle with isolated visual effects.

## 7. Terrain, biomes and natural-world streaming

- Terrain is currently an acknowledged visual/content gap; the experience must not be described as a complete Earth/world until land and water surfaces exist.
- The world should stream content according to observer position, view direction, visibility, altitude, biome and quality budget.
- Load/prepare nearby and forward-facing content first; retain a safe fallback horizon and avoid visible pop-in.
- Biome selection must be based on world/climate inputs, not arbitrary random swaps. Candidate systems include coast, ocean, plains, mountains, forest and other climate/terrain regions.
- LOD, chunk streaming and culling are presentation/asset policies; they must not change authoritative simulation time or world state.
- Fog and atmospheric depth can conceal distant transitions but must not be used to hide missing required geometry indefinitely.

## 8. Camera and player controls

The current Scene Experience is a CSS/panorama prototype, not a production 3D camera. Preserve the existing controller entry point and evolve it rather than creating a second camera manager.

### Look controls
- Mouse: pointer-lock look where supported; graceful drag fallback where pointer lock is denied.
- Touch: drag-to-look with pointer capture and cancellation handling.
- Keyboard: existing WASD/arrow controls remain supported for orientation until locomotion is implemented.
- The centre of the viewport has a configurable dead-zone/radius. Small pointer movement inside it should not cause unwanted camera drift.
- As pointer displacement moves toward the viewport boundary, look/steering response increases smoothly and predictably; clamp the maximum angular rate and avoid discontinuities.
- Vertical look is clamped to safe pitch limits. Horizontal heading wraps continuously through 0°/360°.
- Reduced-motion, tab-hidden, blur, pointer-lock loss and touch-cancel states must not leave stale input or a runaway camera.

### Locomotion
- Camera look and player translation are separate controls. Do not infer that looking right moves the player right.
- A future player controller may use a centre dead-zone and progressive edge input for directional movement, with camera follow only after a real player/world transform exists.
- Movement speed, acceleration, collision and ground/water transitions must be driven by the authoritative simulation, not CSS transforms.

## 9. Location, time, season, astronomy and weather

- Existing World Time Engine uses the device-local civil clock; it is not a network-synchronized or scientific astronomy clock.
- Existing Earth Environment Engine is a local-clock day-phase proxy and explicitly is not latitude/season-aware solar physics.
- Accurate Polaris altitude, Sun/Moon paths and seasonal solar behavior require observer latitude/longitude, date/time, timezone conventions and an ephemeris implementation.
- Location acquisition must be privacy-conscious: prefer explicit browser geolocation permission or a user-selected location. Network/IP-derived location may only be an optional coarse fallback with clear disclosure; never silently assume precise location.
- Live weather requires an optional network provider and must not become a boot dependency. Cache the last usable weather snapshot with its timestamp/source; when offline or unavailable, show a neutral/clearly stale fallback rather than inventing current conditions.
- Core world simulation and the base visual experience must continue without a network connection. Do not introduce mandatory accounts, telemetry, CDN assets, remote config, remote translation or network licensing.

## 10. Explicit non-negotiable constraints ("forbidden")

The following are binding constraints carried forward from the existing project architecture:

1. Do not copy source trees, assets or history from legacy repositories. Build N.U-owned foundations.
2. Do not make the authoritative simulation depend on browser DOM, rendering APIs, network services or cloud services.
3. Do not require CDN, remote config, telemetry, sign-in, network licensing or a live weather service to boot or play locally.
4. Do not let browser and desktop hosts become separate authoritative simulations. One world feeds every presentation mode.
5. Do not let graphics quality, FPS adaptation, render distance or network tier alter fixed simulation time or authoritative world truth.
6. Do not create duplicate Resource Managers, Engine Hubs, camera managers, atmosphere owners or competing sky renderers.
7. Do not make the Celestial layer paint sky color, clouds, haze, scattering, horizon or atmospheric lighting. Do not make Atmosphere own star/planet artwork.
8. Do not claim that preview SVG art is live ephemeris, real 3D projection, scientific astronomy, cloud occlusion or production rendering.
9. Do not hard-code Polaris to one universal screen Y. Its altitude is observer-latitude-dependent.
10. Do not confuse sea-level Y=0 with camera eye height; do not put the player at Earth's physical centre.
11. Do not fabricate weather, precise geolocation, astronomical coordinates or biome conditions when inputs are missing.
12. Do not silently add unrelated UI, debug HUDs, welcome copy, decorative objects or controls to the player-facing experience. Visible content must serve the approved world experience.
13. Keep user-facing strings in the shared localization system; English remains the default UI locale. Do not hard-code Persian into the default interface.
14. Do not claim a feature is complete until its backend, tests and acceptance evidence exist.
15. Do not mount a visual scene in a way that violates the existing first-contact contract without a recorded product decision. This document records the product owner's new direction for the world experience; implementation must still be introduced as an explicit, testable scene-activation change and must not leave the page in an ambiguous half-blank/half-running state.

## 11. Existing repository baseline (verified by source inspection)

Present:
- Engine Hub and Resource Manager.
- JavaScript game-kernel prototype and dependency-free Rust native foundation.
- Atmosphere engine and stylesheet.
- Celestial SVG preview and loader.
- Scene Experience controller with mouse pointer-lock, touch drag, keyboard orientation, panorama pan and view modes.
- World Time Engine and Earth Environment Engine.

Not yet present as a verified production capability:
- Production 3D renderer and real XYZ world-to-screen camera projection.
- Complete celestial ephemerides driven by observer coordinates/date-time.
- Accurate geographic solar/season model.
- Weather provider/cache integration.
- Ocean/water renderer, underwater optics and water-cycle simulation.
- Terrain geometry, biome system, world chunk streaming and terrain collision.
- Authoritative player locomotion and collision response.
- Browser/mobile visual acceptance and performance profiling for the integrated scene.

Source of truth for current status remains docs/STATUS.md; this list is the baseline observed while authoring this specification and must be re-audited before implementation.

## 12. Implementation mission and order

### M0 — Governance and reproducible baseline
- Reconcile the first-contact blank-page history with the newly approved world-entry direction.
- Audit current main and open Sprint 0 pull requests; resolve stale branches and CI failures before layering new work.
- Establish repeatable JS/Rust checks, browser smoke tests and a single dated status record.
- Record the accepted camera/world coordinate contract and explicit geolocation/weather policy.

### M1 — Camera and celestial first-contact slice
- Stabilize required/optional engine lifecycle and JS/Rust gravity convention.
- Implement a camera adapter with yaw/pitch/roll and correct world-to-camera projection.
- Add observer location input with permission/fallback behavior.
- Compute Polaris bearing/elevation from latitude; initialize the view with Polaris centred.
- Connect time/date and celestial rendering without pretending the preview SVG is an ephemeris.
- Acceptance: first scene entry centres true Polaris for a known test latitude; heading wrap, pitch clamp, resize, touch, pointer-lock fallback and keyboard tests pass.

### M2 — Atmospheric sphere and sky composition
- Define atmosphere shell geometry/parameters and a physically motivated day/twilight/night model.
- Connect solar elevation and weather inputs to sky color, haze, cloud layers and visibility.
- Preserve star visibility at night and avoid an opaque blue shell.
- Acceptance: repeatable day/twilight/night fixtures, 360° seam, no duplicate sky ownership, mobile/browser visual tests.

### M3 — Ocean surface and underwater transition
- Build the sea surface around the observer with horizon continuity and configurable wave/weather inputs.
- Add underwater transition below Y=0 with depth-dependent optics.
- Define coast/land interface contracts and water material budgets.
- Acceptance: above-water, sea-level and underwater camera tests; no seam at horizon or land/water boundary.

### M4 — Terrain, biome and streaming
- Add terrain mesh/chunk model, collision-ready representation, biome metadata and deterministic content selection.
- Stream by observer position and view direction; add LOD/culling under central cooperative budgets.
- Acceptance: 360° continuous horizon, deterministic biome fixture, bounded memory/asset loading, no visible holes at chunk boundaries.

### M5 — Weather and water-cycle systems
- Add optional live weather adapter, cached/offline fallback, source timestamp and provenance.
- Add climate/weather simulation interfaces and staged water-cycle processes.
- Acceptance: online/offline transitions, stale-data handling, no invented weather, local simulation continues without provider.

### M6 — Unified natural-world vertical slice
- Connect celestial, atmosphere, weather, ocean, terrain, camera, time and lighting through the existing Engine Hub/domain ownership.
- Deliver a coherent 5–10 minute browser experience before expanding to desktop packaging or XR.
- Acceptance: one continuous explorable world; stable performance on target baseline devices; all required systems boot; offline fallback works.

### M7 — Native parity and release hardening
- Port/complete the same authoritative world simulation in Rust.
- Add production renderer, audio/input/window adapters, local save, desktop packaging and later OpenXR.
- Browser remains a host/presentation adapter; no duplicate game truth.

## 13. Definition of Done

A task is done only when:
- The owning engine and data contracts are documented.
- No duplicate ownership or hidden network dependency is introduced.
- Unit/regression tests cover normal, edge, offline and failure paths.
- Browser integration is smoke-tested where relevant.
- Visual features have screenshots/recorded acceptance at desktop and mobile target sizes.
- Performance and resource-budget impact are recorded.
- docs/STATUS.md and the relevant spec/index are updated in the same work batch.
- The report identifies commit/PR, exact tests run, results, and any remaining unverified behavior.

## 14. Team handoff

Read in this order: docs/PROJECT_INDEX.md → docs/STATUS.md → docs/architecture/NU-ADR-001-offline-native-first.md → docs/architecture/NU-ADR-002-unified-runtime-governance.md → docs/architecture/NU-SPEC-003-celestial-camera-xyz.md → this document.

Every future contributor must inspect the live subsystem before editing and must not infer implementation status from preview artwork or historical work-log entries.
