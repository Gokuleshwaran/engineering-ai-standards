# Engineering AI Standards

Company playbook and installable Claude Code plugin for AI-assisted development.
Workflow: Jira -> Claude -> GitHub -> CI -> merge -> Jira update.

## Stack covered
Next.js + React + TypeScript (web), Node.js + Express + TypeScript (api), Supabase/PostgreSQL.

## Layout
| Path | Purpose |
|---|---|
| `.claude-plugin/` | Claude Code plugin metadata and marketplace listing; plugin metadata and component configuration are maintained in their dedicated folders. |
| `agents/` | 8 focused specialist agents with bounded tool permissions and output contracts. |
| `skills/` | 11 skills, one folder each: Jira analysis, design, backend, frontend, database, testing, code review, bug fixing, refactoring, documentation and pull-request preparation. |
| `hooks/` | `hooks.json` and command guard. |
| `.claude/` | This repository's own settings and rules; not shipped by the plugin. |
| `.mcp.json` | Atlassian MCP server configuration. |
| `templates/` | Project bootstrap files, workflow templates, agent/skill templates and path-scoped rules. |
| `docs/` | Architecture, workflow and onboarding guidance. |
| `evals/` | Synthetic evaluation datasets, scoring rubrics and dataset-structure validator. |
| `.github/workflows/` | Reusable workflows and repository validation CI. |
| `scripts/` | Project initializer and standards/agent/skill validators. |
| `docs/architecture/decisions/` | Architecture decision records. |
## Adopt in a new project (once published to GitHub)
This repo is the single shared source. Projects do not copy it; they consume it.
```
node scripts/init-project.js <project-dir> --org <github-org> --project "Name" --jira KEY
```
Then each developer runs:
```
/plugin marketplace add <github-org>/engineering-ai-standards
/plugin install engineering-standards@company-engineering-standards
```
The script adds a compact `CLAUDE.md`, `.claude/settings.json`, path-scoped rules, a project-local `/start-task` skill, PR template, CODEOWNERS, ADR template and 3 small workflow files that call this repo's reusable workflows at `@v1`. Full checklist: `docs/guides/onboarding-new-project.md`.

## Status
- [x] Step 1: skeleton, CLAUDE.md, settings, methodology, workflow
- [x] Step 2: agents, skills, Atlassian MCP, guard hook
- [x] Step 3: PR template, coding standards, security/governance docs
- [x] Step 4: CI, AI review and Jira update workflows
- [x] Reuse across projects: reusable workflows, caller stubs, bootstrap script, versioning
- [x] Phase 4: 8-agent / 11-skill architecture and evaluation framework (dataset structure checks only)
- [ ] Next: run live Claude Code plugin validation and a team demo
