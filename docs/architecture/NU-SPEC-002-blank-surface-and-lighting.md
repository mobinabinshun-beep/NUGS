# NU-SPEC-002 — Blank first-contact surface and native lighting system

**Document ID:** NU-SPEC-002  
**Project ID:** NU-NUGS-001  
**Owner:** Runtime / Rendering  
**Status:** Renderer-independent JS and Rust lighting policy cores implemented; production GPU renderer backend pending  
**Date:** 2026-12-22

## Product first-contact contract
The public GitHub Pages URL is the user's first encounter with N.U. Until the product owner supplies scene content, the page must be an intentionally empty black surface: no welcome copy, panels, controls, status text, cards, sample scene, decorative atmosphere, gradients, or placeholder geometry. The runtime may initialize invisibly behind this surface. Do not invent content or visual composition; wait for explicit direction.

## Language contract
- Document language is English (en), direction left-to-right.
- The blank surface has no user-visible strings.
- Locale engine remains bundled and available for later UI work, but the first-contact boot must not restore a legacy Persian locale into the empty page.
- When UI is introduced later, every string must use locale keys; English is default and dictionaries remain local/offline.

## Lighting engine goals
N.U Lighting Engine is authored from scratch in this repository. It is renderer-independent and must not depend on third-party lighting packages. The core owns:
- Light registry and lifecycle.
- Directional, point, spot, hemisphere and area-light data models.
- Color/intensity/range/decay/cone/area parameters, color-temperature controls (1000–20000 K), and explicit relative/lumen/candela/lux metadata.
- Per-light enable/disable, partial property updates that preserve untouched fields, and explicit removal/clear lifecycle.
- Render-channel filtering in addition to layer masks.
- Layer masks and channels.
- Camera-distance and priority-based light selection.
- Bounded shadow scheduling and per-light shadow configuration.
- Ambient contribution and exposure settings.
- Point-light distance attenuation, spotlight cone falloff, directional diffuse response and hemisphere influence evaluation for CPU-side policy/debug queries.
- Renderer adapter contract; the core does not pretend to draw pixels without a backend.

A renderer adapter must implement beginLighting(frame data), applyLighting(light packet, shadow packet, context), and endLighting(). A future WebGPU/WebGL/native backend owns shader compilation, physically based BRDF evaluation, shadow maps/cascades, clustered/tiled light assignment, area-light approximation, GPU resource lifetime and device-loss recovery.

## Lighting management controls
- Runtime configuration validates maximum light count, directional-light count, shadowed-light count and shadow work budget.
- Light selection is deterministic for equal scores (stable ID tie-break).
- Zero/near-zero assigned budget yields zero selected lights rather than silently exceeding the manager allocation.
- Shadow scheduling scales with the cooperative N.U budget and remains capped by configured global limits.
- Batch registration validates capacity before mutation.
- Partial updates merge into the existing light state; they must not reset unspecified transform, intensity, shadow or channel properties.
- Channel filters let a renderer request only lights tagged for a view/pass (for example world, UI, reflection, or editor). Color-temperature conversion is a convenient RGB approximation; final physically based exposure and spectral response belong to the renderer.
- Renderer begin/apply/end lifecycle is protected so endLighting is called if applying a packet throws after begin succeeds.
- The core exposes status, events, light snapshots, and frame packets for an external manager; it never owns game simulation state.

## Quality and resource governance
- Engine Hub owns lifecycle and Resource Manager cooperative budget.
- Light selection and shadow count are bounded by configured budgets.
- The lighting system may lower shadow quality or the number of selected lights, but must never modify simulation time or gameplay state.
- Resource budget is a scheduling hint, not an OS hardware reservation.

## Native core implementation
The dependency-free Rust implementation is `native/src/lighting.rs`, exported as `nu_native_core::lighting`. It provides validated light models, five light kinds, deterministic priority/distance selection, layer filtering, and budget-bounded shadow scheduling. It is designed to compile and test without a GPU, browser, network or third-party crate. The JavaScript implementation in `src/engines/nu-lighting-engine.js` is the browser-side adapter/core counterpart. Both emit renderer-consumable light packets; neither claims to render pixels.

## Offline/native portability
- No network, CDN, cloud API, telemetry, external runtime dependency or mandatory remote assets.
- Core lighting code has no DOM/WebGL/WebGPU dependency.
- Browser and native renderers are injected adapters.
- Native backends are planned for Vulkan/Direct3D/Metal; browser backend can later use WebGPU/WebGL.
- All shader sources, lookup tables and assets must ship locally with the app.

## Acceptance checks
- Empty page renders black and contains no visible text or controls.
- First load has lang=en and dir=ltr.
- Boot initializes Resource Manager, Engine Hub, game kernel, platform contract and lighting without visible demo content.
- Lighting tests cover registration, selection, attenuation, shadow limits, adapter calls, partial updates, channels, temperature and runtime controls.
- No third-party lighting package or copied legacy source.
- CI runs syntax checks and lighting tests; browser/GPU integration tests remain separate.

## Language and repository handoff
- Canonical first-contact and team-facing entry documents are English: README.md, docs/PROJECT_INDEX.md, docs/STATUS.md and this specification.
- Persian architecture notes are supplementary historical/context material, not user-interface copy.
- Keep the page itself empty; never place documentation text in the first-contact viewport.

## Current honest boundary
The lighting core is implemented as a standalone data and scheduling system. JavaScript v1.1 adds directional and spot influence evaluation; this is a CPU-side helper and not a substitute for the renderer's physically based BRDF. No pixels are lit until a real renderer backend and scene geometry are attached. Production PBR/BRDF, shadow maps/cascades, clustered or tiled GPU assignment, volumetric/fog integration, IES profiles, area-light LTC approximation, temporal denoising and native GPU integration remain future work.
