# NU-ADR-003 — Engine Domain and Budget Architecture

**Document ID:** NU-ADR-003  
**Status:** Accepted target architecture; runtime migration pending  
**Date:** 2026-12-22  
**Project:** NU-NUGS-001  
**Owner:** NUGS runtime architecture

## 1. Decision summary

N.U has one central Calibration Engine, one shared Language Engine, two primary workload domains (World and Gameplay), and one shared cross-domain Camera Engine.

The Calibration Engine governs all resource policy. At baseline, the usable N.U cooperative workload budget is divided equally:
- World Engine: 50%.
- Gameplay Engine: 50%.

Camera has no independent third budget. Camera work is attributed to World, Gameplay or both according to the source data and processing being consumed. Language is a shared service and is not counted as a third 50% workload domain.

This is an internal cooperative scheduling policy. It does not reserve physical CPU/GPU cores, RAM, power or operating-system resources.

## 2. Calibration Engine — central authority

The Calibration Engine is responsible for:
- Host capability estimation and calibration.
- Reusing a valid cached profile and recalibrating only when required or explicitly requested.
- Establishing the usable N.U workload budget after accounting for essential host/runtime safety overhead.
- Allocating and monitoring domain and child-engine budgets.
- Detecting overload, applying quality/update-rate reductions, and coordinating recovery/fixing.
- Recording allocation changes, reasons, errors and recovery state.

No child engine may independently benchmark/calibrate the host or create a competing global budget. Engines report workload/health signals and obey the allocations supplied by the central manager.

## 3. Language Engine — shared project service

The Language Engine provides one localization service to the website, launcher, runtime and all engines.

Policy:
1. English (en) is the unconditional project and website default.
2. Browser language, operating-system language, geolocation and stored legacy preferences must not silently select another language.
3. Persian (fa) is prohibited as an automatic default and may be activated only after an explicit user request.
4. Other supported languages are opt-in. Detection may inform a suggestion but cannot silently change the active language.
5. All user-facing strings use stable localization keys; engines do not embed their own language defaults.
6. Locale dictionaries ship locally. Core launch, menus, saves and gameplay must not depend on a remote translation service.
7. RTL direction is applied only when an RTL locale is explicitly selected.

The current supported locale inventory remains defined by NU-SPEC-001.

## 4. World Engine — 50% baseline domain

World Engine owns persistent environmental and world-context simulation/presentation. Its baseline parent allocation is 50% of the usable N.U budget.

Child domains:
- **Time, calendar, seasons and observer location:** local/world time abstractions, date, season and observer context. Scientific location/time calculations must distinguish real data from visual approximations.
- **World events and historical observances:** scheduled world events, anniversaries and historically grounded observances, with provenance/time-zone rules where relevant.
- **Cosmos and celestial bodies:** astronomical/world-sky state and celestial object data.
- **Lighting:** ambient, directional, point, spot and other world illumination policy. There must be one authoritative lighting owner; do not duplicate lighting sub-engines.
- **Atmosphere and weather:** sky, haze, scattering, clouds, precipitation and atmospheric particles. Clouds are atmospheric phenomena and belong here, not under celestial bodies.
- **Environmental detail:** world/environment detail, visibility and quality levels, subject to the parent budget.
- **Ambient sound:** environmental audio state and soundscape cues. Shared audio-device/output infrastructure remains a platform service; world ambience content belongs to World.

World child engines receive bounded portions of the World parent budget. Their allocations must sum to no more than the World allocation.

## 5. Gameplay Engine — 50% baseline domain

Gameplay Engine owns the playable simulation and game-specific experience.

Child domains:
- Player and world interactions.
- Game economies and exchange/resource rules.
- Actions, reactions and event consequences.
- Gameplay rules, objectives, progression and state.
- Behavior, agents and game logic.
- Game events and experience orchestration.

Gameplay child engines receive bounded portions of the Gameplay parent budget. Their allocations must sum to no more than the Gameplay allocation.

## 6. Camera Engine — shared cross-domain service

Camera is a single shared service. It has no separate fixed percentage and must not create a third pool or duplicate the World/Gameplay budgets.

Its work is attributed as follows:
- World-facing camera work (environment panorama/projection, celestial and atmosphere view, world visibility) is charged to World.
- Gameplay-facing camera work (player follow, gameplay targeting, interaction framing and game-specific camera logic) is charged to Gameplay.
- A camera operation that serves both domains may be split by measured/estimated work weights, but the same work must never be charged twice.

Camera modes are extensible. Initial named modes include:
- First-person.
- Third-person.
- Overhead with a 79-degree target angle.
- Focus-first-person and focus-third-person.
- Cinematic.
- Study/read mode.
- Future modes may be added through the same Camera Engine contract.

The camera may request quality/visibility changes, but Calibration Engine remains the authority over final budgets and safety limits.

## 7. Platform and core services

Host adapters, filesystem, windowing, input-device access, graphics/audio device backends, persistence and networking transport are platform/core services. They do not become additional World or Gameplay domains merely because they support those domains.

Their unavoidable runtime overhead is accounted for before calculating the usable N.U workload budget. Optional work must be explicitly budgeted and attributed to its consuming domain. Online transport quality may reduce network-dependent presentation/asset work, but network changes must not trigger hardware recalibration.

## 8. Hierarchical accounting invariants

1. One calibration profile and one authoritative global budget.
2. Baseline World + Gameplay allocations equal 100% of the usable N.U budget (50% each).
3. Child allocations are nested within their parent and never added again to the global total.
4. Camera has no standalone allocation; its work is attributed to one or both parent domains.
5. Language is a shared service with bounded overhead, not a third workload domain.
6. Any temporary rebalance is performed only by Calibration Engine, has a recorded cause and duration/condition, respects safety floors/caps, and returns to 50/50 when the condition clears.
7. If one domain is idle, unused capacity may be lent temporarily to the other only under Calibration Engine control; baseline ownership remains 50/50 and borrowed capacity is reclaimable.
8. Quality reduction, optional-feature suspension and update-rate adaptation are preferred over blocking/hanging the experience.
9. Simulation correctness/time must not be changed merely to preserve visual frame rate.
10. No engine may claim physical CPU/GPU/RAM reservation from browser-level measurements.

## 9. Migration and acceptance plan

The architecture is accepted as the target contract. Existing implementations are not presumed to satisfy hierarchical accounting until migrated and tested.

Required sequence:
1. Inventory existing Engine Hub registrations and Resource Manager subsystem IDs.
2. Map every module to Calibration, Language, World, Gameplay, shared Camera or platform/core service.
3. Add explicit parent-domain allocation and child-budget routing. Ensure child weights normalize within the parent instead of competing in one flat global pool.
4. Attribute Camera work to World/Gameplay without duplicate accounting.
5. Verify English boot under different browser locales and with legacy Persian preferences; verify Persian only after explicit request.
6. Add automated tests for exact baseline split, nested child caps, borrowing/reclaim, temporary rebalancing, camera attribution and no double counting.
7. Verify cache reuse, explicit recalibration, online/offline transitions and safe degradation.
8. Validate browser and native hosts separately; do not infer desktop acceptance from browser tests.

## 10. Related canonical documents

- docs/architecture/NU-ADR-002-unified-runtime-governance.md — calibration, cache, single manager and Engine Hub governance.
- docs/architecture/NU-SPEC-001-first-contact-and-i18n.md — first-contact and localization rules.
- docs/PROJECT_INDEX.md — project handoff and navigation.
- docs/STATUS.md — implementation status and remaining migration work.
