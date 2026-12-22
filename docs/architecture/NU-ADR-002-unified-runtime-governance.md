# NU-ADR-002 — Unified Runtime Calibration and Engine Governance

**Document ID:** NU-ADR-002  
**Status:** Implemented prototype; browser validation pending  
**Date:** 2026-12-22  
**Owner:** NUGS runtime architecture

## Decision
NUGS uses one central Resource Manager and one Engine Hub. The Resource Manager calibrates the host once, locks a normalized internal budget at 50% of its estimated device-capability score, and distributes that budget among registered engines. Engines must adapt their own work to the allocation; they must not independently recalibrate hardware.

The 50% value is an N.U scheduling budget, not a physical reservation of half the CPU/GPU, cores, RAM, or power. Browser APIs cannot reserve operating-system resources.

## Calibration and cache
- A valid cached profile is reused on reload for the same origin, path, browser/device identity and calibration version.
- Network connection type is excluded from hardware-profile identity. Network changes must not invalidate hardware calibration.
- A user-requested recalibration is explicit through `NUResourceManager.recalibrate()`.
- Cache expiry and browser storage availability remain graceful fallbacks.
- The profile is an estimate based on browser-visible signals, not a hardware benchmark guarantee.

## Budget and engine contract
- The manager owns the single stable budget and allocation table.
- The Engine Hub owns engine registration, lifecycle, errors and budget routing.
- Engines register once, receive `setBudget(budget)`, and adapt quality, update rate, optional features and resource use.
- No engine may create a second calibration loop.
- The current implementation is cooperative: it cannot forcibly stop arbitrary engine work or reserve physical CPU/GPU cores.
- Simulation time is independent from presentation quality and frame rate.

## Online and offline modes
- Offline/local mode must not require a server, CDN, account, telemetry or network license.
- In online mode, connection changes are runtime signals. They may trigger conservative presentation/asset choices, but must not trigger hardware recalibration.
- The Resource Manager exposes network tiers as signals. Network changes must not scale the global local-workload budget or recalibrate hardware; network-dependent assets/presentation adapt within their existing child allocations. Per-engine network-specific asset fallback and measured FPS control are future hardening tasks.
- Offline mode remains the baseline and must be fully usable without network access.

## Atmosphere integration
- The existing Atmospheric Foundation is registered in the existing Engine Hub as `atmosphere`.
- Its internal `sky` allocation is still supplied by the single Resource Manager; the hub registration is marked `resourceManaged:false` to avoid a duplicate budget account.
- Atmosphere CSS and JS are loaded by the launcher.
- Its visual root was initially hidden pending explicit scene activation approval. The product owner explicitly approved a visible observer-centered first-contact world on 2026-12-22 (NU-SPEC-007); the scene activation integration is now a required implementation task. Keep the same single atmosphere engine and budget path.
- Atmosphere remains the sole owner of sky, clouds, haze, scattering and horizon.

## Existing engine inventory
The launcher already registers language, game kernel, VR, stereo, anaglyph, audio, graphics, interaction and lighting. This decision does not create parallel engines. VR/stereo/anaglyph are presentation paths over one world; production native OpenXR and renderer backends remain future work.

## Offline-native direction
Keep the same engine contracts across browser and future Windows/Linux/macOS desktop hosts. Native adapters will supply filesystem, graphics, audio, input and XR implementations. The browser launcher is the current public test surface; it is not proof that desktop packaging is complete.

## Validation still required
1. Browser reload/cache reuse and explicit recalibration.
2. Network online/offline transitions without hardware recalibration.
3. Every registered engine receives bounded budgets and degrades safely.
4. Atmosphere initializes while remaining visually hidden.
5. GitHub Pages deployment and browser console verification.
6. Native offline build and desktop packaging are separate future milestones.


## Superseding domain-allocation policy
The single-manager, cache, cooperative-budget and Engine Hub principles in this ADR remain active. The former flat subsystem-weight model is an implementation detail, not the final domain-allocation policy. Domain ownership and parent budgets are specified by NU-ADR-003: World and Gameplay each receive 50% of the usable N.U budget at baseline; shared Camera work is charged to the relevant parent domain(s), and Language is a shared service rather than a third workload pool. Runtime migration to hierarchical parent/child accounting is implemented in candidate PR #9 (stacked on PR #4) with automated tests; it remains pending merge and browser/device acceptance. Main must not be described as migrated until the PR is merged.
