# N.U — Entry Window and Calibration Loader

**Document ID:** NU-SPEC-010  
**Version:** 1.0  
**Status:** Implemented in source; browser acceptance pending  
**Date:** 2026-12-23  
**Related:** NU-SPEC-009, NU-ADR-004

## 1. Purpose

Provide one restrained first-contact window before revealing the approved black-void first-person stage.

## 2. Visual contract

- Full-screen black backdrop.
- One centered, dark translucent window with a fine cyan-blue border, rounded corners and restrained glow.
- The window contains no heading, logo, progress percentage, status, metrics, helper copy or secondary controls.
- The only visible text is the single action **“Enter World”**, shown only after both the browser load event and the existing N.U runtime-ready event have completed.
- Before readiness, the window shows only a small geometric box animation.

## 3. Loader motion

- A small outlined box opens its lid.
- A second small box rises out of it, grows to approximately the main box's scale, holds briefly and fades away.
- The first box closes and repeats the loop.
- The motion is CSS-only, bounded to two small elements and uses no image, canvas, WebGL, external library, sound or network request.
- The reduced-motion system preference disables the loop and keeps the loader visually still.

## 4. Entry lifecycle

1. Show the gate immediately on page entry and refresh.
2. Keep the loader active while the browser is loading or the existing Resource Manager / Engine Hub boot is incomplete.
3. Reveal the sole “Enter World” action only when both browser load and N.U runtime readiness have occurred.
4. On explicit activation, fade out and remove the gate, revealing the existing black-void scene and its existing first-person camera surface.
5. The gate does not move the observer, start gameplay, or add another camera, renderer, calibration manager or engine.

## 5. Provenance and re-engineering boundary

Historical reference inspected: the archived N.U Launcher calibration window and its dark navy / cyan bordered panel styling. The old launcher markup, scripts and styles were not copied into NUGS. The new gate and animation are independently authored and integrated with the existing NUGS boot lifecycle.

## 6. Resource and accessibility constraints

- No third-party dependencies or media assets.
- No continuous JavaScript animation loop.
- CSS animation is limited to two small box elements.
- The entry action is keyboard-focusable and has a visible focus treatment.
- Reduced-motion preference is respected.
- Calibration remains owned by the existing Resource Manager and its cache-first policy.

## 7. Acceptance

- [ ] Refresh shows the centered window over black.
- [ ] Before readiness, only the box animation is visible; no text is visible.
- [ ] The box opens, the second box emerges/grows/fades, and the loop repeats.
- [ ] The action appears only after both browser and runtime readiness.
- [ ] The only visible text is “Enter World”.
- [ ] Activating the action removes the window and reveals the pure black void.
- [ ] Reduced-motion mode suppresses the animation.
- [ ] Desktop, mobile/touch, keyboard and deployed GitHub Pages behavior are manually verified.

**Current test status:** source changes committed; deployment and human visual acceptance pending.


## Temporary visual-review mode (2026-12-23)

The root page is temporarily held in **loader-only preview** at the owner's request:
- The centered window remains visible and the two-box animation loops continuously from initial paint.
- The runtime-ready transition, auto-hide, and **Enter World** action are temporarily removed from the visible flow.
- The page's existing runtime boot still runs behind the preview; the overlay does not add another engine or renderer.
- The reduced-motion override is intentionally bypassed only for this short visual-review mode so the owner can inspect the exact loop.
- This is not the final entry lifecycle. Restore the readiness-gated **Enter World** action after the owner approves the animation.


## Motion correction — right-to-left handoff (2026-12-23)

Owner clarified the intended choreography: a centered source box opens; a smaller cube emerges to its right; the visual focus follows that cube as it travels horizontally from right to left into the center; the original box shrinks/fades away; the incoming cube grows to become the next full-size box and opens. The cycle repeats. The transfer is on the screen plane (X axis) and must not move toward the viewer (Z axis). The preview loader was widened to provide visible horizontal travel. This is a CSS-only revision; no camera or world movement is involved.
