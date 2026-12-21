---
paths:
  - "supabase/migrations/**/*.sql"
  - "supabase/**/*.sql"
---
# Database and migration rules
- Add a new migration; never edit a migration that may already have been applied.
- Use explicit constraints, foreign keys and indexes justified by query patterns.
- Enable RLS on user-accessible tables and write policies for both allowed and denied access paths.
- Do not assume RLS alone is sufficient; check grants, ownership predicates and service-role usage.
- Keep migrations reversible where practical; otherwise document a forward-fix and rollout plan.
- Test schema and RLS behavior against a local/test Supabase instance only. Never target staging or production during development.
