# NU-SPEC-001 — First-contact experience and localization

**Status:** Required acceptance specification  
**Project:** NU-NUGS-001  
**Applies to:** GitHub Pages launcher and future desktop launcher

## First-load contract

- Default locale is English (en) when no explicit user locale preference exists.
- Root document starts with lang=en and dir=ltr.
- The first visible section identifies N.U, welcomes the user, and explains that this is a browser development preview while the native offline runtime is under development.
- No Persian or other non-English text may leak into the English first-load interface.
- Every visible user-facing string must use a stable localization key: headings, buttons, option labels, engine names, status, errors, calibration output, tooltips, and accessibility labels.
- Unknown dynamic content must not be falsely represented as translated. It should use an explicitly selected fallback or a local content dictionary.
- Language selection is a user preference. Persian and Arabic set RTL direction; other current locales use LTR.

## Supported locale codes

en, zh, hi, es, ru, pt, ko, fr, ja, fa, ar

## Offline rule

All interface dictionaries ship locally. A remote translation provider may be connected only as an optional extension and must never be required for launch, menus, save/load, or gameplay.

## Acceptance checklist

- [ ] Clean browser profile loads in English.
- [ ] No Persian glyphs or hardcoded Persian strings appear in English mode.
- [ ] All buttons, select options, status messages, and errors have localization keys.
- [ ] Switching locale updates existing and newly inserted interface nodes.
- [ ] Persian/Arabic set RTL; all other locales set LTR.
- [ ] Restart preserves an explicitly selected language.
- [ ] With network disabled, all bundled UI locales remain available.
- [ ] A browser automation test captures the first-load page and checks the locale and visible text.
