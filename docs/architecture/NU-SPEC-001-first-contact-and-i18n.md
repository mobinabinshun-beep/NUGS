# NU-SPEC-001 — First-contact surface and localization

**Document ID:** NU-SPEC-001  
**Project:** NU-NUGS-001  
**Status:** First-contact presentation superseded by NU-SPEC-007; localization requirements remain active.

## Historical first-load contract (superseded)
The former empty black viewport requirement is superseded by NU-SPEC-007 following explicit product-owner approval on 2026-12-22. The current target is an observer-centered world first-contact experience. The localization rules below remain active: English is the unconditional default; no locale is auto-selected from browser/device/location; visible strings use stable keys and local dictionaries.

## Supported locale codes
en, zh, hi, es, ru, pt, ko, fr, ja, fa, ar.

## Offline rule
All locale dictionaries ship locally. Remote translation is optional and never required for launch, menus, save/load, or gameplay.

## Acceptance checklist
- [ ] Clean browser profile shows only a black empty viewport.
- [ ] Returning profile with a previously selected Persian locale still shows the blank English/ltr document state.
- [ ] No visible text, controls, atmosphere, or sample scene.
- [ ] Runtime modules initialize without a visible UI.
- [ ] Later UI uses local dictionaries; fa/ar set RTL and other locales LTR.
- [ ] Bundled locales remain available with network disabled.
