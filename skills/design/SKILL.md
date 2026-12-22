---
name: design
description: Plan component boundaries and produce a minimal technical design from confirmed requirements.
---

# Design

## Purpose
Translate approved requirements into a minimal implementation design that fits the existing architecture and can be independently reviewed.

## Use when
Requirements are clear and a technical approach is needed before coding, or a change crosses modules, UI/API/database boundaries or adds an integration.

## Inputs
- Confirmed scope and acceptance criteria
- Relevant project rules, code patterns, architecture documentation and accepted ADRs
- Existing interfaces and data model that the change touches

## Procedure
0. Scale the design to the change: for a small, single-module change, give a short design covering only the sections that apply and mark the rest "not applicable".
1. Inspect only relevant project files and establish the current architecture from repository evidence.
2. Identify components, responsibilities, data ownership and trust boundaries.
3. Map acceptance criteria to components, endpoints, data changes and tests.
4. Describe the request/data flow across the Next.js UI, Express API and PostgreSQL/Supabase where relevant; keep database concerns out of UI layers.
5. Specify API contracts, validation, authentication/authorization, RLS implications, secrets and error behavior.
6. Specify schema changes, constraints, indexes and migration/rollback approach when relevant.
7. Assess compatibility, performance, observability and deployment impact.
8. Compare only realistic alternatives, choose the smallest sufficient approach and note decisions that warrant an ADR.
9. List changed files/modules and a test plan.

## Guardrails
- Planning only: do not edit implementation files.
- Do not redesign unrelated parts of the system or add speculative services, layers or dependencies.
- Mark proposed design separately from current-state facts and assumptions.
- Flag deviations from ADRs and explain their impact.

## Output
Current-state evidence; requirements traceability; proposed design and component map; API/data contracts; file/module impact; security; migration/rollback; tests; alternatives and trade-offs; ADR candidates; risks; assumptions and open questions.
