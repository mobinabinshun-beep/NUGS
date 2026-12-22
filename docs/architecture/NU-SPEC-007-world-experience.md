# N.U World Experience — Observer-Centered Product Contract

**Document ID:** NU-SPEC-007  
**Project:** NU-NUGS-001  
**Version:** 1.0  
**Status:** Product direction approved; implementation and browser acceptance pending  
**Date:** 2026-12-22  
**Owner:** Product / Runtime / World Systems  
**Related mission:** GitHub Issue #7  
**Canonical repository:** https://github.com/mobinabinshun-beep/NUGS

## 1. Purpose and authority

This specification records the product owner's current definition of the N.U world and the player's first experience. It is the product-level authority for the browser-first world entry and the next implementation mission.

It supersedes earlier **blank/empty first-contact presentation requirements only** (including the presentation portions of NU-SPEC-001 and NU-SPEC-002). It does not supersede the offline-first architecture, engine ownership, resource governance, localization, native-core separation, or coordinate conventions in NU-ADR-001, NU-ADR-002 and NU-SPEC-003.

The browser page is the current user-facing product surface. It must evolve from a CSS/SVG test preview into an actual observer-centered world experience. It is not merely a documentation landing page.

This is a product contract, not a claim that the described world is already implemented.

## 2. World mental model

### 2.1 The enclosing black sphere

The user describes entering a black sphere in which the world is constructed around them.

For implementation, treat this as a **conceptual enclosing world volume / scene container**. The player is at its local observer origin. The sphere is not the physical Earth, the player's position is not Earth's physical center, and the sphere's boundary must not be drawn as a visible black shell unless separately requested.

The exact radius, physical interpretation and visibility of this enclosing volume are not defined yet. Do not invent them.

### 2.2 Observer-centered origin

- The local scene origin represents the player/observer.
- Geodetic position (latitude, longitude, elevation), local XYZ position, and camera eye height are distinct values.
- The observer's local origin must not be confused with Earth's center, sea level, or the position of a celestial body.
- Camera eye height is a separate parameter. Sea-level datum remains a world reference, not a camera-height default.
- Existing hard-coded observer XYZ values in earlier celestial previews are provisional metadata, not a geographic fix or a substitute for a real observer transform.

### 2.3 World layers

The world is composed around the observer in independently owned layers:

1. **Distant cosmos:** star field, Milky Way and other celestial objects beyond the atmosphere.
2. **Celestial reference layer:** Polaris and other astronomical objects positioned from observer location, date/time and a real camera projection.
3. **Atmosphere:** sky luminance/color, atmospheric scattering, atmospheric depth, horizon treatment and the optical transition between observer and space.
4. **Weather and near-air volumes:** cloud layers, haze, fog and other weather phenomena between observer and the upper atmosphere.
5. **Lower world:** horizon, land, sea/ocean and nearby ground geometry.

The ocean/water system is now defined as a first-class lower-world domain: sea-level datum, open-water horizon, waves, underwater optics and the staged water cycle are specified below. The visual/physical design of land and terrain remains pending. Do not fill the land gap with invented terrain, a generic plane, a random landscape or decorative geometry.

### 2.4 Physical ownership

- `NUAtmosphereEngine` remains the sole owner of sky color, clouds, haze, scattering, atmospheric depth and horizon treatment.
- `NUCelestialEngine` owns transparent celestial artwork/data only. It must not paint sky color, clouds, haze, scattering or horizon.
- Correct cloud/object overlap requires a real atmospheric depth/occlusion interface. Until then, do not claim physically correct occlusion.
- Celestial illumination of the atmosphere remains disabled until a separately tested lighting adapter exists.
- A single world/camera state feeds every presentation path. Mono, stereo, anaglyph and XR must not create separate simulations.



### 2.5 Ocean, water and the lower world

The ocean is part of the approved world model and must be treated as a first-class World-domain system, not a decorative gradient.

