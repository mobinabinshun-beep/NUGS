# NU-TEST-005 — Entry Window and Box Calibration Loader

**Document ID:** NU-TEST-005  
**Status:** Procedure recorded; not yet executed  
**Date:** 2026-12-23  
**Related spec:** NU-SPEC-010

## Manual checks

1. Open https://mobinabinshun-beep.github.io/NUGS/ in a fresh tab.
2. Confirm a single centered dark window appears over a black full-screen background.
3. During browser loading and runtime calibration, confirm the box animation is visible and no text, status, metrics or progress percentage appears.
4. Observe several cycles: the first box opens; a second box rises, grows, briefly holds and fades; the first closes and repeats.
5. Wait for browser load and N.U runtime readiness. Confirm the animation is replaced by one action whose only visible text is “Enter World”.
6. Activate the action by mouse and keyboard. Confirm the gate fades away and the existing black-void scene appears.
7. Refresh and confirm the gate lifecycle repeats.
8. Enable the operating system/browser reduced-motion preference and confirm the loader animation is suppressed.
9. Repeat on a touch device and narrow viewport.

## Result

- Deployment: pending.
- Desktop browser: pending.
- Mobile/touch: pending.
- Keyboard: pending.
- Reduced motion: pending.
- Visual approval: pending owner review.


## Temporary preview instructions

The current root page is in loader-only review mode. Open the root page and watch the animation loop continuously. There is intentionally no entry button and no automatic dismissal during this review. Record whether the opening lid, emerging cube scale, travel distance, hold, fade and reset match the intended motion. This is a temporary state; do not mark the final entry lifecycle accepted yet.
