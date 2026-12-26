# NU-POLICY-001 — Repository Workflow: Main Only, No Clones

**Status:** Accepted user instruction  
**Effective date:** 2026-12-22  
**Repository:** https://github.com/mobinabinshun-beep/NUGS  
**Authoritative branch:** `main`

## 1. Binding rule

All future work in this repository must be performed directly against the existing `main` branch through the connected GitHub repository tools.

## 2. Prohibited workflow

The following are prohibited unless the repository owner explicitly changes this policy in writing:

- Creating any new Git branch, feature branch, release branch, hotfix branch, or temporary branch.
- Maintaining parallel branches or parallel development lines.
- Cloning the repository or creating local/remote working copies for development.
- Using worktrees, forks, mirrored repositories, or copied repository trees as alternate development workspaces.
- Creating pull requests as a routine substitute for direct changes to `main`.
- Moving work to another branch to avoid integrating it into the canonical project state.

## 3. Required workflow

1. Read the current `main` version of the project index, status, relevant specifications, and target source files before making changes.
2. Make each approved change directly on `main` using GitHub file/commit operations.
3. Keep changes small, coherent, and sequential. Do not issue concurrent writes to the same file.
4. Update the relevant tests and documentation in the same work batch.
5. Run the available checks against the resulting `main` commit and report the exact commit SHA and actual check results.
6. If a change cannot safely be made directly on `main`, stop and ask the repository owner for explicit authorization. Do not silently create a branch, clone, fork, or parallel workspace.

## 4. Existing repository history

This policy governs future work. It does not rewrite or erase historical branches, clones, pull requests, or commits that already exist. Do not delete existing refs or historical records as an implied consequence of this policy.

## 5. Priority and change control

This policy records the repository owner's explicit instruction and takes precedence over any previous assistant workflow preference for branches or pull requests. Only a new explicit instruction from the repository owner may amend or revoke it.

## 6. Required handoff statement

For every future work batch, report:
- that work was performed directly on `main`;
- the resulting commit SHA;
- files changed;
- checks actually run and their outcomes;
- any remaining unverified behavior.

Never claim that browser/device acceptance passed unless it was actually performed.


## 7. Owner amendment — controlled retirement of existing parallel refs

**Amendment date:** 2026-12-26  
**Authority:** explicit repository-owner instruction  
**This section supersedes Section 4 only for the controlled retirement process below.**

Existing non-main branches are not to be treated as active development paths. They must be inventoried and assigned the operational identifier **`حذف - کاندید حذف` / `CANDIDATE_DELETE`** in the canonical branch-consolidation register. This identifier is a retirement queue marker, not an instruction to delete immediately.

Before deleting any existing branch/ref:

1. Create a cold, recoverable snapshot in the official `N.U-Game-Studio-Archive` repository. A manifest that only records a branch name/SHA is not a full source backup; preservation of the source tree and, where required, the complete Git history must be verified.
2. Record the archive path, source HEAD SHA, file/blob hashes, recovery procedure, and verification result in the Documentation repository's canonical branch-consolidation register.
3. Review all associated PRs, commit ancestry, tags/releases, workflows, deployments, and consumers/dependencies. Resolve or explicitly hold any branch with an open PR or unknown provenance.
4. Confirm that no unreviewed useful change is being discarded and that no branch is needed for an active release or recovery.
5. Only then delete the ref using an authorized GitHub operation, and verify its absence from the branch inventory. Record the exact result in Documentation.

Branches that cannot yet be deleted remain marked **CANDIDATE_DELETE** with a **HOLD** reason. They must not be selected as a source for new work or reintroduced during cleanup/reconstruction. GitHub does not provide ordinary labels directly on branch refs; use the canonical register and its linked tracking issue as the authoritative marker.

The only active development branch remains `main`. This amendment does not authorize creation of new branches, clones, forks, worktrees, mirrors, or parallel development lines. It also does not authorize blind merging of old branch contents into `main`.

The first controlled snapshot recorded for `fix/studio-functional-core-2026-12-26` preserves all nine files changed by PR #36. Its complete 109-commit history is **not yet archived as a Git-native bundle**, so that branch remains `CANDIDATE_DELETE / HOLD` and must not be deleted yet.
