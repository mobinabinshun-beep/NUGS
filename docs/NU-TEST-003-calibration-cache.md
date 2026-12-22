# NU-TEST-003 — Calibration Cache-First Acceptance

**Document ID:** NU-TEST-003  
**Status:** Manual browser acceptance pending  
**Date:** 2026-12-23  
**Related decision:** NU-ADR-004  
**Target:** https://mobinabinshun-beep.github.io/NUGS/

## Purpose

Verify that normal page entry reuses a valid device profile and does not repeat hardware calibration on every reload.

## Manual test

1. Open the site in a browser profile with site storage cleared, then reload once.
2. In the browser console, inspect `window.NUResourceManager.getStatus()`. Expected: `calibrationSource === "fresh"`.
3. Reload the page without clearing site storage.
4. Inspect the same status again. Expected: `calibrationSource === "cache"`.
5. Switch the browser offline/online or change network quality, then inspect status. Expected: the calibration source remains `cache`; network adaptation must not force a fresh hardware profile.
6. Call `window.NUResourceManager.recalibrate()` from the console as an explicit test action. Expected: a fresh profile is measured and `calibrationSource === "fresh"`.
7. Reload again. Expected: the newly saved profile is reused and source returns to `cache`.

## Pass criteria

All expected sources match, startup remains functional, and no repeated hardware probe occurs on ordinary reload. If browser storage is blocked, startup may use a fresh in-memory estimate; that is a safe fallback, not a cache-pass.

## Current result

Not yet run against the deployed GitHub Pages site. Do not mark accepted until the owner completes the browser steps and reports the result.
