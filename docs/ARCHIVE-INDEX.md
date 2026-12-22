# NUGS Documentation & Recovery Index

- Registry ID: `NU-DOC-REGISTRY-001`
- Registry type: canonical documentation catalog, cross-reference map, and source-recovery procedure.
- Repository: `mobinabinshun-beep/NUGS`
- Current working line: `mission/world-experience-001`
- Baseline source archive: [NU-ARCHIVE-001](archive/NU-ARCHIVE-001-source-baseline.md)
- Project governance: [PROJECT_INDEX.md](PROJECT_INDEX.md)
- Live status: [STATUS.md](STATUS.md)
- Product mission: [NU-MISSION-001](missions/NU-MISSION-001-world-experience.md)

## 1. Purpose and authority

This file is the single entry point for locating project documentation and recovery records. It assigns stable IDs without renaming existing files, links documentation to implementation paths, and records which documents are authoritative, historical, exploratory, or operational.

Do not create another catalog, archive index, parallel registry, or duplicate document for the same responsibility. Extend this file or the canonical document already listed here.

## 2. Identification rules

- Every durable engineering document must have a stable ID, descriptive title, status, owner domain, and links to related documents and implementation paths.
- Keep existing file paths stable. Assign catalog IDs here rather than cloning or renaming files merely to add an ID.
- IDs are permanent; do not recycle an ID after a document is superseded.
- A superseded document remains identifiable as historical and links to its successor. Do not silently delete engineering history.
- Each code change record must include the affected source path, source document ID, before/after excerpt for only the changed region, old/new blob SHA when available, commit, tests actually run, and rollback/recovery note.
- Keep source excerpts neutral and verbatim. Do not add interpretation inside archived code excerpts; place explanation in the record metadata.
- Never claim that an archive is independent backup unless it is stored outside this repository and independently verified.

## 3. Documentation catalog

