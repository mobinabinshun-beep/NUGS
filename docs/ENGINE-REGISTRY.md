# N.U Engine Registry and First-Contact Contract

**Document ID:** NUGS-DOC-REG-001  
**Status:** Active browser prototype; production renderer and world geometry pending  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**Entry page:** https://mobinabinshun-beep.github.io/NUGS/

## 1. Engine ownership

| Engine / domain | Runtime owner | Responsibility | Current status |
|---|---|---|---|
| Calibration Engine | NUResourceManager + NUEngineHub | Fresh entry calibration, hierarchical resource allocation, health/network signals, engine lifecycle and fixing policy | Hierarchical prototype implemented; browser/device acceptance pending |
| Language Engine | NULanguageEngine | Shared localization for site, launcher and engines | English forced at boot; other locales opt-in |
| Macro Rendering / World | world-time, earth-environment, atmosphere, celestial | Broad world state, time, Earth environment, sky and celestial panorama | Existing prototype engines; scientific/world integration incomplete |
| Macro Rendering / Gameplay | NUGameKernel | High-level gameplay simulation, rules, physics, agents and state | Platform-neutral JS kernel; game content and movement adapters pending |
| Micro Rendering / World | lighting, audio, graphics | Local environmental detail, lighting and ambient output | Policy/adapters exist; production GPU/audio backends incomplete |
| Micro Rendering / Gameplay | interaction, VR, stereo, anaglyph | Near-field interactions and gameplay presentation adapters | Browser adapters; production compositor/backends pending |
| Camera Engine | NUSceneExperience + four virtual budget entries | Shared view modes, view-zone classification and render-pressure movement signal | Policy scaffold; world-space culling/backlog source pending |\n| Lighting Engine | NULightingEngine + four virtual budget entries | World and gameplay illumination, light selection, shadow scheduling | Renderer-independent policy core; GPU backend pending |\n| Audio Engine | NUAudioEngine + four virtual budget entries | Spatial audibility, voice selection, environmental soundscape and local Web Audio playback | v2 policy/playback adapter; world/game source, listener and audio assets pending |

## 2. Hierarchical resource economy

The stable N.U rendering budget is 50% of the browser-estimated device capability. It is an internal cooperative budget, not an operating-system reservation.

- Macro Rendering: 50% of the stable rendering budget.
- Micro Rendering: 50% of the stable rendering budget.
- Inside each tier, World: 50%; Gameplay: 50%.
- The four leaf domains therefore receive 25% each before their child engines divide their parent allocation.
- Camera, Lighting and Audio have no independent pools. Each receives four virtual entries across macro/micro World and Gameplay, enforces each leaf's cap, and combines them only for the overall operating ceiling.
- Language is a shared service outside the rendering budget.

## 3. Temporary calibration policy

Until the background renderer and world are complete and user controls are available, every normal page entry/reload forces a fresh capability estimate and bypasses the cached profile. This is temporary. After the world/rendering section is complete, the intended policy is cached-profile reuse on unchanged environments, with recalibration on explicit request or meaningful invalidation.

The browser probe uses exposed capability signals. It is not a GPU stress benchmark and cannot reserve physical CPU/GPU resources.

## 4. Camera visibility contract

- First-person target field of view: 45 degrees horizontal and vertical.
- Initial guard band: 15 degrees outside the frustum.
- Inside the frustum: visible and eligible for rendering.
- Inside the guard band: prewarm at bounded priority.
- Outside both zones or occluded: math-only; do not submit visual rendering work.
- Third-person gives more frame area to the avatar and nearby ground; overhead mode prioritizes ground/world content.
- Camera must not enter solid terrain/buildings. The terrain/building collision engine remains undefined.

Render-pressure signals can gradually reduce movement speed for bodies explicitly marked motionControlled. The game kernel eases the scale and preserves fixed simulation time. Automatic activation still requires a real renderer backlog source and a connected player body.

## 5. Shared support-engine behavior

- Camera visibility is view-frustum based; audio audibility is listener/distance/occlusion based and remains 360 degrees.
- Lighting and audio work is charged to the World or Gameplay domain that owns each source/effect.
- Audio uses near/far/very-far/inaudible zones, priority-based voice selection and environment-driven ambient layers.
- City ambience responds to settlement type, population/activity, weather and day phase; Audio and Lighting both consume the Earth Environment day/night event. Actual sound assets and city/world adapters remain pending.

## 6. Shared world coordinates

- Right-handed XYZ, metres.
- +X east, +Y up, +Z south; north is -Z.
- Sea datum: Y=0; below sea level Y<0; above sea level Y>0.
- Eye height remains a separate unresolved parameter.
- Scientific celestial positions require real observer location and timestamp; preview art anchors are not ephemerides.

## 7. Canonical documents

- NU-ADR-002: unified runtime calibration and engine governance.
- NU-ADR-003: engine domains and hierarchical rendering economy.
- NU-SPEC-007: camera visibility zones and temporary render policy.\n- NU-SPEC-008: spatial audio, audibility zones and environmental soundscape.
- PROJECT_INDEX.md: canonical project handoff and navigation.
- STATUS.md: implementation truth table and pending acceptance.

## 8. Acceptance boundary

JavaScript syntax and isolated runtime smoke checks have passed for the new allocation and camera-policy APIs. Browser UI execution, GitHub Pages deployment, target-device performance, true 3D object culling, terrain/building collision, measured renderer backlog and native desktop acceptance remain pending. Do not treat policy scaffolding as a production renderer.


## 9. Adrenaline Engine — heart visual asset contract

- **Asset authority:** S.S repository, `assets/adrenaline-heart-pixel-red.svg`.
- **Reference/trace record:** S.S `m-ss/docs/ADRENALINE-HEART-PIXEL-TRACE-002.md`.
- **Motion strategy:** S.S `m-ss/docs/ADRENALINE-HEART-REFERENCE-120F-002.md`.
- **Preview harness:** S.S `docs/adrenaline-heart-preview.html`.
- **Visual contract:** upright intact external pixel-art heart; black scene; red/crimson/pink-red palette; no sticker border, labels or background elements.
- **Timing contract:** 120 temporal frame slots over 4 seconds (30 FPS), one Y-axis revolution per 4 seconds, plus an independent 4 Hz pulse (16 beats per turntable loop).
- **Profiles:** baseline, stress, acute-stress, exertion and recovery.
- **Rendering boundary:** current asset is layered SVG with CSS pseudo-3D projection. It is not a true 3D mesh and is not yet connected to a production Adrenaline renderer.
- **Ownership rule:** S.S remains the canonical asset/documentation repository; NUGS registry records discovery and integration contract only. Do not duplicate or fork the canonical SVG in this registry.
