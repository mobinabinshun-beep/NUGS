# NU-SPEC-008 — World Engine Child Domains, Rendering Ownership & Budget Routing

**Document ID:** NU-SPEC-008  
**Project:** NU-NUGS-001  
**Status:** Proposed implementation contract; pending team review  
**Date:** 2026-12-22  
**Owner:** World Runtime / Rendering / Calibration  
**Parent decision:** NU-ADR-003  
**Product contract:** NU-SPEC-007  
**Mission:** NU-PLAN-002

## 1. Purpose

This specification defines proposed child domains under the logical World budget domain without creating additional global managers or resource pools. A dedicated World Engine coordinator class is not yet verified in the current source; the existing Engine Hub remains the lifecycle coordinator, while the Resource Manager owns the World parent budget and its child allocations. It captures the product owner's requested black cosmic enclosure, celestial bodies, translucent atmosphere, sky/time phases, weather and near-atmosphere phenomena, and the future ocean/nature systems.

This is an implementation contract and proposed allocation profile. It does not claim that these child engines or a production renderer currently exist.

## 2. Authority and non-negotiable invariants

NU-ADR-003 remains authoritative:

- One Calibration/Resource Manager owns host estimation, the usable N.U budget and all allocations.
- Baseline World receives 50% and Gameplay receives 50% of the usable N.U workload budget.
- World child allocations are nested inside World; Gameplay children are nested inside Gameplay. Child allocations are never added again to the global total.
- Camera is one shared service. Its world-facing work is attributed to World; player-follow and gameplay-targeting work is attributed to Gameplay. No independent Camera budget.
- Language is a shared service, not a third workload domain.
- Engine Hub owns registration and lifecycle; it is not a second budget authority.
- Renderer quality may change presentation detail, not authoritative time, astronomy inputs or simulation state.
- Offline/local launch must remain possible. Network weather/location sources are optional inputs only.
- Atmosphere owns atmospheric pixels and atmospheric phenomena. Celestial owns astronomical object data/presentation, not sky color or clouds.
- Lighting has one authoritative owner. No duplicate atmosphere-lighting or celestial-lighting manager.

The browser's measured capability is an estimate. A budget is a cooperative scheduling target, not a physical CPU/GPU/RAM reservation.

## 3. World Engine child-domain map

The following domains are proposed as children of the logical World budget domain. They are ownership boundaries, not claims that a dedicated World Engine coordinator class already exists; they do not each require a new top-level Engine Hub or Resource Manager.

| Child domain | Owns | Explicitly does not own |
|---|---|---|
| Observer, time & calendar | ObserverContext, UTC instant, timezone, local clock, date, seasons and source/accuracy metadata | Camera matrices, weather-provider networking, celestial artwork |
| Void / cosmic backdrop | Passive deep-black 360° background and far-field clear state | Collision, touch, player interaction, physics, independent update loop or a visible opaque shell |
| Cosmos / celestial | Sun, Moon, stars, Polaris, planets, deep-sky object data and astronomical direction state | Sky gradient, scattering, clouds, fog, atmospheric horizon |
| Lighting | The single world-light policy, the Sky Phase Controller (dawn/morning/noon/afternoon/dusk/night) and renderer-neutral light packets | Sky pixels, clouds, star/planet artwork, a second lighting registry or independent global light budget |
| Atmosphere | Translucent atmospheric shell, sky luminance/color, scattering, atmospheric depth and horizon optical treatment driven by SkyPhase + weather snapshots | Star/planet artwork or a second celestial registry |
| Weather & meteorology | Cloud state, wind, humidity, visibility, fog/mist, precipitation state and provenance of optional observations | Celestial object positions or a mandatory online dependency |
| Near-atmosphere phenomena | Birds, insects, dust, droplets, vapor/condensation and other localized/particle phenomena | Cloud-layer ownership, celestial bodies, arbitrary decorative content |
| Ocean & water | Sea surface, waves, sea/underwater optical state, water-cycle state and coast/water interfaces when terrain is approved | Terrain/biome ownership or a second atmosphere renderer |
| Terrain & biomes | Approved ground, coastlines, elevation, mountains, forests, biome metadata and chunk/LOD selection | Sky and ocean surface ownership |
| Environmental audio | World ambience, wind, rain, ocean and biome soundscape state | Audio device/driver lifecycle; that is a platform service |
| Shared Camera attribution | One camera service consumes separately attributed World-facing and Gameplay-facing slices | A third independent budget pool or a second camera instance |
| Environmental detail / streaming | Visibility tiers, culling, LOD requests and bounded environment asset preparation | Authoritative simulation time or a second asset/resource manager |

