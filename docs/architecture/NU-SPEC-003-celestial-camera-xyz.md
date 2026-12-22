# N.U Celestial Engine — XYZ & First-Person Camera Specification

**Document ID:** NU-SPEC-003  
**Subsystem:** Celestial presentation / camera projection  
**Version:** 1.6 (V8.4 unified XYZ and first-person camera contract)  
**Status:** V8.3 preview asset committed; full runtime camera projection remains incomplete  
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
- V7 is a visual composition preview, not a live astronomical sky or production camera renderer.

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
- V7 contains no fabricated physical XYZ positions for illustrative celestial artwork. Object positions are art-direction anchors only.

## 4. First-person camera and north alignment

- Viewpoint: first person, located at observer reference plus a separately configured eye-height offset.
- Initial orientation: yaw=0°, pitch=0°, roll=0°.
- Initial forward direction: north / `-Z`.
- Horizontal center of the 1920px preview (`x=960`) is the north bearing at default orientation.
- Polaris is the semantic north-celestial reference. Its azimuth is approximately north; its apparent elevation is latitude-dependent.
- V7's Polaris anchor at `(960,230)` is **preview-only**. Runtime must calculate apparent elevation from observer latitude and project it through the camera.
- Polaris is not a universal fixed screen-space reticle. Scientific placement also needs observer location and date/time conventions.
- The initial preview does not assert that the Polaris anchor is the exact astronomical altitude for any particular observer.

## 5. Projection and panorama

- Preview projection: equirectangular, 360° horizontal and 180° vertical.
- At default yaw, north is centered at x=960. A production adapter must map celestial directions to camera-space and then to equirectangular screen coordinates.
- The V7 star field uses a horizontally repeating SVG pattern with paired boundary stars at x=0 and x=1920. The Milky Way curve is repeated at +/-1920px and its endpoints/tangents are authored to meet at the wrap; nebula artwork uses a periodic 1920px pattern whose shapes fade before the tile edges.
- The SVG itself does not implement camera rotation, world-to-screen transforms, spherical geometry or live ephemerides.
- Seamlessness is a design intention, not a verified test result until rendered at the 0°/360° wrap in target browsers.
- This is not a WebGL sky sphere or infinite physical space.

## 6. V7 visual-preview contents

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

**Implemented in V7 preview:** transparent SVG, XML metadata, XYZ and sea-level contract, north-facing first-person defaults, Polaris preview anchor with latitude-dependent runtime declaration, horizontally tileable star pattern, subtle Milky Way/nebula artwork, sun/moon/planet art-direction anchors, disabled lighting channels and namespaced SVG IDs.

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


## V7 visual-preview contract — 2026-12-22

**Document ID:** NU-SPEC-003  
**Version:** 1.3 (V7 upper-hemisphere transparent preview)  
**Asset:** `src/celestial/celestial-layer-preview.svg`  
**Status:** Preview asset updated; runtime camera/ephemeris adapters remain unimplemented.

### V7 rendering decisions
- The overlay remains fully transparent and owns only celestial artwork.
- Projection metadata is equirectangular 360° × 180°. The camera horizon is the equator at SVG y=540; the upper hemisphere occupies y=0..540. The celestial artwork is clipped to this upper hemisphere so it does not paint the below-horizon view.
- North is centered at x=960 when yaw=0°, with forward=-Z. Polaris is centered horizontally as a north-bearing reference.
- Polaris y=230 is only an art-preview anchor. It is not a universal latitude or a runtime reticle; runtime elevation must be calculated from observer latitude and projected by the camera adapter.
- Star texture repeats on a 1920-unit horizontal tile. The Milky Way and nebula art-direction bands are repeated at -1920/0/+1920 so they extend continuously across the horizontal wrap. Actual seam acceptance still requires visual browser testing.
- Sun, moon and planet coordinates are screen-space art-direction anchors only. They are not world XYZ values, nor astronomical ephemerides. Do not treat all three as simultaneously physically visible.
- Nebula/galaxy artwork is stylized visual design, not a claim that diffuse nebulae are naked-eye-visible in an ordinary Earth sky.
- Semantic light channels remain disabled; no light is injected into the atmosphere.
 
### Coordinate and observer invariants
- Right-handed XYZ metres: +X east, +Y up, +Z south; north=-Z.
- Observer horizontal reference remains X=0.5609m, Z=2.0m.
- Sea/ocean surface is Y=0m. Negative Y is underwater; positive Y is above sea level.
- Y=0m is not a confirmed eye height. A separate eye-height offset remains required.
- Observer position is not reused as a celestial body's position. SVG pixel anchors are not world metres.
 
### Atmosphere integration contract
1. Atmospheric Foundation remains sole owner of sky color, clouds, haze, scattering, atmospheric depth and horizon.
2. Celestial overlay remains transparent and is composited above the atmosphere only in a separately activated scene.
3. No cloud occlusion is claimed until an atmosphere depth/occlusion output exists.
4. No solar/lunar atmospheric lighting is claimed until a separately tested lighting adapter exists.
5. The public GitHub Pages first-contact page remains intentionally blank; V7 is a standalone preview asset and is not mounted in `index.html`.
 
