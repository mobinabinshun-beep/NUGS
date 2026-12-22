# N.U — Executable World Runtime Roadmap

**Document ID:** NU-PLAN-003  
**Version:** 1.0  
**Status:** Proposed execution baseline for team review  
**Baseline:** Current `main` at branch creation  
**Owner:** N.U engineering  
**Scope:** Browser-first observer world, then shared native desktop/XR runtime  
**Related:** NU-PLAN-001, NU-PLAN-002, NU-SPEC-007, NU-SPEC-008, NU-ADR-001, NU-ADR-003

> This is an execution plan, not a claim that the listed features already exist. Existing code, proposed code, and acceptance gates are distinguished below. Update this document and `docs/STATUS.md` together whenever a phase is accepted.

## 1. Executive decision

Build one authoritative world model and one presentation pipeline in small vertical slices. Do not try to finish Cosmos, Atmosphere, Ocean, Terrain, weather, native rendering, and XR in parallel.

The first useful product milestone is:

**A browser visitor enters a coherent, north-oriented observer world; sees a black far-field enclosure, a distant cosmos and a translucent atmosphere; can look around with mouse, touch and keyboard; and sees a day/night sky that is honest about its time/location accuracy.**

The next milestone adds a real 3D horizon, sea surface and terrain only after the renderer, coordinates, observer context and camera are stable.

### Product outcome ladder

1. **Reliable prototype:** current CSS/SVG experience boots deterministically and clearly reports prototype limitations.
2. **World first-contact vertical slice:** shared world coordinates, camera, observer/time contract, real celestial directions and atmospheric presentation.
3. **3D environmental slice:** GPU renderer, horizon, ocean surface and a small approved terrain test area.
4. **Living world:** sourced weather, water cycle, terrain/biomes, environmental audio and bounded streaming.
5. **Portable runtime:** same authoritative simulation hosted by browser and desktop; XR is an output adapter, not a second world.

## 2. Current baseline — verified versus missing

### 2.1 Existing foundations

- `src/core/nu-game-kernel.js`: JS prototype core with entity/component storage, fixed-step simulation, basic gravity, gameplay rules, AI hooks, animation state, camera rig and local asset catalog.
- `native/`: dependency-free Rust foundation with world/entity storage, fixed clock, gravity integration, AABB overlap, mission progress, asset path validation, camera data and host traits.
- `src/runtime/nu-engine-hub.js`: central engine registration and lifecycle.
- `src/runtime/nu-resource-manager.js`: capability estimate and cooperative budget allocation. PR #9 adds nested domain allocation on its branch.
- `src/world/nu-time-engine.js`: device-local civil time, not UTC synchronization or astronomical time authority.
- `src/world/nu-earth-engine.js`: local-clock day/night proxy, explicitly not latitude/season-aware solar geometry.
- `src/atmosphere/` and `src/celestial/`: separate atmosphere and celestial presentation ownership, currently SVG/CSS/panorama prototype.
- `src/runtime/nu-scene-experience.js`: browser camera input and presentation controller.
- `src/engines/nu-lighting-engine.js` and `native/src/lighting.rs`: renderer-independent lighting policy foundations, not a GPU lighting renderer.

### 2.2 Known gaps that block a production claim

- No verified production 3D renderer or unified world-space geometry.
- No verified scientific ephemeris for Sun, Moon, planets or Polaris.
- No authoritative observer location/timezone/UTC/accuracy context passed consistently to Cosmos and Atmosphere.
- Current Earth day/night state is a local-clock visual proxy.
- Camera input currently changes yaw/pitch and panorama presentation; it is not complete Player translation, collision-aware movement or a follow-camera system.
- No production weather provider, ocean/underwater renderer, water-cycle simulation, terrain/biome renderer or streaming pipeline.
- Native save interface is not a versioned atomic persistence implementation; native graphics/audio/input/XR backends and installers remain incomplete.
- Browser, mobile, offline and deployed GitHub Pages acceptance are not implied by CI success.

### 2.3 Repository/PR integration warning

The previously opened PR branches have diverged substantially from the moving `main`. At the latest audit, PR #9's branch comparison showed 50 commits ahead and 59 behind; PR #8 showed 77 ahead and 51 behind. Those counts can change. Do not merge either branch based only on an older green workflow. Reconcile with current `main`, inspect conflicts, rerun all checks on the final head SHA, and perform browser acceptance before merging.

## 3. Architecture contract — one owner per responsibility