### 3.1 Void is passive, not an interactive world

The user's "black 360-degree sphere that is never touched" is implemented as a conceptual far-field backdrop/clear state. It is not a solid collision sphere, a mesh surrounding the player, or an opaque wall. It has no player hit tests, physics body, navigation, input handler or per-frame simulation tick. Its draw/clear cost is attributed to the Cosmos/presentation workload; it does not receive a separate fixed top-level budget merely for existing.

### 3.2 Atmosphere does not switch Cosmos off

The atmosphere is a translucent optical volume between the observer and distant space, not a reflective surface and not an opaque blue sphere.

- Day: solar illumination and atmospheric scattering dominate the visible sky. Faint stars become visually washed out; the Cosmos layer is not disabled.
- Twilight: scattering and solar glare transition continuously; brighter celestial objects may remain visible according to geometry and luminance.
- Night: atmospheric luminance falls and stars/distant objects become visible through the atmosphere.
- Weather: cloud, fog, aerosol and precipitation state modify visibility and light transport.
- The renderer may cull objects outside the camera frustum or below the horizon, but must not globally disable the Cosmos domain just because the local phase is daytime.

A real renderer should eventually use atmospheric transmittance/scattering and exposure. A CSS opacity curve or a fixed day/night palette is a visual proxy, not a physical atmosphere model.

### 3.3 Clouds versus near-atmosphere objects

Clouds, fog, haze, precipitation state and atmospheric visibility remain under Atmosphere/Weather ownership, consistent with NU-ADR-003. The Near-atmosphere Phenomena child handles localized objects/effects such as birds, insects, dust, droplets and vapor/condensation particles. It may consume weather state and render budgets, but it may not create a competing cloud system.


### 3.4 Sky phases are a Lighting controller, not a second sky renderer

The product owner's "Sky Engine" behavior is represented by a Sky Phase Controller inside the existing Lighting child domain. It derives named phases (dawn, morning, noon, afternoon, dusk and night) from the UTC instant, observer location, solar elevation and the accepted phase thresholds. It consumes Sun direction from Cosmos/ephemeris and publishes an immutable SkyPhase snapshot. The single Lighting owner converts that state into one light packet; Atmosphere consumes it to render sky luminance/scattering; Weather supplies cloud, fog, visibility and precipitation inputs.

This logical controller does not draw sky pixels, own clouds, create a second lighting engine or receive an independent top-level budget. Device-local clock labels may be shown as local civil time, but must not be used as a substitute for solar geometry. Until observer coordinates and ephemeris are valid, the phase must be marked approximate rather than presented as scientific truth.


### 3.5 Shared Camera is one service with two budget attribution keys

The Camera is a single shared service, not a third top-level pool and not two Camera instances. Its world-facing cost is attributed to the World child key `cameraWorld`; its Player-follow/interaction-facing cost is attributed to the Gameplay child key `cameraGameplay`. Scene Experience consumes the sum, and Engine Hub diagnostics report the same sum through `budgetKeys`. Neither slice may be charged again to another subsystem. The initial weights are provisional and must be profiled.

### 3.6 Day/night presentation budget profiles

The World parent remains fixed at 50% of the usable N.U budget. Child weights may shift with SkyPhase without changing the parent share, the Gameplay share, fixed simulation time or authoritative state. This is how daytime atmosphere emphasis is represented without shutting down the Cosmos simulation.

The initial relative-weight profiles (all total 115) are:

```js
const WORLD_PHASE_WEIGHTS = {
  day: {
    observerTime: 8, cosmos: 2, lighting: 20, atmosphere: 28, weather: 18,
    nearAir: 7, ocean: 9, terrain: 5, ambientAudio: 3, cameraWorld: 15
  },
  twilight: {
    observerTime: 8, cosmos: 18, lighting: 16, atmosphere: 16, weather: 18,
    nearAir: 7, ocean: 9, terrain: 5, ambientAudio: 3, cameraWorld: 15
  },
  night: {
    observerTime: 8, cosmos: 26, lighting: 12, atmosphere: 12, weather: 18,
    nearAir: 7, ocean: 9, terrain: 5, ambientAudio: 3, cameraWorld: 15
  }
};

// Called by the future Sky Phase Controller. The Resource Manager conserves
// the World parent budget and validates that child keys never change.
manager.setDomainChildWeights("world", WORLD_PHASE_WEIGHTS.day);
```

