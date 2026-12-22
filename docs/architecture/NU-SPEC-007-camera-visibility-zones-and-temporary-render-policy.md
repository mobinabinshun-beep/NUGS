# NU-SPEC-007 — Camera Visibility Zones and Temporary Render Policy

**Document ID:** NU-SPEC-007  
**Status:** Architecture accepted; runtime scaffold only  
**Date:** 2026-12-22

## Purpose

Define how the shared Camera Engine limits visual work to the view, prepares nearby off-screen content, and avoids spending render work on content that cannot currently be seen. This policy is temporary and constrained by the incomplete world/background renderer.

## View zones

Every camera mode publishes a horizontal and vertical frustum plus a bounded angular guard band.

- **View frame:** content inside the camera frustum is visible and eligible for rendering.
- **Pre-render guard band:** a limited band immediately outside the view frame. Content here may be prepared at reduced priority/quality so it is ready before entering the frame.
- **Outside zone:** content outside both areas is math-only. Keep only the minimal world/gameplay state required by simulation, scheduling, collision and event rules. Do not submit visual draw work.
- **Occlusion:** solid geometry can suppress visual rendering even when an object is inside the angular view. Occlusion must not remove required simulation state.

Initial targets:
| Mode | Horizontal FOV | Vertical FOV | Notes |
|---|---:|---:|---|
| First person | 45° | 45° | Narrow user view; 15° guard band |
| Third person | 75° | 60° | Character and nearby ground receive more frame share |
| Overhead | 110° | 80° | Ground/map is prioritized; sky-only layers may be suppressed by world visibility |
| Cinematic | 90° | 65° | Composition-oriented view |
| Focus variants | Match their base first/third-person mode | Match base | Focus changes presentation, not world truth |
| Study | 0° visual frustum | 0° | Visual rendering paused; required simulation policy remains separately governed |

The first-person 45-degree target is a product default, not a measured physical camera lens. The 15-degree guard band is an initial configurable policy and must be tuned with real renderer measurements.

## Camera movement and view composition

- First person follows the current look direction and narrow frustum. Camera motion and target movement must be smoothed within input-latency limits.
- Third person is user-orientable. The camera policy publishes avatar-and-near-ground priority, horizonY=0.34 and reduced sky share; the renderer is expected to honor that composition.
- Overhead mode publishes ground/world-map as its highest composition priority and suppresses sky presentation.
- Overhead view prioritizes ground/world map information. Objects outside the visible ground region remain math-only unless they enter its pre-render zone.
- Camera collision must prevent entering solid terrain/buildings. The terrain/building collision system is not yet specified; this remains a blocking dependency for real world geometry.
- The same authoritative scene state serves every camera mode; camera changes presentation and visibility, not world simulation truth.

## Render backlog governor

When measured preparation/render backlog rises, the Gameplay movement adapter may apply a gradual motion scale below 1.0. The slowdown must be bounded, smooth and reversible, designed to feel like deliberate focus rather than a hitch. When backlog falls, restore speed gradually. Never change fixed simulation time, skip authoritative state transitions or silently freeze user input.

The Scene Experience emits a bounded render-pressure signal; the launcher forwards its motion scale to the game kernel. Physics applies it only to bodies marked motionControlled and eases toward the target without changing fixed simulation dt. The actual renderer queue/frame-pacing pressure source and player-body movement integration are still pending, so automatic slowdown is not yet active.

## Temporary entry calibration

Until the background renderer and world are complete, the launcher performs a fresh capability estimate on every entry/reload and allocates the stable N.U rendering budget. This deliberately places the calibration workload on each refresh. It is a temporary engineering policy. Once the renderer/world is complete and user control is available, normal entry should use a valid cached profile and recalibrate only on explicit request or meaningful invalidation.

## Implementation boundary and acceptance

Current scaffold:
- Camera policy reports mode-specific FOV, guard-band and composition metadata.
- `classifyRenderTarget({yawDeg,pitchDeg,occluded})` returns `visible`, `prewarm` or `math-only`.
- `setRenderPressure(value)` and `getMotionScale()` expose a bounded movement-governor contract.

Not yet implemented:
- World-space target registry and per-object culling.
- GPU occlusion, chunk streaming, LOD and real prewarm queues.
- Measured render backlog source and player-body movement configuration for motion scale.
- Terrain/building collision and camera obstruction.
- Measured render backlog source.
- Production 3D projection.

Acceptance requires tests for all camera modes, FOV boundaries, guard-band transitions, occlusion, fast movement, queue pressure and gradual recovery, plus desktop/mobile FPS and input-latency checks.


## 6. Operational visibility contract

The Camera Engine is the visibility authority shared by World and Gameplay. Each renderable target supplies its camera-relative yaw/pitch (or a future world-space bound converted to those angles) and occlusion state. Classification is:

- `visible`: inside the active mode's view frame; eligible for visual rendering.
- `prewarm`: outside the frame but inside the bounded guard band; eligible only for limited, lower-priority preparation.
- `math-only`: outside both zones, occluded, or in Study mode; no visual draw submission. Keep only the minimal simulation, event, collision and scheduling calculations needed for correctness.

First-person default: 45° horizontal and 45° vertical FOV, with a bounded 15° pre-render guard band. The guard band is deliberately outside the visible frame; it must not be confused with visible FOV. Third-person gives more composition priority to the avatar and nearby ground and remains user-orientable. Overhead suppresses sky presentation when the ground is the viewed surface. The same world state remains authoritative in all modes.

The pre-render band must be finite and configurable. If the user turns or moves quickly, the renderer may prioritize the predicted leading edge, reduce detail/LOD, and gradually limit motion only when measured backlog requires it. Any motion governor must be reversible and must not alter fixed simulation time. A hard camera-inside-solid-geometry rule requires the future Terrain/Building collision service; it is not claimed as implemented by the current CSS preview.

### Current implementation boundary

The current Scene Experience exposes FOV, guard-band classification, per-mode composition and a render-pressure movement-scale contract. This is an operational policy API, not yet object-level renderer culling: there is no complete 3D render-target registry, chunk streamer, occlusion system, terrain/building collision, or measured GPU queue. Consequently the math-only/no-draw rule becomes enforceable only when the future renderer submits objects through this API.
