---
name: documentation-generation
description: Generate and update documentation from verified requirements and implementation. Use when a change affects setup, config, API behavior, workflows or architecture docs.
---

# Documentation Generation

## Purpose
Keep documentation accurate, useful and aligned with the delivered behavior.

## Use when
An approved change affects setup, configuration, API behavior, user workflows, architecture or operational procedures.

## Inputs
- Confirmed requirements and actual implementation diff
- Existing documentation style and relevant ADRs
- Verified commands, configuration names and API contracts

## Procedure
1. Identify which existing documents are affected; prefer updating over duplicating.
2. Verify behavior from source, tests and actual command output.
3. Document prerequisites, steps, examples, expected results and failure handling.
4. Keep secrets out of examples; use clearly fake placeholders.
5. Add API/schema details only when confirmed by source or contract.
6. Cross-check links, paths, commands and terminology.
7. Summarize docs changed and anything not verified.

## Guardrails
- Do not invent features, commands, configuration keys or test results.
- Do not document planned behavior as shipped behavior.
- Avoid copying large source sections into docs.

## Output
Documents changed; intended audience; verified content; commands/links checked; open documentation gaps.
