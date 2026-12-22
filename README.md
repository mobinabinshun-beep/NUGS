# N.U — NUGS Development Launcher

**Project:** N.U (Niroo / N.U)  
**Repository:** [mobinabinshun-beep/NUGS](https://github.com/mobinabinshun-beep/NUGS)  
**Public first-contact page:** [N.U Launcher](https://mobinabinshun-beep.github.io/NUGS/)  
**Default language:** English  
**Product direction:** Offline-first local game runtime for personal computers.

NUGS is the public development launcher and integration surface for N.U. The GitHub Pages build currently opens to an intentionally blank black surface while the runtime initializes invisibly; it is **not** yet the finished native desktop game/runtime.

## Start here (team handoff)

1. Read [Project Index](docs/PROJECT_INDEX.md).
2. Read [Implementation Status](docs/STATUS.md).
3. Read [Offline-first Architecture Decision](docs/architecture/NU-ADR-001-offline-native-first.md).
4. Read [Native Core README](native/README.md).

## Native foundation

The first dependency-free Rust foundation lives in `native/`.

```sh
cd native
cargo test
cargo build --release
```

The native crate currently provides world/entity storage, fixed-step clock, basic gravity integration, AABB overlap checks, mission progress, local asset path validation, camera data, and host-backend traits. It does not yet include production rendering, collision response, audio drivers, OpenXR integration, or desktop installers.

## Architecture principles

- N.U-owned code; no source-tree copying from legacy repositories.
- One platform-neutral simulation; browser/native hosts are adapters.
- Local assets and save data; no mandatory cloud/CDN/network dependency.
- English-first runtime document (the current first-contact viewport is intentionally blank) with bundled locale dictionaries.
- Renderer-independent N.U lighting core with bounded light selection and shadow scheduling; actual lighting requires a renderer backend.
- Mono/stereo/anaglyph/XR are output modes over one authoritative world.
- Resource budgets are cooperative scheduler values, not hardware reservations.

## Current development status

See [docs/STATUS.md](docs/STATUS.md). Do not claim a capability is complete unless its backend and tests are present and verified.


## Documentation and source recovery

Use the canonical [documentation and recovery registry](docs/ARCHIVE-INDEX.md) (`NU-DOC-REGISTRY-001`) to locate authoritative specifications, implementation notes, and source archives. The current baseline source snapshot is [NU-ARCHIVE-001](docs/archive/NU-ARCHIVE-001-source-baseline.md). Future source changes must follow the before/after archival procedure in the registry.
