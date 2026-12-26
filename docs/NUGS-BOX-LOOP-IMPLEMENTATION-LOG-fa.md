# NUGS Box Loop — Implementation and learning log

- **Record ID:** NUGS-BOX-LOOP-IMPLEMENTATION-LOG-001
- **Date opened:** 2026-12-26
- **Branch policy:** main only
- **Project repository:** mobinabinshun-beep/NUGS
- **Knowledge protocol:** [NU-ANIM-MOTION-NEUTRAL-001](https://github.com/mobinabinshun-beep/Danesh-NU-Library-Repository-NUGS/blob/main/domains/neutral-animation-motion-protocol-fa.md)
- **Behavioral authority:** [NUGS-BOX-LOOP-MASTER-001-fa.md](./NUGS-BOX-LOOP-MASTER-001-fa.md)

## Working rules

1. Re-fetch active files from GitHub main before each source edit.
2. Do not patch rejected Gate 1. Rebuild scene architecture deliberately.
3. Record each stage, exact paths, blob SHAs, commit SHA and real test evidence.
4. Separate source verification, browser rendering, Pages deployment and owner acceptance.
5. Use provisional values only as review parameters; revise them from owner feedback.
6. Never promote a project-specific choice into the neutral knowledge protocol without a reusable definition and examples.

## Stage D0 — recovery and source audit

- **Status:** completed at source/document level.
- **Read:** handoff, master, active index.html, active src/runtime/nu-scene-experience.css, and ground-contact contract in Documentation.
- **Findings:** rejected Gate 1 uses a 6.4s reset loop, has no actual tracking camera, and positions boxes relative to a 2px baseline parent. CSS contains accumulated historical overrides. Do not extend that implementation.
- **Verification:** GitHub source fetched. No browser test performed.

## Stage D1 — reusable direction semantics

- **Owner clarification:** screen-space right-to-left is the Persian-reading analogy and Chrome Dino-like visible leftward travel; screen-space left-to-right is its inverse, the Latin-reading analogy.
- **World/camera distinction:** B travels left in world space; the camera follows; B stays near screen center; stationary A appears to move right on screen.
- **Knowledge destination:** Danesh library domains/neutral-animation-motion-protocol-fa.md, protocol NU-ANIM-MOTION-NEUTRAL-001, section 8.

## Stage D2 — temporary calibration

These are provisional starting points, not final owner-approved geometry:
- 8.0s logical cycle;
- B starts at 55% of A size;
- B travels 2.4 × A width in world space;
- jump apex 1.15 × A height above ground;
- camera follow starts 120ms after launch with smooth interpolation;
- A fades over 650ms after B clears it;
- growth steps 70%, 85%, 100% of A size, 180ms ease-out per step;
- maximum two visible cartons.

## Stage D3 — scene architecture (next)

- Create a dedicated scene/window containing block for all scene objects.
- Keep the ground baseline fixed in that same scene coordinate space.
- Keep world translation and camera translation separate; calculate screen position from world position minus camera position.
- Draw cartons with side-profile body, visible depth/side plane and a hinged lid; preserve consistent dimensions and support-edge contact.
- Keep optional debug guides inside the animation window and hidden in final presentation.
- Implement the first review slice only: A lid opening, B emerging and moving left in world space, camera follow, A moving right on screen and fading.
- Do not implement landing/growth/repeat until the first slice is reviewed.

## Session checkpoint template

- Stage:
- Goal:
- Files fetched (path + blob SHA):
- Files changed:
- Commit:
- Checks actually run:
- Browser/Pages evidence:
- Owner feedback:
- Open questions:
- One next step:

## Current checkpoint (2026-12-26)

- **Documentation:** direction semantics and provisional values recorded.
- **Source implementation:** not yet changed in this checkpoint.
- **Browser:** not tested.
- **Pages deployment:** not verified.
- **Owner visual acceptance:** pending.
