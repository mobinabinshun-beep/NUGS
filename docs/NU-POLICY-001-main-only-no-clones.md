# NU-POLICY-001 — Repository Workflow: Main Only

**Status:** Active owner instruction  
**Effective date:** 2026-12-27  
**Repository scope:** All repositories registered as part of NUGS in the canonical NUGS Map, including this repository and the central Protocol Registry  
**Authoritative branch:** `main`

**Canonical NUGS-wide policy:** [NUGS-MAINLINE-ONLY-001 v1.1.0](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project./blob/main/01-PROTOCOL-REGISTRY/NUGS-MAINLINE-ONLY-001-fa.md)

## 1. Binding rule

All future code, documentation, test, and configuration changes in every repository within the NUGS scope must be made directly and sequentially on that repository's existing `main` branch.

## 2. Prohibited workflow

Unless the repository owner explicitly changes this policy in writing, do not:
- create a new branch or parallel development line;
- clone, fork, create a worktree, mirror, or maintain a parallel working copy;
- use a pull request as the routine substitute for direct changes to `main`;
- move work to another ref to bypass the canonical repository state;
- blindly merge or transplant historical ref contents.

## 3. Required workflow

1. Read the current Project Index, status, relevant specifications, and target files from `main`.
2. Fetch the current `main` commit and target-file blob SHA before writing.
3. Apply small, scoped changes directly to `main`, sequentially.
4. Read the changed file back after every write and verify its content.
5. Run relevant checks when available; report only checks actually performed.
6. Report the resulting commit, changed files, actual checks, and any unverified behavior.

## 4. Safe stop

If a change cannot safely be made directly on `main`, stop and ask the repository owner for direction. Do not create a parallel path to work around the blocker.

## 5. Public-document boundary

Public project documentation may state this general development rule. It must not publish internal incident identifiers, branch names, commit SHAs, private pull-request references, access details, internal repository paths, or private infrastructure topology.

Historical operational records are maintained separately and are not part of this public repository policy.

## 6. Change control

Only an explicit written instruction from the repository owner may amend, suspend, or revoke this policy.