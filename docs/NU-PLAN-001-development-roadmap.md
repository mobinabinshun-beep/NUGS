# N.U / NUGS — Engineering Recovery & Development Roadmap

**Document ID:** NU-PLAN-001  
**Version:** 1.0  
**Baseline:** `main` at `23288e9346a5e6e53536f20cbe720ba49274b8c4`  
**Active implementation stack:** PR #4 (`codex/sprint-0-foundation-stabilization`) → PR #9 (`feat/world-hierarchical-budget-routing`)  
**Owner:** N.U engineering team  
**Status:** Active master roadmap; Sprint 0 candidate code is in PR #4 and stacked PR #9. CI passed; merge and browser/device acceptance remain pending.

## 1. Mission

Turn NUGS into a dependable, offline-first, browser-first N.U world runtime that can later share one authoritative simulation with desktop and XR hosts. The immediate product target is the observer-centered world in NU-SPEC-007: the Player enters the website, faces true north/Polaris when valid, and sees a coherent cosmos, translucent atmosphere, weather, ocean and later approved terrain. Rust remains the target authoritative simulation core; JavaScript is the current browser host/prototype and must not silently diverge from native world rules.

## 2. Engineering rules

1. Never commit directly to `main`; use a focused branch and pull request.
2. Every behavior fix includes a regression test.
3. No feature is called complete until its backend, tests, and acceptance evidence exist.
4. Follow NU-SPEC-007: the observer-centered world is the approved first-contact direction. Do not revive the superseded blank-page rule or invent unapproved terrain/avatar art.
5. No mandatory network/CDN/cloud dependency at runtime.
6. Treat browser and native adapters as hosts; keep simulation and gameplay policy platform-neutral.
7. Record architectural changes as ADRs and update `docs/STATUS.md` after verified milestones.
8. Do not equate source inspection or a green syntax check with browser/device acceptance.
9. Respect NU-SPEC-008: one Resource Manager, one Engine Hub, World/Gameplay 50/50, nested child budgets, one shared Camera with parent attribution, and exclusive Atmosphere/Celestial ownership.
10. Location and weather are optional, consented, provenance-aware inputs; never fabricate scientific or live data.

## 3. Verified baseline findings

- JS `PhysicsSystem` default gravity was `+9.81`, while the native core uses `(0, -9.81, 0)`. PR #4 corrects the JS convention to -Y and adds regression tests; it is not merged yet.
- `NUEngineHub.start()` recorded startup errors but swallowed them; `startAll()` returned status even if an essential engine failed. PR #4 adds required-engine readiness gating; PR #9 extends required status to the world first-contact services.
- JS physics accepted invalid/non-positive time steps.
- Native physics currently integrates gravity and detects AABB overlap, but does not resolve contacts or collisions.
- JS save adapter is schema-tagged but has no migration, atomic-write, backup, or recovery policy. Native `SaveStore` is an interface, not a concrete store.
- Native rendering/audio/input/XR interfaces exist; production device backends are not yet present.
- The CSS/SVG scene and camera are prototypes, not a production 3D renderer. PR #9 removes unapproved ground/avatar placeholders and routes UI through localization keys; true 3D projection remains pending.
- Main uses flat subsystem allocations. PR #9 adds hierarchical parent/child allocation inside the existing Resource Manager; it remains a candidate until merged.
- World Time is device-local civil time and Earth Environment uses a fixed local-clock phase proxy; neither is scientific astronomy. Celestial SVG is preview artwork, not ephemeris.
- No production weather provider, ocean/underwater renderer, terrain/biome streaming or water-cycle simulation is verified as implemented.
- This baseline was inspected through repository source. A full local browser/device run was not performed as part of the initial audit.

## 4. Work started in Sprint 0

The Sprint 0 implementation stack is split into reviewable PRs:

**PR #4** contains these foundation changes:

- JS gravity default changed to `-9.81`, matching the +Y-up contract and native Rust.
- JS physics now rejects non-finite, zero, and negative `dt`.
- Engine Hub supports `required: true` and makes `startAll()` reject when a required engine does not reach `running`.
- The boot registration marks `game-kernel` as required, so `NU_RUNTIME_READY` is only set after the core starts successfully.
- Browser regression page adds gravity-direction, invalid-delta, and required-engine-failure assertions.

**PR #4 validation:** workflow run #103 passed JavaScript syntax/regression checks, celestial SVG validation, Rust tests and release build. PR #4 remains open and unmerged.

**PR #9** adds hierarchical World/Gameplay budgeting, shared Camera attribution, explicit Atmosphere/Cosmos child registration, English-default scene localization and placeholder removal. Workflow run #148 passed JavaScript, localization, XML, Rust test and release-build steps. PR #9 is stacked on PR #4 and remains unmerged. Browser/device acceptance is still pending.

## 5. Target architecture

