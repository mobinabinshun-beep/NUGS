# Change Record — Isolated NUGS animation preview

- **Record ID:** NUGS-ANIMATION-PREVIEW-001
- **Date:** 2026-12-23
- **Repository / branch:** `mobinabinshun-beep/NUGS` / `main`
- **Motion baseline:** `NUGS-ANIM-MOTION-SPEC-001` / `1.0.0`
- **Status:** PREVIEW PAGE CREATED / OWNER VISUAL REVIEW PENDING
- **Production Entry Gate:** UNCHANGED

## 1. Purpose

Provide a directly viewable, isolated preview hosted by the NUGS GitHub Pages site, without replacing or modifying the existing production Entry Gate. This resolves the preview-location requirement while respecting the specification's separation between isolated review and production integration.

## 2. Exact changed file

### `animation-preview.html`

A new standalone page containing:
- exactly two square elements;
- one large/current square and one smaller square staged lower and behind (vertical position and depth are encoded independently);
- upward-first emergence, then a curved leftward/frontward movement;
- previous large square travelling right and fading away;
- a repeating two-square relay with a half-cycle phase offset;
- black background and monochrome square faces only.

The page contains its own HTML and CSS. It does not import or alter the production Entry Gate, runtime, application CSS, or scripts.

## 3. Exact preview URL

After GitHub Pages publishes the commit, the intended route is:

`https://mobinabinshun-beep.github.io/NUGS/animation-preview.html`

The source file is committed, but public deployment and browser rendering have not yet been verified.

## 4. Explicitly untouched

- `index.html` — production homepage and Entry Gate markup.
- `src/runtime/nu-scene-experience.css` — existing production styles, including current box loader.
- All runtime JavaScript, world, engine, and application files.
- Existing Documentation specification `NUGS-ANIM-MOTION-SPEC-001`.
- All unrelated docs, workflows, and assets.

## 5. Correction-isolation contract

Future owner-requested corrections must be implemented as narrow patches:
1. Record the observed mismatch and the owner's wording.
2. Identify the exact selector, keyframe percentage, CSS property, or HTML node.
3. State expected before/after behavior.
4. List protected selectors/files that must remain unchanged.
5. Apply only that patch; do not rewrite or reformat unrelated CSS.
6. Read back the changed file and compare the diff to confirm the patch boundary.
7. Add a new dated change-record entry identifying the exact changed scope and verification result.

Unless explicitly requested, the preview must not be copied into `index.html` or `src/runtime/nu-scene-experience.css`.

## 6. Limitations / review gates

- This is an initial Stage A/B visual approximation, not final motion acceptance.
- Camera follow/recentering and a seamless perceptual handoff still require owner review and later refinement.
- Stage C and subsequent stages are not claimed complete.
- GitHub Pages deployment and actual browser appearance remain pending verification.
- Production integration remains separate and is not performed by this change.

## 7. Commit

- Preview page: `316743611e9e8d1e30f4d90e05f997628e6dd885`

## 8. Next action

Verify the GitHub Pages route after deployment, then collect owner feedback. Apply each correction only within its explicitly named region and document the patch.


## Retirement — consolidate review in the portable Animation Lab (2026-12-23)

- `animation-preview.html` is retired and removed from NUGS/main.
- The isolated editor is maintained at `mobinabinshun-beep/N.U_G_S_Tools/tools/animation-lab/index.html`.
- The real animation is now implemented only in the production Entry Gate (`index.html` + `src/runtime/nu-scene-experience.css`).
- No parallel NUGS preview page remains. This record is retained as historical traceability.