Daytime reduces Cosmos presentation share for faint stars/galaxies and increases Atmosphere/Lighting work. It does **not** freeze celestial time or hide Sun/Moon/planet state; visibility is an optical/presentation decision. Twilight blends between profiles; night restores Cosmos presentation. These are initial weights requiring target-device profiling. The dynamic reweighting API is implemented and regression-tested in PR #9; wiring it to a real Sky Phase Controller remains future work.

## 4. Proposed initial World child budget profile

The parent split is fixed by NU-ADR-003 at baseline:

- World: 50% of usable N.U budget.
- Gameplay: 50% of usable N.U budget.

Within World, the following weights are a proposed starting profile for calibration tests, not permanent percentages and not a promise of equal runtime cost:

| World child | Initial relative weight |
|---|---:|
| Observer / time / calendar | 8 |
| Void backdrop + Cosmos | 18 |
| Lighting | 12 |
| Atmosphere | 20 |
| Weather / meteorology | 18 |
| Near-atmosphere phenomena | 7 |
| Ocean / water | 9 |
| Terrain / biomes | 5 |
| Environmental audio | 3 |
| Shared Camera (World-facing attribution) | 15 |
| **Total relative weight** | **115** |

The Void backdrop is passive and shares the Cosmos/presentation allocation; it is not assigned a separate independent weight. The single Camera Engine receives two accounting slices: World-facing camera work is charged to World (initial relative weight 15); Gameplay-facing follow/targeting work is charged to Gameplay (initial relative weight 15). These are child allocations inside the two existing parent domains, not a third Camera pool. The initial weights are provisional and must be replaced by measured attribution where profiling permits.

Rules:
1. Normalize child weights within the World parent budget.
2. Sum of child budgets must never exceed the World budget.
3. A disabled or unavailable optional child receives zero active-work budget; unused capacity is retained or lent only by the central Calibration Engine under a recorded policy.
4. Any temporary lending/rebalance has a reason, limit and recovery condition. Baseline ownership returns to World 50% / Gameplay 50%.
5. If measurement shows that a child is consistently overloaded, change its quality/update cadence or review the profile; do not silently grow the global budget.
6. No child performs its own hardware calibration or changes another child's budget.

## 5. Proposed code — hierarchical budget allocation

The following is a reference implementation for the existing Calibration/Resource Manager migration. It is not a new manager and must be integrated into the existing manager rather than instantiated as a second authority.

```js
const WORLD_CHILD_WEIGHTS = Object.freeze({
  observerTime: 8,
  cosmos: 18,
  lighting: 12,
  atmosphere: 20,
  weather: 18,
  nearAir: 7,
  ocean: 9,
  terrain: 5,
  ambientAudio: 3,
  cameraWorld: 15
});

const GAMEPLAY_CHILD_WEIGHTS = Object.freeze({
  simulation: 70,
  interaction: 15,
  cameraGameplay: 15
});

function allocateWeightedBudget(parentBudget, weights) {
  if (!Number.isFinite(parentBudget) || parentBudget < 0) {
    throw new TypeError("parentBudget must be a finite non-negative number");
  }

  const entries = Object.entries(weights);
  if (!entries.length) return {};

  for (const [id, weight] of entries) {
    if (!id || !Number.isFinite(weight) || weight < 0) {
      throw new TypeError("Child weights must be named, finite and non-negative");
    }
  }

  const totalWeight = entries.reduce((sum, [, weight]) => sum + weight, 0);
  if (totalWeight <= 0) throw new RangeError("At least one child weight must be positive");

  return Object.fromEntries(
    entries.map(([id, weight]) => [id, parentBudget * weight / totalWeight])
  );
}

function getMaxChildBudget(maxStableBudget, domainShare, childWeight, totalChildWeight) {
  if (![maxStableBudget, domainShare, childWeight, totalChildWeight].every(Number.isFinite)) {
    throw new TypeError("Budget capacity inputs must be finite");
  }
  if (maxStableBudget < 0 || domainShare < 0 || childWeight < 0 || totalChildWeight <= 0) {
    throw new RangeError("Budget capacity inputs are outside their valid range");
  }
  return maxStableBudget * domainShare * childWeight / totalChildWeight;
}

function allocateNUBudget(usableBudget) {
  if (!Number.isFinite(usableBudget) || usableBudget < 0) {
    throw new TypeError("usableBudget must be finite and non-negative");
  }

  const domains = {
    world: usableBudget * 0.5,
    gameplay: usableBudget * 0.5
  };

  return {
    domains,
    worldChildren: allocateWeightedBudget(domains.world, WORLD_CHILD_WEIGHTS),
    gameplayChildren: allocateWeightedBudget(domains.gameplay, GAMEPLAY_CHILD_WEIGHTS),
    sharedCameraBudget:
      domains.world * WORLD_CHILD_WEIGHTS.cameraWorld / 115 +
      domains.gameplay * GAMEPLAY_CHILD_WEIGHTS.cameraGameplay / 100
  };
}
```

