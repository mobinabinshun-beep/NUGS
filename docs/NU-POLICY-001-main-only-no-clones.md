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
