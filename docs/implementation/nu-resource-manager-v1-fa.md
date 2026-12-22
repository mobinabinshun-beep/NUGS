# N.U Resource Manager — Implementation Notes

**Status:** Hierarchical Resource Manager v1.1.0 implemented; browser/device acceptance pending.  
**Canonical architecture:** docs/architecture/NU-ADR-003-engine-domain-and-budget-architecture.md and docs/architecture/NU-SPEC-007-camera-visibility-zones-and-temporary-render-policy.md.

## Runtime files

- src/runtime/nu-resource-manager.js: central capability calibration, profile cache, hierarchical allocation and runtime signals.
- src/runtime/nu-engine-hub.js: single engine lifecycle and budget router.
- index.html: launcher boot; normal entry forces fresh calibration.
- tests/resource-manager.test.html: browser assertions for the hierarchy and camera visibility policy.

## Calibration behavior

- Normal page entry calls calibrate with force enabled, deliberately bypassing cached-profile reuse.
- The browser-visible capability estimate includes logical CPU concurrency, approximate memory, WebGL limits and reduced-motion preference.
- The stable N.U rendering budget is 50% of the evaluated capability score.
- This per-entry calibration burden is temporary until the background/world renderer and user-controlled calibration settings are complete.
- The profile cache remains available for controlled non-entry reuse and future final behavior.

## Hierarchical rendering economy

The stable rendering budget is divided:
1. Macro Rendering: 50%; Micro Rendering: 50%.
2. Inside each tier, World: 50%; Gameplay: 50%.
3. Each leaf therefore owns 25% of the stable rendering budget.
4. Child engines split only their own parent leaf by normalized registration weights.

Parent IDs:
- macro-world
- macro-gameplay
- micro-world
- micro-gameplay

The Camera Engine is a shared helper. Its virtual workload entries are charged to the four leaf domains; it has no independent pool. Language is a shared service outside the rendering budget.

## Browser API limits

The 50% figure is a normalized N.U cooperative budget, not physical CPU/GPU/RAM reservation. Browser APIs do not expose exact GPU throughput. The current probe is not a stress benchmark. Engines must cooperate by honoring their budgets and reporting usage.

Network changes publish quality signals but do not change the base 50/50 hierarchy or trigger hardware recalibration.

## Camera policy scaffold

The Scene Experience exposes mode-specific frusta, first-person 45-degree horizontal FOV, a 15-degree pre-render guard band, and a target-classification API with these states:
- visible
- prewarm
- math-only

The Scene Experience emits render-pressure signals to the game kernel. Physics eases the motion scale for bodies explicitly marked motionControlled, without changing fixed simulation dt. No real renderer backlog source or player movement body is connected yet. Object-level culling, chunk streaming, GPU occlusion, terrain/building collision and true 3D rendering remain future implementation.

## Tests

Open tests/resource-manager.test.html in a browser. It checks:
- Stable 50% budget precision.
- 50/50 Macro/Micro split.
- 50/50 World/Gameplay split inside each tier.
- Child engine registration and budget callbacks.
- Cache read path for controlled non-entry use.
- Camera view-frame, guard-band, math-only and camera-pool attribution.

Do not mark browser/device acceptance as complete until the test page and real target browsers have been exercised.
