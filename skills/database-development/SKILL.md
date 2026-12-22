---
name: database-development
description: Implement safe PostgreSQL and Supabase schema and query changes.
---

# Database Development

## Purpose
Make correct, secure and reversible database changes.

## Use when
Changing PostgreSQL schema, SQL, Supabase access policies, functions or migrations.

## Inputs
- Approved data model and acceptance criteria
- Existing migrations, schema, indexes, constraints and RLS policies
- Target environment and migration conventions

## Procedure
1. Inspect existing schema and migration history before proposing changes.
2. Define tables, columns, types, nullability, defaults, keys and constraints. Use snake_case, plural table names and `created_at`/`updated_at` on every table.
3. Design indexes from query patterns; explain write/storage trade-offs.
4. Enable RLS on every table in an exposed schema; write policies with `auth.uid()` (prefer `(select auth.uid())` for performance) and review policies and grants for both permitted and denied access. Set `search_path` on `security definer` functions and use `security_invoker` on views.
5. Add changes only as new timestamped migrations; never edit an applied migration. Write additive, deterministic migrations where possible; include safe backfill and rollback notes.
6. Parameterize queries and avoid unsafe dynamic SQL.
7. Add tests for constraints, query behavior and authorization/RLS boundaries.
8. Validate against a local/test database only; report exact commands and environment.

## Guardrails
- Never run migrations against production or staging without explicit authorized workflow approval.
- Never weaken RLS to make a test pass.
- Never place service-role secrets in frontend code or committed files.
- Do not drop or rewrite data without explicit approval and recovery plan.

## Output
Schema impact; migration; indexes/constraints; RLS/security analysis; test evidence; rollback/operational notes.
