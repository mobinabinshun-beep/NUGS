# NU-ADR-002 — Unified Runtime Calibration and Engine Governance

**Document ID:** NU-ADR-002  
**Status:** Implemented prototype; browser validation pending  
**Date:** 2026-12-22  
**Owner:** NUGS runtime architecture

## Decision

NUGS uses one central Calibration/Resource Manager and one Engine Hub. The Resource Manager estimates browser-visible host capability, establishes the stable N.U rendering budget at 50% of evaluated capacity, and allocates it through the hierarchical policy in NU-ADR-003. The Engine Hub owns engine registration, lifecycle, errors and budget routing.

This is a cooperative software budget, not a physical reservation of CPU/GPU cores, RAM, power or operating-system resources. Browser APIs cannot reserve operating-system resources.

## Temporary calibration-on-entry policy

Until the background renderer and world are complete and user-facing calibration/render controls are available, the normal launcher boot forces a fresh capability estimate on every page entry/reload. The normal entry path intentionally bypasses the valid local profile cache and overwrites it with the latest profile.

This repeated calibration burden is temporary. After the world/background renderer is complete, the intended user-facing policy is cached-profile reuse on unchanged environments, with recalibration on explicit request or meaningful profile invalidation. The cache implementation remains available for controlled reuse and diagnostics.

The browser probe uses logical CPU concurrency, approximate device memory, WebGL limits and reduced-motion preference. It is not a GPU stress benchmark and must fail soft. It cannot measure or reserve exact hardware throughput.

## Budget and engine contract

- The stable rendering budget is split 50/50 between Macro Rendering and Micro Rendering.
- Each tier is split 50/50 between World and Gameplay.
- Each of the four leaf domains therefore owns 25% of the stable rendering budget before its child engines divide that parent allocation.
- Engines register under an explicit parent domain. There is no flat global competition between unrelated engines.
- Shared Camera work is charged through four virtual camera workload entries across the macro/micro World/Gameplay leaves. Camera has no independent pool.
- Language is a shared service outside the rendering budget.
- Engines receive a budget callback and adapt quality, update rate and optional features. No engine may create a second hardware calibration loop.
- Fixed simulation time remains independent of presentation quality and frame rate.

## Online and offline modes

Offline/local mode must not require a server, CDN, account, telemetry or network license. Network changes are quality and asset-delivery signals; they do not trigger hardware recalibration and do not alter the baseline hierarchical 50/50 allocations. Network-sensitive engines may select lighter assets or lower network-dependent presentation quality.

Quality/detail/range/update rates should be reduced before blocking or hanging. Network conditions must not change simulation rules or fixed simulation time.

## Atmosphere and world integration

Atmosphere and Celestial are registered through the existing Engine Hub under the macro-world domain. Lighting, audio and graphics presentation are mapped under micro-world. Their current visual and rendering capabilities remain prototype-level; receiving a budget does not imply a production GPU renderer exists.

## Language policy

English (en) is the unconditional project/site/runtime default. Browser locale, OS locale and stored preferences must not silently switch language. Persian (fa) is enabled only after an explicit user request. Other locales are opt-in. See NU-SPEC-001.

## Validation still required

1. Browser reload confirms a fresh calibration event on every normal entry.
2. Hierarchical split and child-budget assertions pass in browser tests.
3. Network online/offline transitions preserve the base allocation ratios.
4. Every registered engine receives a bounded parent allocation and degrades safely.
5. Camera view-zone classification, real render backlog and movement-governor integration are validated when the world renderer exists.
6. GitHub Pages deployment, browser console, desktop/mobile performance and native-host behavior are checked separately.
