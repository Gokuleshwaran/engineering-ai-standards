---
name: frontend-development
description: Implement accessible frontend features using Next.js, React and TypeScript.
---

# Frontend Development

## Purpose
Deliver user-facing behavior consistent with product requirements and project UI conventions.

## Use when
Creating or changing Next.js pages, layouts, React components, forms or client-side interactions.

## Inputs
- Approved requirements/design and API contract
- Existing component patterns, design tokens and route structure

## Procedure
1. Inspect the relevant route, components, state/data-fetching patterns and styles.
2. Define loading, empty, success, validation and error states.
3. Implement typed components and props; use Server Components by default and add `"use client"` only when needed.
4. Validate user input for usability while treating server validation as authoritative.
5. Provide semantic HTML, keyboard support, labels and accessible feedback.
6. Handle async states, cancellation/retry behavior and safe error messages.
7. Add component/unit tests for meaningful behavior and critical interactions.
8. Run existing lint, typecheck, tests and build scripts where available.

## Stack guidance
Use Next.js + React + TypeScript. Follow existing styling and component libraries; do not add dependencies without approval.

## Guardrails
- Do not put secrets or privileged credentials in client components or `NEXT_PUBLIC_*` variables.
- Do not invent API response fields; use the approved contract.
- Avoid unrelated visual redesign.

## Output
UI behavior; components/routes changed; accessibility and state coverage; tests and exact validation results.
