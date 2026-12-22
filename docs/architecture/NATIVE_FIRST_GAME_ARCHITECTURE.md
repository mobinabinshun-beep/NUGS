# N.U Native-First Game Architecture

## Binding product requirement
The long-term deliverable is an installable, fully offline game/runtime for personal computers. The browser build is a development shell and must not become the owner of game state or platform services.

## What was implemented in this milestone
- `src/core/nu-game-kernel.js`: first-party, platform-neutral JavaScript kernel with entity/component world, fixed-step simulation, basic gravity/bounds physics, gameplay rules and mission objectives, behavior hooks for AI, animation state machine, camera rig, local asset catalog, save-store adapter, and UI localization model.
- `src/platform/nu-platform-adapter.js`: explicit host contract for capabilities, local asset I/O, save I/O, renderer, audio, XR and input. Native and browser adapters must implement this contract independently.
- `src/engines/*`: browser adapters for WebXR, stereo/anaglyph output, Web Audio, WebGL capability/quality and DOM/Gamepad input.
- `src/runtime/nu-engine-hub.js`: engine lifecycle and cooperative budget management.
- `tests/native-game-kernel.test.html`: behavioral smoke tests for the new kernel.
- `index.html`: English-first labels and loading/registration of the kernel.

## Architectural rules
1. The game kernel owns world state and deterministic simulation. UI, browser, operating system and rendering backends do not own game rules.
2. Simulation uses a fixed timestep. Rendering may skip or interpolate frames but must not speed up or slow down gameplay.
3. Physics, AI, gameplay, animation and mission systems run as simulation systems in a defined order.
4. Rendering is an adapter. Graphics quality can be reduced without changing simulation state.
5. Mono, stereo, anaglyph and VR are output modes over the same world state. Do not duplicate the world simulation for each eye.
6. Assets must be declared in a local manifest. Runtime network fetching is not a requirement for base gameplay.
7. Save data uses a host-provided local storage adapter and a schema version. Cloud save is optional and must never be required.
8. Browser APIs belong only in browser adapters. Native adapters will use OS APIs and must not require DOM, WebXR, Web Audio or WebGL.
9. No CDN, mandatory analytics, remote configuration, online activation or required cloud service.
10. The resource manager's percentages are internal cooperative budgets, not hard reservations of OS CPU/GPU resources.

## Native implementation direction
- Windows: native host with OpenXR plus a chosen graphics/audio/input backend.
- Linux: native host with OpenXR and Vulkan or another supported graphics backend; audio/input through platform adapters.
- macOS: native host with platform-appropriate graphics/audio/input backends; XR capability depends on supported hardware/runtime.
- Shared simulation/gameplay kernel remains platform-neutral.
- Package all required executable code, assets, fonts, shaders, locale data and configuration locally.
- Offline installation, first launch, save/restore and gameplay must be tested with network physically disabled.

## Important scope boundary
This milestone establishes first-party foundations and contracts. It is not yet a complete production game engine:
- Physics is a deliberately small starter implementation (gravity and axis-aligned bounds), not a full rigid-body solver.
- AI is a behavior registration/update framework, not navigation or a complete NPC planner.
- Graphics has no full scene renderer yet.
- Stereo/anaglyph require a real renderer/compositor adapter.
- VR requires a supported device/runtime and a renderer bound to the XR frame loop.
- Audio currently provides a browser context adapter, not a finished spatial audio mixer.
- Native host adapters and installable Windows/Linux/macOS packages are future implementation milestones.

## Validation
Open `tests/native-game-kernel.test.html` in a browser to run smoke tests. A passing page is not a substitute for CI, native builds, performance profiling, or hardware testing. Record actual test results before claiming production readiness.
