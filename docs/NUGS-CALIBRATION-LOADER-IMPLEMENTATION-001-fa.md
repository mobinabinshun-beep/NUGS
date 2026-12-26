# NUGS Calibration Loader — Implementation and Team Handoff

**Document ID:** NUGS-CALIBRATION-LOADER-IMPLEMENTATION-001  
**Date:** 2026-12-26  
**Status:** Source integrated on main; browser/Pages visual acceptance pending.  
**Live source:** `index.html`, `src/runtime/nu-box-loop.css`, `src/runtime/nu-box-loop.js`  
**Cold archive:** [N.U-Game-Studio-Archive / NUGS-CALIBRATION-LOADER-001](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/tree/main/04-RECOVERED-SOURCES/NUGS-CALIBRATION-LOADER-001)

## 1. Owner's final-stage decisions

1. Stabilize the approved box positions and motion mechanics; do not casually retune the path, apex, camera-follow illusion, landing, growth phases, or parent exit.
2. Add a short front tongue/flap to the large box. It opens with the same eased opening envelope as the rear lid but rotates around its own front hinge.
3. Remove the visible ground/baseline and its scrolling marks. Keep only the invisible mathematical support coordinate needed to align the boxes.
4. Remove obsolete/unused code from the active animation path. Only the current visible animation and entry lifecycle should consume render work.
5. Cold-store the entry window and box animation separately, so the animation can be reused with a different host/window or in a different repository.
6. On site open, show a dark page and framed calibration window; run the box calibration animation. After page load and one complete calibration cycle, reveal a blinking start lamp and Enter World control. Enter works by click or keyboard Enter.
7. English is the default UI language. EN/FA can be changed inside the entry window and the choice is persisted with localStorage, so it survives future visits.
8. The next world stage uses a fixed camera: no camera movement in this phase. A future 360-degree world may contain objects at all spherical directions, but the renderer must draw only objects inside the fixed camera frustum. Objects outside the visible field are not rasterized; their transforms/positions may be maintained mathematically and evaluated when needed.

## 2. Layer architecture

### A. Entry window / host layer
- `index.html` owns the host markup, bounded window, status, language switch, and Enter World control.
- `src/runtime/nu-box-loop.css` owns the dark backdrop, window frame, minimal controls, and start-lamp blink.
- This layer can be replaced without changing the box animation mechanics.

### B. Box animation layer
- `src/runtime/nu-box-loop.js` owns only the box animation and the small lifecycle bridge to the host controls.
- One canvas and one requestAnimationFrame loop.
- Pixel cells are deterministic and fixed at 3 CSS pixels. No particles, alpha veil, offscreen canvas, or per-pixel state.
- Parent and child positions, jump arc, camera-follow composition, landing, three-stage growth, and parent dissolve timing retain the established values.
- The large box has a rear lid and a short front tongue. They share the eased opening envelope and use independent hinge transforms.
- The visible ground line and scrolling marks are removed. `scene.ground` remains only as an invisible support/contact coordinate.

### C. World stage (next team)
- After Enter World, the entry gate fades out and a black stage is revealed.
- This commit does **not** implement the celestial 360-degree world renderer.
- The next team owns the spherical world coordinate model, celestial objects, frustum culling, and the transition from this black stage.
- Camera movement is prohibited in this phase. No mouse drag, touch drag, keyboard pan, or camera orbit should be wired.
- World coordinates may cover 360 degrees, but only the fixed camera's visible frustum may incur draw/raster cost. Outside-frustum objects must not create draw calls.

## 3. Stabilized motion parameters

The following values were retained from the active source rather than re-invented:

| Parameter | Value |
|---|---:|
| Loop cycle | 6.4 s |
| Large box size | 40 px desktop / 34 px narrow window |
| Mathematical support baseline | 62% of window height; not drawn |
| Child horizontal world travel | 25% of window width |
| Launch | 0.42 s |
| Landing | 2.44 s |
| Apex phase | 0.58 of jump progress |
| Peak height | 46% of window height |
| Camera-follow easing | smootherstep |
| Parent dissolve band | x=50% to x=65% of window |
| Pixel cell | 3 px |
| Growth plateaus | 25%, 50%, 75%, 100% |

