# N.U Celestial Engine — XYZ & First-Person Camera Specification

**Document ID:** NU-SPEC-003  
**Subsystem:** Celestial presentation / camera projection  
**Version:** 1.0 (preview contract)  
**Status:** Visual preview committed; runtime adapter not implemented  
**Last updated:** 2026-12-22  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**First-contact page:** https://mobinabinshun-beep.github.io/NUGS/  
**Preview asset:** `src/celestial/celestial-layer-preview.svg`  
**Atmosphere owner:** `src/atmosphere/atmosphere-engine.js`

## 1. Product and first-contact boundary

The GitHub Pages URL is the user's first encounter with N.U. The approved first-contact experience in `docs/PROJECT_INDEX.md` remains a pure black, empty viewport while the runtime initializes invisibly. This celestial SVG is a separately addressable visual-preview asset and is **not loaded into `index.html`**. Do not silently add atmosphere, stars, celestial bodies, controls, copy, or other visible content to the first-contact page. A later scene activation requires an explicit product decision and a separate integration task.

## 2. Ownership and compositing contract

- `NUAtmosphereEngine` owns sky color, cloud geometry, haze, scattering, atmospheric depth and atmospheric horizon treatment.
- `N.U Celestial Engine` owns only stars, Polaris marker, sun, moon, illustrative planet, nebula and galaxy artwork.
- Celestial SVG has a transparent background. It must not paint a sky rectangle, clouds, haze, or horizon.
- Composite order for a future scene: atmosphere first, celestial overlay second, with an atmospheric cloud-occlusion pass applied when available.
- The current light-channel metadata is descriptive only. No celestial light is injected into the atmosphere.
- Current SVG is a visual composition preview, not a live astronomical sky and not a production camera renderer.

## 3. World coordinate contract

Right-handed XYZ coordinates, metres:

| Axis | Positive direction | Negative direction |
|---|---|---|
| X | East | West |
| Y | Above sea level | Below sea level / underwater |
| Z | South | North |

- North is `-Z`; default camera yaw is 0° and looks north.
- Sea/ocean surface is `Y=0m`.
- Values below the sea surface use negative Y; values above it use positive Y.
- User reference origin: `X=0.5609m, Z=2.0m`.
- The current reference stores `Y=0m` only as a sea-level placeholder. It is not a confirmed eye height. The runtime camera must use a separate eye-height/vertical offset once specified.
- User position coordinates must not be reused as celestial-object coordinates.
- SVG pixel positions (including the preview horizon at y=850) are screen-space only and never represent metres or sea-level altitude.

## 4. First-person camera and north alignment

- Render viewpoint: first person, located at the user reference origin plus the configured eye-height offset.
- Initial orientation: yaw=0°, pitch=0°, roll=0°.
- Initial forward vector: north / `-Z`.
- Horizontal center of the 1920px preview (`x=960`) is the north bearing at the default orientation.
- Polaris is the semantic north-celestial reference. Its azimuth is approximately north, but its apparent elevation is latitude-dependent. The SVG y=230 coordinate is a composition anchor only and must be replaced by a latitude-derived projection in runtime.
- Polaris is not a universal fixed screen-space reticle; actual astronomical position requires observer latitude and date/time conventions.

## 5. Projection and panorama

- Preview projection: equirectangular, 360° horizontal and 180° vertical.
- At default yaw, north is centered at x=960. A production adapter must map world/celestial directions to camera-space and then to equirectangular screen coordinates.
- The SVG preview does not implement camera rotation, world-to-screen transforms, spherical geometry, or real-time ephemeris.
- The preview's star pattern is horizontally tileable. A visual seam check is still required in browsers and at the 0°/360° wrap.
- This is not a claim of infinite physical space or a WebGL sky sphere.

## 6. Atmospheric integration stages

1. Keep the current atmosphere renderer unchanged and authoritative for all atmospheric pixels.
2. Load the celestial SVG only inside a future scene container, not the blank first-contact page.
3. Implement `NUCelestialCameraAdapter`: user world origin + eye height, yaw/pitch/roll, world direction conversion, equirectangular projection.
4. Implement observer location/time input for Polaris and solar/lunar/planet ephemerides if scientific placement is required.
5. Export an atmospheric cloud-occlusion/depth mask and composite celestial objects behind cloud layers where appropriate.
6. Implement a separate `NUAtmosphereLightingAdapter`; keep all current light channels disabled until measured and tested.
7. Add browser, mobile, 360° seam, orientation, resize, reduced-motion and performance tests.

## 7. Current implementation truth

Implemented in V4 preview:
- transparent SVG overlay with XML metadata;
- XYZ/right-handed axis convention and sea-level semantics;
- north-facing first-person default metadata;
- centered Polaris preview anchor with latitude-derived elevation declaration;
- tiled star pattern, nebula, galaxy, sun, moon and one illustrative planet;
- disabled semantic lighting channels.

Not implemented:
- runtime scene mounting or automatic inclusion in `index.html`;
- `NUCelestialCameraAdapter` and true world-to-screen projection;
- latitude/longitude and date/time input;
- live ephemerides;
- atmospheric cloud occlusion;
- celestial-to-atmosphere lighting response;
- validated browser/mobile visual regression and FPS profile.

## 8. Acceptance checklist

- [ ] First-contact page remains blank until separately approved.
- [ ] SVG parses as valid XML and renders with transparent background.
- [ ] No sky color, clouds, haze or horizon are drawn by celestial layer.
- [ ] North is centered at default yaw=0° and forward=-Z.
- [ ] Polaris elevation comes from observer latitude, not fixed y=230.
- [ ] Y=0m remains sea level; negative Y remains underwater.
- [ ] Camera position uses X=0.5609m, Z=2.0m and a separately specified eye-height offset.
- [ ] 0°/360° star seam is visually continuous.
- [ ] Camera rotation and world-to-screen projection pass tests.
- [ ] Cloud occlusion and light channels are integrated only through explicit adapters.
- [ ] Desktop and mobile performance are measured.

## 9. Handoff

Before continuing, read:
1. `docs/PROJECT_INDEX.md`
2. `docs/STATUS.md`
3. `docs/ATMOSPHERE-360-FOUNDATION.md`
4. This specification, `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md`

Never infer that a preview asset is runtime-integrated merely because it exists in the repository. Record every runtime wiring change and its tests separately.
