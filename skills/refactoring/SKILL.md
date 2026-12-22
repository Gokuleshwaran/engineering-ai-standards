---
name: refactoring
description: Improve internal code structure while preserving externally observable behavior. Use when approved cleanup of duplication or complexity is requested; not for feature or bug work.
---

# Refactoring

## Purpose
Reduce complexity or duplication without changing the intended behavior or public contracts.

## Use when
A concrete maintainability, duplication, readability or testability problem has been identified and scope approved.

## Inputs
- Refactoring objective and affected paths
- Existing tests and public contracts
- Relevant ADRs and coding standards

## Procedure
1. State the specific problem and desired measurable improvement.
2. Identify behavior and contracts that must remain unchanged.
3. Confirm existing test coverage; add characterization tests when necessary.
4. Refactor in small, reviewable steps without mixing feature changes.
5. Preserve API, schema and serialization compatibility unless explicitly approved.
6. Run tests, lint and typecheck after each meaningful step.
7. Compare the final diff to ensure no unrelated changes or hidden behavior changes.

## Guardrails
- Do not refactor merely for stylistic preference.
- Do not add abstractions without a demonstrated use case.
- Do not combine destructive schema changes with routine refactoring.

## Output
Problem statement; behavior preserved; files changed; before/after rationale; tests and validation; remaining trade-offs.
