# NU-ADR-003 — Engine Domains, Rendering Economy and Camera Governance

**Document ID:** NU-ADR-003  
**Status:** Accepted architecture; hierarchical runtime migration in progress  
**Date:** 2026-12-22  
**Project:** NU-NUGS-001

## 1. Decision

N.U uses one Calibration Engine, one shared Language Engine, two rendering tiers, two workload domains within each tier, and one shared Camera Engine.

The Calibration Engine is the sole authority for calibration, resource allocation, monitoring and fixing. The default stable N.U rendering budget is 50% of the browser-estimated device capacity. This is a cooperative software budget, not a physical reservation of CPU/GPU cores, RAM, power or operating-system resources.

## 2. Calibration Engine and temporary entry policy

Until the background renderer and world are complete and user-facing rendering controls are ready, calibration is deliberately performed afresh on every page entry/reload. The entry sequence is: start the minimal host/runtime shell; sample browser-visible CPU concurrency, approximate memory, WebGL limits and reduced-motion capability; derive and lock the current N.U rendering budget at 50% of evaluated capacity; allocate hierarchically; then start engines.

The local profile cache remains available for diagnostics and controlled non-entry reuse, but normal page-entry boot intentionally bypasses the cached profile. Each refresh therefore carries the calibration workload. This is a temporary development policy, not the intended final user-controlled experience. Once the world/background renderer is complete, the owner can expose calibration cadence, cached-profile reuse, quality and render-distance controls. At that stage, repeated reloads should not force full calibration unless requested or invalidated by a meaningful host/runtime change.

Browser APIs do not expose exact GPU throughput or permit a reliable heavy benchmark in a hidden page. Current calibration is a capability estimate, not a stress test or OS-level reservation. Probe failures must fail soft and never block boot.

## 3. Hierarchical rendering economy

The stable rendering budget is allocated in two nested levels:
- Rendering tier split: 50% Macro Rendering, 50% Micro Rendering.
- Domain split inside each tier: 50% World, 50% Gameplay.

| Rendering tier | World domain | Gameplay domain | Tier total |
|---|---:|---:|---:|
| Macro Rendering | 25% of render budget | 25% of render budget | 50% |
| Micro Rendering | 25% of render budget | 25% of render budget | 50% |
| Total | 50% | 50% | 100% |

These are nested shares. The four leaf domains together equal 100% of the N.U rendering budget; they are not added on top of it. Engine children receive normalized portions of their parent leaf allocation. Unused allocation remains idle or may be temporarily lent only by Calibration Engine policy with a recorded cause and reclaim path.

Macro Rendering covers broad scene composition, distant/background world state, coarse environmental layers and high-level gameplay scene composition. Micro Rendering covers local visible detail, close-range effects, fine lighting, near-field audio/interaction presentation and detailed gameplay feedback. The same authoritative world/gameplay state feeds both tiers.

## 4. World and Gameplay domains

Each tier has two child domains:
- **World:** environmental factors not directly caused by a particular game: time, date, seasons, observer location, world events and historical observances, cosmos/celestial bodies, lighting, atmosphere/weather/clouds, environmental detail and ambient sound.
- **Gameplay:** factors applied directly to a running game: player and object interactions, game economies, actions/reactions, gameplay rules, objectives, progression, agents/behaviors and game events.

World owns one authoritative lighting policy and one atmosphere owner. Clouds are atmospheric phenomena. Duplicate ownership of lighting or sky layers is prohibited.

## 5. Camera Engine — shared assistance

Camera is a cross-domain helper, not a fifth budget pool. Four virtual camera workload entries charge camera work to macro/micro World and Gameplay leaves; camera receives separate World and Gameplay pool totals, and the same operation must never be charged twice.

Camera modes include first-person, third-person, 79-degree overhead, focus variants, cinematic and study. Each mode publishes a horizontal/vertical view frustum and a small pre-render guard band:
- **Visible:** inside the current camera frustum; eligible for visual rendering.
- **Prewarm:** outside the frustum but inside the guard band; eligible for bounded preparation.
- **Math-only:** outside the guard band or occluded; retain only minimal state/simulation calculations and submit no visual draw work.

First-person begins with a 45-degree horizontal view target. Third-person gives more of the character and nearby ground greater screen share; the horizon and upper sky occupy less of the frame. Overhead mode prioritizes ground/world-map content. Actual visibility must also respect occlusion and collision boundaries.

Camera must not enter solid terrain/buildings. The terrain/building collision and world-geometry engine is not yet defined; full collision enforcement is pending.

When render preparation cannot keep pace with movement, Gameplay may request a gradual, bounded motion-scale reduction. The Scene Experience currently forwards a render-pressure signal to the game kernel, whose physics eases the target scale only for bodies marked motionControlled; gravity and fixed simulation time remain unchanged. The actual renderer backlog/frame-pacing source and player-body wiring are still pending. The experience must feel like smooth focus/reading rather than a hitch and recover gradually; it must not corrupt simulation time or silently freeze the user.

## 6. Language Engine

Language is a shared service, not a rendering budget domain:
- English (en) is the unconditional project/site/runtime default.
- Browser locale, OS locale, geolocation and legacy preferences must not silently change the language.
- Persian (fa) is prohibited unless the user explicitly requests it.
- Other supported locales are opt-in.
- Core strings and dictionaries ship locally; no remote translation provider is required for boot.
- RTL is enabled only after explicit selection of an RTL locale.

## 7. Runtime mapping and accounting invariants

1. One Calibration Engine and one global profile.
2. One stable rendering budget; macro/micro each receive half.
3. Within each tier, World/Gameplay each receive half.
4. Child engines split only their parent's allocation; no flat global competition and no double counting.
5. Camera has no independent pool.
6. Language and platform services are shared support services, not extra rendering domains.
7. Network changes may lower network-dependent presentation quality but do not trigger hardware recalibration or change the baseline 50/50 rendering allocation.
8. Quality/detail/range/update rates are reduced before blocking or hanging.
9. Fixed simulation time remains independent of visual frame rate.
10. Browser-level measurements are estimates and cannot claim physical resource reservation.

## 8. Migration and acceptance

Map every existing Engine Hub module to one of the four leaf domains, or mark it as a shared non-rendering service. Register child engines with an explicit parent domain. Calibrate freshly on every normal page entry while this temporary policy is active. Test exact tier/domain splits, child caps, cache read path, network degradation and recovery. Validate camera frustum/guard-band classification and motion-governor behavior once real world objects and movement are connected. Confirm English boot under different browser locales; verify Persian is never automatic. Browser, mobile, performance and native-host tests must be reported separately.

## 9. Related documents

- `docs/architecture/NU-SPEC-007-camera-visibility-zones-and-temporary-render-policy.md`
- `docs/architecture/NU-ADR-002-unified-runtime-governance.md`
- `docs/architecture/NU-SPEC-001-first-contact-and-i18n.md`
- `docs/PROJECT_INDEX.md`
- `docs/STATUS.md`
