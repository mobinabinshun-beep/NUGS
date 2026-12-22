# Unified Calibration and Rendering Budget Model

**Status:** Superseded by NU-ADR-003 and NU-SPEC-007. This file is retained as a historical requirement record; the English canonical documents are authoritative.

## Current accepted policy

- One Calibration Engine owns capability estimation, calibration, allocation, monitoring and fixing.
- Until the background renderer and world are complete, each normal page entry/reload performs a fresh capability estimate and bypasses the cached profile. This is temporary. The intended final behavior is cached-profile reuse with explicit or invalidation-triggered recalibration after user-facing controls are ready.
- The stable N.U rendering budget is 50% of browser-estimated device capability. This is a cooperative internal budget, not a physical CPU/GPU reservation.
- Macro Rendering receives 50% and Micro Rendering receives 50%.
- Within each tier, World receives 50% and Gameplay receives 50%. Each of the four leaf domains therefore receives 25% of the stable rendering budget before child engines divide their parent allocation.
- The Camera Engine is a shared helper. Its work is attributed to World and Gameplay across macro/micro tiers; it has no independent budget.
- Language is a shared service. English is the default. Persian is enabled only after an explicit user request; other languages are opt-in.
- Network changes may lower network-dependent quality but do not trigger hardware recalibration or change the base budget ratios.
- Anything outside the camera view and pre-render guard band remains math-only; visible content is rendered, and a bounded guard band may be prepared ahead of camera movement.
- If measured render backlog exceeds the safe threshold, gameplay movement may be slowed gradually and restored gradually. Fixed simulation time must not change.

## Implementation boundary

The Resource Manager and hierarchical allocation API are implemented in the browser prototype. Camera visibility classification and a bounded motion-scale contract are scaffolding only. A true 3D renderer, world-space culling, pre-render queues, measured GPU backlog, movement integration, terrain/building collision, and browser/device acceptance are not complete.

See the canonical architecture and status documents:
- docs/architecture/NU-ADR-003-engine-domain-and-budget-architecture.md
- docs/architecture/NU-SPEC-007-camera-visibility-zones-and-temporary-render-policy.md
- docs/STATUS.md
