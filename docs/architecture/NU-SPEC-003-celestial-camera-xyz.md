# N.U Celestial Engine — XYZ & First-Person Camera Specification

**Document ID:** NU-SPEC-003  
**Subsystem:** Celestial presentation / camera projection  
**Version:** 1.2 (V6 transparent visual-preview contract)  
**Status:** V6 preview asset committed; runtime camera adapter not implemented  
**Last updated:** 2026-12-22  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**First-contact page:** https://mobinabinshun-beep.github.io/NUGS/  
**Preview asset:** `src/celestial/celestial-layer-preview.svg`  
**Atmosphere owner:** `src/atmosphere/atmosphere-engine.js`

## 1. Product identity and first-contact boundary

The GitHub Pages URL is the user's first encounter with N.U. The currently approved first-contact experience in `docs/PROJECT_INDEX.md` remains a pure black, empty viewport while the runtime initializes invisibly. The celestial SVG is a separately addressable visual-preview asset and is **not loaded into `index.html`**. Do not silently add atmosphere, stars, celestial bodies, controls, copy or other visible content to the first-contact page. A later scene activation requires explicit product approval and a separate integration task.

## 2. Ownership and compositing contract

- `NUAtmosphereEngine` owns sky color, clouds, haze, scattering, atmospheric depth and horizon treatment.
- `N.U Celestial Engine` owns only stars, Polaris reference artwork, sun, moon, illustrative planet and celestial artwork.
- The celestial SVG has a transparent background. It must not paint a sky rectangle, clouds, haze, scattering or horizon.
- Future scene order: atmosphere first, celestial overlay second. A cloud-occlusion/depth pass is required before claiming physically correct cloud overlap.
- Current light-channel metadata is descriptive only. No celestial light is injected into the atmosphere.
- V6 is a visual composition preview, not a live astronomical sky or production camera renderer.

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
- Observer horizontal reference: `X=0.5609m, Z=2.0m`.
- Current `Y=0m` is a sea-level placeholder, **not a confirmed eye height**. The camera must use a separately configured eye-height offset once specified.
- Observer coordinates must never be reused as celestial-object coordinates.
- SVG pixels and preview anchors are screen-space only; they are not metres and do not encode sea-level altitude.
- V6 contains no fabricated physical XYZ positions for illustrative celestial artwork. Object positions are art-direction anchors only.

## 4. First-person camera and north alignment

- Viewpoint: first person, located at observer reference plus a separately configured eye-height offset.
- Initial orientation: yaw=0°, pitch=0°, roll=0°.
- Initial forward direction: north / `-Z`.
- Horizontal center of the 1920px preview (`x=960`) is the north bearing at default orientation.
- Polaris is the semantic north-celestial reference. Its azimuth is approximately north; its apparent elevation is latitude-dependent.
- V6's Polaris anchor at `(960,230)` is **preview-only**. Runtime must calculate apparent elevation from observer latitude and project it through the camera.
- Polaris is not a universal fixed screen-space reticle. Scientific placement also needs observer location and date/time conventions.
- The initial preview does not assert that the Polaris anchor is the exact astronomical altitude for any particular observer.

## 5. Projection and panorama

- Preview projection: equirectangular, 360° horizontal and 180° vertical.
- At default yaw, north is centered at x=960. A production adapter must map celestial directions to camera-space and then to equirectangular screen coordinates.
- The V6 star field uses a horizontally repeating SVG pattern with paired boundary stars at x=0 and x=1920; the Milky Way band is repeated at +/-1920px so the horizontal wrap has matching artwork.
- The SVG itself does not implement camera rotation, world-to-screen transforms, spherical geometry or live ephemerides.
- Seamlessness is a design intention, not a verified test result until rendered at the 0°/360° wrap in target browsers.
- This is not a WebGL sky sphere or infinite physical space.

## 6. V6 visual-preview contents

- Transparent full-viewport SVG overlay; no opaque background.
- Layered sparse star field with brighter star accents.
- Soft Milky Way band repeated at one panorama width in both directions, plus restrained blue/violet nebula/galaxy artwork.
- Polaris north-reference marker centered horizontally in the default north-facing preview.
- Sun, moon and illustrative planet for art-direction quality review.
- Unique `nu-ce-` SVG IDs reduce collision risk when the asset is embedded beside the atmosphere SVG.
- Semantic light channels remain disabled.
- SVG filter support and actual visual quality still require browser/device review.

## 7. Atmospheric integration stages

1. Keep the current atmosphere renderer authoritative for all atmospheric pixels.
2. Keep the preview asset separately addressable; do not load it into the blank first-contact page.
3. Implement `NUCelestialCameraAdapter`: observer world origin + eye height, yaw/pitch/roll, direction conversion and equirectangular projection.
4. Add observer latitude/longitude and date/time if scientific Polaris and solar/lunar/planet positions are required.
5. Export an atmospheric cloud-occlusion/depth mask and composite celestial objects behind cloud layers where appropriate.
6. Implement a separate `NUAtmosphereLightingAdapter`; keep all current light channels disabled until measured and tested.
7. Add browser, mobile, 360° seam, orientation, resize, reduced-motion and performance tests.

## 8. Implementation truth

**Implemented in V6 preview:** transparent SVG, XML metadata, XYZ and sea-level contract, north-facing first-person defaults, Polaris preview anchor with latitude-dependent runtime declaration, horizontally tileable star pattern, subtle Milky Way/nebula artwork, sun/moon/planet art-direction anchors, disabled lighting channels and namespaced SVG IDs.

**Not implemented:** runtime scene mounting, camera adapter, true world-to-screen projection, live ephemerides, observer geolocation/time input, cloud occlusion, lighting response, verified browser/mobile visual regression, seam validation and FPS profile.

## 9. Acceptance checklist

- [ ] First-contact page remains blank until separately approved.
- [ ] SVG parses as valid XML and renders with transparent background.
- [ ] No sky color, clouds, haze, scattering or horizon are drawn by celestial layer.
- [ ] North is centered at default yaw=0° and forward=-Z.
- [ ] Polaris elevation comes from observer latitude, not fixed y=230.
- [ ] Y=0m remains sea level; negative Y remains underwater.
- [ ] Camera position uses X=0.5609m, Z=2.0m and a separately specified eye-height offset.
- [ ] 0°/360° star seam is visually continuous in target browsers.
- [ ] Camera rotation and world-to-screen projection pass tests.
- [ ] Cloud occlusion and light channels are integrated only through explicit adapters.
- [ ] Desktop and mobile performance are measured.

## 10. Team handoff order

Before continuing, read:
1. `docs/PROJECT_INDEX.md`
2. `docs/STATUS.md`
3. `docs/ATMOSPHERE-360-FOUNDATION.md`
4. This specification.

Never infer that a preview asset is runtime-integrated merely because it exists in the repository. Record every runtime wiring change and its tests separately.
