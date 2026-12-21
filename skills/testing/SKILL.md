---
name: testing
description: Create and run deterministic unit and integration tests mapped to acceptance criteria.
---

# Testing

## Purpose
Verify behavior against explicit expected outcomes, from isolated units up to real contracts across API, database and service boundaries.

## Use when
A change adds or modifies business logic, validation, components, HTTP routes, database access, authentication, RLS or external integrations.

## Procedure
1. Map acceptance criteria and relevant branches to observable assertions.
2. Inspect the existing test framework, fixtures and naming conventions.
3. Choose the level: unit tests for isolated logic, validation, utilities and component behavior; integration tests where modules meet through real contracts.
4. Cover normal, boundary, invalid and failure cases proportionate to risk.
5. Unit tests: mock external boundaries, not the implementation under test; control time, randomness and other nondeterministic inputs; assert behavior rather than private details.
6. Integration tests: use isolated local/test services, databases and credentials; cover success plus invalid, unauthorized, forbidden and dependency-failure paths; assert persisted state and response; clean up test data safely; stub only external systems outside the integration under test.
7. Run the focused tests in a repeatable environment and report exact commands, counts and failures.

## Guardrails
- Do not weaken or delete tests to obtain a pass.
- Do not use broad snapshots instead of meaningful assertions.
- Do not label mocked unit tests as integration tests.
- Never target production or shared staging data; never expose real secrets in fixtures, logs or reports.
- Do not invent package scripts or add dependencies without approval.

## Output
Criterion-to-test mapping; test files; environment and isolation notes; commands; passed/failed/skipped counts; uncovered behavior and known limitations.
