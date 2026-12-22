# N.U / NUGS — Project Identity & Handoff Index

**Project ID:** NU-NUGS-001  
**Document ID:** NU-DOC-INDEX-001  
**Status:** Active prototype / native foundation started  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**First-contact experience (GitHub Pages):** https://mobinabinshun-beep.github.io/NUGS/  
**Default branch:** main  
**Default interface language:** English (en)  
**Runtime goal:** Offline-first, locally installed desktop runtime; web page is the public development launcher.

## 1. Product definition

NUGS is the browser-accessible development launcher and integration surface for N.U. The first page visit is the user's first product impression: it must explain what N.U is, show a clear English-first welcome, indicate runtime readiness, and provide truthful capability/status information. It must not expose internal engineering jargon as the first message.

## 2. Non-negotiable architecture decisions

1. Build N.U-owned foundations; do not copy source trees or import code from legacy repositories.
2. Keep the simulation/core independent from browser DOM, network, cloud services, and rendering APIs.
3. Treat browser and desktop operating systems as hosts behind explicit adapters.
4. Offline local play must work without CDN, remote config, telemetry, account checks, or network licensing.
5. Online services, multiplayer, remote translation, and updates are optional extensions—not boot dependencies.
6. One authoritative world simulation feeds mono, stereo, anaglyph, and XR presentation paths.
7. Graphics quality adaptation may reduce presentation cost but must not alter fixed simulation time.
8. The resource manager distributes an internal cooperative budget; browser code cannot reserve physical CPU/GPU cores.
9. English is the default UI language. All user-visible strings must be keyed/localized; no hardcoded Persian in the default interface.
10. Native runtime target platforms: Windows, Linux, macOS. XR native adapter target: OpenXR.

## 3. Repository map

- `index.html`: first-contact launcher page / browser integration.
- `src/core/nu-game-kernel.js`: platform-independent JavaScript prototype core.
- `src/runtime/nu-resource-manager.js`: calibration and cooperative budget policy.
- `src/runtime/nu-engine-hub.js`: module registration, lifecycle and budget routing.
- `src/runtime/nu-language-engine.js`: built-in locale and UI translation engine.
- `src/engines/`: browser host adapters for VR, stereo, anaglyph, audio, graphics, interaction.
- `src/platform/nu-platform-adapter.js`: host adapter contract.
- `src/atmosphere/`: atmosphere presentation subsystem.
- `native/`: dependency-free Rust native foundation.
- `tests/`: browser and native tests.
- `docs/PROJECT_INDEX.md`: this handoff index.
- `docs/architecture/nu-offline-native-architecture-fa.md`: offline/native architecture decision record.
- `docs/STATUS.md`: implementation truth table and next steps.
- `docs/architecture/NU-SPEC-001-first-contact-and-i18n.md`: first-contact and localization acceptance criteria.
- `docs/architecture/NU-ADR-001-offline-native-first.md`: accepted offline-first native architecture decision.

## 4. User first-contact definition

On first visit, show:
- N.U identity and a plain-language one-sentence purpose.
- A calm welcome and clear "Launch / Explore" next action (only if that action exists).
- Runtime status: browser prototype, not claim of installed native runtime.
- English by default; language selector available.
- No Persian content in the English first-load state.
- Avoid false claims: VR, 3D rendering, native packaging, and physics are not complete until real backends and tests exist.

## 5. Handoff protocol for future chats

At the beginning of each new work session:
1. Read this index.
2. Read `docs/STATUS.md`.
3. Read the architecture decision record.
4. Inspect the current files in the relevant subsystem before editing.
5. Make changes only in this repository; do not copy from legacy repositories.
6. Update STATUS and the relevant decision record in the same work batch.
7. State exactly what was committed, what was tested, and what remains unverified.

## 6. Naming and document identity

All durable project documents use a stable ID, owner area, status, and last-updated date. Use IDs:
- `NU-ADR-###` for architecture decisions.
- `NU-SPEC-###` for technical specifications.
- `NU-PLAN-###` for plans.
- `NU-STATUS-###` for implementation status.
- `NU-TEST-###` for test records.

Do not create a second competing project index. Extend this index and link new documents here.
