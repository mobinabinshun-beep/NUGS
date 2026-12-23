# N.U — Entry Window and Calibration Loader

**Document ID:** NU-SPEC-010  
**Version:** 1.1  
**Status:** Integrated into the main Entry Gate; browser verification pending  
**Date:** 2026-12-23  
**Related:** NU-SPEC-009, NU-ADR-004, NU-TEST-005

## 1. Purpose

Define the restrained entry window and its continuous cardboard-box relay animation before revealing the approved black-void first-person stage.

## 2. Visual contract

- Full-screen black backdrop and the existing restrained entry window.
- Before readiness, the box animation is the only loader content.
- The boxes are small, pixel-like, solid monochrome cardboard forms.
- Use a readable three-quarter / semi-profile view: front face and one side face are both visible, with a consistent horizon-level screen composition.
- No decorative glow, gradients, particles, floor line, platform, ground plane, ground shadow, or other visual effects.
- No camera, world, observer, or screen-depth movement.

## 3. Box relay — authoritative owner choreography

**Hard limit: no more than TWO visible boxes at any moment.** The animation represents one box handing its role to the next; it does not manufacture a growing chain or a crowd of boxes.

1. One larger box is the primary subject.
2. Its cardboard lid opens. The rear/right flap lifts away toward the back/right; the front tongue/flap opens outward toward the viewer. The side tabs articulate as attached carton flaps.
3. Exactly one smaller box springs from inside the open box. It rises first, then follows a smooth curved, diving arc toward the left.
4. While the smaller box travels left, the previous larger box moves out through the right edge and fades completely.
5. The smaller box reaches the central landing position, grows to the primary display size, and takes over as the only main subject. The previous box is already gone.
6. The new primary box opens its own lid and ejects exactly one smaller box. The same handoff repeats indefinitely.

### Continuity and composition rules

- The sequence advances consistently from right to left.
- The incoming box becomes the new center of attention; the previous box never snaps back, reappears, or returns to center.
- The loop must read as one continuous relay, not two squares swapping places or a visible reset.
- At most two box instances may be visible: the outgoing parent and its one incoming child.
- Keep the same three-quarter viewing angle, box construction, scale relationship, and visual direction throughout.
- The apparent landing is a screen-space staging cue only. Do not draw a floor, horizon line, platform, or shadow.
- The box remains a box throughout; do not flatten it into a square or abstract symbol.

## 4. Implementation constraints

- The review implementation is CSS-only and uses exactly two reusable box elements, phase-offset to hand off the primary role.
- No dynamically generated box nodes, unbounded instance creation, canvas, WebGL, image assets, external libraries, sound, network requests, or continuous JavaScript animation loop.
- Use simple solid monochrome faces and flap shapes; prioritize silhouette, perspective, timing, and continuity over effects.
- The two reusable CSS box elements are mounted directly in the existing `index.html` Entry Gate. The shared stylesheet owns presentation; no parallel page or animation runtime is created.
- This animation specification does not change the existing runtime, camera, Resource Manager, Engine Hub, or entry lifecycle.

## 5. Entry lifecycle

1. Show the existing entry gate on page entry and refresh.
2. Keep the loader active while browser loading or existing N.U runtime boot is incomplete.
3. Reveal the sole “Enter World” action only after browser load and N.U runtime readiness.
4. On explicit activation, remove the gate and reveal the existing black-void first-person stage.
5. The gate does not add another camera, renderer, calibration manager, or engine.

## 6. Provenance and re-engineering boundary

The animation is independently authored for NUGS. Do not copy source code, markup, styles, or branches from historical repositories. Existing project documentation is the source of truth for constraints and integration boundaries.

## 7. Acceptance

- [ ] Never more than two visible boxes.
- [ ] Boxes remain three-dimensional cardboard forms in a consistent three-quarter view.
- [ ] Parent lid, rear/right flap, front tongue, and side tabs open as attached carton parts.
- [ ] One small box emerges from inside, rises, then dives along a curved right-to-left path.
- [ ] The parent exits through the right edge and fades fully before the child becomes the sole primary box.
- [ ] The child lands at center, grows to primary size, and opens to repeat the handoff.
- [ ] No visible reset, snap-back, return to the original box, or growing chain.
- [ ] No floor, line, platform, shadow, glow, gradient, particle, or complex visual effect.
- [ ] Verify the integrated Entry Gate in desktop and mobile browsers.
- [ ] Verify the loop across multiple handoffs without a visible reset.

**Current implementation status:** integrated directly into the main Entry Gate under the owner's explicit instruction. Real-browser and deployed Pages verification remain pending.
