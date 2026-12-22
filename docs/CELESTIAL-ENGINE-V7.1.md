# N.U Celestial Engine V7.1 — Integration Specification

**Document ID:** NUGS-DOC-CE-001  
**Engine ID:** NU-CE-001  
**Status:** Visual preview approved for quality discovery; runtime integration pending  
**Canonical preview:** `src/celestial/celestial-layer-preview.svg`  
**Atmosphere dependency:** `src/atmosphere/atmosphere-engine.js` + `src/atmosphere/atmosphere.css`  
**First-contact experience:** https://mobinabinshun-beep.github.io/NUGS/  
**Repository:** https://github.com/mobinabinshun-beep/NUGS

## 1. Product intent

The first page visit is the user's first-contact experience with N.U. The initial camera view must be first-person, oriented toward true north, and composed from the observer's world reference. Celestial artwork is a transparent overlay above the Atmospheric Foundation. It must not replace the atmosphere or introduce a second sky.

## 2. World coordinate contract

| Property | Contract |
|---|---|
| Coordinate frame | XYZ, right-handed |
| Unit | meter |
| +X | East |
| +Y | Up |
| +Z | South |
| North | -Z |
| Observer X | 0.5609 m |
| Observer Z | 2.0 m |
| Sea / ocean datum | Y = 0 m |
| Above water | Y > 0 |
| Underwater | Y < 0 |

**Important:** the supplied observer values define X and Z only. The current Y=0 value is a sea-level reference, not a confirmed eye/camera height. Keep `eye-height="pending"` until the project owner supplies the camera height above the sea datum. Do not silently reinterpret screen pixels as world meters.

An object position is always an independent world-space XYZ coordinate. The observer coordinate is not an object coordinate.

## 3. First-person camera contract

- Default camera mode: `first-person`.
- Initial forward direction: true north, world direction `(0, 0, -1)`.
- Initial yaw, pitch and roll: 0°, 0°, 0°.
- Horizontal center of the preview: x=960, the north-bearing meridian.
- The camera origin is the observer reference; camera height remains pending.
- The camera may rotate freely after entry; the 360° panorama must wrap horizontally without a reachable edge.

The angle convention must be implemented once in `NUCelestialCameraAdapter` and reused by every renderer. Do not independently reinterpret yaw in the SVG, atmosphere and game kernel.

## 4. Polaris / true-north rule

Polaris is a north-celestial reference, not a fixed decorative coordinate. Its azimuth is approximately true north, while its altitude above the horizon depends on the observer's geographic latitude. The current x=960, y=230 location is a clearly marked preview anchor only. Runtime placement requires observer latitude, longitude, date/time as appropriate, and the camera projection adapter.

## 5. Projection and visual preview

- Preview format: SVG/XML, equirectangular 360° × 180°.
- ViewBox: 1920 × 1080.
- The upper celestial hemisphere is clipped to the preview horizon at y=540.
- The horizontal seam must be periodic; the first and last meridians must meet.
- The current sun, moon, planet, Milky Way and nebula positions are art-direction anchors only. They are not real-time astronomical positions.
- No visual preview anchor may be treated as an ephemeris result or used for navigation/education as a factual sky chart.

## 6. Atmosphere ownership and compositing

Layer order:
1. Atmospheric Foundation (base sky, scattering, clouds, haze, atmospheric depth and horizon).
2. Celestial Overlay (stars and celestial bodies; transparent outside its artwork).
3. Future cloud-occlusion pass (not implemented).
4. Future atmosphere-lighting response (not implemented).

The Celestial Engine must keep:
- `owns-sky=false`
- `owns-clouds=false`
- `owns-haze=false`
- `owns-scattering=false`
- `owns-horizon=false`
- `owns-lighting=false`

Sun/moon lighting metadata is descriptive only. No light channel is active until `NUAtmosphereLightingAdapter` is implemented and explicitly enabled. The atmosphere engine remains the sole owner of atmospheric pixels.

## 7. Runtime integration boundary

The preview file is intentionally separate from `NUAtmosphereEngine`. It is not yet registered in `NUEngineHub` and must not be described as a live celestial simulation. The next implementation units are:

1. `NUCelestialCameraAdapter`: observer XYZ + camera yaw/pitch/roll → screen coordinates.
2. Ephemeris provider: observer latitude/longitude + UTC date/time → celestial azimuth/elevation.
3. Cloud occlusion: atmospheric cloud/depth data → visibility attenuation for objects behind clouds.
4. Lighting adapter: optional sun/moon light signals → atmosphere profile response, disabled by default.
5. Runtime lifecycle registration and resource-budget integration.

## 8. Acceptance checklist

- [ ] XML parses as well-formed SVG.
- [ ] SVG background remains transparent.
- [ ] First-contact camera faces true north at yaw/pitch/roll 0°.
- [ ] North meridian maps to x=960 in the initial preview.
- [ ] Polaris runtime altitude is derived from observer latitude, not hardcoded y=230.
- [ ] Sea datum remains world Y=0 m; underwater values remain negative.
- [ ] Eye height is supplied separately from sea datum.
- [ ] No seam appears at the 0°/360° wrap.
- [ ] Celestial overlay does not repaint atmosphere, clouds, haze or horizon.
- [ ] Preview-only object anchors are replaced by ephemeris values before scientific/live mode.
- [ ] Cloud occlusion and lighting remain disabled until their adapters are tested.
- [ ] Desktop, mobile, portrait, landscape, reduced-motion and performance tests pass.

## 9. Team handoff / change discipline

- Treat this document and the SVG preview as the canonical V7.1 contract.
- Preserve the atmosphere/celestial ownership boundary.
- Any change to XYZ axes, sea datum, camera angle convention, horizon mapping or preview projection requires updating this document and the SVG metadata in the same change.
- Do not claim production integration until the camera adapter, ephemeris, occlusion, runtime registration and browser tests are complete.


## V8 supersession note — 2026-12-22

This V7.1 document is retained as a historical version record. The current preview is V8 at `src/celestial/celestial-layer-preview.svg`; use `docs/CELESTIAL-ENGINE-V8.md` and NU-SPEC-003 V1.4 as the authoritative handoff. The XYZ, first-person north-facing camera, sea datum, transparent atmosphere ownership and pending runtime adapters are retained. Do not use the V7.1 preview as the current asset.
