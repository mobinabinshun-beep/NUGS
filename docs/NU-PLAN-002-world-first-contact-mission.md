# NU-PLAN-002 — World First-Contact and 3D Runtime Mission

**Document ID:** NU-PLAN-002  
**Project:** NU-NUGS-001  
**Status:** Active world sub-plan under NU-PLAN-001; Phase 0 code candidates are in PR #4 and stacked PR #9; not yet merged or browser-accepted  
**Date:** 2026-12-22  
**Base commit:** 23288e9346a5e6e53536f20cbe720ba49274b8c4  
**Working branch:** mission/world-first-contact-v2  
**Specification:** docs/architecture/NU-SPEC-007-world-experience.md

## Mission

Turn the current browser-based NUGS prototype into the first truthful, playable N.U world experience: an observer-centered world enclosed by deep cosmic darkness, with atmosphere, weather and celestial bodies arranged around the Player; initial true-north orientation and a scientifically positioned Polaris when visible; time-, season- and location-aware environmental state; and a camera/player interaction model that supports looking and later movement.

The current website is the host and first-contact surface. The existing CSS/SVG implementation is a prototype to preserve and evolve where useful—not a production 3D engine.

## Delivery rules

- Work in small reviewable branches and pull requests; never silently push unfinished work to main.
- Every code change includes focused tests and a truthful test report.
- Update this plan, NU-SPEC-007, PROJECT_INDEX and STATUS when implementation status changes.
- Keep the existing single Engine Hub and Resource Manager. Respect NU-ADR-003's World/Gameplay 50/50 allocation and shared Camera accounting.
- Keep simulation truth independent from rendering and browser APIs.
- Preserve offline-first launch. Location and weather integrations are optional, consented and have explicit offline fallbacks.
- Do not claim a milestone complete from source inspection alone; browser/device acceptance is required.



## World Engine decomposition — NU-SPEC-008

The child-domain ownership and budget-routing contract is defined in [NU-SPEC-008](architecture/NU-SPEC-008-world-subengines-and-budget-routing.md). It is a proposed implementation profile under NU-ADR-003, not a claim that the child engines are already implemented.

- Preserve World/Gameplay at 50/50 of the usable N.U budget.
- Normalize World child weights inside World; never add child budgets to the global total again.
- Void is a passive, non-interactive far-field backdrop and shares presentation cost with Cosmos; it has no physics, hit testing or independent tick.
- Cosmos remains in the scene during daytime. Atmospheric scattering/exposure suppresses faint stars; the Cosmos engine is not switched off.
- Atmosphere owns sky/scattering/clouds/haze/horizon. Near-air phenomena may render birds, insects, dust, droplets and vapor but cannot own a second cloud system.
- Mouse look and player locomotion are distinct input channels; radial dead-zone and camera-follow thresholds remain tunable until acceptance.
- NU-SPEC-008 includes proposed JS allocation, observer/weather contracts, sky visibility policy and radial movement code with required tests.
- PR #9 implements the first hierarchical budget router, 50/50 parent split, shared Camera attribution, explicit Atmosphere/Cosmos child registration, English-default scene localization and removal of unapproved terrain/avatar placeholders. CI run #140 passed; PR is stacked on PR #4 and is not merged.

## Phases and exit gates

### Phase 0 — Product and architecture contract (current)
- [x] Record the new observer-centered world definition and first-contact direction.
- [x] Record the explicit supersession of the old blank-first-contact visual rule.
- [x] Inventory the repository's existing camera, atmosphere, celestial and time prototype.
- [ ] Product/team review of NU-SPEC-007 and open movement/ground decisions.
- [ ] Add automated checks for the approved startup contract before changing visible boot behavior.

**Exit gate:** the team accepts NU-SPEC-007; no ambiguity remains about the current first-contact direction, data consent or engine ownership.

### Phase 1 — Browser first-contact and runtime reliability
- Audit index.html boot order, required/optional engine semantics and error propagation.
- Make the approved Scene Experience visible through the existing boot path; do not create parallel engines.
- Replace hard-coded visible strings with localization keys; keep English as default and no automatic Persian selection.
- Add startup diagnostics for engine state, data source, location mode and degraded/offline mode.
- Fix lifecycle leaks and verify start/stop/restart, hidden-tab resume, pointer-lock failure and touch fallback.
- Add browser smoke tests and console-error checks.

**Exit gate:** clean browser load reliably shows the intended first scene; required engine failure is surfaced; offline boot works; all input fallbacks pass.

### Phase 2 — Observer context and scientific sky
- Define a typed ObserverContext: latitude, longitude, altitude (if supported), UTC instant, local timezone, source, accuracy and consent state.
- Add an explicit location choice/permission flow. IP-derived coarse location is optional and disclosed; never silently transmit precise coordinates.
- Keep device-local clock as a fallback, but distinguish it from UTC and astronomical time.
- Implement/test solar, lunar and stellar direction calculations and Polaris altitude/visibility.
- Define coordinate transforms from celestial/world directions to the active camera.
- Separate scientific ephemeris data from SVG art-direction assets and debug overlays.

**Exit gate:** deterministic unit tests for representative dates/locations; north and Polaris are correct within documented tolerances; permission denial and offline fallback pass.

