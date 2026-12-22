# N.U Celestial Engine V8.4 — Unified Visual Preview & Integration Contract

**Document ID:** NUGS-DOC-CE-0083  
**Specification:** NU-SPEC-003, version 1.5  
**Engine ID:** NU-CE-001  
**Status:** Visual-quality preview; full physical camera projection and live astronomy pending  
**Last updated:** 2026-12-22  
**Canonical SVG/XML:** `src/celestial/celestial-layer-preview.svg`  
**Runtime loader:** `src/celestial/celestial-engine.js`  
**Styles:** `src/celestial/celestial.css`  
**Atmosphere dependency:** `src/atmosphere/atmosphere-engine.js` and `src/atmosphere/atmosphere.css`  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**First-contact URL:** https://mobinabinshun-beep.github.io/NUGS/

## 1. Purpose and first encounter
The GitHub Pages URL is the user's first encounter with N.U. The intended scene-entry viewpoint is first-person and initially faces true north. This document defines the celestial preview and its integration boundary. It does not silently authorize a visual redesign of the public first-contact page; the product owner must approve the actual visible first-contact composition before deployment.

## 2. Ownership and compositing
- Atmospheric Foundation is the sole owner of sky color, cloud geometry, haze, scattering, atmospheric depth, horizon treatment and atmospheric lighting.
- Celestial Engine owns only stars, Polaris reference artwork, Sun/Moon/illustrative planet artwork, Milky Way and nebula.
- Composite order for an approved scene: Atmosphere at layer 0; transparent Celestial overlay at layer 1.
- The celestial SVG must not draw an opaque background, sky gradient, clouds, haze, scattering or horizon.
- Cloud depth/occlusion is not implemented. Until the atmosphere exports a tested occlusion/depth pass, celestial artwork may appear over cloud pixels.
- Sun/moon/reflected-light channels are metadata only and remain disabled.

## 3. Canonical world coordinates
Right-handed XYZ coordinates in metres:
- +X = east; -X = west.
- +Y = above sea level; -Y = below sea level / underwater.
- +Z = south; -Z = north.
- Sea/ocean surface datum: Y=0m.
- Provisional observer reference, preserved from the supplied XML: X=0.5609m, Y=0m, Z=2.0m.
- Y=0m is a sea-level placeholder, not a confirmed camera eye height. Eye height is a separate camera offset.
- Observer XYZ is not geographic latitude/longitude and must never be reused as a celestial body's world position.
- SVG pixels are screen-space only; pixel y is never a conversion of world Y metres.

## 4. First-person camera and north alignment
- Initial camera mode: first-person.
- Initial forward direction: true north / world -Z.
- Initial orientation: yaw=0°, pitch=0°, roll=0°.
- In the 1920px preview, the north meridian is centered at x=960.
- Polaris is the semantic north-celestial reference. Its apparent elevation is latitude-dependent.
- SVG Polaris anchor (960,230) is a preview fallback only, not a universal sky position.
- The runtime supports horizontal panorama panning and latitude-derived Polaris preview placement. Full camera-space projection, physically correct yaw/pitch/roll and eye-height handling are not complete.

## 5. Projection and visual-quality scope
- Preview canvas: 1920×1080; projection declaration: equirectangular 360°×180°.
- Celestial artwork is clipped to the upper hemisphere, y=0..540. Row y=540 is a screen-space horizon/equator convention, not world sea level.
- Star artwork is separated into sparse brighter stars and a second fine-grain depth layer; both use 1920-unit horizontal repeat tiles. The panorama loader creates adjacent copies to support horizontal rotation. Milky Way and nebula remain restrained art-direction layers.
- Sun, Moon, planet, Milky Way and nebula are visual art-direction anchors, not a simultaneous real sky, ephemerides or physical XYZ object positions.
- Nebula/galaxy artwork is stylized and is not a claim that diffuse nebulae are visible to the naked eye in an ordinary Earth sky.
- The SVG remains transparent so Atmospheric Foundation remains visible underneath.

## 6. Scientific mode prerequisites
Astronomical placement requires geographic latitude and longitude, date-time with explicit UTC/time-zone conversion, a validated ephemeris source, celestial coordinate transforms and a production camera adapter. Local XYZ does not provide geographic location. Until these inputs and adapters exist, the preview is non-ephemeris.

## 7. Runtime integration truth
- `src/celestial/celestial-engine.js` loads the canonical SVG and creates a horizontal panorama wrapper.
- Its current camera transform is a partial horizontal panorama pan, not a complete 3D first-person camera.
- `index.html` currently registers Atmosphere, Celestial and Scene Experience through the Engine Hub. The deployed first-contact appearance and stacking must be checked in a real browser; older blank-first-contact documentation conflicts with current source wiring.
- `src/runtime/nu-scene-experience.css` contains legacy decorative star/nebula/moon artwork. These visuals may duplicate or compete with the canonical Celestial overlay and must be reconciled before declaring a single-source celestial render.
- Do not claim cloud occlusion, scientific ephemerides, physically correct lighting, full camera projection or first-contact acceptance.