- The outer cosmic enclosure is conceptually dark; the inner atmosphere is a translucent blue optical shell between the observer and distant space. It is not a mirror or an opaque blue sphere.
- Daylight appearance comes from atmospheric scattering and solar illumination; twilight transitions smoothly; at night atmospheric brightness is subdued so stars and distant celestial bodies remain visible.
- Clouds, haze, fog and other near-air phenomena occupy the atmospheric/weather layers between the observer and the upper sky. Their visibility and detail respond to available weather/visibility inputs.
- Sea level remains the existing world datum Y=0m. Positions below it (Y<0) are underwater; positions above it (Y>0) are above sea level. Camera eye height remains a separate value.
- When looking toward open water, the ocean surface and its distant horizon form the lower world view, meeting the sky at the horizon. The amount of screen space assigned to sky or sea is produced by camera pitch, curvature, waves and terrain—not a fixed 50/50 split.
- The ocean renderer must eventually support a continuous surface, wave state, weather response, coast/island interfaces and a depth-aware transition to underwater optics. Do not substitute a static blue gradient and call it an ocean engine.
- Underwater rendering is a distinct optical state: depth-dependent attenuation, scattering, color shift, visibility and appropriate ambient sound. It must be driven by world height/depth relative to Y=0.
- The future water-cycle system connects evaporation, atmospheric moisture, cloud formation, precipitation, runoff, rivers/lakes and ocean replenishment. It is a staged simulation domain, not merely a particle effect.
- Terrain, mountains, forests, coastlines and other land visuals remain a separate product/content definition. The ocean contract does not authorize inventing an unapproved ground mesh.

## 3. First-contact experience

### 3.1 Entry intent

On opening the current browser product page, the user should enter the world view directly. The first view is an orientation experience, not a marketing page, onboarding dashboard or a panel-heavy test harness.

The initial view should face true north and place Polaris at the center aiming point **when Polaris is actually above the observer's horizon and its position can be computed from valid observer/time data**.

Polaris must not be placed at a universal fixed SVG pixel. Its apparent altitude is latitude-dependent. The initial camera pitch must be computed from the celestial direction through the same camera projection used by the runtime.

### 3.2 Global fallback

Polaris is not visible from every location and can be unavailable due to missing location/time data or obstruction/weather. In those cases:

- Do not fabricate a visible Polaris position.
- Preserve the true-north reference direction.
- Show a restrained north-reference fallback or an explicit unavailable state, rather than substituting an unrelated star and calling it Polaris.
- Allow the user to supply or correct observer location.
- Do not block entry into the world while waiting for a location permission or network response.

The first-contact composition should keep the central celestial reference unobstructed. Any controls or diagnostics must remain secondary and must not cover the central target.

## 4. Location, time, season and weather

### 4.1 Location provider

Location is a user-controlled input, not an invisible assumption.

Preferred resolution order:
1. Browser/device geolocation after an explicit user permission/consent path.
2. A location manually selected or entered by the user.
3. A previously saved local location, with its age/source shown where relevant.
4. Optional coarse network/IP-derived location only if the product owner explicitly approves it and the user is informed that it is approximate.

Never hard-code a developer's location, infer a user's exact address from a coarse region, or make location permission a boot requirement. Provide a usable offline/manual fallback.

### 4.2 Time and calendar

- Keep device-local civil time and UTC timestamp/time-zone conversion explicit.
- Astronomy calculations must use a well-defined instant (UTC internally) and a documented conversion pipeline.
- Season must be derived from date and hemisphere under a documented season convention. The convention (astronomical or meteorological) remains a product decision unless an existing approved implementation defines it.
- Do not use the current fixed dawn/day/dusk clock proxy as scientific solar position.

### 4.3 Weather

Weather is an optional data adapter. Its provider, update cadence, caching policy and supported variables require a separate technical decision.

