# NU-SPEC-001 — First-contact surface and localization

**Document ID:** NU-SPEC-001  
**Project:** NU-NUGS-001  
**Status:** Superseded first-contact presentation by NU-SPEC-002; localization requirements remain active.

## Current first-load contract
- The public GitHub Pages URL is the user's first encounter with N.U.
- Current approved presentation is a completely empty black viewport.
- No text, logo, panel, controls, status, sample geometry, gradients, decorative atmosphere, or placeholder content.
- Runtime initialization is invisible and runs behind the blank surface.
- Document starts with lang=en and dir=ltr. Boot explicitly selects English so a legacy Persian local preference cannot leak into this first-contact state.
- When the owner later asks for visible content, every visible string must use a stable localization key.

## Language selection policy
- English (`en`) is the default language for the entire project and website, independent of browser locale, operating-system locale or inferred user preference.
- Persian (`fa`) must not be auto-selected. It may be activated only after an explicit user request.
- Other supported languages are opt-in through an explicit language choice; locale detection may suggest a choice but must not silently switch the interface.
- The shared Language Engine owns localization for the website, launcher and all engines. Engines must not maintain independent default languages.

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
