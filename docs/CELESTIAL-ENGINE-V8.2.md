# N.U Celestial Engine V8.2 — Visual Preview & Integration Contract

**Document ID:** NUGS-DOC-CE-0082  
**Engine ID:** NU-CE-001  
**Status:** Visual preview asset authored; runtime astronomy and full camera projection pending  
**Canonical asset:** `src/celestial/celestial-layer-preview.svg`  
**Runtime loader:** `src/celestial/celestial-engine.js`  
**Styles:** `src/celestial/celestial.css`  
**Atmosphere dependency:** `src/atmosphere/atmosphere-engine.js` + `src/atmosphere/atmosphere.css`  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**First-contact URL:** https://mobinabinshun-beep.github.io/NUGS/

## 1. Product intent and first encounter
The public GitHub Pages URL is the user's first encounter with N.U. The first-person scene target begins facing true north. This document defines the celestial visual layer and its handoff; it does not authorize mounting a visible scene on the first-contact page. The current project index remains authoritative for first-contact activation.

## 2. Render ownership and layer order
- Atmospheric Foundation is the sole owner of sky color, clouds, haze, scattering, atmospheric depth and horizon.
- Celestial Engine owns only stars, Polaris marker, illustrative Sun/Moon/planet, Milky Way and nebula artwork.
- Composite order for a separately approved scene: atmosphere at z-layer 0, transparent celestial overlay at z-layer 1.
- The SVG must not paint an opaque background, cloud, haze, atmospheric scattering or horizon.
- Cloud occlusion is not implemented. Until an atmosphere depth/occlusion mask exists, celestial artwork may visually overlay clouds.
- Semantic light channels remain disabled; the preview must not modify atmospheric illumination.

## 3. Canonical world frame
Right-handed XYZ coordinates in metres:
- +X = east
- +Y = up
- +Z = south
- -Z = north
- Observer reference: X=0.5609m, Z=2.0m.
- Sea/ocean datum: Y=0m.
- Above sea level: Y positive.
- Underwater: Y negative.

Observer Y=0 is the sea-level datum placeholder, not a confirmed eye position. Eye height must be an independent camera offset. Observer coordinates are not geographic latitude/longitude and are not celestial-body coordinates. SVG pixels are never world metres.

## 4. First-person camera and north
- Camera mode: first-person.
- Initial forward: true north, world direction -Z.
- Initial yaw/pitch/roll: 0°/0°/0°.
- North meridian maps to preview x=960 in the initial view.
- Polaris is the north-celestial bearing reference. Its preview anchor (960,230) is illustrative only.
- Runtime Polaris altitude must be derived from observer geographic latitude; a universal fixed screen y is invalid.
- The current preview loader supports a horizontal panorama offset and latitude-derived Polaris preview placement. Full yaw/pitch/roll camera-space projection is not complete; in particular, roll and physically correct perspective are not claimed.

## 5. Projection and visual content
- Canvas: 1920×1080.
- Declared projection: equirectangular 360°×180°.
- The preview clips celestial artwork to y=0..540; y=540 is a screen-space horizon/equator convention, not world Y=0.
- Star and nebula patterns repeat horizontally over 1920 units. Milky Way artwork uses a periodic horizontal curve.
- Sun, Moon, planet, Milky Way and nebula are art-direction anchors for quality discovery. They are not a simultaneous physically correct sky, not ephemerides, and not world XYZ locations.
- Diffuse nebula/galaxy artwork is stylized visual design, not a claim of naked-eye visibility in an ordinary Earth sky.

## 6. Scientific mode prerequisites
A physically placed sky requires observer latitude, longitude, date-time (with explicit UTC/time-zone conversion), a validated ephemeris source, celestial coordinate transforms and a camera adapter. The local world reference X/Z does not supply these values. No astronomical accuracy is claimed by this preview.

## 7. Runtime state
| Capability | State |
|---|---|
| Transparent SVG preview | Authored in V8.2 |
| Namespaced SVG IDs and metadata | Authored |
| North-facing default contract | Defined |
| Observer XYZ and sea datum | Defined |
| Polaris preview anchor | Authored; latitude-dependent preview placement in engine |
| 360° repeating artwork | Authored; visual seam verification pending |
| Full XYZ-to-camera projection | Pending |
| Full yaw/pitch/roll handling | Pending |
| Live ephemerides | Pending |
| Cloud depth/occlusion | Pending |
| Atmospheric lighting adapter | Pending; signals disabled |
| Browser/mobile visual and performance acceptance | Pending |
| First-contact activation | Not authorized by this change |

## 8. Integration sequence
1. Keep the SVG as a standalone preview asset.
2. Preserve Atmospheric Foundation ownership and transparent compositing.
3. Complete and test the camera adapter, including roll and pitch projection.
4. Add geographic observer coordinates and UTC date-time before claiming astronomical positions.
5. Export atmosphere occlusion/depth data and composite stars/objects behind clouds.
6. Implement controlled lighting in a separate adapter; only then enable light channels.
7. Test XML parsing, browser rendering, 0°/360° seam, resize, mobile, reduced motion and FPS.
8. Obtain explicit product approval before changing first-contact page appearance.

## 9. Team handoff reading order
1. `docs/PROJECT_INDEX.md`
2. `docs/STATUS.md`
3. `docs/ATMOSPHERE-360-FOUNDATION.md`
4. `docs/architecture/NU-SPEC-003-celestial-camera-xyz.md`
5. This document: `docs/CELESTIAL-ENGINE-V8.2.md`

## 10. Change control
Changes to axes, handedness, observer reference, sea datum, camera orientation, projection or atmosphere ownership must be reflected in the SVG metadata, this document and NU-SPEC-003. Do not mark visual or scientific acceptance complete without the corresponding tests.


## 11. Runtime activation audit note

Source inspection shows that `index.html` registers the Atmosphere, Celestial and Scene Experience subsystems and calls the Engine Hub's `startAll()`. Therefore the celestial loader appears wired for runtime startup, even though older project notes describe the public page as blank and the preview as unmounted. This discrepancy must be resolved by a deployed-browser check rather than by assumption. The Scene Experience stylesheet also retains legacy decorative star/nebula/moon classes that may duplicate the canonical celestial artwork. Do not mark first-contact, stacking or visual acceptance complete until these are checked.