```text
N.U Runtime
├── Host adapters: Browser / Desktop / Headless / XR output
├── Runtime coordinator: lifecycle, diagnostics, fixed-step scheduling
├── Calibration + Resource Manager (single authority)
│   ├── World parent budget
│   │   ├── Observer & Time
│   │   ├── Cosmos
│   │   ├── Lighting + Sky Phase Controller
│   │   ├── Atmosphere
│   │   ├── Weather
│   │   ├── Near-air phenomena
│   │   ├── Ocean / Water
│   │   ├── Terrain / Biomes
│   │   ├── Ambient audio
│   │   └── Camera world attribution
│   └── Gameplay parent budget
│       ├── Simulation / Physics
│       ├── Interaction / Gameplay
│       └── Camera gameplay attribution
├── Authoritative simulation: Rust target, JS host prototype
└── Presentation: renderer, celestial/atmosphere layers, UI, audio
```

Rules:

1. Keep one Resource Manager, one Engine Hub, one authoritative Lighting owner, one Atmosphere owner and one Cosmos owner.
2. World and Gameplay are logical parent budget domains. Their baseline split is 50/50 of the usable N.U cooperative budget; it is not physical CPU/GPU reservation.
3. Camera is one shared service. Attribute its work to World and Gameplay slices; never create a third pool or two camera instances.
4. Void is a passive far-field clear/backdrop state. It has no collision, player interaction or independent simulation tick.
5. Atmosphere owns sky color, scattering, clouds, haze and atmospheric horizon. Cosmos owns celestial data and directions, not sky color or clouds.
6. Lighting owns the Sky Phase Controller and renderer-neutral light packets. It does not draw the sky or own cloud layers.
7. Weather owns meteorological state and provenance. Near-air owns localized birds, insects, dust, droplets and vapor, not a second cloud system.
8. Ocean owns sea surface and underwater optics. Terrain owns landforms, coast geometry and biome data.
9. Rendering quality may change presentation workload; it must never change authoritative simulation time or silently alter physical state.
10. No required CDN, cloud, account, telemetry, geolocation, network licensing or remote configuration for offline startup. Location and online weather are optional, consented inputs.

## 4. Canonical data contracts

Define these contracts before implementing more visual features. Use immutable snapshots at engine boundaries and validate units/ranges at creation.

### 4.1 Coordinate and unit convention

- Right-handed world coordinates, metres.
- +X east, +Y up, +Z south; north is -Z.
- Sea level is world Y=0. Camera eye height is an explicit observer offset; do not redefine sea level to equal eye height.
- Angles are radians internally; convert to degrees only at UI boundaries.
- Simulation time is monotonic/fixed-step. Civil time is a separate UTC instant plus timezone presentation.

### 4.2 Proposed ObserverContext

```js
/**
 * Proposed boundary contract. This is sample code, not an existing API.
 * Coordinates are geodetic; worldPosition is local N.U world space in metres.
 */
function createObserverContext(input) {
  const finite = Number.isFinite;
  if (!input || !finite(input.latitudeDeg) ||
      input.latitudeDeg < -90 || input.latitudeDeg > 90 ||
      !finite(input.longitudeDeg) ||
      input.longitudeDeg < -180 || input.longitudeDeg > 180) {
    throw new TypeError("Valid observer latitude/longitude are required");
  }
  if (!input.utcMs || !finite(input.utcMs)) {
    throw new TypeError("utcMs must be a finite UTC epoch in milliseconds");
  }

  return Object.freeze({
    latitudeDeg: input.latitudeDeg,
    longitudeDeg: input.longitudeDeg,
    elevationM: finite(input.elevationM) ? input.elevationM : 0,
    utcMs: input.utcMs,
    timezone: input.timezone || "UTC",
    locationSource: input.locationSource || "user-configured",
    accuracyM: finite(input.accuracyM) ? input.accuracyM : null,
    isApproximate: !!input.isApproximate,
    worldPosition: Object.freeze({
      x: input.worldPosition?.x ?? 0,
      y: input.worldPosition?.y ?? 0,
      z: input.worldPosition?.z ?? 0
    })
  });
}
```

Location policy: start with a deterministic configured/demo observer location. Ask permission only when the user explicitly enables device location. If permission is denied or unavailable, continue with an explicitly labelled approximate/configured location; never silently infer or claim precise location.

### 4.3 Proposed SkyPhase snapshot