- Weather data must carry source, observation/forecast time, location scope and freshness.
- Offline or failed-provider state must be represented as unknown/stale or by a clearly identified local visual fallback; never fabricate live weather.
- Network weather is not required to start or continue the core world.
- Local atmospheric presentation must degrade gracefully when weather data is absent.

## 5. Atmosphere and day/night behavior

The atmosphere is the optical layer between the observer and distant space.

- During daylight, sky appearance responds to solar direction/elevation and atmospheric scattering; blue daytime sky is not a static decorative gradient.
- During twilight, transition should be continuous and driven by solar geometry.
- At night, stars and celestial objects become visible according to sky luminance and atmospheric conditions, without the Sun's daytime glare washing them out.
- Clouds occupy atmospheric/weather layers and should have depth/occlusion semantics before celestial objects are claimed to be correctly behind them.
- Fog/haze is conditional on supported weather/visibility inputs and world scale. It must not be an arbitrary blur effect presented as physical fog.
- The atmosphere owns all atmospheric pixels. Celestial artwork must remain transparent and independent.

## 6. Camera and view framing

### 6.1 Coordinate invariants

Preserve the existing right-handed world convention unless a new, explicit ADR changes it:

| Axis | Positive | Negative |
|---|---|---|
| X | East | West |
| Y | Up / above sea level | Down / below sea level |
| Z | South | North |

North is `-Z`; sea/ocean datum is `Y=0m`. The camera eye-height offset is separate. Geographic latitude/longitude are not local XYZ coordinates.

### 6.2 Camera behavior

- The camera is a real first-person camera attached to the observer/player transform, not a CSS tilt or panorama-only translation.
- Yaw controls horizontal heading; pitch controls vertical look; roll is controlled only by an explicit camera mode/device requirement.
- Looking upward increases the visible share of the sky; looking downward increases the visible share of the lower world. The horizon and world layers remain spatially anchored.
- Initial orientation is computed from the north/Polaris reference. The old fixed preview anchor is not authoritative.
- Pointer lock/mouse-look, touch drag, keyboard and controller input must use one camera state and one input mapping contract.
- Pointer edge-steering may remain as an accessibility fallback, but it is not the canonical camera implementation.
- Resize, orientation change, tab hide/show, focus loss, pointer-lock denial and reduced-motion preferences must be handled.

## 7. Player movement and camera follow

Looking and moving are separate actions.

### 7.1 Radial input behavior

For analog touch/controller movement, define a normalized input vector and a central dead zone. No movement is generated inside the dead zone. Outside it, movement speed rises smoothly as input magnitude approaches the outer radius.

A candidate normalized speed curve is:

`speed = maxSpeed * smoothstep((radius - deadZone) / (1 - deadZone))`

The exact dead-zone radius, acceleration, maximum speed and smoothing constants must be tuned and recorded from tests; do not silently hard-code a feel value as a physical constant.

Keyboard movement maps to the same logical movement actions. Mouse movement primarily controls look; it must not be conflated with translational movement.

### 7.2 Camera follow threshold

The player may move within an inner radius around the initial observer point. After crossing a separately configured follow radius, the camera follows the player smoothly so the player can continue moving through the environment.

The input dead-zone radius and camera-follow radius are different parameters and must not be conflated. Use a stable world/player transform; do not fake movement by shifting only a CSS background.

### 7.3 Required controls

- Mouse: click to enter pointer-look when permitted; move to rotate; Escape releases pointer lock.
- Touch: drag to look; an explicitly designed touch movement gesture/control moves the player.
- Keyboard: documented movement and look bindings with focus-safe behavior.
- Controller: left stick movement, right stick look, with configurable dead-zone and sensitivity.
- All controls must have equivalent logical actions and be testable independently.

## 8. Existing implementation reality

The following are source-inspection findings, not browser acceptance claims:

- `src/runtime/nu-scene-experience.js` is a browser visual prototype. It creates a CSS/SVG-oriented experience, mode buttons, pointer-lock/touch/keyboard handling and a runtime HUD.
- `src/runtime/nu-scene-experience.css` contains presentation transforms and placeholders. It explicitly leaves terrain/ground undefined; it is not a production 3D world.
- `src/celestial/celestial-engine.js` loads a local SVG and pans a repeated panorama. It does not yet provide complete 3D camera-space projection or scientific ephemerides.
- `src/world/nu-earth-engine.js` uses fixed local-clock dawn/day/dusk windows. It is a presentation proxy, not latitude/season-aware solar geometry.
- `src/world/nu-time-engine.js` provides device-local civil time and timezone metadata; it is not a network-synchronized clock.
- No production weather provider, permissioned geolocation pipeline, terrain renderer, true 3D camera projection or cloud-occlusion pass is established by these files.
- The repository contains a renderer-independent lighting policy core, not a GPU renderer.

These boundaries must remain visible in status and release notes until implementation and tests prove otherwise.

## 9. Non-negotiable constraints / forbidden shortcuts

1. Do not create a second Engine Hub, Resource Manager, camera manager, atmosphere manager, renderer manager or calibration loop.
2. Do not let any engine recalibrate hardware independently. The Resource Manager owns the single cooperative budget; it is not an OS reservation.
3. Do not let the Celestial layer render sky/cloud/haze/scattering/horizon or let Atmosphere render duplicate celestial artwork.
4. Do not treat SVG pixels, preview anchors or local XYZ placeholders as geographic coordinates, metres, ephemerides or verified astronomy.
5. Do not claim physical weather, real fog, cloud occlusion, PBR lighting, terrain, 3D camera projection, LOD or FPS guarantees until their actual systems and tests exist.
6. Do not use a CSS background transform as a substitute for player movement or a production camera.
7. Do not make CDN, cloud APIs, remote translation, telemetry, mandatory sign-in, network licensing, or online weather/location a launch dependency.
8. Do not request or use precise location silently. Do not expose precise coordinates in logs, telemetry or public diagnostics.
9. Do not copy source trees, assets, commits or history from legacy projects. Do not add a third-party renderer/lighting package without an ADR and a concrete technical justification.
10. Do not invent ground/terrain/water visuals or hard-code a location/season/weather to make a screenshot look complete.
11. Do not create separate simulations for mono/stereo/anaglyph/XR. Renderers consume the same authoritative world state.
12. Do not let frame rate, quality scaling or rendering budget alter fixed-step simulation time.
13. Do not merge unverified changes directly into `main`. Work in focused branches/PRs and record test evidence.
14. Do not mark an item complete because code exists; require the corresponding automated and browser/device acceptance evidence.

## 10. Implementation mission and order

### M0 — Product contract and governance
- Record this specification and link it from the single project index.
- Reconcile older blank-first-contact text so it is clearly superseded only at the presentation layer.
- Preserve the existing offline/native, engine ownership and coordinate contracts.
- Keep Sprint 0 stabilization in its existing PR; do not duplicate it.

### M1 — Browser runtime and input baseline
- Verify current deployed page, boot sequence, engine status and console.
- Add automated tests for camera state, pointer-lock failure, touch drag, keyboard focus, reset, resize and visibility transitions.
- Define one input-action map and distinguish look from movement.
- Fix lifecycle/cleanup and required-engine boot failures before visual expansion.

### M2 — Observer and astronomy
- Define observer local origin, geodetic location provider, timezone/UTC pipeline and camera eye-height.
- Implement camera direction/projection and a tested Polaris target calculation.
- Handle missing permission, stale location, southern latitudes and Polaris below horizon.

### M3 — Real scene/camera foundation
- Select and document a renderer backend through an ADR.
- Implement real camera projection and scene-layer composition.
- Keep the JS browser host as the current product surface while the native core remains authoritative for future native builds.
- Do not select a renderer solely for convenience; validate browser/device support and offline packaging.

