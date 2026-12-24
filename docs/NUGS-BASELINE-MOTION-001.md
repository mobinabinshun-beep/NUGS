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
