# NU-TEST-002 — Cosmos WebGL Preview

**Status:** Implemented on feature branch; awaiting GitHub Actions and real-browser acceptance.  
**Feature branch:** `feat/cosmos-webgl-preview`  
**Entry point:** `cosmos.html`  
**Runtime:** `src/cosmos/nu-cosmos-preview.js`

## Scope

A standalone, dependency-free WebGL 1 star-field preview that can be tested without changing the existing N.U first-contact launcher. It renders seeded 3D point geometry through a perspective projection and camera view matrix.

## User controls

- Drag or touch-drag: rotate view.
- Mouse wheel: zoom.
- W / S: move closer / farther.
- A / D and arrow keys: rotate.
- Arrow up/down: pitch.
- R or Reset view: restore initial view.
- Star density: cycle 1,800 / 4,000 / 10,000 points.
- Fullscreen: toggle browser fullscreen.
- Back to N.U: return to the existing launcher.

## Explicit limitations

- Star positions are deterministic procedural points, not a catalog of measured astronomical objects.
- This is a real GPU-backed 3D point-cloud preview, not a scientific Milky Way model, full renderer, physically based lighting system, or production astronomy engine.
- No atmosphere, clouds, horizon, or light-pollution glow is rendered. The sparse star glow is a point-sprite presentation effect.
- WebGL availability and performance vary by browser/device. A clear fallback message is shown when WebGL is unavailable.

## Automated checks

Run:

```sh
node --check src/cosmos/nu-cosmos-preview.js
node tests/nu-cosmos-preview.test.js
```

The test covers deterministic generation, finite star geometry, perspective matrix shape, and camera view translation.

## Manual acceptance

1. Open the GitHub Pages path `/NUGS/cosmos.html`.
2. Confirm GPU ACTIVE appears in the telemetry.
3. Drag horizontally and vertically; verify yaw and pitch change smoothly.
4. Use the wheel and W/S to change camera distance.
5. Cycle density and confirm no console errors.
6. Resize the viewport and rotate a mobile device; confirm the canvas fills the viewport.
7. Test a browser with WebGL disabled and confirm the fallback message appears.
8. Test offline after the page and script have been cached by the browser; this static page has no external runtime dependencies.

## Evidence policy

Do not mark browser/mobile/offline acceptance complete from Node CI alone. Record browser name/version, device/GPU, date, and observed result in the PR before calling this user-tested.
