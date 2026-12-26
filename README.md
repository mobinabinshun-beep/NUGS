# N.U — NUGS Development Launcher

**Project:** N.U (Niroo / N.U)  
**Repository:** [mobinabinshun-beep/NUGS](https://github.com/mobinabinshun-beep/NUGS)  
**Public first-contact page:** [N.U Launcher](https://mobinabinshun-beep.github.io/NUGS/)  
**Default language:** English  
**Product direction:** Offline-first local game runtime for personal computers.

NUGS is the public development launcher and integration surface for N.U. The current Entry Gate source contains a fixed entry window, two coincident static square elements, and three pinned A/B/C markers; the square-loader motion is not yet active, and deployed browser visual acceptance remains pending. The unified current-state and continuation record is [NUGS Entry Loader — Unified State](docs/NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md). The ground-contact meaning of the baseline is owned by [NUGS-GROUND-BASELINE-001 in Documentation](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-GROUND-BASELINE-001-fa.md); NUGS records implementation geometry and verification only. A separate GPU-backed deep-space preview is available at [Cosmos Lab](https://mobinabinshun-beep.github.io/NUGS/cosmos.html). Neither page is the finished native desktop game/runtime.

## Start here (team handoff)

- **N.U Game Studio (product workbench):** [Integrated product architecture, repository boundaries, file map and implementation roadmap](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-INTEGRATED-STUDIO-ARCHITECTURE-001-fa.md). The single Studio entrypoint is `studio/index.html`; this dossier links canonical specialist repositories instead of copying their code or data.

1. Read [Project Index](docs/PROJECT_INDEX.md).\n2. For the current Entry Loader state and motion-history reconciliation, read [NUGS Entry Loader — Unified State](docs/NUGS-ENTRY-LOADER-UNIFIED-STATE-fa.md).
2. Read [Implementation Status](docs/STATUS.md).
3. Read [Offline-first Architecture Decision](docs/architecture/NU-ADR-001-offline-native-first.md).
4. Read [Native Core README](native/README.md).\n5. Try [N.U Cosmos Lab](https://mobinabinshun-beep.github.io/NUGS/cosmos.html) and read [NU-TEST-002](docs/NU-TEST-002-cosmos-preview.md).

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


## هویت و ارجاع پایدار مخزن — NU-REPO-LINK-001

- شناسه مخزن: `NU-REPO-PROD-001`
- رجیستر هویت، نقش، مسیر canonical و روابط بین‌مخزنی: [NU-REPO-LINK-001 در Documentation](https://github.com/mobinabinshun-beep/Documentation/blob/main/01-REGISTERS/REPOSITORY-DOCUMENTATION-ARCHIVE-LIBRARY-LINK-REGISTER-001-fa.md).
- نسخهٔ مستقل نگهداری در Archive: [Registry mirror](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/blob/main/04-OPERATIONAL-EVIDENCE/REPOSITORY-LINK-REGISTER-001-fa.md).
- این شناسه به نام/وجود فعلی مخزن وابسته نیست و پس از حذف یا تغییر نام، برای بازیابی اسناد و snapshotها حفظ می‌شود.


## Current calibration loader handoff — 2026-12-26

- Current implementation and next-team handoff: [NUGS-CALIBRATION-LOADER-IMPLEMENTATION-001](docs/NUGS-CALIBRATION-LOADER-IMPLEMENTATION-001-fa.md).
- Cold reusable snapshot (entry window and box animation stored separately): [NUGS-CALIBRATION-LOADER-001](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/tree/main/04-RECOVERED-SOURCES/NUGS-CALIBRATION-LOADER-001).
- The loader now runs on page open; English is default, EN/FA preference persists, and Enter World appears after browser load plus one full calibration cycle. The destination is currently a black-stage placeholder; 360-degree celestial rendering is delegated to the next team member.


## حاکمیت توسعه — فقط main

- پروتکل canonical: [NUGS-MAINLINE-ONLY-001 v1.0.0](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project./blob/main/01-PROTOCOL-REGISTRY/NUGS-MAINLINE-ONLY-001-fa.md) — OWNER-DIRECTED / RATIFIED / ACTIVE.
- سیاست اجرایی مخزن: [NU-POLICY-001](docs/NU-POLICY-001-main-only-no-clones.md).
- تنها شاخهٔ توسعه `main` است. branch، clone، fork، worktree، mirror یا PR موازی ساخته نمی‌شود.
- رخداد ثبت‌شده: `NUGS-WORKFLOW-001`؛ PR #47 و شاخهٔ مرتبط در HOLD تاریخی‌اند و بدون دستور صریح مالک حذف یا ادغام نمی‌شوند.
