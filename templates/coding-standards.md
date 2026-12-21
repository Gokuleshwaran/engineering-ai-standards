# Coding Standards (TypeScript / Next.js / Express / Supabase)

## General
- `strict: true`; ESLint + Prettier enforced in CI. Prefer `unknown` over `any`.
- Small functions, early returns, descriptive names. Follow the pattern already in the codebase.
- Errors: throw typed errors; never swallow. No `console.log` in committed code (use the logger).
- No dead code, no commented-out code, no TODO without a Jira key.

## Frontend (apps/web)
- Server Components by default; `"use client"` only when needed.
- Data fetching on the server or through a typed API client; handle loading/empty/error states.
- Only `NEXT_PUBLIC_*` vars in client code; never the Supabase service-role key.
- Accessibility: semantic HTML, labels, keyboard support.

## Backend (apps/api)
- Layers: route -> controller -> service -> repository. No business logic in routes.
- Validate every request with zod; return a consistent error shape `{ error: { code, message } }`.
- Auth middleware on all non-public routes; authorize per resource.
- Parameterized queries / Supabase client only; never string-built SQL.

## Database (supabase/)
- Schema changes only as new timestamped migrations; never edit applied ones.
- RLS enabled on every table in an exposed schema; policies use `auth.uid()`.
- Name: snake_case tables/columns, plural table names, `created_at`/`updated_at` on all tables.

## Testing
- New behavior needs tests; bug fixes need a regression test.
- Test names describe behavior. No skipped or weakened tests to get green.

## Git
- Branch `feature|fix|chore/__JIRA_KEY__-123-name`; commit `__JIRA_KEY__-123: summary`; small PRs (< ~400 changed lines).