```js
const SKY_PHASES = Object.freeze([
  "night", "astronomical-dawn", "nautical-dawn", "civil-dawn",
  "sunrise", "day", "sunset", "civil-dusk",
  "nautical-dusk", "astronomical-dusk"
]);

function makeSkyPhase({ name, solarElevationRad, source, confidence, utcMs }) {
  if (!SKY_PHASES.includes(name)) throw new Error("Unknown sky phase");
  if (!Number.isFinite(solarElevationRad)) throw new TypeError("Invalid solar elevation");
  return Object.freeze({ name, solarElevationRad, source, confidence, utcMs });
}
```

Use solar elevation from an evaluated ephemeris implementation. Do not derive scientific sunrise/sunset or seasons from local clock hour. Until valid observer coordinates and ephemeris are available, expose `confidence: "approximate"` and label the result as a visual proxy.

### 4.4 Proposed engine boundary

```js
// Each engine consumes snapshots and publishes its own result.
// No engine writes another engine's DOM or private state.
const observer = createObserverContext(observerInput);
const celestialState = celestial.compute(observer);
const skyPhase = lighting.computeSkyPhase(observer, celestialState.sun);
const weatherState = weather.snapshot(observer.utcMs);
const atmosphereState = atmosphere.compute({
  observer, skyPhase, weather: weatherState
});
renderer.submitWorldFrame({
  observer, celestial: celestialState,
  lighting: lighting.buildPacket(skyPhase, celestialState),
  atmosphere: atmosphereState
});
```

The exact method names are proposals. Implement adapters around the existing engines rather than duplicating their managers.

## 5. Executable phases and exit gates

Priorities are ordered. A phase is not complete because code was committed; it is complete only after its exit gate is met.

### Phase 0 — Reconcile repository truth (first)

**Goal:** make `main`, the project index, status and active PRs describe one reality.

Tasks:
- Compare every active branch with current `main`; rebase or recreate focused branches from current `main`.
- Inspect all changed files and resolve stale blank-page versus observer-world documentation.
- Consolidate canonical docs: one project index, one status truth table, one world spec, one budget spec, one master roadmap.
- Remove obsolete or contradictory claims; preserve old notes only as dated history.
- Verify CI against final branch heads.

Exit gate:
- No unresolved conflict or duplicate canonical document.
- `docs/STATUS.md` lists the exact tested commit SHA and workflow run.
- All active PRs state whether they are based on current `main`.
- No merge until final-head CI is green and a reviewer has inspected the diff.

### Phase 1 — Runtime and simulation contracts

**Goal:** deterministic boot and a platform-neutral world state.

Tasks:
- Confirm +Y-up and metre/radian/UTC conventions in JS, Rust and docs.
- Keep fixed-step simulation separate from wall-clock and render frame rate.
- Add stable entity IDs, deterministic system ordering and canonical state hashing.
- Define engine lifecycle states and required/optional failure policy.
- Add teardown/restart tests, including partial startup rollback and listener/timer cleanup.
- Make the Rust core the long-term authority; treat JS as a browser host/prototype until parity tests exist.

Exit gate:
- Same initial state + same input stream + same fixed tick count produce the same state hash on CI.
- Required engine failure leaves runtime not-ready and cleans up previously started engines.
- Invalid time steps and non-finite physics data cannot poison state.

### Phase 2 — Observer, astronomy and first-contact sky

**Goal:** make the north/Polaris and day/night experience meaningful rather than decorative.

Tasks:
- Implement ObserverContext and UTC instant propagation.
- Evaluate a maintained astronomy/ephemeris library or a documented N.U implementation; compare accuracy, licence, offline bundling, test vectors and update policy before selection.
- Compute local sidereal time, horizon coordinates and topocentric Sun/Moon/planet directions.
- Derive Polaris altitude from observer latitude and project it through the same camera transform as every other celestial object.
- Keep Cosmos state active at all times. During day, lower visual contrast/cull faint objects by visibility and exposure; do not stop the Cosmos simulation.
- Add known-date/location golden tests for solar elevation, Polaris altitude and azimuth conventions.

Exit gate:
- Test vectors from an authoritative reference agree within a documented tolerance.
- North heading and camera yaw have one unambiguous convention.
- Unknown location/time marks the result approximate; no false precision in UI.
- 360-degree wrap and horizon transitions have no visual discontinuity.

### Phase 3 — Real camera and player movement

**Goal:** move from panorama panning to a world-space camera.

