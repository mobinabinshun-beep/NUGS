# NU-TEST-005 — Two-Box Continuous Carton Relay

**Document ID:** NU-TEST-005  
**Status:** Preview implementation provided; owner visual approval pending  
**Date:** 2026-12-23  
**Related spec:** NU-SPEC-010  
**Test page:** https://mobinabinshun-beep.github.io/NUGS/animation-lab.html

## Test procedure

1. Open the Animation Lab on desktop or mobile.
2. Leave the starter HTML and CSS unchanged for the first review.
3. Watch at least five complete relay handoffs.
4. Confirm there are never more than two visible boxes.
5. Confirm the parent opens its carton lid and attached flaps; the front tongue opens outward.
6. Confirm exactly one smaller box springs from inside, rises, then follows a curved right-to-left dive.
7. Confirm the outgoing parent exits through the right edge and disappears; it never snaps back or returns to center.
8. Confirm the incoming box lands at center, grows to primary size, opens, and becomes the next source.
9. Confirm the three-quarter perspective stays consistent and both front and side faces remain readable.
10. Confirm there is no drawn floor, line, platform, ground shadow, glow, gradient, particle, or added visual decoration.
11. Resize to a narrow/mobile viewport and repeat.
12. Enable reduced motion and confirm the preview becomes static.

## Owner review

- [ ] Maximum two visible boxes.
- [ ] Correct box perspective and scale.
- [ ] Correct lid, rear/right flap, side tabs, and forward tongue.
- [ ] Correct rise, curved leftward dive, landing, and growth.
- [ ] Previous box exits right and never returns.
- [ ] Continuous loop has no visible reset.
- [ ] Simple monochrome pixel-like appearance.
- [ ] Owner approval.

**Important:** This is a standalone test preview only. It is not integrated into the first-contact launcher. Do not mark visual acceptance complete until the owner confirms the deployed preview.
