# N.U — NUGS Development Launcher

**Project:** N.U (Niroo Universe)  
**Repository:** This public NUGS development repository  
**Public first-contact page:** https://mobinabinshun-beep.github.io/NUGS/  
**Public preview:** https://mobinabinshun-beep.github.io/NUGS/cosmos.html  
**Product direction:** Offline-first local game runtime for personal computers.

NUGS is the public development launcher and integration surface for N.U. The current Entry Gate contains a fixed entry window, two coincident static square elements, and three pinned A/B/C markers. The square-loader motion is not active, and deployed browser visual acceptance remains pending. The current public implementation state is documented in this repository's local `docs/` directory.

## Start here

1. Read [Project Index](docs/PROJECT_INDEX.md).
2. Read [Entry Loader — Unified State](docs/NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md).
3. Read [Implementation Status](docs/STATUS.md).
4. Read [Offline-first Architecture Decision](docs/architecture/NU-ADR-001-offline-native-first.md).
5. Read [Native Core README](native/README.md).
6. Try [N.U Cosmos Lab](https://mobinabinshun-beep.github.io/NUGS/cosmos.html) and read [NU-TEST-002](docs/NU-TEST-002-cosmos-preview.md).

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
- Renderer-independent N.U lighting core with bounded light selection and shadow scheduling; actual lighting requires a renderer backend.
- Mono/stereo/anaglyph/XR are output modes over one authoritative world.
- Resource budgets are cooperative scheduler values, not hardware reservations.

## Current development status

See [docs/STATUS.md](docs/STATUS.md). Do not claim a capability is complete unless its backend and tests are present and verified.

## Development workflow

Changes to this repository are made directly and sequentially on its existing `main` branch. Do not create parallel development paths. Read the current project status and relevant specifications before editing, verify each write by reading the file back, and stop for owner direction if a safe direct update to `main` is not possible.

This public repository contains only public product information and local project documentation. Internal governance records, private repository names, infrastructure maps, access details, and operational evidence are maintained outside public repositories and are not linked here.


## مرجع یگانهٔ مستندات NUGS

تمام مستندات NUGS فقط در [مخزن Documentation](https://github.com/mobinabinshun-beep/Documentation) نگهداری و اصلاح می‌شوند. پیش از هر کار مستنداتی، [NUGS-DOCUMENTATION-SINGLE-SOURCE-001](https://github.com/mobinabinshun-beep/Documentation/blob/main/00-START-HERE/NUGS-DOCUMENTATION-SINGLE-SOURCE-001-fa.md) و [دستورالعمل عامل‌ها](https://github.com/mobinabinshun-beep/Documentation/blob/main/AGENTS.md) را بخوانید. این مخزن فقط می‌تواند به سند canonical ارجاع دهد؛ نسخهٔ کامل موازی نسازید. تغییرات فقط روی `main` موجود و بدون branch/PR موازی انجام می‌شوند.