Tasks:
- Implement one Camera service with position, orientation quaternion, projection, near/far planes and viewport.
- Separate look input from movement input.
- Implement circular deadzone, acceleration/deceleration, maximum speed and frame-rate-independent input integration.
- Add Player world transform and collision-aware movement. Camera follow uses a target radius and damped spring, with collision obstruction handling.
- Support mouse, touch and keyboard through one input action map; add sensitivity, invert-Y, pointer-lock fallback and reduced-motion behavior.
- Keep study/cinematic camera modes as composition policies over the same camera service.

Proposed movement integrator:

```js
function integratePlanarInput(state, input, dt, cfg) {
  const magnitude = Math.hypot(input.x, input.z);
  const deadzone = cfg.deadzone ?? 0.12;
  const normalized = magnitude <= deadzone ? 0 :
    Math.min(1, (magnitude - deadzone) / (1 - deadzone));
  const direction = magnitude > 1e-6
    ? { x: input.x / magnitude, z: input.z / magnitude }
    : { x: 0, z: 0 };

  const targetSpeed = normalized * cfg.maxSpeed;
  const response = targetSpeed > state.speed ? cfg.acceleration : cfg.deceleration;
  const blend = 1 - Math.exp(-response * dt);
  state.speed += (targetSpeed - state.speed) * blend;
  state.x += direction.x * state.speed * dt;
  state.z += direction.z * state.speed * dt;
  return state;
}
```

Exit gate:
- Movement distance is stable across 30/60/120 Hz render rates because it is integrated using simulation dt.
- Deadzone, acceleration and deceleration are covered by tests.
- Camera never clips through approved collision geometry in the acceptance scene.
- Touch, keyboard, mouse, pointer-lock denial and Home reset work on supported browsers.

### Phase 4 — Production renderer and frame pipeline

**Goal:** replace CSS/SVG as the authoritative world renderer.

Tasks:
- Prototype a cross-platform backend (evaluate `wgpu` against the target OS/browser constraints before commitment).
- Implement device/surface lifecycle, resize, depth, camera matrices, mesh/material/texture resources and device-loss recovery.
- Establish render graph/pass ownership: background/void, celestial, atmosphere, opaque world, ocean, transparent effects, UI.
- Define color space, exposure, tone mapping and physically meaningful light units.
- Add frustum culling, guard-band prewarm, LOD and measured frame-time/backlog telemetry.
- Keep SVG/CSS as fallback/preview, not a second authoritative scene.

Exit gate:
- Real GPU-backed 3D scene on agreed target platforms.
- Frame-time, memory and startup budgets recorded on low/mid/high reference devices.
- Renderer failure falls back safely without corrupting simulation state.
- Offline cold-start works with all required assets bundled locally.

### Phase 5 — Atmosphere and lighting

**Goal:** coherent sky and atmospheric depth driven by shared world state.

Tasks:
- Connect SkyPhase -> Lighting packet -> Atmosphere parameters.
- Implement physically based or clearly documented approximate scattering, transmittance, exposure and horizon treatment.
- Clouds/fog/haze/precipitation consume Weather snapshots; no duplicate cloud renderer.
- Maintain Cosmos objects behind atmosphere; visibility is an optical/exposure decision.
- Add quality tiers that affect samples/resolution only, never simulation time.

Exit gate:
- Day, twilight and night transitions are continuous and deterministic for a fixed observer/time.
- Cloud layers, horizon and celestial bodies share one camera transform.
- Visual tests cover sunrise/sunset, overcast, clear night, low-end quality and 360-degree seams.

### Phase 6 — Ocean and water cycle

**Goal:** establish a sea-level reference and believable water before large terrain scope.

Tasks:
- Define sea level Y=0 and underwater Y<0 in all world/physics/render contracts.
- Add open-water horizon, wave spectrum, wind response, reflection/refraction approximation, foam and underwater attenuation.
- Model water-cycle state as data (evaporation, vapor transport, condensation, precipitation, runoff/infiltration) before adding expensive particles.
- Weather provides wind/temperature/humidity/precipitation inputs; Ocean consumes them. Atmosphere owns visible cloud/fog rendering.
- Keep shoreline and coast interface explicit for later terrain integration.

Exit gate:
- Above-water and underwater transitions are stable and tested.
- Waves remain bounded and deterministic under fixed inputs.
- Sea-level, buoyancy and camera eye-height semantics are unambiguous.
- Performance is measured at low and high quality.

### Phase 7 — Terrain, collision and biomes

**Goal:** add only approved land geometry with a real world-space foundation.

