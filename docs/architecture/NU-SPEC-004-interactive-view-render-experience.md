# NU-SPEC-004 — Interactive View and Render Experience
**Status:** Browser-testable visual prototype; device and deployment acceptance pending
**Updated:** 2026-12-22
**Canonical controller:** `src/runtime/nu-scene-experience.js`
**Canonical styles:** `src/runtime/nu-scene-experience.css`

## Implemented presentation modes
- First person: environment view without visible player.
- Third person: environment plus player silhouette.
- Top view: presentation camera tilted 79 degrees.
- Focus first/third: centered focus and softened peripheral edges.
- Cinematic: enlarged, higher-contrast/saturation presentation.
- Study: neutralized, dimmed and visually static presentation.

Mode changes use soften → brief pause → ease-in resume. Browser tab hiding pauses the presentation; returning resumes smoothly. Pointer movement near viewport edges pans the preview. The distance slider controls far-detail presentation scale, capped by the central cooperative budget.

## Central governance
The existing Scene Experience is registered once in the existing Engine Hub and receives its cooperative budget. No parallel camera manager, calibration loop, atmosphere engine or render controller is created. Atmosphere remains the sole owner of sky/cloud/haze.

## Prototype boundaries
- Terrain and player are CSS illustrations, not the actual 3D world/avatar.
- 79-degree top view is a CSS transform, not a production perspective camera.
- Focus is CSS vignette/softening, not depth-buffer depth of field.
- Render distance is a visual proxy, not spatial chunk streaming/LOD/culling.
- Study mode stops visible motion in this presentation layer; it does not yet pause all game-kernel simulation or guarantee GPU render-loop suspension.
- Pointer-edge motion pans the preview, not the canonical XYZ game camera.
- Network tier is displayed; per-engine asset fallback remains future work.
- Production VR/stereo/anaglyph compositors remain renderer-dependent.

## Test
Open the public Pages URL. Try first/third/top, both focus modes, cinematic and study; move pointer to each viewport edge; adjust render distance; switch browser tabs and return. Check console, desktop/mobile and reduced-motion behavior.

## Next
Connect to the canonical game camera/player transform; implement real 3D frustum culling, chunk streaming, LOD, depth-of-field, fixed-step simulation pause, frame-time governor and network-aware asset fallback.