### V7 acceptance status
- [x] Asset and metadata updated in the existing stable path.
- [x] North-facing first-person defaults and XYZ/sea-level contract retained.
- [x] Transparent ownership boundary retained.
- [x] Celestial art clipped to the upper hemisphere of the 360° × 180° preview.
- [x] Star tile and repeated galactic artwork authored for horizontal wrap.
- [ ] XML parser validation in CI.
- [ ] Visual 0°/360° seam check in target browsers.
- [ ] Compare overlay and atmosphere at desktop/mobile sizes.
- [ ] Implement camera projection, latitude-derived Polaris elevation and live ephemerides.
- [ ] Implement cloud occlusion and controlled lighting adapters.


## V1.4 — Celestial Engine V8 canonical handoff (2026-12-22)

- Canonical preview upgraded to V8 at `src/celestial/celestial-layer-preview.svg`.
- Full V8 team specification: `docs/CELESTIAL-ENGINE-V8.md`.
- V8 preserves right-handed XYZ metres: +X east, +Y up, +Z south, north=-Z; observer horizontal reference X=0.5609m, Z=2.0m; Y=0m is sea/ocean datum; negative Y is underwater.
- First-person default remains true north, yaw/pitch/roll 0°; north meridian is preview x=960.
- Polaris y=230 remains a preview-only anchor. Runtime elevation must derive from observer latitude; eye height is not the sea datum.
- The V8 SVG is a transparent celestial-only overlay. Atmosphere retains ownership of sky, clouds, haze, scattering, atmospheric depth and horizon.
- Sun/Moon/planet/Milky Way/nebula artwork is art-direction only, not a simultaneous real sky or ephemeris. Geographic coordinates and date-time are still required for scientific mode.
- Runtime camera adapter, ephemeris, cloud occlusion, lighting adapter and browser/mobile seam validation remain pending.
- First-contact product direction is a first-person north-facing experience. Public-page activation remains governed by the project index and is not implied by this standalone preview commit.


## V1.5 — V8.2 visual preview supersession (2026-12-22)

- Current visual asset is V8.2 at `src/celestial/celestial-layer-preview.svg`; see `docs/CELESTIAL-ENGINE-V8.2.md` for the canonical detailed handoff.
- The engine and stylesheet version labels are aligned to V8.2. The existing public runtime API and loader path are retained.
- No coordinate convention changed: right-handed metres; +X east, +Y up, +Z south, north=-Z; observer X=0.5609m, Z=2.0m; Y=0m sea datum; Y<0 underwater.
- First-person default remains north-facing with yaw/pitch/roll 0°. Polaris anchor remains illustrative; runtime altitude is latitude-derived.
- The overlay remains transparent and does not own atmosphere or lighting. First-contact remains blank unless separately approved.
- V8.2 is a visual preview, not live ephemeris or a completed 3D camera. Full camera projection, roll handling, cloud occlusion, lighting and browser/mobile validation remain pending.


## V1.5 — Unified XYZ and first-contact handoff (2026-12-22)

- Canonical companion contract: `docs/CELESTIAL-ENGINE-V8.3.md` (NUGS-DOC-CE-0083).
- The canonical SVG metadata is V8.3. Observer reference remains X=0.5609m, Y=0m sea-level datum placeholder, Z=2.0m; camera eye height is a separate pending offset.
- First-person default remains true north / -Z with yaw/pitch/roll 0°. Polaris preview anchor y=230 is not universal; runtime elevation depends on observer latitude.
- Atmosphere remains sole owner of sky, clouds, haze, scattering, atmospheric depth, horizon and lighting. Celestial remains a transparent upper-hemisphere overlay.
- Current `index.html` wires Atmosphere, Celestial and Scene Experience through Engine Hub. Legacy scene CSS still contains separate star/nebula/moon artwork; resolve this duplication and verify the deployed first-contact appearance before acceptance.
- Full camera-space projection, cloud occlusion, scientific ephemerides, XML CI validation, visual seam/browser/mobile tests and first-contact approval remain pending.


## V1.6 — V8.4 celestial preview and vertical-world semantics (2026-12-22)

- Canonical preview updated in place at `src/celestial/celestial-layer-preview.svg`; no parallel celestial asset or camera controller was created.
- Preview version is V8.4. It remains a transparent upper-hemisphere overlay, with Atmospheric Foundation retaining exclusive ownership of sky, clouds, haze, scattering, depth, horizon and lighting.
- The SVG metadata explicitly records the intended world bands: upper sky, middle land/horizon, lower sea/ocean. This is a world-layout contract only; the celestial SVG does not render land or water.
- World axes remain right-handed metres: +X east, +Y up, +Z south, north=-Z. Sea/ocean datum Y=0m; negative Y is underwater; positive Y is above sea level.
- Observer remains X=0.5609m, Y=0m datum placeholder, Z=2.0m. Eye height remains a separate unresolved offset.
- First-person default faces north/-Z, yaw/pitch/roll 0°, north at x=960. Polaris remains a latitude-dependent preview reference, not a fixed universal screen coordinate.
- Repeating star, dust, Milky Way and nebula patterns are authored for the 1920px horizontal panorama tile. Seam verification is still pending.
- The current camera engine continues to provide partial panorama panning only. No full 3D XYZ projection, cloud occlusion, live ephemerides or lighting response is claimed.
- The public first-contact experience must follow the current product decision in PROJECT_INDEX and be browser-verified separately; updating a preview asset does not authorize changing page composition.
