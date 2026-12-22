# N.U — Black Void / First-Person Camera Stage

**Document ID:** NU-SPEC-009  
**Version:** 1.0  
**Status:** Applied to the NUGS root entry; browser acceptance pending  
**Date:** 2026-12-23  
**Owner:** First-contact presentation / shared camera

## 1. Approved experience

On entry or refresh, the visible output is a completely black, empty viewport. No stars, galaxies, atmosphere, clouds, horizon, terrain, character, text, controls, status indicators, or decorative overlays are rendered.

## 2. Observer and camera

- The observer is the world-space origin for the current view.
- The observer remains stationary; this stage does not translate the observer through the world.
- The shared camera is first-person by default.
- The display viewport is the camera's field-of-view presentation surface, not the world itself.
- Camera orientation may change horizontally through the existing input path; the intended view domain is 360 degrees.
- This stage is visually uniform black, so camera orientation has no visible landmark yet. Camera interaction is retained for later layers.

## 3. Runtime ownership

- Reuse the existing Resource Manager, Engine Hub, and Scene Experience camera.
- Atmosphere and Celestial remain registered but are disabled for this stage; they are not deleted.
- No second camera, renderer, calibration path, or engine manager is introduced.
- The existing calibration/cache policy remains unchanged.

## 4. Capacity policy

Later world-rendering stages must respect the cooperative workload budget supplied by the existing Resource Manager. Quality and rendering cost may be adapted to measured capacity. This is a software scheduling policy, not a physical reservation of CPU/GPU resources.

## 5. Acceptance

- [ ] Root entry and refresh show only black pixels.
- [ ] No visible UI, stars, celestial layer, atmosphere, clouds, or scene geometry.
- [ ] Observer position remains unchanged during camera look.
- [ ] First-person orientation starts at yaw=0°, pitch=0°, roll=0°.
- [ ] Horizontal camera input wraps across the 360° boundary without a discontinuity.
- [ ] Browser, touch, and device-performance behavior are manually verified.

## 6. Explicit limitation

A fully black image contains no visual reference points. Therefore, 360-degree camera motion cannot be visually judged at this stage. This is intentional; the next user-defined layer will provide the first visual reference.


## Implementation note — shared camera controller syntax

The existing Scene Experience controller had a malformed listener-cleanup expression. It now registers pointer and keyboard listener removals in the controller's existing cleanup list. This is a lifecycle correction only; camera ownership and behavior are unchanged. Follow-up CI is pending.


## Amendment — first-contact gate (2026-12-23)

The black-void scene remains the first world stage, but a minimal entry gate now precedes it. The gate is specified by NU-SPEC-010. After the user activates «ورود به دنیا», the gate is removed and the visible scene is the pure black void described above. No world geometry or additional UI is introduced into the void itself.