### Phase 3 — Real 3D camera and world renderer
- Choose a renderer backend only after a small browser/device capability spike and an architecture decision.
- Implement perspective camera projection, camera matrices, horizon and 360° seam handling.
- Render the atmosphere shell and celestial sphere from one shared camera.
- Add a minimal world snapshot/render boundary; renderer must not own simulation truth.
- Validate mobile GPU limits, device loss, resize, reduced motion and frame pacing.

**Exit gate:** camera look changes real 3D projection; no 2D panorama/CSS transform is mislabeled as a 3D camera.

### Phase 4 — Earth/local environment definition
- Product/design review of what the player sees below the horizon: ground, terrain, ocean, elevation, scale and transition into the sky.
- Establish local tangent frame and observer eye height without confusing sea-level datum with camera height.
- Build only the approved minimal ground/horizon prototype.
- Add radial player/camera follow behavior after the movement radius and acceleration curve are accepted.

**Exit gate:** downward look reveals an approved, coherent Earth/local environment; player motion and camera follow are stable and testable.

### Cross-cutting workstream — Ocean, underwater world and water cycle
- Treat the ocean as a first-class World-domain system, not a decorative gradient.
- Preserve Y=0m as sea-level datum and Y<0 as underwater; keep camera eye height separate.
- Render an open-water horizon continuously with sky, and connect coastlines/islands only after the land/terrain design is approved.
- Implement waves, weather response, underwater attenuation/scattering/depth tint and visibility as separate quality-bounded systems.
- Design the water cycle as evaporation → atmospheric moisture/clouds → precipitation → runoff/rivers/lakes → ocean replenishment.
- Keep water/weather inputs optional and offline-safe; do not fabricate live conditions.
- Acceptance: above-water, sea-level, underwater and coast-boundary test fixtures; no visible horizon seams; water-cycle state transitions have deterministic tests.

### Phase 5 — Atmosphere and weather
- Keep Atmosphere as the single owner of sky, scattering, haze, clouds and horizon.
- Integrate weather from an approved provider as optional input; record provider, timestamp, units and stale-data state.
- Implement cloud layers, fog/mist and precipitation particles in quality tiers bounded by World budget.
- Make night/day/twilight depend on real observer context when available; use clearly labeled proxy fallback otherwise.
- Validate transitions, visibility, cloud/celestial occlusion and performance.

**Exit gate:** weather and atmospheric conditions respond to observer context without blocking offline launch or inventing data.

### Phase 6 — Player interaction and experience polish
- Finalize mouse, touch, keyboard and controller mapping.
- Tune center deadzone, edge acceleration, pitch clamp, yaw wrap, radial movement threshold and camera follow.
- Add accessible controls and reduced-motion behavior without introducing unnecessary HUD clutter.
- Validate first/third/top/focus/study modes against the real camera and world.

**Exit gate:** a new player can orient north, look up/down and explore intuitively on desktop and mobile.

### Phase 7 — Native/offline parity and release readiness
- Keep Rust/native simulation authoritative as the native runtime matures.
- Validate identical world state across mono, stereo, anaglyph and XR presentation paths.
- Bundle all required assets and locale dictionaries; test install and run with network disabled.
- Add crash diagnostics that remain local by default; any export/telemetry requires explicit opt-in.
- Package and test Windows, Linux and macOS separately.

**Exit gate:** documented reproducible builds, offline install/run, save/recovery, platform acceptance and release checklist.

## First engineering backlog

| ID | Priority | Work item | Done when |
|---|---|---|---|
| NU-WORLD-001 | P0 | Replace stale blank-first-contact contract with NU-SPEC-007 | Docs/index/status agree |
| NU-WORLD-002 | P0 | Audit boot lifecycle and required-engine failure behavior | No false runtime-ready state |
| NU-WORLD-003 | P0 | Browser smoke tests for first-contact and inputs | CI checks pass and manual browser matrix recorded |
| NU-WORLD-004 | P1 | Localization audit of visible Scene Experience strings | No hard-coded Persian UI; English keys used |
| NU-WORLD-005 | P1 | ObserverContext and location consent contract | Explicit source/accuracy/fallback |
| NU-WORLD-006 | P1 | Polaris/north ephemeris and projection tests | Correct for northern/southern cases |
| NU-WORLD-007 | P1 | Renderer feasibility spike and ADR | Backend decision supported by measurements |
| NU-WORLD-008 | P2 | Ground/Earth visual definition | Product-approved art/coordinate contract |
| NU-WORLD-009 | P2 | Radial movement and camera follow | Accepted input behavior and tests |
| NU-WORLD-010 | P2 | Weather/fog/precipitation integration | Optional provider + offline fallback |

## Open product decisions

1. What is the first approved lower-world visual: ocean horizon, simple terrain silhouette, flat ground, or another design? Until answered, keep it explicitly undefined.
2. What is the radial follow threshold and desired movement speed/acceleration? Keep configurable until measured and accepted.
3. Should location be selected by browser geolocation permission, manual place selection, coarse IP suggestion, or a combination? Precise location must never be silently transmitted.
4. Which weather provider/data license is acceptable? It must be optional and must not become a startup dependency.
5. What browser/device baseline and minimum frame-rate target define acceptance?

## Definition of Done

- Change is in a focused PR and reviewed.
- Tests cover changed behavior; CI results are linked.
- Browser/device matrix and console findings are recorded where relevant.
- No prohibited architecture or privacy behavior is introduced.
- Documentation and implementation status agree.
- Remaining limitations are explicit; no unverified capability is described as complete.