Required tests:
- World + Gameplay equals usableBudget within floating-point tolerance.
- Sum of World children never exceeds World.
- Zero parent budget yields zero child budgets.
- Invalid, negative, NaN and all-zero weights are rejected.
- Changing a child weight never changes the World/Gameplay parent split.
- Camera work is attributed through cameraWorld and cameraGameplay slices, not added as a third domain. The single camera consumes the sum of those two slices; neither slice may be counted again.
- Network online/offline transitions do not rerun hardware calibration or change authoritative simulation time.
- getMaxChildBudget matches the parent share and normalized child weight; engine quality uses actual/max child budget rather than reading a nonexistent profile quality field.

**Integration warning:** current NUResourceManager flat allocator distributes a single list of subsystem weights. That is not hierarchical accounting. Do not copy the helper beside the current allocator and call the migration complete; replace the flat allocation path inside the existing manager with parent/child routing and regression tests.

## 6. Proposed code — observer and environmental state contracts

Keep inputs explicit and provenance-aware. The runtime must distinguish a device clock, a user-selected place, browser geolocation and an optional coarse network estimate.

```ts
type ObserverLocationSource =
  | "user-selected"
  | "browser-geolocation"
  | "coarse-network"
  | "default";

interface ObserverContext {
  latitudeDeg: number | null;
  longitudeDeg: number | null;
  elevationMeters: number | null;
  utcInstant: string;
  timeZone: string | null;
  locationSource: ObserverLocationSource;
  accuracyMeters: number | null;
  consentGranted: boolean;
}

interface WeatherSnapshot {
  observedAtUtc: string;
  sourceId: string;
  stale: boolean;
  online: boolean;
  cloudFraction: number | null;
  visibilityMeters: number | null;
  windMetersPerSecond: number | null;
  precipitationRateMmPerHour: number | null;
}
```

- Do not silently call geolocation or send coordinates to a provider.
- A missing location is represented as null, not fabricated coordinates.
- A missing weather field is null, not an invented clear sky or rain state.
- Store source, timestamp, units and stale/offline state with each weather snapshot.
- The website must continue in local/default mode when permission is denied or the network is unavailable.
- The astronomical calculation consumes UTC and geographic coordinates; local civil time is presentation metadata, not a substitute for UTC.

## 7. Proposed code — atmosphere and Cosmos compositing policy

The Cosmos scene graph remains available in daytime. Atmosphere and exposure determine how much of it is visible. This simplified policy illustrates ownership and testability; it is not a physically complete scattering model.

```js
const clamp01 = value => Math.max(0, Math.min(1, value));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function deriveSkyVisibility({ solarElevationDeg, cloudFraction = 0 }) {
  if (!Number.isFinite(solarElevationDeg)) {
    throw new TypeError("solarElevationDeg must be finite");
  }

  const clouds = clamp01(cloudFraction);
  const daylight = smoothstep(-6, 8, solarElevationDeg);
  const starVisibility = clamp01((1 - daylight) * (1 - clouds * 0.45));

  return {
    cosmosEnabled: true,
    atmosphericDaylight: daylight,
    starVisibility,
    cloudOpacity: clouds
  };
}
```

The renderer applies this state to atmospheric scattering, cloud compositing and celestial luminance. It must not remove the Cosmos engine from the scene at sunrise. Production work must replace this illustrative scalar with a documented luminance/transmittance/exposure model and validate Sun, Moon, bright stars and twilight transitions.

## 8. Proposed code — radial player movement and camera follow

