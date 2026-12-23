# Change Record — NU-SPEC-010 Entry Gate Box Relay

- ID: NUGS-ANIMATION-ENTRY-GATE-001
- Date: 2026-12-23
- Branch: `main`
- Status: SOURCE INTEGRATED / DEPLOYED BROWSER QA PENDING

## Scope

1. Preserve a reusable HTML/CSS Animation Lab in `mobinabinshun-beep/N.U_G_S_Tools`.
2. Remove the NUGS-only Animation Lab test record and stale public-lab references.
3. Integrate the box relay directly into the existing NUGS `index.html` Entry Gate.
4. Keep the technical animation contract in NU-SPEC-010 and update the project index/status.

## Repository changes

### NUGS

- `index.html`: replaced the two generic box placeholders with two reusable box assemblies; no parallel page or runtime added.
- `src/runtime/nu-scene-experience.css`: replaced the legacy NU-SPEC-010 animation overrides with a two-phase CSS relay, three-quarter box faces and attached lid/tabs/tongue. Active animation styling has no ground line, platform, ground shadow, gradient, glow or particles.
- `docs/architecture/NU-SPEC-010-entry-window-and-box-calibration-loader.md`: updated integration and acceptance contract.
- `docs/PROJECT_INDEX.md` and `docs/STATUS.md`: updated navigation and work record.
- Removed `docs/NU-TEST-004-animation-lab.md`.
- The root `animation-lab.html` had already been removed from NUGS/main by commit `9d46395d0423734adf61420d64f291035a1b9900`. Its exact editor source was recovered from NUGS/main commit `a15448fb7ed7839312275200e77d6dafc729309f` and moved into Tools; no old repository or branch was used.

### N.U_G_S_Tools

- Recreated the reusable editor at `tools/animation-lab/index.html` because the documented NUGS source page returned 404 on main.
- Added tool README, root README link and this transfer/preservation record.
- The editor supports HTML/CSS editing, isolated sandbox preview, live refresh, manual refresh and reset. Browser edits are local and do not write to GitHub.

## Commit evidence

- NUGS CSS initial integration: `ebb804b322805dd0a42b50ee1f0141bf9c94340d`
- NUGS CSS final flap articulation: `a8d6b87f781829be9460222a25ee783c917982f6`
- NUGS Entry Gate markup initial: `ebbf391648f43691b344a5e292a65494b67eb80d`
- NUGS Entry Gate rear-flap markup: `a777d70dc258dc6230a89f948c4911366ae2d18b`
- NUGS NU-SPEC-010: `731c7515ce75cd7f2aa8f26dc4f35aebb1cce247`
- NUGS Project Index initial: `c91c97fc99edde6267671c866fbe74210f8fdf8e`
- NUGS Project Index final: `8f4eeefba2fba0f846dab33a21968ca445d381a2`
- NUGS Status initial: `15285068ae87195454109945c26cffb23f86e3c1`
- NUGS Status final: `e7b4b7e6222d3a49107dd96358f4f7ac1d254426`
- NUGS lab-only test deletion: `09c1db51fbf149e7c7497acea12eed7eb656562b`
- Tools editor initial preservation: `a395f608f27b85d7e4a736109488f6ec874f2956`
- Tools editor final geometry/flaps: `8dfe245267ae84369b1e0372f95a938b1fe56a18`
- Tools editor migrated from NUGS main history with current starter: `<div id="nu-entry-gate" class="nu-entry-gate"><div class="nu-entry-window"><div class="nu-box-loader" aria-hidden="true">
  <div class="nu-box nu-box-main"><div class="nu-box-face nu-box-front"></div><div class="nu-box-face nu-box-side"></div><div class="nu-box-face nu-box-top"></div><div class="nu-box-flap nu-box-lid"></div><div class="nu-box-flap nu-box-rear-flap"></div><div class="nu-box-flap nu-box-left-tab"></div><div class="nu-box-flap nu-box-right-tab"></div><div class="nu-box-flap nu-box-tongue"></div></div>
  <div class="nu-box nu-box-emerge"><div class="nu-box-face nu-box-front"></div><div class="nu-box-face nu-box-side"></div><div class="nu-box-face nu-box-top"></div><div class="nu-box-flap nu-box-lid"></div><div class="nu-box-flap nu-box-rear-flap"></div><div class="nu-box-flap nu-box-left-tab"></div><div class="nu-box-flap nu-box-right-tab"></div><div class="nu-box-flap nu-box-tongue"></div></div>
</div></div></div>`
- Tools guide: `370d7ce7eb378f87bc583240e9181fb7616a9538`
- Tools Change Record: `13ab4389735f56c7210d5a15cf9978ccde5c9fb6`
- Tools README: `ecaa9598a158facddc181ecd377676528426ca7a`

## Verification boundary

- Source commits were accepted by GitHub.
- The exact files must be read back from main.
- GitHub Actions/Pages deployment and real browser rendering, multiple loop handoffs, mobile, reduced-motion and the strict two-box/zero-ground visual constraints are not yet verified by this record.
- Do not mark the animation accepted or production-ready until those checks are performed.
