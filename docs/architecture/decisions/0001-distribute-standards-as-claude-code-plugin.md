# 0001. Distribute engineering standards as a Claude Code plugin with reusable workflows

- **Status:** Accepted
- **Date:** 2026-12-21

## Context
We need one AI-assisted engineering process (Jira -> Claude -> GitHub -> CI -> merge -> Jira) shared by every project. Copying config into each repo causes drift and manual updates. Claude Code loads agents, skills and hooks from fixed locations, and GitHub supports reusable workflows.

## Decision
- This repository is both a Claude Code plugin and its marketplace; the repository root contains plugin metadata and the active Claude Code configuration is organized under `.claude/` (`agents/`, `skills/`, `rules/`, `hooks/`).
- Developers install the plugin once; projects get `CLAUDE.md`, `settings.json`, PR template, CODEOWNERS and caller workflows from `scripts/init-project.js`.
- CI, AI review and Jira update are reusable workflows (`workflow_call`) that projects pin at `@v1`.
- Humans own scope approval, plan approval and merge to `main`; Claude never merges or pushes to `main`.
- Production database migrations are applied only by CI after merge, in a protected `production` environment.

## Consequences
- Positive: one place to improve standards; projects upgrade by moving the `v1` tag; consistent guardrails.
- Negative: plugin installs include docs and the POC; breaking changes need a `v2` and per-project opt-in; a private standards repo needs org Actions access and a read token.
- Follow-up: validate reusable workflows and plugin install on the test project; deploy org managed settings.

## Alternatives considered
- Copy files into each project: simple, but drifts and updates are manual.
- Plugin in a subfolder (`plugins/engineering-standards/`): smaller installs, but deeper paths; rejected for a flatter layout.
- Custom agent framework: full control, but high build and maintenance cost.