Looking and locomotion are different inputs. Mouse drag/pointer lock controls camera yaw/pitch. Keyboard, touch joystick or controller controls movement. Optional pointer-edge steering may be offered as a separate configurable input mode; it must not make a single pointer gesture ambiguously rotate and translate the Player at once.

```js
const clamp01 = value => Math.max(0, Math.min(1, value));
const smoothstep01 = value => value * value * (3 - 2 * value);

function radialMovement(pointerX, pointerY, deadZone = 0.18) {
  const radius = Math.hypot(pointerX, pointerY);
  if (radius <= deadZone) return { x: 0, y: 0, speed01: 0 };

  const speed01 = smoothstep01(
    clamp01((radius - deadZone) / (1 - deadZone))
  );
  const inverseRadius = 1 / Math.max(radius, 1e-6);

  return {
    x: pointerX * inverseRadius * speed01,
    y: pointerY * inverseRadius * speed01,
    speed01
  };
}

function shouldFollowCamera(playerDistance, followRadius) {
  return playerDistance > followRadius;
}
```

The values above are defaults for a test fixture only. Product acceptance must tune dead-zone, movement radius, acceleration, maximum speed and follow radius. Camera follow begins only after an authoritative Player transform exists; CSS panorama translation is not locomotion.

## 9. Rendering and update pipeline

Recommended dependency flow:

1. Time/Observer service publishes a versioned ObserverContext and UTC instant.
2. Cosmos/ephemeris computes celestial directions and visibility geometry.
3. Weather adapter publishes an optional, timestamped WeatherSnapshot; local fallback remains available.
4. Atmosphere derives scattering, sky luminance, haze and cloud state from solar geometry and weather.
5. Lighting converts world illumination policy into one renderer-neutral light packet.
6. Near-atmosphere phenomena consume weather and visibility but do not own clouds.
7. Ocean and Terrain consume the same world/time/weather snapshot and publish their own render data.
8. The one shared Camera consumes its World and Gameplay attribution slices and projects every layer through one view/projection state.
9. Renderer composites in depth/order while keeping simulation and presentation clocks separate.

No child engine may call another child engine's private methods. Exchange immutable snapshots/events through documented contracts. The Engine Hub starts/stops modules; the existing Resource Manager routes budgets.

## 10. Acceptance gates

- [ ] One Calibration/Resource Manager remains the sole budget authority.
- [ ] World and Gameplay parent shares are exactly 50/50 at baseline.
- [ ] World child budgets are nested and sum to no more than World.
- [ ] Camera work is attributed without a third budget or double counting.
- [ ] Void is passive and non-interactive; no visible enclosing black mesh is introduced.
- [ ] Cosmos remains available during daytime; atmospheric luminance, not engine shutdown, suppresses faint stars.
- [ ] Atmosphere owns all clouds, haze, scattering and horizon pixels.
- [ ] Near-air objects cannot create a second cloud system.
- [ ] Missing location/weather inputs remain explicitly missing; no fabricated live data.
- [ ] Mouse look and Player locomotion have distinct input mappings.
- [ ] Render quality changes do not change simulation time or authoritative state.
- [ ] Browser, mobile and offline tests pass before claiming acceptance.

## 11. Team implementation order

1. Migrate the current flat Resource Manager allocation to hierarchical World/Gameplay domains, including the two accounting slices for the single shared Camera. Keep Engine Hub lifecycle unchanged.
2. Once child contracts stabilize, add a thin World Coordinator over existing Hub-managed modules if orchestration requires it; it must not create another Engine Hub or Resource Manager.
2. Add budget-routing unit tests and verify no network-tier change recalibrates or globally mutates simulation policy.
3. Extract ObserverContext and explicit location/time provenance.
4. Separate the current panorama preview's presentation state from authoritative sky/astronomy data.
5. Implement scientific ephemeris and camera projection behind testable interfaces.
6. Integrate atmosphere/Cosmos visibility and a real renderer.
7. Implement weather and near-air phenomena.
8. Implement ocean/underwater systems, then approved terrain/biomes and streaming.
9. Tune radial movement and camera follow after a real Player transform and world surface exist.

## 12. Related documents

- docs/architecture/NU-ADR-003-engine-domain-and-budget-architecture.md
- docs/architecture/NU-SPEC-007-world-experience.md
- docs/NU-PLAN-001-development-roadmap.md
- docs/NU-PLAN-002-world-first-contact-mission.md
- docs/STATUS.md
- docs/PROJECT_INDEX.md
