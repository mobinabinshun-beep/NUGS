# NU-SPEC-007 — World Definition and Player First-Contact Experience

**Document ID:** NU-SPEC-007  
**Project:** NU-NUGS-001  
**Status:** Product direction approved; implementation and acceptance pending  
**Date:** 2026-12-22  
**Owner:** Product / World / Runtime  
**Supersedes:** Earlier blank-first-contact presentation requirements in NU-SPEC-001 and NU-SPEC-002. Their localization, offline, lighting and architecture requirements remain active.

## 1. Product definition

N.U is an observer-centered, time-aware and location-aware world experience. The public website is the current host and first point of entry. On opening the page, the user is the **Player/Observer** inside a surrounding world—not a visitor reading a dashboard about the sky.

The first experience should establish orientation immediately. The initial view faces true north. Polaris is the intended first celestial orientation target and should be brought to the center of attention when it is astronomically above the observer's horizon. The north meridian remains the reliable orientation reference when Polaris is not visible.

The world is composed around the observer and responds to camera look, time, season, location and available environmental conditions. This is a product target, not a claim that the current CSS/SVG prototype already implements it.

## 2. The enclosing black sphere and the meaning of Earth

The "black sphere" is the conceptual enclosing boundary of the experience: a dark cosmic volume inside which the world layers are composed. It is not a claim that the player stands at the physical center of the planet, and it must not be rendered as a visible black ball without a separate art-direction decision.

The Player occupies the logical origin/center of the local observer experience. The surrounding layers are viewed from that origin. The existing NU-SPEC-003 right-handed world axes remain the starting convention:
- +X east, -X west.
- +Y above sea level, -Y below sea level.
- +Z south, -Z north.
- Y=0 is the sea-level datum, not the camera eye height.
- Default north-facing camera: yaw=0°, pitch=0°, roll=0°.

The existing observer offset (X=0.5609m, Z=2.0m) and the new logical Player origin must be reconciled in an implementation ADR before changing coordinate data. Do not silently reinterpret the legacy observer offset.

"Earth" in the current experience means the observer's local environment and horizon context. A complete globe, terrain, ocean, ground surface, elevation and physical locomotion surface are not yet visually or technically defined. The current experience is therefore intentionally suspended above an undefined ground representation. Do not invent a finished terrain or ground mesh as a shortcut.

## 3. World layers and ownership

Compose the experience from the observer outward:

1. **Player and camera:** observer origin, view direction, camera modes and input.
2. **Local environment / horizon:** future ground, terrain, ocean and nearby environmental context. This layer is not yet defined; keep it explicitly pending.
3. **Weather and near-air phenomena:** clouds, fog/mist, precipitation, visibility and weather particles.
4. **Atmosphere shell:** sky color, scattering, depth, horizon and the transition between daylight and the dark cosmos.
5. **Celestial sphere:** stars, Polaris, Sun, Moon, planets and Milky Way/galactic artwork.
6. **Deep cosmos / enclosing darkness:** the distant dark background and the conceptual outer boundary.

Ownership rules already established by NU-ADR-003 remain authoritative:
- Atmospheric Foundation owns sky color, scattering, clouds, haze, precipitation and atmospheric particles.
- Celestial Engine owns celestial bodies and celestial artwork only; it must not draw the sky, clouds, haze or horizon.
- Lighting has one authoritative owner.
- Weather and clouds belong to the World domain, not to Celestial.
- Camera is one shared cross-domain service; do not add a competing camera manager.
- One Engine Hub and one Calibration/Resource Manager govern lifecycle and budgets.

## 4. Time, season, location and environmental truth

The world presentation must be derived from a coherent observer context:
- Geographic latitude and longitude, with source and accuracy metadata.
- Local civil time and timezone, plus a well-defined UTC instant for astronomy.
- Calendar date, day-of-year and season model.
- Solar and lunar position, twilight and celestial ephemerides.
- Weather observations/forecast where an approved source is available.
- A clear distinction between measured/derived data and artistic approximations.

