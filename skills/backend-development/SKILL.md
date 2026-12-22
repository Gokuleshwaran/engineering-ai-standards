---
name: backend-development
description: Implement Express API routes, contracts, business logic and service-layer behavior.
---

# Backend Development

## Purpose
Implement maintainable server-side behavior and stable, validated, secure HTTP APIs consistent with the project contract.

## Use when
Adding or changing Express routes, request/response contracts, services, domain logic, orchestration, integrations or backend modules.

## Inputs
- Approved technical design and acceptance criteria
- Existing route/controller/service patterns, middleware and API contracts
- Authentication and authorization requirements

## Procedure
1. Trace the existing request-to-service-to-data flow; inspect neighboring routes, middleware, schemas and package scripts.
2. For API changes, define method, path, request/response schemas, status codes and the error contract; reuse shared types where the monorepo provides them.
3. Keep route/controller, business logic and persistence separated; keep business rules in the appropriate service/domain layer.
4. Define typed inputs and outputs and validate every request with zod at the boundary; reject unexpected data.
5. Handle expected failures explicitly; return the consistent error shape `{ error: { code, message } }`.
6. Apply auth middleware to every non-public route and enforce resource-level authorization on the server, before accessing protected resources.
7. Isolate external dependencies behind existing boundaries and use timeouts/retry only where justified.
8. Add focused unit and API integration tests for success, invalid input and denied/error paths.
9. Run actual lint, typecheck and test scripts; report exact outcomes.

## Stack guidance
Use Node.js + Express + TypeScript and PostgreSQL/Supabase according to existing project conventions.

## Guardrails
- Do not bypass route middleware or database authorization.
- Never trust client-supplied identity/ownership fields.
- Never expose Supabase service-role credentials to browser code or leak stack traces/sensitive records in responses.
- Do not change API behavior outside approved scope.
- Do not log tokens, credentials or unnecessary personal data.
- Do not introduce unapproved architectural layers or dependencies.

## Output
Behavior implemented; API contract (if any); modules changed; error/security handling; tests; validation results; residual risks.
