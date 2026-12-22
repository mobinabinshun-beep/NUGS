# NU-MISSION-001 — Immersive World, Sky, Earth and Ocean Experience

**Project:** NU-NUGS-001  
**Status:** Product direction approved; implementation not started by this document  
**Date:** 2026-12-22  
**Owner:** Product / N.U Runtime  
**Branch:** `mission/world-experience-001`  
**Supersedes:** The blank first-contact presentation requirement in NU-SPEC-001/002 and the earlier north-horizon-only first-contact assumption in NU-SPEC-003, for the approved first-contact scene described here. Their architecture, localization, lighting and offline constraints remain active unless explicitly amended below.

## 1. Mission statement

Turn the current browser-accessible NUGS launcher into the first playable presentation host for N.U: a first-person observer enters a layered, immersive world, initially oriented toward Polaris (the North Star), and can look and move through the sky, atmosphere, horizon, land, ocean and underwater environment.

This is a product mission and implementation brief. It does not claim that the existing CSS/SVG prototype is already a 3D world. The current website remains the initial delivery surface; the long-term runtime remains offline-first and portable to native desktop hosts.

## 2. Product experience

### 2.1 First contact

- The user opens the NUGS web page and enters the world directly; there is no marketing landing page or unrelated dashboard before the scene.
- The initial view is first-person and centered on Polaris as the orientation target.
- Polaris is a semantic navigation reference, not a permanently fixed screen-space decoration. Its apparent altitude depends on observer latitude. When a valid observer location and time are available, calculate its apparent direction and orient/project the initial camera so the target is centered.
- If location is unavailable or permission is denied, do not invent a latitude or claim astronomical accuracy. Offer a documented approximate north-facing fallback and keep the location-dependent Polaris position marked as approximate until the observer supplies a location.
- The initial experience should make the observer's position and orientation understandable without requiring a tutorial panel to cover the world.

### 2.2 Concentric world model

The phrase “black sphere” defines the outer visual/world container, not a visible black wall and not a claim that the physical universe is a literal sphere.

From the observer outward, the rendering model has these conceptual layers:

1. **Observer / player:** the camera and player reference are at the center of the local experience coordinate frame.
2. **Near environment:** nearby terrain, objects, weather particles and other local phenomena, when those systems are implemented.
3. **Atmospheric shell:** a translucent blue atmospheric volume/dome enclosing the observer and the local environment. Its color, density, scattering and visibility respond to solar elevation, time, season and weather. It must not become an opaque blue overlay that hides the celestial background.
4. **Celestial field:** stars, galaxies and celestial bodies are projected behind/through the atmosphere. Their visibility and contrast are affected by atmospheric scattering and daylight; they are not painted as a reflection on a blue sky texture.
5. **Outer cosmic boundary:** a conceptual far-field shell/sky volume that provides a bounded rendering domain for the scene. It is not a visible black sphere surface.

The atmosphere owns sky color, scattering, clouds, haze and horizon treatment. The celestial system owns astronomical object data and celestial presentation. A renderer/compositor combines these layers; ownership must not be duplicated.

### 2.3 Vertical world and sea-level datum

Retain the repository's existing right-handed XYZ convention in metres:

| Axis | Positive | Negative |
|---|---|---|
| X | East | West |
| Y | Above sea level | Below sea level / underwater |
| Z | South | North |

- North is `-Z`; the north-facing yaw reference remains 0 degrees.
- Sea level is `Y = 0 m`. Positive Y is above water; negative Y is underwater.
- Observer eye height is a separate configurable offset; it must not be conflated with the sea-level datum.
- The observer's local XYZ coordinates are not latitude/longitude and must not be used as astronomical coordinates.
- Local terrain can begin as a tangent/local region and later transition to geospatial/curved-world representations. Do not imply that a CSS horizon is the final Earth model.

### 2.4 Look, movement and camera follow

Provide input adapters for mouse, touch, keyboard and, later, game controllers:

- Look controls change camera yaw and pitch. Pitch is bounded to prevent uncontrolled inversion; exact limits are a camera configuration.
- Movement uses a radial central dead zone: small cursor/stick displacement around the center does not move the player.
- Beyond the dead-zone radius, movement speed increases progressively with distance from the center, subject to a configured maximum.
- The player may move within a bounded local radius around the initial anchor. Once the player crosses the follow threshold, the camera follows/re-centers around the player while preserving the requested view direction.
- Pointer-lock mouse-look may remain an optional desktop input mode; touch drag and keyboard controls must remain available without pointer lock.
- Looking upward gives more of the viewport to the sky; looking downward reveals the ground/ocean layers. Camera projection and scene geometry, not CSS-only perspective tricks, must eventually produce this behavior.
- Separate look input from locomotion input so camera rotation does not accidentally translate the player.