| Registry ID | Document | Role / authority | Related implementation or records |
|---|---|---|---|
| NU-DOC-001 | [Project index](PROJECT_INDEX.md) | Canonical project definition, architecture map, governance | [Engine registry](ENGINE-REGISTRY.md), [mission](missions/NU-MISSION-001-world-experience.md) |
| NU-DOC-002 | [Status](STATUS.md) | Current verified state, risks, and next actions | All active source paths and tests |
| NU-DOC-003 | [Project engine index](PROJECT-ENGINE-INDEX.md) | Engine and subsystem navigation | `src/engines/`, `src/runtime/`, `src/world/` |
| NU-DOC-004 | [Engine registry](ENGINE-REGISTRY.md) | Canonical engine ownership and registry | `src/` engine modules |
| NU-MISSION-001 | [World experience mission](missions/NU-MISSION-001-world-experience.md) | Approved product mission and acceptance direction | `index.html`, `src/runtime/`, `src/atmosphere/`, `src/celestial/`, `src/world/` |
| NU-ADR-001 | [Offline native-first decision](architecture/NU-ADR-001-offline-native-first.md) | Architecture decision record | `native/`, `src/platform/` |
| NU-ADR-002 | [Unified runtime governance](architecture/NU-ADR-002-unified-runtime-governance.md) | Architecture decision record | `src/runtime/nu-engine-hub.js`, `src/runtime/nu-resource-manager.js` |
| NU-ADR-003 | [Engine domains and budgets](architecture/NU-ADR-003-engine-domain-and-budget-architecture.md) | Architecture decision record | `src/engines/`, `src/runtime/` |
| NU-SPEC-001 | [First contact and i18n](architecture/NU-SPEC-001-first-contact-and-i18n.md) | Product/UX specification; reconcile against mission where older assumptions differ | `src/runtime/nu-language-engine.js`, `index.html` |
| NU-SPEC-002 | [Blank surface and lighting](architecture/NU-SPEC-002-blank-surface-and-lighting.md) | Historical/technical specification; mission is current product direction | `src/engines/nu-lighting-engine.js`, `native/src/lighting.rs` |
| NU-SPEC-003 | [Celestial camera XYZ](architecture/NU-SPEC-003-celestial-camera-xyz.md) | Coordinate and camera specification | `src/celestial/`, `src/runtime/nu-scene-experience.js` |
| NU-SPEC-004 | [Interactive view/render experience](architecture/NU-SPEC-004-interactive-view-render-experience.md) | View and rendering specification | `src/runtime/nu-scene-experience.js`, `index.html` |
| NU-SPEC-005 | [Camera modes and render governance](architecture/NU-SPEC-005-camera-modes-and-render-governance.md) | Camera/render policy | `src/engines/nu-stereo-engine.js`, `src/engines/nu-vr-engine.js`, `src/engines/nu-anaglyph-engine.js` |
| NU-SPEC-006 | [Interactive camera/render test pass](architecture/NU-SPEC-006-interactive-camera-render-test-pass.md) | Test/validation record | `tests/`, `src/runtime/nu-scene-experience.js` |
| NU-DOC-ATM-001 | [Atmosphere 360 foundation](ATMOSPHERE-360-FOUNDATION.md) | Atmosphere foundation; consult mission for current product behavior | `src/atmosphere/` |
| NU-DOC-CELESTIAL-001 | [Celestial engine foundation](CELESTIAL-ENGINE-FOUNDATION.md) | Celestial subsystem foundation | `src/celestial/celestial-engine.js` |
| NU-DOC-CELESTIAL-002 | [Celestial engine V7.1](CELESTIAL-ENGINE-V7.1.md) | Historical version record | Celestial subsystem history |
| NU-DOC-CELESTIAL-003 | [Celestial engine V8](CELESTIAL-ENGINE-V8.md) | Historical version record | Celestial subsystem history |
| NU-DOC-CELESTIAL-004 | [Celestial engine V8.2](CELESTIAL-ENGINE-V8.2.md) | Historical version record | Celestial subsystem history |
| NU-DOC-CELESTIAL-005 | [Celestial engine V8.3](CELESTIAL-ENGINE-V8.3.md) | Historical version record; do not assume deployed/authoritative without registry verification | Celestial subsystem history |
| NU-DOC-ARCH-001 | [Native-first game architecture](architecture/NATIVE_FIRST_GAME_ARCHITECTURE.md) | Architecture overview | `native/`, `src/platform/` |
| NU-DOC-ARCH-002 | [Offline native architecture (FA)](architecture/nu-offline-native-architecture-fa.md) | Supporting Persian architecture explanation | `native/`, `src/platform/` |
| NU-DOC-ARCH-003 | [Unified calibration/budget model (FA)](architecture/unified-calibration-budget-model-fa.md) | Supporting Persian policy explanation | `src/runtime/`, `src/engines/` |
| NU-DOC-DISC-001 | [Sky engine and calibration findings (FA)](discovery/sky-engine-and-calibration-findings-fa.md) | Discovery/findings; not a runtime specification | `src/celestial/`, `src/atmosphere/` |
| NU-DOC-IMPL-001 | [Atmosphere engine V6 (FA)](implementation/nu-atmosphere-engine-v6-fa.md) | Implementation note / historical reference | `src/atmosphere/atmosphere-engine.js` |
| NU-DOC-IMPL-002 | [Atmosphere resource sync (FA)](implementation/nu-atmosphere-resource-sync-fa.md) | Implementation note | `src/atmosphere/`, `src/runtime/nu-resource-manager.js` |
| NU-DOC-IMPL-003 | [Modular engine language (FA)](implementation/nu-modular-engine-language-fa.md) | Implementation note | `src/runtime/nu-language-engine.js`, `src/engines/` |
| NU-DOC-IMPL-004 | [Resource manager V1 (FA)](implementation/nu-resource-manager-v1-fa.md) | Implementation note / historical reference | `src/runtime/nu-resource-manager.js` |
| NU-ARCHIVE-001 | [Baseline source snapshot](archive/NU-ARCHIVE-001-source-baseline.md) | Verbatim baseline of all tracked executable/source assets in the captured tree | Source manifest in the archive |
| NU-ARCHIVE-PROC-001 | This section, §5 | Canonical source change archival procedure | Every future source change |

## 4. Source-to-document cross-reference

This map is the reverse lookup from implementation to its governing documents. The linked documents above must also retain links back to these implementation paths. When a source file is changed, update the relevant source-document relationship here if ownership or location changes.