Location policy:
- Do not silently transmit precise location to a third party.
- Prefer the browser Geolocation API only after an explicit user permission action, or a location the user enters/selects.
- Network/IP-derived location may be offered only as an explicitly disclosed, coarse and optional fallback; it is not equivalent to GPS and must not be treated as precise.
- If location is unavailable or permission is denied, run in a clearly identified local/default mode without blocking the experience.
- Weather/network services are optional enhancements. No remote service, CDN, account, telemetry or network connection may be a boot dependency.

Time policy:
- Device-local time is a valid local clock source but is not automatically a scientific astronomical time/location solution.
- Existing Earth Engine fixed-hour daylight curves are visual proxies only. Do not label them as actual sunrise/sunset or seasonal solar altitude.
- Scientific celestial placement must use a UTC instant and observer coordinates, with documented algorithms and tests.

## 5. Polaris and first orientation

- Initial heading is true north / world -Z, yaw=0°.
- Polaris is the first intended orientation target, not a universal fixed screen coordinate.
- Its apparent altitude is approximately the observer's latitude in the northern hemisphere, subject to astronomical accuracy and refraction policy.
- Polaris is not visible from the southern hemisphere and may be too close to the horizon or obstructed in some locations. In those cases, preserve truthful north orientation and use a north-meridian/reference cue rather than fabricating a visible Polaris.
- The existing SVG Polaris position is preview artwork only. Runtime placement must be calculated from observer context and projected through the active camera.
- The first view should guide attention to Polaris/north without turning the experience into a text-heavy dashboard.

## 6. Player look and movement

The interaction target is a camera/player experience, not a static panorama:
- Mouse and touch drag rotate the view.
- Keyboard/controller input provides an equivalent accessible route.
- Pointer proximity to the viewport boundary may increase steering speed progressively; the center area should remain a low/no-input zone.
- The intended movement model includes a bounded radial zone around the center. The camera initially looks around the Player; after the Player crosses the defined radius threshold, the camera follows so exploration can continue.
- Camera yaw and pitch must be normalized, clamped and shared by atmosphere, celestial and future terrain/world rendering.
- Looking upward gives the sky more of the viewport; looking downward gives the ground/local environment more of the viewport. This must ultimately be produced by a real camera projection, not by independently shifting decorative layers.
- Touch, keyboard, pointer-lock failure, reduced-motion and focus/visibility changes need graceful fallbacks.

The exact movement radius, acceleration curve, player speed, pitch limits and controller mapping are open implementation parameters. Do not guess them as final product facts; expose them as tested configuration until product acceptance.

## 7. Current implementation truth

The repository currently contains:
- A CSS/SVG Scene Experience prototype with seven modes and mouse/touch/keyboard input.
- A shared yaw/pitch state forwarded to the existing Atmosphere and Celestial engines.
- A 360-degree equirectangular/panoramic presentation adapter.
- A local clock engine and a fixed local-clock Earth daylight proxy.
- An atmosphere foundation and transparent celestial preview artwork.

The repository does **not** yet contain:
- A production 3D renderer or perspective-correct world camera.
- A unified 3D Earth/terrain/ocean/ground representation.
- A live scientific ephemeris pipeline for Sun, Moon, stars and Polaris.
- A consented observer-location pipeline and verified weather provider integration.
- Physical weather/precipitation particle simulation.
- Real player locomotion with a defined world surface and camera-follow radius.
- Verified browser/mobile/GitHub Pages acceptance for the complete experience.

Do not describe the current prototype as a completed 3D world.

## 8. Non-negotiable restrictions ("do not")

