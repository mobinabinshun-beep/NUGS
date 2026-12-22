# NU-SPEC-004 — Interactive View and Render Experience

**Status:** Browser prototype added; visual/device acceptance pending  
**Date:** 2026-12-22  
**Canonical runtime:** `src/runtime/nu-scene-experience.js`

## Implemented prototype modes
- First person: observer view; no avatar.
- Third person: observer view with a visible player silhouette.
- Focus first/third: corresponding view plus restrained edge vignette/softening.
- Cinematic: enlarged, contrast/saturation presentation.
- Study: neutralized, dimmed world with animated sky/celestial presentation suppressed visually.
- View changes use a short soften/pause/resume transition.

## Render distance
A user-adjustable preview control scales visible far terrain detail. The controller also derives a conservative upper scale from its central cooperative budget. This is a visual prototype, not yet a real spatial chunk/LOD renderer. A production world renderer must implement camera-frustum culling, chunk streaming, LOD, occlusion and distance-based asset residency.

## Atmosphere and ownership
The existing Atmosphere Foundation remains the sole owner of sky, clouds and haze. The scene controller does not create duplicate weather/sky systems. It reveals the existing atmosphere and layers a small terrain/player preview above it.

## Important boundaries
- Current third-person avatar and terrain are illustrative CSS shapes, not the actual game character/world.
- Focus blur is a presentation effect; no per-object depth-of-field pipeline exists yet.
- Study mode suppresses visual motion; the game simulation pause policy must be wired to the game kernel before claiming full simulation pause.
- Transition is a CSS presentation ramp, not a measured frame-time governor.
- WebXR/stereo/anaglyph modules remain adapters/contracts; production stereo rendering requires an attached 3D renderer.
- Browser acceptance on desktop/mobile and GitHub Pages deployment remains pending.

## Test procedure
1. Open the public NUGS Pages URL and confirm atmosphere + terrain preview appear.
2. Select all six view modes and check avatar/focus/study behavior.
3. Move render-distance slider from 15% to 100%.
4. Change browser tab visibility and return; observe pause/resume.
5. Test on a small-screen device and with reduced-motion enabled.
6. Confirm no console errors and compare network-limited behavior.

## Future implementation
Connect view/camera state to `NUGameKernel.camera`; replace illustrative CSS terrain with the canonical XYZ world renderer; implement chunk/LOD scheduling; connect study mode to fixed-step simulation pause; implement real depth-of-field and XR compositor paths.
