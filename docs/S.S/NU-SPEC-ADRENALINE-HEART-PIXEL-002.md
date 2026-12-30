# NUGS — Adrenaline Pixel Heart Asset Handoff

- Document ID: NUGS-SPEC-ADRENALINE-HEART-PIXEL-002
- Owning product documentation: S.S / M-S.S / Adrenaline Engine
- Canonical asset: `mobinabinshun-beep/S.S/assets/adrenaline-heart-pixel-red.svg`
- Versioned candidate: `mobinabinshun-beep/S.S/assets/adrenaline-heart-pixel-120f.svg`
- Detailed pipeline: `mobinabinshun-beep/S.S/m-ss/docs/ADRENALINE-HEART-PIXEL-PIPELINE-002.md`
- Status: vector-animation candidate authored; integration and visual acceptance pending

## Objective

Establish the uploaded 447 × 447 pixel-art heart as the visual source of truth for the Adrenaline Engine's red-on-black pixel-heart presentation. The asset is a 2D vector reconstruction with layered pseudo-3D rotation and a continuously layered pulse.

## Locked output contract

- SVG XML with editable vector paths, not an embedded raster as the final visible heart.
- Black/near-black background.
- Red-only six-tone palette; cyan source regions are translated into red highlights.
- Preserve the reference's pixel silhouette, vessel branches, central highlight pattern, dark contour, and inferior apex.
- Remove the white sticker border and pale source background.
- Upright heart pose at the neutral frame.
- 120 logical frames per four-second loop.
- 30 FPS turntable pose sampling.
- Four pulse cycles per second, independent of yaw sampling.
- Five presentation modes: idle, alert, calm, stress, peak.

## Pipeline authority

The S.S document `ADRENALINE-HEART-PIXEL-PIPELINE-002.md` is authoritative for scan stages, palette, frame math, layers, mode presets, limitations, and acceptance gates. Do not silently replace the pixel-art reference with the separate realistic-anatomy heart candidate.

## Integration boundary

The SVG is a browser-oriented animated vector candidate. Its yaw is a 2D perspective illusion, not a 3D model. The current five modes are visual presets and are not connected to live stress telemetry. Runtime integration requires a separately reviewed engine interface and browser compatibility/performance tests.

## Release gates

1. Native-resolution source overlay and manual pixel-boundary correction.
2. Browser support test for SVG scripting and gzip decompression.
3. Capture and inspect all 120 frames; verify loop seam.
4. Verify 30 FPS yaw and 4 Hz pulse independently.
5. Verify all five presentation modes.
6. Confirm engine ownership, asset loading path, and runtime API before integration.
7. Update the S.S status record only after tests actually pass.

## Truthful status

The vector candidate and implementation plan are committed. Pixel-perfect visual acceptance, cross-browser verification, performance testing, and Adrenaline Engine runtime integration are not yet complete.