```text
N.U Application
  ├─ Runtime Host (Browser / Desktop / Headless)
  ├─ Runtime Coordinator (lifecycle, diagnostics, fixed clock)
  ├─ Authoritative Simulation (Rust)
  │    ├─ World / Entity / Components
  │    ├─ Physics / Collision / Gameplay / AI
  │    ├─ Input mapping / Events / Determinism
  │    └─ Save schema / Asset manifest
  ├─ Presentation
  │    ├─ Renderer API -> first concrete GPU backend
  │    ├─ Audio API -> native audio backend
  │    └─ UI / Camera / Lighting / Atmosphere
  └─ Platform Adapters
       ├─ Filesystem / Window / Input
       ├─ Graphics / Audio
       └─ XR / Packaging
```

Suggested Rust crate boundaries as the codebase grows: `nu-core`, `nu-simulation`, `nu-physics`, `nu-gameplay`, `nu-assets`, `nu-save`, `nu-render-api`, `nu-render-wgpu`, `nu-audio-api`, `nu-audio-native`, `nu-input-api`, `nu-platform`, `nu-runtime`. Do not split crates prematurely; extract a crate only when its API and dependency boundary are stable.

## 6. Phased roadmap and exit gates

### Sprint 0 — Foundation stabilization (current)
- Align coordinate, gravity, units, lifecycle, and error contracts between JS and Rust.
- Required vs optional engines; no false-positive ready signal.
- Add regression tests and reliable CI coverage for all runtime JS touched.
- Publish one dated implementation status snapshot and link this plan from the project index.

**Exit gate:** regression tests pass; required engine failure blocks readiness; no coordinate disagreement remains in authoritative physics.

### Sprint 1 — Native simulation core
- Stable entity identifiers and explicit component/system scheduling.
- Fixed-step clock, bounded catch-up, deterministic update ordering.
- World transforms, camera contract, event queue, state hashing for determinism checks.
- Headless executable/test harness independent of browser and graphics.

**Exit gate:** same input sequence and fixed tick count produce the same canonical world-state hash on supported CI targets.

### Sprint 2 — Physics and collision response
- Broadphase: start with a spatial hash or sweep-and-prune; benchmark before selecting.
- Narrowphase for AABB and sphere, then contact manifold.
- Positional correction, impulse resolution, restitution and friction.
- Static, kinematic, dynamic bodies; trigger volumes and collision events.
- Validate finite mass, velocity, gravity scale, and time-step inputs.

**Exit gate:** reproducible collision tests, no persistent penetration in supported test cases, and bounded simulation cost at target entity counts.

### Sprint 3 — Persistence and asset integrity
- Versioned save envelope, explicit migrations, size limits and validation.
- Atomic temp-write + flush + rename, rotating backup, corruption recovery.
- Safe slot names and path traversal protection.
- Asset manifest with stable IDs, SHA-256, byte sizes, local path validation and cache invalidation.

**Exit gate:** save/load round-trip, migration tests, interrupted-write recovery test, corrupt-save behavior, and offline asset resolution.

### Sprint 4 — First real renderer
- Select a backend only after a minimal device/window prototype; evaluate `wgpu` as the first cross-platform candidate.
- Window/surface/device lifecycle, resize and device-loss handling.
- First triangle, camera, mesh, texture, depth buffer, materials, lighting, basic shadows and debug overlay.
- Keep renderer behind `GraphicsDevice`; do not move simulation rules into renderer code.

**Exit gate:** real GPU-backed 3D scene on the first target OS, with measured frame time and documented fallback behavior.

### Sprint 5 — Playable vertical slice
- One small offline scene with player movement, collision, one interaction, one objective, audio cue and save/reload.
- Add input rebinding and accessibility baseline.
- Provide deterministic smoke test and manual acceptance checklist.

**Exit gate:** a new tester can install/run, play for 5–10 minutes, save, close, reopen offline, and continue.

### Sprint 6 — Audio, tools and diagnostics
- Native audio backend, asset streaming policy, mixer and device-loss recovery.
- Input mapping, debug console, profiler, crash-safe local logs and asset validation tools.

**Exit gate:** audio/input work without network and recover cleanly from device changes.

### Sprint 7 — World presentation and XR
- Integrate lighting, atmosphere and celestial systems with the renderer using explicit ownership boundaries.
- Validate 360-degree seam, camera projection, time/location assumptions and performance.
- Add OpenXR only after stable mono renderer and input contracts; stereo/anaglyph/XR consume one authoritative world.

**Exit gate:** measured frame pacing and tested fallback paths on named hardware; no preview artwork is represented as scientific ephemeris.

### Sprint 8 — Desktop release and operations
- Window lifecycle, app data paths, installer/update/uninstall, signing and release notes.
- Offline install, launch, save, update and uninstall tests.
- Dependency/security audit and documented support matrix.

**Exit gate:** reproducible release artifact and clean-machine acceptance on each supported OS.

