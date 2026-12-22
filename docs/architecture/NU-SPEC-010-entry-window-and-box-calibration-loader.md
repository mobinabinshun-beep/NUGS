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


## Owner clarification — invisible floor and tracking composition (2026-12-23)

The intended scene is not two cubes simply swapping horizontal positions. It is staged on an invisible floor / baseline:
1. One full-size box rests at screen center on the baseline.
2. Its lid opens upward, toward the top edge of the display.
3. A smaller cube springs upward out of the open box.
4. The small cube travels left along the screen plane toward the baseline.
5. During that travel, the old box drifts subtly toward the right edge and fades, as if the view is gently following the incoming cube.
6. By the time the incoming cube reaches the baseline, the old box is fully gone.
7. The incoming cube grows to full size at center and becomes the next box; its lid opens and the loop repeats.
8. No cube travels toward the viewer / into screen depth. The camera remains still in depth; only the loader's staged screen-space follow-pan is animated.

The current CSS preview uses a faint illustrative baseline (not a world object), upward lid rotation, a jump arc, leftward travel, old-box rightward fade and a follow-pan return of the incoming cube to center. Owner visual approval remains pending.


## Latest owner direction — repeating right-to-left relay (2026-12-23)

This replaces the previous floor/baseline interpretation. The floor was only a verbal analogy and MUST NOT be drawn: no line, platform, ground plane or ground shadow.

- Initial composition: one box alone, centered in the frame, viewed at a slight three-quarter / side angle.
- Lid: cardboard-carton style, with attached side tabs/flaps. It sweeps in a visible semicircular path: left side, upward, then right side. It is not a simple lid flip toward camera.
- Ejection: a smaller next box springs from inside the open predecessor, rising upward first and following a curved arc.
- Relay direction: the sequence of boxes advances consistently from right to left across the viewer's frame. As the new box travels left and rises, the predecessor drifts subtly right and fades away.
- Landing and identity handoff: the incoming box reaches the central focus, lands, grows to the predecessor's full size, and becomes the next predecessor. It then opens its own lid and ejects another smaller box. The same box role repeats indefinitely; this is a relay loop, not a two-box swap that resets to the original visual state.
- Optical feel: slight semi-profile perspective and restrained screen-space tracking/illusion, while keeping the visual center of attention anchored. No movement toward the viewer and no world camera movement.
- Current CSS preview implements a two-element visual relay approximation, timed so the incoming element becomes the next centered source at loop reset. The previous visible baseline is explicitly disabled.

Owner visual approval and actual deployed-browser inspection remain pending.


## Continuity correction — no visible return/reset (2026-12-23)

Owner rejected the previous loop because the first box visibly jumped back to center. The loop must read as one ongoing relay, not a repeating two-box trick.

- A predecessor that has been replaced must continue drifting out to the right and fade completely; it must never reappear at center.
- The next box becomes the new central box and repeats the same opening/ejection role.
- The lid is read in three-quarter side view: the rear/right lid section lifts and floats; carton side flaps articulate with it. Once the lid is fully raised, an inner cardboard tongue/flap extends outward toward the viewer.
- The new box emerges from inside, rises, follows the leftward relay path, and becomes the next central box.
- No floor, ground line, platform or baseline is visible.
- Keep the focal point visually anchored and avoid any depth jump toward the viewer except the small inner tongue's deliberate outward extension.
- Latest CSS attempt: commit dfac2d841863a2e35aa692a747ad39028158b523. This is a new timing/trajectory pass, not owner-approved. Browser review is required; if a reset remains perceptible, the animation must be restructured as staggered box instances rather than patched with another single-cycle reset.
