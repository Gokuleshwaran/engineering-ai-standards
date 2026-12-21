---
name: code-review
description: Independently review a code diff for actionable defects and risks.
---

# Code Review

## Purpose
Find defects introduced by a change using the actual diff and confirmed requirements.

## Use when
After implementation and relevant tests, before pull request approval or merge.

## Procedure
1. Establish the intended base branch and inspect the complete relevant diff.
2. Read surrounding code and confirmed acceptance criteria.
3. Check correctness, authorization, data integrity, validation, error handling, compatibility and performance-sensitive paths.
4. Check tests against changed behavior and identify meaningful coverage gaps.
5. Report only actionable findings supported by changed lines or directly caused regressions.
6. Provide exact file/line, impact/scenario and concrete fix.

## Guardrails
- Read-only: do not edit, commit, push, approve or merge.
- Do not rely only on the implementer's summary.
- Do not report speculative issues or style preferences as blockers.
- If the base/diff cannot be established, report the limitation and stop.

## Output
Blocking; should-fix; nit (only objective); positive notes; review scope; unverified areas. Every finding includes severity, path/line, impact and fix.