### M4 — Atmosphere, celestial and weather
- Connect solar geometry, atmospheric day/night, celestial positions and weather adapters.
- Add provenance/freshness/offline fallback.
- Add cloud depth/occlusion and controlled lighting only after interfaces and tests exist.

### M5 — Player movement
- Implement radial dead-zone, smooth speed ramp, player transform and camera-follow radius.
- Validate mouse, touch, keyboard and controller paths without conflating look and movement.

### M6 — Ocean and lower-world integration
- Implement the ocean/underwater/water-cycle contracts in section 2.5 after the real renderer and shared world/camera state exist.
- Keep land/terrain art direction and collision geometry pending a separate product decision; do not fabricate this layer in order to make the scene look finished.

### M7 — Acceptance and release
- Test current browsers, mobile/touch, keyboard/controller, reduced motion, permission denial, offline mode, time-zone/DST behavior and performance.
- Capture reproducible screenshots/video and console/test logs.
- Update `docs/STATUS.md` and this spec in the same work batch.
- Deploy only after explicit product acceptance.

## 11. Acceptance criteria

- The browser opens directly into the world view, not an unrelated landing page.
- The observer is at the local scene origin; geodetic position and camera eye height are separate.
- Initial view targets the true Polaris direction only when valid data says it is visible; no fixed SVG placement is used as live astronomy.
- Day/night and seasons use documented time/location calculations; weather is sourced, timestamped and optional.
- Atmosphere and Celestial obey their exclusive rendering ownership.
- Looking up/down changes real camera framing and keeps the world spatially coherent.
- Look and movement are separate; radial dead zone, speed ramp and follow threshold have tests.
- Ground/terrain remains unimplemented until its visual/physical definition is approved.
- Core world entry remains usable offline and after location/weather permission denial.
- CI and browser/device acceptance evidence is attached before release.

## 12. Open product decisions

The following remain intentionally unresolved and require later product direction or measured implementation choices:

- Enclosing sphere radius and whether any boundary is ever visible.
- Camera eye height and initial physical observer elevation.
- Exact movement speed, radial dead-zone radius, acceleration and follow radius.
- Whether the first-contact controls are fully hidden, minimal, or revealed contextually.
- Geolocation permission timing and whether coarse network/IP location is permitted.
- Weather provider, variables, refresh interval and offline visual fallback.
- Astronomical versus meteorological season convention.
- Land/terrain art direction, coastline style, ocean wave/sea visual language, geometry scale and physical collision surface.
- Whether the initial center target is a reticle over Polaris or a dedicated unobtrusive target marker.

Do not resolve these by guessing. Record the decision and its owner when supplied.

## 13. Related documents

- `docs/PROJECT_INDEX.md` — single project handoff index.
- `docs/STATUS.md` — implementation truth table.
- `docs/architecture/NU-ADR-001-offline-native-first.md` — offline/native architecture.
- `docs/architecture/NU-ADR-002-unified-runtime-governance.md` — Engine Hub and Resource Manager governance.
- `docs/architecture/NU-SPEC-002-blank-surface-and-lighting.md` — lighting core and historical blank-entry requirements (presentation rule superseded by this spec).
- `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md` — XYZ and celestial camera contract.
- `docs/architecture/NU-SPEC-008-world-subengines-and-budget-routing.md` — World child ownership, nested budgets and reference implementation code.
- `docs/NU-PLAN-001-development-roadmap.md` — master engineering roadmap.
- `docs/NU-PLAN-002-world-first-contact-mission.md` — world-specific implementation mission.
- GitHub Issue #7 — current implementation mission.
- `docs/architecture/NU-SPEC-004-interactive-view-render-experience.md` through `NU-SPEC-006-interactive-camera-render-test-pass.md` — current browser prototype and camera limitations.
- GitHub Issue #7 — current implementation mission.
