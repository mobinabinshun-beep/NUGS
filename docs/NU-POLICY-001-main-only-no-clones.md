# NU-POLICY-001 — Public Repository Workflow: Main Only

**Status:** Active owner instruction  
**Effective date:** 2026-12-27  
**Repository scope:** This public repository  
**Authoritative branch:** `main`

## 1. Binding rule

Changes to this repository are made directly and sequentially on its existing `main` branch.

## 2. Prohibited workflow

Do not create a new branch or parallel development path, clone, fork, worktree, mirror, or use a pull request as the routine substitute for direct changes to `main`.

## 3. Required workflow

1. Read the current project status, relevant local specifications, and target files from `main`.
2. Fetch the current `main` commit and target-file blob SHA before writing.
3. Apply small, scoped changes directly to `main`, sequentially.
4. Read the changed file back after every write and verify its content.
5. Run relevant checks when available; report only checks actually performed.
6. If a safe direct update to `main` is not possible, stop and request owner direction.

## 4. Public-document boundary

This public repository may describe its own visible workflow and product behavior only. It must not publish private repository names, internal infrastructure maps, operational paths, private governance links, access details, internal incident identifiers, or non-public evidence.

## 5. Change control

Only an explicit written instruction from the repository owner may amend, suspend, or revoke this local policy.
