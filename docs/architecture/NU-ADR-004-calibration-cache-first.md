# NU-ADR-004 — Cache-First Calibration and Explicit Recalibration

**Document ID:** NU-ADR-004  
**Status:** Accepted; launcher change applied; browser acceptance pending  
**Date:** 2026-12-23  
**Owner:** NUGS runtime architecture  
**Supersedes:** NU-ADR-002 temporary calibration-on-entry policy

## Decision

A normal NUGS page entry must reuse a valid cached device profile. It must not force a new hardware capability estimate on every reload.

The Resource Manager cache remains keyed to the current site origin/path and available browser/device identity fields, and remains subject to its configured time-to-live. A cache miss, expired profile, or environment-key mismatch may cause a fresh estimate. Network quality is not part of hardware-profile identity and network changes must not trigger hardware recalibration.

## Explicit recalibration

A fresh calibration after a valid profile exists is allowed only after an explicit user action. The existing `NUResourceManager.recalibrate()` method is the single forced recalibration path: it clears the saved profile and measures again. A future settings control must invoke this method only after the user requests recalibration.

## Runtime behavior

- First visit or invalid/missing cache: perform one fresh estimate and save the profile when storage is available.
- Reload with a valid cache: reuse it; do not run the hardware probe again.
- Network change: adapt network-sensitive quality/assets only; do not recalibrate hardware or alter the baseline allocation hierarchy.
- Explicit recalibration: clear and replace the cached profile.
- Storage unavailable: continue safely with a fresh in-memory estimate; do not block startup.

The 50% N.U budget remains a cooperative software budget, not a physical reservation of host resources.

## Acceptance checks

1. First visit with empty storage reports calibration source `fresh`.
2. Reload with the same environment and valid storage reports source `cache`.
3. Network online/offline transitions do not change calibration source to `fresh` and do not rerun the capability probe.
4. Explicit `recalibrate()` produces a fresh profile and updates the cache.
5. Changed origin/path/device identity or expired TTL causes a cache miss and fresh estimate.
6. GitHub Pages behavior is manually verified in a real browser; automated syntax checks alone do not prove cache reuse.

## Implementation record

- `index.html` now calls `manager.calibrate({reason:"page-entry-cache-policy"})` without `force:true`.
- The Resource Manager's existing cache and explicit `recalibrate()` implementation are reused; no parallel calibration engine or cache was introduced.
- Manual browser acceptance is recorded in `docs/NU-TEST-003-calibration-cache.md`.