## 7. CI and test policy

Every pull request should run:
- Rust formatting, clippy, unit tests and release build.
- JavaScript syntax checks and Node tests for platform-neutral modules.
- Browser tests for DOM, pointer/touch, resize, accessibility and lifecycle behavior.
- SVG/XML validation for authored visual assets.
- Offline test that fails if runtime makes an undeclared network request.

Do not add a CI command until its toolchain/script exists. Keep each check deterministic and avoid tests that depend on wall-clock time or external services.

## 8. Definition of Done

A task is done only when:
- Its acceptance criteria are written and met.
- A regression test covers the original failure.
- CI is green for the exact commit.
- Failure paths and resource cleanup are handled.
- Relevant docs and `docs/STATUS.md` are updated.
- Any limitation is explicit; no unmeasured FPS, compatibility, or offline claim is made.

## 9. Team ownership

- Technical lead: architecture, ADRs, review gates.
- Runtime/simulation: Rust core, determinism, physics, save.
- Graphics: renderer, GPU resources, lighting integration.
- Platform: filesystem, window, input, audio, XR and packaging.
- QA: CI, browser/device matrix, offline acceptance and regression tests.
- World/content: vertical slice, assets, mission and interaction acceptance.

One person may cover multiple roles; each PR still needs a reviewer other than its author where team size allows.

## 10. Immediate next actions

1. Wait for CI on the current foundation branch and inspect any failing job logs.
2. Run the browser test pages in a real browser; confirm runtime-ready is withheld on required-engine failure.
3. Add a test proving optional engine failure does not block boot.
4. Add a canonical world-coordinate spec and reference it from JS and Rust.
5. Update `docs/STATUS.md` only with verified test outcomes.
6. Open a draft PR for Sprint 0; do not merge until the exit gate is met.


## 11. World first-contact mission integration

The product-specific world mission is maintained in [NU-PLAN-002 — World First-Contact Mission](NU-PLAN-002-world-first-contact-mission.md), with product and technical contracts in:

- [NU-SPEC-007 — Observer-Centered World Experience](architecture/NU-SPEC-007-world-experience.md)
- [NU-SPEC-008 — World Child Domains and Budget Routing](architecture/NU-SPEC-008-world-subengines-and-budget-routing.md)

The World parent is currently a logical budget domain in the existing Resource Manager, not yet a standalone coordinator class. The Engine Hub remains the only lifecycle coordinator. The world delivery sequence is:
1. Stabilize the browser boot and hierarchical World/Gameplay budget routing.
2. Implement ObserverContext, consented location, UTC/timezone and scientifically valid Polaris/solar/lunar directions.
3. Implement a real browser camera/projection and renderer; the current equirectangular CSS/SVG preview is not sufficient.
4. Integrate Cosmos and Atmosphere with day/twilight/night scattering. The Sky Phase Controller lives inside the single Lighting child and publishes dawn/morning/noon/afternoon/dusk/night state; Atmosphere renders scattering while Cosmos remains available during daytime.
5. Add optional weather, cloud/fog and near-atmosphere phenomena with offline fallback and provenance.
6. Implement ocean surface, open-water horizon, underwater optics and staged water-cycle state.
7. Implement approved terrain/biomes/coastlines and world streaming; no unapproved ground mesh.
8. Add radial Player movement, dead-zone, speed ramp and camera follow after a real Player transform and world surface exist.
9. Validate browser/mobile/offline behavior before expanding to native desktop and XR parity.

## 12. Current PR stack and merge order

- [PR #8 — product contract and mission documentation](https://github.com/mobinabinshun-beep/NUGS/pull/8): documentation-only; includes canonical NU-SPEC-007/008 and NU-PLAN-001/002.
- [PR #4 — Sprint 0 foundation](https://github.com/mobinabinshun-beep/NUGS/pull/4): base code stabilization; CI run #103 passed.
- [PR #9 — hierarchical budgets and scene hardening](https://github.com/mobinabinshun-beep/NUGS/pull/9): stacked on PR #4; CI run #148 passed. Review and merge after PR #4 baseline.

Do not merge the superseded PR #3 or PR #6. Their unique roadmap/spec material has been consolidated into this master plan and NU-SPEC-007; their duplicate pull requests are to be closed as superseded.

## 13. Reference code and implementation details

Do not duplicate snippets in multiple plans. Use the executable reference code and tests in NU-SPEC-008 for:
- hierarchical budget allocation inside the existing Resource Manager;
- World/Gameplay 50/50 parent split and child weights;
- shared Camera attribution through cameraWorld/cameraGameplay;
- ObserverContext and provenance-aware WeatherSnapshot;
- Cosmos/Atmosphere day-night visibility policy;
- radial movement and camera-follow thresholds.

Sprint 0 physics and required-engine regression code is maintained in PR #4 and its Node test suite. Extend those tests rather than introducing a second test harness.