The exact dead-zone radius, acceleration curve, player-follow radius, movement speed and eye height are tuning parameters. They must be configurable and tested, not silently hard-coded as physical facts.

### 2.5 Land, ocean and water cycle

The world is not complete when the sky is rendered. The vertical experience must connect naturally:

- Sky and atmospheric layers meet a continuous distant horizon.
- The horizon leads into a visible land/ocean surface with terrain and coastlines where appropriate.
- The ocean has its own surface appearance, waves, depth cues, lighting and underwater transition.
- Crossing below `Y=0` transitions into underwater rendering, not a separate unrelated scene.
- Water-cycle systems eventually connect evaporation, cloud formation, condensation, precipitation, runoff and return to the ocean. These may be simulated at different fidelity levels, but presentation must not claim a live physical simulation when it is only a visual proxy.
- Terrain/ecoregion content includes mountains, forests, biomes and natural features. The Nature/Environment system selects and streams details based on observer location, altitude, direction of view, season and visibility range.

## 3. Time, location, weather and astronomy

### 3.1 Time

- Keep simulation time separate from presentation frame rate.
- Use a well-defined timestamp (UTC internally) plus observer time zone for civil-time presentation.
- The existing device-local clock can be used as an initial offline source, but it is not a network-synchronized clock.
- Seasonal and astronomical calculations must use date, UTC/time zone conventions and observer location. Do not infer season from clock hour alone.

### 3.2 Observer location and privacy

- Location access must be permission-based and explainable. Do not silently treat IP/network-derived location as precise observer coordinates.
- Provide a manual location fallback and a clear unknown-location state.
- Location data should remain local by default. Do not add telemetry or transmit precise coordinates to a remote service as a boot requirement.
- If an optional online weather provider is later connected, document exactly what location data is sent and request the necessary user consent.

### 3.3 Weather

- Real weather is an optional online enhancement, never a boot dependency.
- Offline mode must remain usable with a local/manual weather profile or clearly labeled visual approximation.
- Distinguish observed/forecast provider data from a locally generated or illustrative weather state.
- Weather state feeds atmosphere, clouds, precipitation, visibility, water and ambient audio through defined data contracts; no subsystem should create a second weather authority.

### 3.4 Celestial accuracy

- Live celestial placement requires observer latitude/longitude, timestamp/UTC, a documented ephemeris/coordinate transform and a camera projection.
- Polaris is near the north celestial direction; its apparent altitude is approximately the observer latitude. The initial center-target requirement means the camera aims at its calculated apparent direction when sufficient data exists; it does not mean Polaris is always at the same elevation.
- SVG preview coordinates remain art-direction data, never physical positions.
- Sun, Moon, planets and stars must not be represented as scientifically accurate until their data source/model and validation are documented.

## 4. Existing repository contracts that remain binding

1. **Offline-first:** no CDN, remote configuration, mandatory account, telemetry, network license or online-only launch.
2. **Native-first core boundary:** world state, simulation, physics, gameplay and deterministic events remain independent of DOM, browser networking and rendering APIs. Rust is the intended native authority; the JavaScript kernel remains a browser prototype/reference until a migration is explicitly completed.
3. **One authoritative world simulation:** mono, stereo, anaglyph and XR are presentation paths over the same world state.
4. **One Engine Hub and one Resource Manager:** do not create parallel lifecycle or calibration systems.
5. **Domain budgets:** World and Gameplay have the accepted 50/50 baseline cooperative budget; child allocations remain nested. Camera is a shared service attributed to the consuming domain(s). This is not a physical CPU/GPU reservation.
6. **Single ownership:** Atmosphere owns sky/cloud/haze/scattering/horizon; Celestial owns celestial data and overlay; Lighting owns light policy; Camera is shared; Nature/Environment owns terrain, biome and natural-environment selection; Ocean owns water surface, depth and water-cycle domain logic.
7. **Simulation correctness:** reducing visual quality must not alter simulation time or gameplay correctness.
8. **Localization:** English is the default. Persian and other locales are activated only through explicit user choice. All UI strings use stable locale keys and local dictionaries.
9. **No copied legacy code:** implementation must be authored and maintained within this repository.
10. **Honest capability claims:** prototypes, approximations and unverified behavior must be labeled accurately.

