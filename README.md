# N.U — NUGS Browser-First World Runtime

**Project:** N.U (Niroo / N.U)  
**Repository:** [mobinabinshun-beep/NUGS](https://github.com/mobinabinshun-beep/NUGS)  
**Public first-contact page:** [N.U World Prototype](https://mobinabinshun-beep.github.io/NUGS/)  
**Default interface language:** English  
**Product direction:** Browser-first observer-centered world experience; offline-first shared runtime; desktop/XR parity later.

NUGS is the current website entry and integration host for the N.U world experience. The approved first-contact direction is no longer a blank black page: the visitor enters an observer-centered world prototype with camera controls and atmospheric/celestial presentation. The current source implementation remains a CSS/SVG panorama prototype, not a production 3D renderer, scientific astronomy engine or completed Earth simulation. GitHub Pages deployment and browser/device acceptance must be verified separately.

## Start here — team handoff

1. [Project Index](docs/PROJECT_INDEX.md) — canonical navigation and ownership.
2. [Implementation Status](docs/STATUS.md) — verified current state and known gaps.
3. [NU-PLAN-001 Master Engineering Roadmap](docs/NU-PLAN-001-development-roadmap.md) — global development sequence and exit gates.
4. [NU-PLAN-002 World First-Contact Mission](docs/NU-PLAN-002-world-first-contact-mission.md) — browser world delivery plan.
5. [NU-SPEC-007 World Experience](docs/architecture/NU-SPEC-007-world-experience.md) — product contract, player, atmosphere, cosmos and ocean.
6. [NU-SPEC-008 World Child Domains](docs/architecture/NU-SPEC-008-world-subengines-and-budget-routing.md) — engine ownership, nested budgets and reference code.
7. [Offline-first Architecture Decision](docs/architecture/NU-ADR-001-offline-native-first.md).
8. [Unified Runtime Governance](docs/architecture/NU-ADR-002-unified-runtime-governance.md) and [Engine Domain/Budget Architecture](docs/architecture/NU-ADR-003-engine-domain-and-budget-architecture.md).
9. [Native Core README](native/README.md).

## Player's first-contact world

- The Player is the observer at the local world origin, not at Earth's physical center.
- The first orientation is true north and Polaris when it is astronomically valid for the observer.
- The distant cosmos remains present through day and night; the translucent atmosphere controls scattering and visibility.
- Sky phases are derived from UTC, observer location and solar geometry. Weather inputs are optional and provenance-aware.
- Ocean semantics are defined: sea level Y=0m, underwater Y<0, open-water horizon, waves, underwater optics and staged water cycle.
- Land/terrain art direction and production rendering remain incomplete. Do not present placeholder CSS shapes as real terrain.

## Architecture principles

- N.U-owned code; no source-tree copying from legacy repositories.
- One platform-neutral authoritative simulation; browser/native hosts are adapters.
- One Engine Hub for lifecycle and one Resource Manager/Calibration authority for budgets.
- Baseline World/Gameplay budget split is 50/50. Child budgets are nested inside their parent; never create a third Camera pool. The one Camera consumes World-facing and Gameplay-facing attribution slices.
- Atmosphere owns sky scattering, cloud/haze/horizon pixels; Celestial owns astronomical objects; Lighting has one owner and includes the Sky Phase Controller.
- Local assets and save data; no mandatory cloud/CDN/network dependency. Location and live weather require explicit consent and offline-safe fallback.
- English is the default interface language; bundled localization keys are used. PR #9 removes the forced-English startup override so an explicitly saved locale can persist; this candidate is not merged yet.
- Renderer quality may reduce visual detail, never authoritative simulation time or world state.
- Resource budgets are cooperative scheduler values, not OS-level CPU/GPU reservations.

## Native foundation

The first dependency-free Rust foundation lives in `native/`.

```sh
cd native
cargo test
cargo build --release
```

The native crate currently provides world/entity storage, fixed-step clock, basic gravity integration, AABB overlap checks, mission progress, local asset path validation, camera data and host-backend traits. It does not yet include production rendering, collision response, audio drivers, OpenXR integration or desktop installers.

## Current development status

The active review stack is:
- [PR #8 — product contract and team documentation](https://github.com/mobinabinshun-beep/NUGS/pull/8).
- [PR #4 — Sprint 0 gravity and required boot stabilization](https://github.com/mobinabinshun-beep/NUGS/pull/4).
- [PR #9 — hierarchical budgets and scene hardening, stacked on PR #4](https://github.com/mobinabinshun-beep/NUGS/pull/9).

All remain unmerged. PR #9's latest recorded CI run #140 passed JavaScript checks, localization/budget regressions, celestial XML validation, Rust tests and release build. Browser visual, mobile and offline deployment acceptance remain pending.

See [docs/STATUS.md](docs/STATUS.md). Do not claim a capability is complete unless its backend, tests and acceptance evidence are present.
