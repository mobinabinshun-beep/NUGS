# NUGS — Project Engine Index

**Document ID:** NUGS-DOC-INDEX-001  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**First-contact page:** https://mobinabinshun-beep.github.io/NUGS/  
**Purpose:** Single handoff map for the N.U landing experience and engine boundaries.

## Entry experience

The GitHub Pages URL above is the first-contact experience. The intended initial view is a first-person camera facing true north. The camera's world origin is the observer reference documented in the celestial contract. A preview asset is not considered live runtime integration.

## Canonical implementation files

| Area | Canonical file | Responsibility |
|---|---|---|
| Runtime resource manager | `src/runtime/nu-resource-manager.js` | Resource budget and environment profile |
| Engine hub | `src/runtime/nu-engine-hub.js` | Engine lifecycle |
| Atmosphere renderer | `src/atmosphere/atmosphere-engine.js` | Base sky, scattering, clouds, haze and atmospheric depth |
| Atmosphere styles | `src/atmosphere/atmosphere.css` | Full viewport presentation and atmosphere motion |
| Celestial visual preview | `src/celestial/celestial-layer-preview.svg` | Transparent celestial art preview; not live ephemeris |
| Landing entry | `index.html` | First-contact boot sequence |

## Canonical specifications

1. [Atmosphere 360° Foundation](./ATMOSPHERE-360-FOUNDATION.md) — atmospheric ownership, seamless horizontal panorama, cloud/haze behavior and acceptance tests.
2. [Celestial Engine V7.1](./CELESTIAL-ENGINE-V7.1.md) — XYZ world frame, observer reference, sea datum, first-person north-facing camera, Polaris, projection and compositing contract.

## Non-negotiable shared world contract

- XYZ right-handed; unit: meter.
- +X east, +Y up, +Z south; north is -Z.
- Observer X=0.5609m, Z=2.0m.
- Sea/ocean datum is Y=0m; Y<0 underwater; Y>0 above water.
- Eye/camera height is not yet supplied and must remain pending.
- First-contact camera: first-person, true north, yaw/pitch/roll 0°.
- North reference is centered at x=960 in the 1920px preview.
- Polaris altitude depends on observer latitude; preview y=230 is not a runtime astronomical coordinate.

## Layer ownership

Atmosphere is the sole owner of sky color, clouds, haze, scattering and horizon. Celestial is a transparent overlay and owns only celestial artwork. Cloud occlusion and light transfer require separately implemented adapters. Do not duplicate atmospheric effects in the celestial SVG.

## Implementation status

| Capability | Status |
|---|---|
| Atmosphere foundation | Existing engine; browser/device acceptance tests remain required |
| Celestial SVG preview | Added/refined as V7.1 visual preview |
| Coordinate/camera contract | Documented |
| Runtime camera projection adapter | Pending |
| Real ephemeris / geographic observer input | Pending |
| Cloud occlusion | Pending |
| Atmosphere lighting adapter | Pending and disabled |
| Live celestial runtime registration | Pending |
| First-contact browser verification | Pending |

## Team change protocol

When changing shared axes, sea datum, camera angle convention, horizon mapping, projection, or layer ownership, update both engine specifications and the relevant SVG metadata in the same change. Keep preview-only art separate from scientific/runtime coordinates. Before calling a feature production-ready, run XML validation, browser rendering, horizontal seam checks, mobile/desktop viewport checks, and resource/performance tests.


## Interactive view experience (2026-12-22)

- Canonical controller: `src/runtime/nu-scene-experience.js`; styles: `src/runtime/nu-scene-experience.css`.
- Canonical specification: `docs/architecture/NU-SPEC-004-interactive-view-render-experience.md`.
- Modes: first-person, third-person, focus first/third, cinematic and study.
- Existing atmosphere remains the sole sky/cloud/haze owner and is now visible beneath the scene preview.
- Scene Experience is registered with the existing Engine Hub; no parallel controller/hub is introduced.
- Terrain/player are illustrative presentation placeholders; true 3D camera, chunk/LOD and depth-of-field integration remain future work.


## Interactive camera/render prototype update (2026-12-22)
- Expanded the existing `src/runtime/nu-scene-experience.js` in place with a 79-degree top-view mode and pointer-edge preview panning.
- Refined `src/runtime/nu-scene-experience.css` for top-view projection and smooth camera-preview movement.
- Updated `docs/architecture/NU-SPEC-004-interactive-view-render-experience.md` as the canonical behavior/limitation/test guide.
- Existing first/third person, focus, cinematic, study, distance slider and Engine Hub registration remain the single implementation. No parallel camera/render manager was created.
- The current view is still a CSS scene preview: no true 3D avatar/camera, spatial chunk LOD, depth-buffer focus, full simulation pause or native VR compositor yet.
- Browser and GitHub Pages visual tests have not been executed in this work batch.


## Interactive scene experience
- Controller: `src/runtime/nu-scene-experience.js`
- Styles: `src/runtime/nu-scene-experience.css`
- Specification: `docs/architecture/NU-SPEC-006-interactive-camera-render-test-pass.md`
- Owner: existing `NUEngineHub` and `NUResourceManager`; no parallel managers.


## Hierarchical engine economy — current canonical handoff

The main project handoff is PROJECT_INDEX.md. Engine ownership and the new resource policy are governed by NU-ADR-003 and NU-SPEC-007.

- Calibration runs fresh on each normal page entry/reload while the world/background renderer is incomplete. This is temporary.
- Stable rendering budget: 50% of estimated device capability.
- Macro Rendering and Micro Rendering: 50% each of that stable budget.
- World and Gameplay: 50% each inside each rendering tier.
- Camera is shared and charged to both domains through virtual budget entries; it has no independent pool.
- Language is shared, with English forced as the default. Persian requires an explicit request.
- Camera policy: first-person 45-degree FOV, 15-degree pre-render guard band, and visible/prewarm/math-only classifications.
- The motion-scale hook is connected to game-kernel physics, but actual render-backlog measurement and player-body activation remain pending.

See ENGINE-REGISTRY.md for the engine ownership table. The current view remains a panoramic/CSS prototype, not a production 3D renderer.