## 8. Team handoff reading order
1. `docs/PROJECT_INDEX.md`
2. `docs/STATUS.md`
3. `docs/ATMOSPHERE-360-FOUNDATION.md`
4. `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md`
5. This document: `docs/CELESTIAL-ENGINE-V8.3.md`

## 9. Acceptance checklist
- [x] Canonical XML/SVG asset exists in the stable repository path.
- [x] Transparent celestial-only ownership contract is defined.
- [x] XYZ, sea-level and north-facing defaults are recorded.
- [x] Polaris is marked latitude-dependent, not a fixed universal coordinate.
- [ ] XML parser validation in CI.
- [ ] Standalone SVG browser render and visual-quality review.
- [ ] 0°/360° seam verification in target browsers.
- [ ] First-person camera adapter with tested yaw/pitch/roll and eye-height offset.
- [ ] Reconcile legacy Scene Experience sky decorations with canonical Celestial ownership.
- [ ] Cloud occlusion/depth pass.
- [ ] Ephemerides and geographic observer inputs for scientific mode.
- [ ] Mobile/desktop resize, reduced-motion and performance validation.
- [ ] Explicit approval and browser verification of first-contact appearance.

## 10. Change control
Any change to axes, handedness, observer reference, sea datum, camera orientation, projection or atmosphere ownership must be reflected in the SVG metadata, this document, NU-SPEC-003 and the project index. Never mark an item accepted without its corresponding test evidence.


## V8.4 — Unified first-person celestial preview (2026-12-22)

**Change record:** NU-CE-0084  
**Canonical asset:** `src/celestial/celestial-layer-preview.svg` (updated in place; no parallel asset)  
**Status:** visual preview updated; production camera/ephemeris and visual acceptance remain pending.

### Render and ownership contract
- The canonical SVG is a transparent overlay clipped to the upper hemisphere of a 360° × 180° equirectangular preview.
- Atmospheric Foundation remains the sole owner of sky color, clouds, haze, scattering, atmospheric depth, horizon and lighting.
- Celestial owns only star field, Polaris reference, Sun/Moon/planet art-direction anchors, Milky Way and nebula artwork.
- Star, dust, Milky Way and nebula artwork use periodic 1920-unit horizontal tiles for the panorama wrapper. This is authored wrap continuity, not browser-verified seam acceptance.
- The SVG does not draw the middle land band or lower sea/ocean band. Those belong to the world/terrain/water renderer. The coordinate metadata records their vertical relationship without pretending that SVG pixels are metres.

### World and observer contract
- Right-handed XYZ metres: +X east, +Y up, +Z south; north is -Z.
- Observer horizontal reference remains X=0.5609m, Z=2.0m.
- Sea/ocean datum is Y=0m; Y<0 is underwater; Y>0 is above sea level.
- Observer Y=0 is a sea-level datum placeholder, not eye height. Eye-height offset remains pending and must be applied by the camera/world adapter.
- The observer reference is not a celestial object's world coordinate. Preview anchors are screen-space only.

### First-person north entry
- Default camera metadata: first-person, forward north/-Z, yaw/pitch/roll 0°.
- North meridian is centered at x=960 in the 1920px preview.
- Polaris remains a preview anchor at (960,230) until observer latitude is supplied. Runtime altitude is latitude-dependent; the fixed preview y is not a universal astronomical placement.
- Current engine pan remains a partial horizontal preview transform. Full XYZ camera-space projection, physical pitch/roll and eye-height handling are not claimed.

### Scientific and visual limitations
- Sun, Moon and planet anchors are independent art-direction examples, not a simultaneous real sky or live ephemerides.
- Milky Way and nebula are stylized design layers, not a claim of naked-eye visibility in an ordinary Earth sky.
- Live astronomy requires observer latitude/longitude, date-time, timezone/UTC normalization and an ephemeris adapter.
- Cloud occlusion and celestial lighting remain disabled until explicit atmosphere depth/lighting adapters are implemented and tested.

### V8.4 acceptance record
- [x] Existing canonical SVG path updated in place; no duplicate celestial asset introduced.
- [x] Transparent celestial-only ownership retained.
- [x] Upper-hemisphere clip retained; no celestial artwork below the preview horizon.
- [x] XYZ, sea-level, negative underwater and north-facing defaults encoded in metadata.
- [x] Repeating star/dust/galactic patterns authored for horizontal panorama use.
- [ ] XML parser validation in CI.
- [ ] Browser screenshot and 0°/360° seam verification.
- [ ] Camera adapter tests for yaw/pitch/roll, eye height and latitude-derived Polaris.
- [ ] Cloud occlusion, scientific ephemerides and lighting adapter.
- [ ] Mobile/desktop resize and performance tests.
