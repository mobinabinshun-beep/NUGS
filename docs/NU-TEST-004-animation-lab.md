# NU-TEST-004 — Animation Lab

**Status:** Implemented; deployed browser verification pending  
**Date:** 2026-12-23  
**Page:** https://mobinabinshun-beep.github.io/NUGS/animation-lab.html

## Purpose

Provide a free, project-owned live editor for the N.U box animation. HTML and CSS are editable in separate panes; the isolated preview refreshes as the user types.

## Boundaries

- Standalone page; does not modify or mount into the first-contact launcher.
- Preview runs in a sandboxed iframe and uses no third-party libraries or remote assets.
- Editing is local to the open browser page; it does not write to repository files.
- Reset restores the starter HTML/CSS based on the current NU-SPEC-010 animation draft.

## Acceptance

- [x] Add a standalone editor page at the repository root.
- [x] Provide separate HTML and CSS editors.
- [x] Refresh preview automatically after edits and via an explicit button.
- [x] Provide a reset-to-starter control.
- [x] Keep the launcher source and runtime untouched.
- [ ] Verify the deployed GitHub Pages URL in a real browser.
- [ ] Owner reviews the motion and provides feedback.
