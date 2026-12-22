# N.U / NUGS — Implementation Status

**Document ID:** NU-STATUS-001  
**Last updated:** 2026-12-22  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**Public entry:** https://mobinabinshun-beep.github.io/NUGS/

| Area | Current state | Truthful boundary |
|---|---|---|
| First-contact page | Minimal pure-black empty surface; runtime boots invisibly; no UI or decorative content | GitHub Pages deployment is asynchronous; verify deployed Pages URL and browser console |
| Language engine | 11 locale codes; common launcher strings extended with local translations | Not every arbitrary game-content string is translated; no remote provider is required |
| Resource calibration | Browser capability estimate and internal 50% budget | Not OS-level CPU/GPU reservation |
| Engine hub | Module registration, lifecycle, cooperative budget routing | Production lifecycle hardening remains |
| JS game kernel | World, fixed simulation, basic physics, gameplay, AI hooks, animation state, camera, asset catalog, save adapter, UI model | Prototype/reference implementation |
| VR / stereo / anaglyph | WebXR session adapter and output/compositor contracts | No complete native OpenXR or production renderer |
| Audio / graphics / interaction | Browser host adapters | Native device backends not yet implemented |
| Lighting | Browser JS and dependency-free native Rust cores; five light kinds, validated data, deterministic selection, layer masks, central budget and bounded shadow scheduling; JS core registered in Engine Hub | GPU shaders, PBR, shadow maps/cascades and native graphics-device backend remain unimplemented; CI for JS tests passed on commit 80a8cfd; native Rust lighting tests added and awaiting CI |
| Native Rust core | Dependency-free world, fixed clock, gravity integration, AABB overlap, mission progress, asset manifest validation, camera, backend traits | Initial foundation only; native tests, release build, and JavaScript syntax checks passed in GitHub Actions for commit 49a6434 |
| Native persistence | Host file-store interface only | Versioned serialization, atomic save slots, migration and recovery remain |
| Native rendering | Graphics device trait | Vulkan/Direct3D/Metal backend and renderer remain |
| Native audio/input/XR | Host traits | WASAPI/CoreAudio/PipeWire, SDL/native input and OpenXR implementations remain |
| Desktop packaging | Not implemented | Windows/Linux/macOS installers remain future work |
| Offline acceptance | Requirement and ADR documented | Must be tested with network disabled |

## Latest work record (2026-12-22)

- Confirmed `index.html` is a pure black, empty first-contact surface with `lang=en`, `dir=ltr`; runtime starts invisibly and explicitly sets English. No visible Persian text or controls are present in the page source.
- Strengthened the lighting scheduler: zero budget means zero selected lights; shadow workload scales with N.U budget; deterministic tie-breaks; batch capacity validation; renderer cleanup guard.
- Added `native/src/lighting.rs`, a dependency-free Rust lighting policy core exported from `native/src/lib.rs`; it includes four unit tests and is designed to work without GPU/network/browser.
- Updated `tests/nu-lighting-engine.test.js` to cover the added budget and validation cases. GitHub Actions execution must be checked before calling tests passed.
- Canonical team handoff remains the English README, project index, status and architecture specs. Persian-named architecture notes are supplemental documentation, not the launcher UI.

## Next implementation order

1. Verify blank black first-load page and silent runtime boot in deployed GitHub Pages.
2. Run native CI; fix compiler/test failures before extending the core.
3. Add versioned local save format, migration, atomic writes and recovery.
4. Implement deterministic collision response and event scheduling.
5. Implement native filesystem, input, audio, graphics, XR and window adapters.
6. Build renderer and asset pipeline; connect mono/stereo/anaglyph/XR.
7. Package a no-network desktop build and test installation, saves, and launch with network disabled.