1. Do not copy source trees, assets, branches, commits or history from legacy repositories; build N.U-owned foundations in this repository.
2. Do not introduce a second Engine Hub, Calibration/Resource Manager, Camera Manager, Atmosphere Manager, Celestial Manager or competing lighting owner.
3. Do not make CDN assets, remote configuration, telemetry, mandatory sign-in, network licensing or cloud services required for startup or local play.
4. Do not silently collect or transmit precise location. No geolocation/IP lookup without a clear user-facing consent/choice and documented fallback.
5. Do not present local-clock proxies, SVG anchors, guessed coordinates or stylized art as scientific observations/ephemerides.
6. Do not claim browser resource budgets reserve physical CPU/GPU cores, memory or power. They are cooperative scheduling limits only.
7. Do not let visual quality or frame rate change authoritative simulation time or gameplay correctness.
8. Do not auto-select Persian or any locale from browser/device/geolocation. English remains the unconditional default; Persian and other locales require explicit selection. All UI strings use localization keys and local dictionaries.
9. Do not add a third-party lighting package; preserve the renderer-independent N.U lighting policy and inject renderer backends through the established contract.
10. Do not add an invented ground, Earth surface, visible black sphere, UI panel or other unapproved visual object. The current ground definition remains pending.
11. Do not claim 3D projection, depth-of-field, LOD, culling, weather physics, astronomical accuracy, performance or deployment acceptance without implementation and reproducible tests.
12. Do not put renderer/device APIs, DOM, network or cloud dependencies into the platform-independent simulation/core. Renderers consume world snapshots; they do not own world truth.
13. Keep the accepted World/Gameplay baseline budget split at 50/50; child work is nested under its parent, and shared Camera work is attributed without double counting.
14. Do not merge to main or mark a milestone complete until the relevant automated checks and acceptance criteria pass and the team can review the change.

## 9. Acceptance criteria for first playable world

- Opening the website presents the approved world experience rather than the superseded blank page.
- Initial camera heading is true north; Polaris is scientifically positioned when visible, otherwise north remains truthfully indicated.
- The player remains at the observer origin while looking around; the shared camera state drives all world layers.
- Up/down look changes the sky/ground viewport relationship through real camera projection.
- Atmosphere, weather and celestial layers have clear ownership and no duplicated artwork.
- Date/time/timezone/season/location sources are visible to diagnostics and correctly distinguished as measured, derived or proxy.
- Location permission denial, offline mode and unavailable weather data do not prevent launch.
- Mouse, touch and keyboard/controller interaction work; edge acceleration and radial follow behavior are tested.
- The lower Earth/local environment is not presented as finished until its ground/ocean/terrain contract is approved and implemented.
- Automated tests, browser/device tests, console inspection, seam tests and performance measurements are recorded before acceptance.

## 9.1 Ocean, water and the lower world

The ocean is part of the intended world model and must be tracked as a first-class World-domain system, even while the visible ground/terrain design remains pending.

- The outer cosmic enclosure is conceptually dark; the inner atmosphere is a translucent blue optical shell between the observer and distant space. It is not a mirror or an opaque blue sphere.
- Daylight appearance comes from atmospheric scattering and solar illumination; twilight transitions smoothly; at night atmospheric brightness is subdued so stars and distant celestial bodies remain visible.
- Clouds, haze, fog and other near-air phenomena occupy the atmospheric/weather layers between the observer and the upper sky. Their visibility and detail respond to available weather/visibility inputs.
- Sea level remains the existing world datum Y=0m. Positions below it (Y<0) are underwater; positions above it (Y>0) are above sea level. Camera eye height remains a separate value.
- When looking toward open water, the ocean surface and its distant horizon form the lower world view, meeting the sky at the horizon. The amount of screen space assigned to sky or sea is produced by camera pitch, curvature, waves and terrain—not a fixed 50/50 split.
- The ocean renderer must eventually support a continuous surface, wave state, weather response, coast/island interfaces and a depth-aware transition to underwater optics. Do not substitute a static blue gradient and call it an ocean engine.
- Underwater rendering is a distinct optical state: depth-dependent attenuation, scattering, color shift, visibility and appropriate ambient sound. It must be driven by world height/depth relative to Y=0.
- The future water-cycle system connects evaporation, atmospheric moisture, cloud formation, precipitation, runoff, rivers/lakes and ocean replenishment. It is a staged simulation domain, not merely a particle effect.
- Terrain, mountains, forests, coastlines and other land visuals remain a separate product/content definition. The ocean contract does not authorize inventing an unapproved ground mesh.

## 10. Related documents

- NU-ADR-001 — offline-first native architecture.
- NU-ADR-002 — unified runtime calibration and Engine Hub governance.
- NU-ADR-003 — World/Gameplay domains and shared Camera ownership.
- NU-SPEC-003 — celestial XYZ and first-person camera contract.
- NU-SPEC-005 / NU-SPEC-006 — camera modes and interactive prototype/test pass.
- NU-PLAN-001 — implementation mission and phased roadmap.