Tasks:
- Approve terrain art direction and scale before adding mountains, ground, forests or decorative assets.
- Implement heightfield/mesh chunks, collision representation, spatial indexing, LOD and streaming budgets.
- Define biome data separately from its visual renderer.
- Add coastlines and ocean/terrain boundary ownership.
- Use deterministic seeds and content manifests; never fabricate terrain placeholders to imply completed gameplay.

Exit gate:
- Player movement, terrain collision and camera follow work in a bounded test area.
- Chunk streaming has explicit memory/time limits and deterministic fallback.
- No visible seam, collision gap or unbounded allocation in stress tests.

### Phase 8 — Weather and near-air phenomena

**Goal:** add trustworthy environmental state and local effects.

Tasks:
- Define a provider interface and provenance fields (source, observedAt, fetchedAt, location, units, confidence).
- Bundle a deterministic offline weather scenario. Online provider is optional and user-configured; cache data with expiry.
- Do not invent current weather when disconnected. Show scenario/demo/unknown status explicitly.
- Spawn birds, insects, dust, droplets and vapor from bounded pools driven by weather and biome snapshots.
- Keep clouds/fog/precipitation ownership in Weather/Atmosphere.

Exit gate:
- Offline scenario runs with no network.
- Stale/missing provider data is visible in diagnostics and never masquerades as live.
- Particle pools and update costs remain bounded.

### Phase 9 — Native persistence, desktop and XR

**Goal:** deliver the same world on installed desktop and optional XR output.

Tasks:
- Implement versioned save envelope, migration, validation, atomic writes, backups and recovery.
- Implement native filesystem, input, audio, graphics and window adapters.
- Build desktop packaging for Windows/Linux/macOS after a single target OS is selected for first delivery.
- Add OpenXR adapter only after camera, renderer and input contracts are stable.
- Browser/native parity tests use the same simulation fixtures and state hashes.

Exit gate:
- Install, launch, save, close, reopen and continue while network is disabled.
- Interrupted writes recover to a valid save or explicit safe failure.
- XR session loss does not destroy authoritative world state.

## 6. Budget policy and proposed code

### 6.1 Preserve parent budget and dynamically reweight children

PR #9's branch introduced `registerDomain`, `setDomainChildWeights`, `resetDomainChildWeights`, `getDomainBudgets` and related diagnostics in the existing Resource Manager. This sample shows how the future Sky Phase Controller should consume that API; it must not create another manager.

```js
const WORLD_PHASE_WEIGHTS = Object.freeze({
  day: {
    observerTime: 8, cosmos: 2, lighting: 20, atmosphere: 28,
    weather: 18, nearAir: 7, ocean: 9, terrain: 5,
    ambientAudio: 3, cameraWorld: 15
  },
  twilight: {
    observerTime: 8, cosmos: 18, lighting: 16, atmosphere: 16,
    weather: 18, nearAir: 7, ocean: 9, terrain: 5,
    ambientAudio: 3, cameraWorld: 15
  },
  night: {
    observerTime: 8, cosmos: 26, lighting: 12, atmosphere: 12,
    weather: 18, nearAir: 7, ocean: 9, terrain: 5,
    ambientAudio: 3, cameraWorld: 15
  }
});

function applySkyPhaseBudget(manager, phase) {
  const key = phase === "day" ? "day" :
    phase === "night" ? "night" : "twilight";
  manager.setDomainChildWeights("world", WORLD_PHASE_WEIGHTS[key]);
}
```

The weights are relative scheduler weights, not measured hardware reservations. Profile on target devices. The World parent must remain unchanged; Gameplay and fixed simulation time must not be changed by sky phase. Do not apply a profile every frame—only when the discrete phase/profile changes.

### 6.2 Camera budget attribution

```js
hub.register("scene-experience", sceneExperience, {
  resourceManaged: false,
  budgetKeys: ["cameraWorld", "cameraGameplay"],
  required: true
});

// Scene Experience consumes the sum of the two attributed slices.
// No manager.registerSubsystem("camera", ...) and no third camera pool.
```

### 6.3 Engine lifecycle acceptance

```js
try {
  await manager.calibrate();
  await hub.startAll();
  runtime.ready = true;
} catch (error) {
  runtime.ready = false;
  diagnostics.record("runtime.required-engine-failure", {
    message: String(error),
    failures: error.failures || [],
    rollbackErrors: error.rollbackErrors || []
  });
  throw error;
}
```

The production boot path must also guarantee that a failed boot removes event listeners, timers, animation frames, pointer locks and partially mounted DOM.