### Front tongue geometry
- Hinge: front-left upper-side region of the large box.
- Local anchor: `x - size/2 + 1`, `parentTop + size*0.22`.
- Width: `max(5, round(size*0.34))`.
- Thickness: `max(3, round(size*0.12))`.
- Rotation: `-open * PI * 0.34`.
- It is drawn as part of the box animation, not as a separate DOM layer.

### Rear lid geometry
- Right hinge: `x + size/2`, at `parentTop`.
- Width: `round(size*1.08)`.
- Thickness: `max(3, round(size*0.14)`.
- Rotation: `open * PI * 0.48`.

## 4. Entry readiness and language

- The animation begins immediately when the page runtime starts.
- Readiness is the conjunction of browser `load` and one completed 6.4-second visual calibration cycle. This is a loader-level readiness gate, not proof that the future world engine has booted.
- When ready, the Enter World button appears with a blinking start lamp.
- Click or Enter activates the same transition.
- The loader emits `nu:calibration-ready` after the browser load + first complete visual cycle, then emits `nu:enter-world` when the player activates entry. The world/runtime layer can subscribe to these events without being coupled to the box animation.
- Language defaults to English; EN/FA toggle is inside the window and saved under `nu-entry-language`.
- If localStorage is unavailable, the UI safely falls back to English for that visit.

## 5. Render-cost policy

- Keep the current one-canvas / one-RAF architecture.
- Do not add a separate fade overlay, particles, per-pixel objects, or a second animation loop.
- Pixel pattern is deterministic. Four-cell groups extinguish in four fixed stages: 1/4, 2/4, 3/4, 4/4; the front progresses right-to-left.
- Only draw the parent while it has remaining visible pixels. The child is drawn in the current window and clipped by the parent opening until it clears the top.
- No visible baseline or decorative marks are drawn.
- Adaptive pixel sizing/resource budgets are deliberately deferred: no verified resource manager API was found in the active loader source. Keep 3px stable until the next team connects the real shared resource manager.

## 6. Cold archive and reuse

The archive stores the host and animation independently:

- `04-RECOVERED-SOURCES/NUGS-CALIBRATION-LOADER-001/01-ENTRY-WINDOW/index.html`
- `04-RECOVERED-SOURCES/NUGS-CALIBRATION-LOADER-001/01-ENTRY-WINDOW/nu-box-loop.css`
- `04-RECOVERED-SOURCES/NUGS-CALIBRATION-LOADER-001/02-BOX-ANIMATION/nu-box-loop.js`
- `SOURCE-MANIFEST.json` records source repo, branch, commits, and blob SHAs.

To reuse only the animation, bring the JS module and provide its required canvas/host controls, or adapt the host binding block. Do not copy the entry-window CSS when a different window is desired. Conversely, the host can use a different animation module without carrying this JS.

## 7. Team continuation path

1. Inspect the active source and this handoff; do not revive the historical CSS experiments or old square/ring demos.
2. Validate the calibration window and two-box animation in desktop and mobile browsers.
3. Confirm front tongue hinge/rotation, box overlap, child emergence, landing, growth, and loop boundary visually.
4. If the box animation is accepted, freeze its geometry and timing as a versioned reusable module.
5. Implement the 360-degree spherical coordinate model with a fixed camera.
6. Add celestial bodies in world coordinates; implement frustum culling before draw submission.
7. Keep camera controls disabled until the owner explicitly changes the phase rule.
8. Test that off-frustum objects incur no raster/draw work and that visible objects enter/leave the frustum without popping.
9. Connect adaptive pixel/detail budgets only through the actual shared resource manager, not guessed device heuristics.

## 8. Verification boundary

- GitHub source files were written and fetched again.
- The cold archive files were written and their manifest created.
- No real browser session, mobile viewport, GitHub Pages deployment, runtime console, or visual owner acceptance was performed in this work session.
- The Enter World destination is currently a black stage placeholder. The celestial 360-degree world renderer is intentionally delegated to the next team member.

