# N.U — Entry Window and Calibration Loader

**Document ID:** NU-SPEC-010  
**Version:** 1.1  
**Status:** Entry lifecycle and box-motion source fixes integrated; browser verification pending  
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

The `Enter World` control is hidden until both the browser `load` event and `nu:runtime-ready` have occurred. Activation closes and removes the gate. The box relay remains animated even when the operating system requests reduced motion; this is an explicit owner requirement for this loader, while unrelated application motion policies remain unchanged.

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


## 8. Entry lifecycle and motion defect correction (2026-12-23)

- Removed the preview-only marker and added the documented readiness-gated `Enter World` control.
- The gate now becomes dismissible only after browser load and runtime readiness, and is removed after explicit activation.
- Removed box-specific reduced-motion rules that had frozen the relay. The owner explicitly requires the loader animation to remain active under reduced-motion settings.
- Source commits: HTML `e0fa7246ba729758d7ab8f8580f76b2b81ad4aba`; CSS `024d64f8f220790916d6f13096edb14cf6603d44`.
- Browser/Pages acceptance remains pending.


## 9. Restore the original calibration loader window (2026-12-23)

- **Observed defect:** the Entry Gate card/window had been flattened to a full-viewport transparent container, removing the previously defined framed calibration window.
- **Restored source:** the original .nu-entry-window presentation from the pre-relay NU-SPEC-010 implementation: 440px responsive maximum width, 220px minimum height, 28px padding, thin cyan-tinted border, 18px radius, dark blue translucent background, restrained shadow and backdrop blur.
- **Gate spacing:** restored the 20px outer padding. The current close/readiness transition and Entry Gate lifecycle remain intact.
- **Changed file:** src/runtime/nu-scene-experience.css; commit 8626ac1d63597dad53dfe7c220631a5e855c643c.
- **Intentionally untouched:** both box elements, all box face/flap geometry, all relay keyframes and timing, reduced-motion behavior, calibration/runtime code, readiness gating, and the later Enter World action.
- **Review status:** source correction committed; deployed browser appearance still requires owner review. This restoration does not advance to the post-loader entry phase.


## 10. Owner review phase boundary — defer Enter World (2026-12-23)

- **Observed issue:** the readiness-gated Enter World control was being introduced before the owner had approved the two-box animation.
- **Correction:** removed the button markup and its browser/runtime readiness reveal, focus, click-to-close and gate-removal handler from the active page. Removed the corresponding button and closing-transition CSS.
- **Current phase:** retain the original calibration window and background runtime calibration; display only the two-box animation. The Entry Gate must remain present during this owner-review phase. Do not reveal or activate Enter World.
- **Deferred, not discarded:** the prior readiness-gated entry lifecycle is intentionally postponed until explicit owner approval of the animation. Reintroduce it only in that later phase.
- **Commits:** HTML 7f80997d2ce6aa40b887abbfd1bdc2ac8fcf90f8; CSS eea16b684dbf1385093307952ab7c3b797e992ae.
- **Preserved:** loader-window design, calibration/runtime boot, box markup, geometry, animation keyframes/timing and reduced-motion relay behavior.
- **Verification:** source change only; deployed browser appearance remains unverified.


## Iteration 3 — scene bounds and direction baseline (2026-12-23)

- **Owner instruction:** remove animation elements and leave only one line inside the existing Enter World window as a temporary scene baseline. The next direction/scene instructions will come from the owner.
- **HTML:** replaced the two `.nu-box` assemblies and `.nu-box-loader` wrapper with one empty `.nu-scene-baseline` element.
- **CSS:** removed the entire obsolete box animation/face/flap/keyframe/reduced-motion block from this stylesheet. Added only a centered 1px horizontal neutral line, maximum width 240px (72vw responsive).
- **Window preservation:** existing `.nu-entry-gate` and `.nu-entry-window` presentation remains in place. Calibration/runtime and Enter World lifecycle scripts were not changed.
- **Intentionally absent:** boxes, ground line/plane, platform geometry, ground shadow, glow, gradient on the line, particles, and other scene objects.
- **Commits:** index.html `1425cf4ccc47709502d79e3a4da74f8fc7b5c8da`; CSS `19639256dba789ed8290033681566ca7ea5e9dc3`.
- **Acceptance:** source committed; deployed browser appearance not yet verified. This is a scene calibration placeholder, not a finished animation.


## Owner visual iteration — baseline indicator (2026-12-23)

- **Request:** remove the fading line trailing the moving circle; enlarge the circle slightly and render it as an outlined ring.
- **Changed:** `.nu-scene-baseline::before` is disabled; `.nu-scene-baseline::after` is now a 13px outlined ring with a 2px solid stroke, transparent center, and no glow/shadow. Its leftward travel remains continuous and fully opaque.
- **Preserved:** the horizontal baseline, its position, Entry Gate window, calibration/runtime lifecycle, and all box markup, geometry, flap behavior and relay keyframes.
- **Review:** source change only; wait for deployed-page visual inspection and owner feedback.


## Owner visual iteration — calibration ring scale (2026-12-23)

- Increased the outlined moving ring diameter tenfold, from 13px to 130px.
- Preserved its 2px stroke, transparent center, 8px vertical offset, constant opacity, leftward travel and 2.4s duration.
- Fading trail remains disabled. Baseline, loader window and calibration/runtime behavior are unchanged.
- CSS commit: recorded in the accompanying Change Record. Browser/deployment verification remains pending.


## Owner visual iteration — move ring fully above baseline (2026-12-23)

- Positioned the 130px ring with its bottom edge aligned to the baseline center (`top: calc(50% - 65px)`), so the ring travels entirely above the horizontal line rather than straddling it.
- Preserved 130px diameter, 2px outline, transparent center, constant opacity, leftward travel and 2.4s duration. Fading trail remains disabled.
- Baseline, loader window and calibration/runtime behavior are unchanged. Deployed browser verification remains pending.
