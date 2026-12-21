---
paths:
  - "apps/api/**/*"
  - "src/server/**/*"
  - "server/**/*"
---
# API rules
- Validate params, query strings, headers and request bodies at the boundary (prefer the project's existing Zod/schema convention).
- Authenticate and authorize each protected operation; verify ownership/tenant scope in the data access path.
- Use consistent response and error contracts; do not return stack traces, secrets or internal database details.
- Handle async failures, timeouts, retries and idempotency explicitly where relevant.
- Keep privileged credentials server-side and never log tokens, passwords or sensitive payloads.
- Add integration tests for success, invalid input, unauthenticated, forbidden and relevant not-found/error cases.