## 4A. Repository minimalism and anti-duplication

All implementation and documentation work under this mission is subject to the owner-approved rules 10–13 in `docs/PROJECT_INDEX.md`: no duplicate work branches, no parallel equivalent systems/artifacts, no clones or copied variants, and no unnecessary repository weight. The repository is to contain only the minimal useful source, assets, tests and documentation required by approved scope. Search and extend canonical files before creating anything new. This mission does not authorize extra engines, duplicate render paths, speculative packages, generated output or copied assets.

## 5. Proposed subsystem ownership

| Domain | Responsibility | Existing starting point / boundary |
|---|---|---|
| Runtime Host | Web entry, desktop host adapters, lifecycle | `index.html`, platform adapter; desktop packaging absent |
| World Time & Calendar | UTC, local time zone, day/year/season | `src/world/nu-time-engine.js`; current local clock only |
| Observer & Location | Permission, manual coordinates, local observer context | Not yet a complete subsystem |
| Celestial | Polaris, stars, Sun, Moon, planets, ephemeris and projection | `src/celestial/`; preview and partial camera overlay, not live ephemeris |
| Atmosphere & Weather | Sky, scattering, clouds, haze, weather and precipitation | `src/atmosphere/`; SVG/CSS foundation, not physical volumetric atmosphere or live weather |
| Camera & Player | Look, locomotion, dead zone, follow, projection and modes | `src/runtime/nu-scene-experience.js`; current CSS preview, not canonical 3D camera/player |
| Terrain & Nature | Ground, terrain, biomes, mountains, forests, visibility and streaming | Not implemented as a production 3D world |
| Ocean & Hydrology | Sea surface, waves, underwater, depth and water cycle | Not implemented |
| Lighting | Light registry, exposure policy, renderer adapter | JS/Rust policy cores exist; GPU renderer absent |
| Renderer | Geometry, materials, atmosphere composition, terrain/ocean rendering | Production renderer backend absent |
| Audio | Device abstraction and world soundscape | Browser adapter only; native backend absent |
| Calibration / Resource Manager | Single profile, domain and child budgets | Browser cooperative implementation; hierarchical migration/validation pending |

This table assigns ownership; it does not authorize building every subsystem at once. Shared platform services remain platform/core services rather than new World or Gameplay workload domains.

## 6. Delivery roadmap and gates

### Mission 0 — Specification and contract reconciliation
- Record this mission as the product-approved first-contact direction.
- Reconcile blank-surface specifications and the old north-horizon camera default with this mission.
- Define observer location permission/fallback, eye height, Polaris aim behavior, movement dead zone and camera-follow parameters.
- Add ADR/spec references and update the canonical project index and status.
- Gate: one unambiguous current product contract; no conflicting first-contact instruction remains.

### Mission 1 — Runtime and camera correctness
- Audit/fix Engine Hub lifecycle and required-engine failure reporting before visible scene activation.
- Establish a single authoritative player transform and camera transform.
- Separate look input from locomotion input.
- Implement radial dead zone, speed curve and follow threshold in a renderer-independent input/camera model.
- Add unit tests for yaw/pitch, north convention, dead zone, speed monotonicity, follow threshold and input teardown.
- Gate: browser scene can be controlled predictably by mouse, touch and keyboard, with no false runtime-ready state.

### Mission 2 — Observer, time and celestial navigation
- Add permission-based geolocation and manual fallback without mandatory network use.
- Normalize timestamps to UTC and preserve observer time zone separately.
- Implement validated Polaris direction/altitude and initial center targeting.
- Add a documented ephemeris path for Sun/Moon/planets/stars.
- Gate: location/time provenance and astronomical approximation/error are visible in diagnostics; no invented coordinates.

### Mission 3 — Real renderer and sky composition
- Choose a renderer backend through an ADR and a small device-support prototype.
- Render a real camera projection and celestial sphere/field; retain transparent layer ownership.
- Implement atmospheric scattering/composition so the blue shell varies by solar elevation and does not erase the night sky.
- Add cloud/atmosphere depth or occlusion contracts.
- Gate: tested 360-degree camera rotation, vertical look, horizon continuity and night/day transition on target browsers.

### Mission 4 — Ground and ocean vertical slice
- Establish local terrain geometry and a continuous horizon.
- Add sea-level surface at `Y=0`, ocean surface and a downward transition to underwater at `Y<0`.
- Add an initial playable area with one terrain biome and a visible ocean boundary.
- Gate: looking up, level and down yields continuous sky, horizon, land/ocean and underwater transitions without scene discontinuities.

