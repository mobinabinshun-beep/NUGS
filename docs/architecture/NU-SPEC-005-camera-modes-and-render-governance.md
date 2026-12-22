# NU-SPEC-005 — Camera Modes, Visual Scene and Render Governance

**Status:** Implemented browser visual prototype; gameplay/3D acceptance pending  
**Date:** 2026-12-22  
**Controller:** `src/runtime/nu-scene-experience.js`  
**Styles:** `src/runtime/nu-scene-experience.css`

## User-visible test modes
- First person: world view, player hidden.
- Third person: world and player silhouette.
- Top view: 79-degree camera presentation.
- Focus first/third: centered focus with softened peripheral image.
- Cinematic: enlarged, enhanced contrast and saturation.
- Study: neutral/dim background, hides atmosphere and pauses scene presentation.

## Camera interaction
Moving the pointer near viewport edges steers the preview camera. The camera eases toward the target and recenters when the pointer leaves the edge zone. Study mode disables edge steering.

## Render distance and central budget
The distance control requests a view range from 15% to 100%. The displayed effective range is capped by the budget delivered by the existing Engine Hub. It does not create another calibration pass. The current CSS scene uses distance as a visual-detail proxy; real world-space LOD, frustum culling and chunk streaming are not yet implemented.

## Smooth pause/resume
Mode transitions soften and slow the presentation before applying the new mode. Returning from a hidden tab or leaving a paused state eases back into motion. Study mode intentionally remains paused. Browser requestAnimationFrame drives only pointer easing; it is not a full scene renderer.

## Scope and limitations
This is a testable visual preview, not yet the final 3D game camera or player controller. The character is a CSS silhouette. The 79-degree view is a CSS transform. Focus is a CSS vignette/blur effect rather than depth-buffer DOF. Atmosphere visibility is controlled by study mode. Simulation pause, production renderer integration, per-object particles/weather, real FPS governor and network-selected asset variants remain follow-up tasks.

## Test checklist
1. Open the GitHub Pages site and verify the first-person scene appears.
2. Switch through all seven modes.
3. Move pointer toward each screen edge and verify smooth camera pan/recenter.
4. Adjust render distance and observe the effective range remain budget-capped.
5. Enter Study and verify the world/atmosphere become visually neutral and motion stops.
6. Switch browser tab away/back and verify smooth pause/resume.
7. Test desktop/mobile and reduced-motion preference.
8. Check browser console for runtime errors.

## Architecture constraints
All modes stay inside the existing Scene Experience engine, registered once in the existing Engine Hub. No parallel camera, renderer, calibration or atmosphere manager is introduced. No legacy repository files or history are copied.
