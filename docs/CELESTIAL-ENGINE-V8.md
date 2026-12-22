# N.U Celestial Engine V8.0 — Integration & Preview Specification

**Document ID:** NUGS-DOC-CE-008  
**Engine ID:** NU-CE-001  
**Status:** Visual quality preview / runtime integration pending  
**Canonical preview:** `src/celestial/celestial-layer-preview.svg`  
**Canonical XYZ/camera contract:** `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md`  
**Atmosphere dependency:** `src/atmosphere/atmosphere-engine.js` + `src/atmosphere/atmosphere.css`  
**First-contact experience:** https://mobinabinshun-beep.github.io/NUGS/  
**Repository:** https://github.com/mobinabinshun-beep/NUGS

## 1. Product and first-contact definition

The GitHub Pages page is the user's first encounter with N.U. The first-person scene specification is north-facing. The celestial preview is a separately addressable transparent visual layer; it is not automatically activated on the public first-contact page. The current product index governs whether visible scene layers may be activated. Do not silently change that decision.

## 2. Ownership boundary

- `NUAtmosphereEngine` exclusively owns sky color, clouds, haze, scattering, atmospheric depth and horizon.
- `NUCelestialEngine` owns only celestial artwork: stars, Polaris preview anchor, Sun/Moon/planet art anchors, Milky Way and nebula.
- The celestial SVG must remain transparent: no sky rectangle, clouds, haze, scattering or horizon pixels.
- Future composite order: atmosphere first, celestial overlay second.
- Correct stars/objects-behind-clouds behavior requires an atmospheric depth/occlusion output. It is not claimed in V8.
- Sun/moon/reflected light signals remain disabled. No atmospheric lighting is changed by this preview.

## 3. World coordinates and sea datum

Right-handed XYZ world frame, in metres:

| Axis / value | Meaning |
|---|---|
| +X | East |
| +Y | Up |
| +Z | South |
| -Z | North |
| Observer X | 0.5609 m |
| Observer Z | 2.0 m |
| Sea/ocean datum | Y = 0 m |
| Above water | Y > 0 |
| Underwater | Y < 0 |

Observer Y=0 is a sea-level reference placeholder, not eye height. Eye height must be a separate camera parameter. The horizontal observer coordinates are not a geographic latitude/longitude and cannot determine the astronomical sky by themselves.

## 4. First-person camera and north reference

- Camera mode: first-person.
- Initial forward direction: true north, world axis -Z.
- Initial yaw/pitch/roll: 0° / 0° / 0°.
- North meridian maps to preview x=960.
- Polaris is the north-celestial reference. Its azimuth is near 0°; its altitude is approximately the observer's geographic latitude and must be computed from latitude at runtime.
- Preview y=230 is only an art-direction anchor. Never use it as universal physical elevation.
- Camera movement and yaw/pitch/roll changes belong to `NUCelestialCameraAdapter`, not SVG animation.

## 5. Projection and panorama

- Preview canvas: 1920 × 1080.
- Projection metadata: equirectangular, 360° horizontal × 180° vertical.
- Upper hemisphere is clipped to y=0..540 for this visual preview; y=540 is a screen-space horizon/equator convention, not world Y=0 metres.
- Star and nebula artwork use a 1920-unit periodic horizontal tile. The Milky Way curve is authored with matching endpoints/tangents.
- This is a 2D panoramic preview, not a physical 3D celestial sphere or a completed camera projection engine.
- The SVG is static: the camera adapter should rotate/reproject the layer. Do not independently drift celestial bodies.

## 6. Preview vs scientific mode

The Sun, Moon, planet, stars, Milky Way and nebula positions are illustrative art-direction anchors. They are not a simultaneous real sky, live ephemeris, or physical XYZ positions. Scientific/live mode requires observer latitude, longitude, date-time, time zone/UTC handling, coordinate transforms and a validated ephemeris source. The current horizontal world reference X/Z does not provide those geographic inputs.

## 7. Runtime integration status

| Component | Status |
|---|---|
| Transparent SVG preview | Implemented as V8 asset |
| XYZ / sea datum / camera contract | Documented |
| North-centered preview | Authored |
| Polaris preview anchor | Authored; runtime altitude pending |
| 360° periodic star/nebula artwork | Authored; browser seam test pending |
| Camera world-to-screen adapter | Not implemented |
| Latitude/longitude/date-time ephemeris | Not implemented |
| Cloud depth / occlusion | Not implemented |
| Celestial lighting adapter | Not implemented; signals disabled |
| First-contact page activation | Not approved by current project index |

## 8. Required next stages

1. Confirm observer geographic latitude/longitude and timezone.
2. Define eye height separately from sea-level datum.
3. Implement and unit-test `NUCelestialCameraAdapter` for XYZ, yaw, pitch and roll.
4. Compute Polaris elevation from latitude; remove fixed preview y in runtime.
5. Connect atmosphere depth/occlusion so clouds can cover celestial objects.
6. Add ephemeris-backed Sun/Moon/planet coordinates for scientific mode.
7. Test transparent composition, 0°/360° seam, resize, mobile, reduced motion and performance.
8. Obtain explicit product approval before mounting any visible celestial layer on the first-contact page.

## 9. Change control

Any change to axes, handedness, sea datum, observer reference, camera convention, north-screen mapping, projection or atmosphere ownership must update this document, the SVG metadata and NU-SPEC-003 together. V8 is a visual quality-discovery asset, not a production-ready astronomical renderer.
