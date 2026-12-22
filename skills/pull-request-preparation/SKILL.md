---
name: pull-request-preparation
description: Prepare a clear pull request with scope, evidence and review context. Use when implementation and checks are complete and a PR description is needed.
---

# Pull Request Preparation

## Purpose
Prepare a reviewable PR description based on the actual branch changes and validation evidence.

## Use when
Implementation and required checks are complete and a PR is ready to be opened or updated.

## Procedure
1. Inspect branch status, base branch and actual diff.
2. Summarize the user-visible or system behavior change and link the Jira issue when known.
3. Map changes to acceptance criteria.
4. Record tests and checks using exact commands and actual outcomes; mark skipped/failed checks honestly.
5. Call out migrations, configuration, rollout, compatibility and security considerations.
6. Include screenshots or API examples only when available and relevant.
7. Use the repository PR template and ensure no secrets or generated noise are included.
8. Check the branch name (`feature|fix|chore/<JIRA-KEY>-name`) and commit messages (`<JIRA-KEY>: summary`) follow convention; flag a diff over roughly 400 changed lines and suggest splitting.

## Guardrails
- Do not create, push, approve or merge a PR unless separately authorized and explicitly equipped to do so.
- Never claim checks passed without execution evidence.
- Do not conceal known failures or unresolved review findings.

## Output
PR title; summary; Jira reference; acceptance-criteria mapping; test evidence; migration/configuration notes; risks; reviewer focus areas.