## 7. Test and acceptance strategy

### Automated tests required per change

- Unit tests for coordinate transforms, units, UTC handling, ephemeris adapter, sky-phase thresholds, camera input integration, budget conservation and save migrations.
- Property tests for finite state, bounded values, no NaN propagation and budget sums.
- Determinism tests: identical fixture/input/ticks -> identical world-state hash.
- Regression tests for required/optional engine failure, rollback and teardown/restart.
- Rust tests and release build on every native-core change.
- SVG/XML validation while preview assets remain in use.

### Manual browser/device matrix

| Area | Minimum acceptance |
|---|---|
| Desktop browser | Chromium + Firefox; pointer lock granted and denied |
| Mobile | Android Chrome + iOS Safari; touch drag, resize, orientation |
| Input | Mouse, touch, WASD/arrows, Home reset, focus/accessibility |
| Motion | Reduced-motion preference, tab hidden/visible, pause/resume |
| Visual | North/Polaris, yaw wrap 0/90/180/270/359/360, horizon and atmosphere seams |
| Network | Offline cold start, slow network, no remote asset dependency |
| Performance | Low/mid/high device profiles; FPS/frame time, memory, startup and long-run stability |
| Failure | Missing asset, renderer loss, required engine failure, save corruption |

### Proposed quality targets (to be ratified after baseline profiling)

- 60 FPS target on agreed mid-tier reference device; 30 FPS minimum fallback on low-tier device.
- No unbounded allocations, runaway timers or duplicate animation loops.
- No uncaught runtime error during a 30-minute soak test.
- Cold offline startup succeeds with required assets local.
- Visual accuracy targets for astronomy are specified in angular error, not subjective pixel placement.

Do not turn these targets into claims until the reference devices and measurement harness are agreed.

## 8. Team workflow and definition of done

Every work item must contain:

1. **Problem and user-visible outcome.**
2. **Owner subsystem and files.**
3. **Contract/API change**, if any.
4. **Implementation and regression test.**
5. **CI evidence** with final head SHA.
6. **Manual acceptance evidence** when browser/device behavior changes.
7. **Docs/STATUS update** with implemented, tested, and unverified separated.
8. **Rollback or feature-flag plan** for risky renderer/world changes.

Branch and PR policy:
- One focused branch per phase or bounded feature.
- Never commit directly to `main`.
- Rebase/update against current `main` before requesting final review.
- Do not stack long-lived PRs without an explicit dependency note.
- Never merge a PR whose green CI belongs to a different head SHA.
- Keep generated assets, local data and build artifacts out of source control unless explicitly required.

### Suggested first 10 tickets

1. Reconcile current PRs and canonical docs against current `main`.
2. Add a machine-readable runtime status snapshot with exact commit/build metadata.
3. Add coordinate/time contract tests shared by JS and Rust fixtures.
4. Add ObserverContext with configured-location fallback and explicit permission flow.
5. Add ephemeris adapter interface and golden reference test vectors.
6. Connect SkyPhase transitions to existing Resource Manager child weights.
7. Add camera input integrator tests and separate look from movement.
8. Build a minimal renderer spike and record backend/device findings.
9. Add a minimal world-space horizon + ocean test scene.
10. Add browser automation and offline cold-start acceptance.

## 9. Explicit non-goals and prohibited shortcuts

- No second Resource Manager, Engine Hub, Lighting Engine, Atmosphere Engine, Cosmos registry or Camera instance.
- No source-tree copying from legacy repositories.
- No mandatory cloud/CDN/network service for boot or local play.
- No geolocation without explicit permission.
- No fake live weather, invented ephemerides or claims of scientific precision from local-clock proxies.
- No terrain/avatar placeholders presented as finished geometry.
- No render-quality adjustment that changes authoritative simulation time.
- No hardcoded Persian in default UI; English remains default and strings use localization keys.
- No "done" label without backend, tests and acceptance evidence.

## 10. Decision log and next review

The team should review and ratify:
- First target browser and first target desktop OS.
- Ephemeris implementation/library and licensing.
- Renderer backend selection.
- Reference devices and measurable frame/memory budgets.
- Initial configured observer location policy.
- Terrain art direction and first vertical-slice footprint.

**Immediate execution recommendation:** complete Phase 0 first. Then implement Phases 1–3 as one coherent observer/camera/simulation slice. Start renderer and atmosphere work only after those contracts pass. Ocean and terrain should follow the renderer, not precede it.
