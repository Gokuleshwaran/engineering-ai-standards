---
name: bug-fixing
description: Investigate and fix a confirmed defect with a regression test.
---

# Bug Fixing

## Purpose
Fix the smallest confirmed cause of a defect without expanding scope.

## Use when
A reproducible defect or sufficiently evidenced bug report is available.

## Inputs
- Bug report, expected/actual behavior and reproduction details
- Relevant logs or test evidence, with secrets removed
- Existing code and test conventions

## Procedure
1. Reproduce the defect or clearly state why reproduction is unavailable.
2. Trace the affected path and establish a root-cause hypothesis using code/test evidence.
3. Distinguish confirmed cause from likely cause and unknowns.
4. Add or identify a regression test that fails before the fix where practical.
5. Implement the narrowest correction consistent with approved scope.
6. Run focused regression tests and relevant broader checks.
7. Inspect adjacent behavior for unintended regressions.
8. Search for other occurrences of the same faulty pattern; report them rather than fixing them unless in scope.
9. If the defect has security impact (authz bypass, data exposure), flag it to the main session for handling instead of describing exploit detail in public artifacts.

## Guardrails
- Do not claim reproduction without evidence.
- Do not suppress the symptom with broad catches, disabled tests or weakened validation.
- Do not bundle unrelated cleanup or refactoring.

## Output
Reproduction status; root cause and evidence; minimal fix; regression test; commands/results; residual risks.
