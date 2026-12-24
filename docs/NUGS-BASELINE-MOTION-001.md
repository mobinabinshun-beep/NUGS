# N.U Entry Baseline Motion — BASELINE-MOTION-001

**Status:** Implemented in source; visual acceptance pending.  
**Scope:** The existing entry-stage baseline line only.

## Owner instruction
Move the existing baseline line horizontally from left to right. Keep the line in a continuous loop. Use Latin-script identifiers and comments in this implementation record.

## Implementation contract
- Keep the existing `.nu-scene-baseline` element and its fixed geometry.
- Animate the line's horizontal visual pattern using a repeating CSS gradient and background-position.
- Use a seamless background-position cycle so the motion does not jump at the loop boundary.
- Keep A/B/C points and both square elements independent and unchanged.
- Keep the baseline's existing vertical position, thickness, and color family.
- Respect `prefers-reduced-motion` by disabling the animated pattern and showing a static baseline.
- Do not add a new DOM element, label, marker, or other visual object.

## Files
- Implementation: `src/runtime/nu-scene-experience.css`
- Entry markup remains unchanged: `index.html`

## Verification
- Source update and post-update fetch: to be recorded with the commit.
- Browser visual acceptance: pending owner review.

## Regression record — REGRESSION-001

- **Mistake:** The two square elements were not preserved visibly while changing the baseline motion.
- **Owner instruction:** The owner did not request removing or hiding the squares.
- **Correction:** Explicitly preserve `.nu-ring-square-a` and `.nu-ring-square-b` with `display:block` and `visibility:visible`.
- **Prevention rule:** When the owner requests a change to one named element, do not hide, remove, replace, or restyle unrelated elements. Keep the patch restricted to the requested selector and verify neighboring elements remain present.
- **Verification status:** CSS source updated; live browser visual check pending.


## Visibility correction — REGRESSION-002

- **Cause:** The moving baseline had `overflow:hidden`, while both square elements are positioned above the 2px baseline and are its children. The baseline clipped the squares.
- **Correction:** Set the baseline container to `overflow:visible`; retain the animated background on the baseline and preserve both square elements and their defined positions.
- **Acceptance:** Both squares must be visible above the baseline; the baseline continues moving left-to-right.
## A/C neon guide visibility correction — NUGS-AC-GUIDES-002

- **Owner instruction:** Add a line matching the red B guide at A and C; A must be neon turquoise and C neon phosphor green.
- **Observed issue:** The A/C guides were not visibly crossing the baseline. Their shared guide layer was stacked behind the baseline.
- **Correction:** Raise the existing A/C guide layer above the baseline while keeping it clipped to the entry frame; retain full-height vertical lines so each crosses the horizontal baseline.
- **A guide:** Existing A anchor at 83.333333%; neon turquoise `#19f5e5`.
- **C guide:** Existing C anchor at 16.666667%; neon phosphor green `#7dff00`.
- **B guide:** Existing red center guide remains unchanged.
- **Protected:** Frame geometry, baseline motion, A/B/C anchors, and both square animations remain unchanged.
- **Verification:** Source committed; browser visual acceptance remains pending.