### Mission 5 — Nature, weather and water cycle
- Add biome/terrain streaming and visibility selection based on observer state and view direction.
- Add local weather state, clouds, precipitation, fog and environmental audio.
- Add water-cycle state transitions at an explicitly chosen simulation fidelity.
- Gate: deterministic offline baseline works; online weather remains optional and its provenance is explicit.

### Mission 6 — Optimization, native parity and release
- Apply hierarchical budgets and bounded LOD/chunk streaming.
- Validate fixed-step simulation independent of frame rate.
- Add native renderer/audio/input adapters, then desktop packaging and offline install/update tests.
- Add XR only after the same camera, renderer and input contracts are stable.
- Gate: tested offline browser and native builds, documented platform support, performance budgets and recovery behavior.

## 7. Test and acceptance principles

- Unit tests for pure math and domain contracts; integration tests for Engine Hub, resource budgets and data flow; browser tests for input, rendering and permissions; device tests for performance/thermal behavior.
- Test camera yaw at 0/90/180/270/359 degrees and pitch at configured limits.
- Test Polaris targeting with known latitudes in both hemispheres and an unknown-location fallback.
- Test time-zone and daylight-saving transitions; never derive scientific solar altitude from hour-of-day alone.
- Test ocean crossing at `Y=0), underwater view, and continuity of horizon/terrain.
- Test online/offline transitions and confirm that offline boot makes no remote request required for core functionality.
- Test denied geolocation, unavailable weather, missing assets and renderer/device loss.
- Every PR states what changed, exact commands/tests run, results, and what remains unverified.

## 8. Current baseline and known gaps

At mission creation, repository inspection indicates:
- The website currently mounts a CSS-based interactive visual prototype; it is not a production 3D renderer.
- Atmosphere is a layered SVG/CSS foundation, not a physically based volumetric atmosphere or a real weather simulation.
- Celestial artwork and camera overlay exist, but live ephemeris and fully validated Polaris projection are incomplete.
- The Earth environment phase is a local-clock visual proxy, not geolocation/season-aware solar physics.
- Source audit identified a coordinate-contract defect to fix before gameplay expansion: the JavaScript `PhysicsSystem` defaults gravity to positive `9.81` and increments Y, while the project defines positive Y as up and the native Rust core uses downward gravity. Align the JS default/integration with the canonical +Y-up convention and add cross-implementation tests.
- Source audit identified a boot-readiness defect: `NUEngineHub.start()` records engine startup errors but resolves with a status instead of rejecting, while `index.html` sets `NU_RUNTIME_READY=true` after `startAll()` without checking required-engine states. Define required vs optional engines and only signal ready after all required engines are running.
- The player/terrain visuals are placeholders; a canonical 3D player transform, terrain system and ocean/underwater system are not complete.
- Lighting policy cores exist, but production GPU rendering and PBR/shadow maps do not.
- Browser and GitHub Pages acceptance, visual QA and real-device performance must be run before claiming completion.

## 9. Out of scope for this mission's first vertical slice

- Multiplayer, accounts, social features or cloud saves.
- Mandatory remote weather or astronomy services.
- Photorealistic global Earth streaming before a stable local vertical slice.
- Full climate prediction or scientifically complete hydrological simulation.
- Production XR before the mono camera/renderer/input contracts are validated.
- Treating a decorative SVG/CSS effect as proof of a physically correct simulation.

## 10. Definition of done

This mission is complete only when a user can open the browser experience, enter a first-person world, orient toward a correctly computed Polaris target (or clearly labeled fallback), rotate and move using supported inputs, see a continuous atmosphere/celestial/land/ocean composition, cross the sea-level boundary into underwater space, and repeat the core experience offline. The implementation must pass documented tests and be honestly labeled by platform and fidelity.

**No implementation completion is implied by acceptance of this mission document.**


## Documentation identity and source recovery

Mission ID: `NU-MISSION-001`. This mission is cataloged in the canonical [NU-DOC-REGISTRY-001](../ARCHIVE-INDEX.md). Source paths and their governing documents are cross-referenced there. Baseline source records are maintained in [NU-ARCHIVE-001](../archive/NU-ARCHIVE-001-source-baseline.md); all future code changes affecting this mission must include targeted before/after source excerpts and reciprocal links as defined by the registry.