| Implementation path | Governing document IDs |
|---|---|
| `index.html` | NU-MISSION-001, NU-SPEC-001, NU-SPEC-004 |
| `src/core/nu-game-kernel.js` | NU-ADR-002, NU-ADR-003 |
| `src/runtime/nu-engine-hub.js` | NU-ADR-002, NU-ADR-003, NU-DOC-004 |
| `src/runtime/nu-resource-manager.js` | NU-ADR-002, NU-ADR-003, NU-DOC-IMPL-002, NU-DOC-IMPL-004 |
| `src/runtime/nu-language-engine.js` | NU-SPEC-001, NU-DOC-IMPL-003 |
| `src/runtime/nu-scene-experience.js` and `.css` | NU-MISSION-001, NU-SPEC-003, NU-SPEC-004, NU-SPEC-006 |
| `src/atmosphere/*` | NU-MISSION-001, NU-DOC-ATM-001, NU-DOC-IMPL-001, NU-DOC-IMPL-002 |
| `src/celestial/*` | NU-MISSION-001, NU-SPEC-003, NU-DOC-CELESTIAL-001 through NU-DOC-CELESTIAL-005, NU-DOC-DISC-001 |
| `src/world/*` | NU-MISSION-001, NU-ADR-003 |
| `src/engines/nu-lighting-engine.js`, `native/src/lighting.rs` | NU-ADR-003, NU-SPEC-002 |
| `src/engines/nu-stereo-engine.js`, `src/engines/nu-vr-engine.js`, `src/engines/nu-anaglyph-engine.js` | NU-SPEC-005, NU-MISSION-001 |
| `src/engines/nu-graphics-engine.js`, `src/engines/nu-audio-engine.js`, `src/engines/nu-interaction-engine.js` | NU-DOC-004, NU-ADR-003, NU-MISSION-001 |
| `src/platform/*`, `native/*` | NU-ADR-001, NU-ADR-002, NU-DOC-ARCH-001, NU-DOC-ARCH-002 |
| `tests/*` | NU-SPEC-006, NU-DOC-002, and the document governing the tested subsystem |
| `.github/workflows/*` | NU-DOC-002 and native build/validation records |

## 5. Mandatory source-change archive procedure

For every future code addition, update, correction, or removal:

1. Search the repository, engine registry, manifests, docs catalog, and history. Extend an existing canonical implementation; do not create a parallel equivalent.
2. Identify the source document ID and the exact source path(s) affected.
3. Before editing, capture only the relevant original code region verbatim in the archive record. Include path, line range or symbol, original blob SHA, and base commit.
4. Apply the smallest useful code change.
5. Capture the corresponding changed region verbatim after editing, with new blob SHA and resulting commit.
6. Record the reason, behavior change, compatibility impact, migration/rollback guidance, and links to the governing document and source path. Keep code excerpts neutral; commentary belongs outside the excerpts.
7. Run only the existing relevant tests and report exact commands/results. If tests cannot be run, mark them NOT RUN; never imply success.
8. Update the related canonical document and [STATUS](STATUS.md) with links to the archive record. The archive record must link back to the document and source path.
9. Review the diff for duplicates, unused files, dependencies, assets, and repository growth. Do not archive entire unchanged files for every small change; baseline snapshot plus targeted before/after excerpts is the rule.

## 6. Recovery and backup boundary

- Git commits, blob SHAs, and this baseline snapshot provide in-repository history and source identification.
- A second folder or archive file inside this same repository does **not** protect against deletion, loss of access, or corruption of the entire repository/account.
- Independent recovery requires a separately controlled repository or storage account with independent access and retention. The current GitHub tool connection used for this task does not expose repository-creation or external-storage provisioning; therefore no external archive repository is claimed to exist.
- Until an independent destination is configured, periodically export the repository Git bundle or full clone, including history, and store it outside the project repository. Verify restoration by cloning/importing the backup into a clean location.
- Never store credentials, tokens, private keys, or personal data in the archive.

## 7. Current archive state

- `NU-ARCHIVE-001` records the baseline source tree at commit `c6e9486ec7080e63694c59698c19a7ae4ca4fc7c`.
- It includes source/config/test files as verbatim text sections with their original blob SHAs.
- No runtime code was modified while creating this archive.
- This archive index and its source baseline are on branch `mission/world-experience-001`.
