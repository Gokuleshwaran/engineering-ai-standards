---
paths:
  - "apps/web/**/*"
  - "app/**/*"
  - "src/app/**/*"
  - "src/components/**/*"
  - "components/**/*"
---
# Frontend rules
- Follow the existing Next.js routing and rendering conventions before introducing new patterns.
- Keep server/client component boundaries deliberate; add `use client` only when browser interactivity or client hooks require it.
- Validate authorization on the server. Hiding a UI control is not access control.
- Implement loading, empty, error and success states for asynchronous user-facing flows.
- Do not expose service-role keys, private environment variables or privileged API responses to client bundles.
- Use semantic HTML, accessible labels/keyboard behavior and stable React keys.
- Add focused tests for user-visible behavior and critical state transitions.
