# Changelog

Projects pin the major tag (`@v1`). Breaking changes to workflow inputs, templates or agent behavior bump the major version.


> **Compatibility note:** 1.3.0/1.4.0 change the agent and skill set (14→8 agents, 15→11 skills). By the rule above this is a breaking agent-behavior change; decide before tagging whether to release it as `2.0.0`.

## [1.4.0] - 2026-12-21

### Fixed
- `jira-analyst` now lists the plugin-scoped Atlassian tool name; MCP validator accepts it.
- Removed stale agent/skill counts and broken links in docs; agent/skill validator now derives sets from folders and checks docs against them.
- Added `scripts/check-template-sync.js` (CI) so `.claude/` copies cannot drift from `templates/`.

### Changed
- Moved `agents/`, `skills/` and `hooks/` to the repository root (plugin default locations); `plugin.json` no longer overrides component paths.
- Flattened skills into `skills/<name>/`; flattened `.claude/rules/`.
- Reduced the agent set from 14 to 8 and skills from 15 to 11: merged `api-developer` into `backend-developer`, `architect` and `technical-designer` into `designer`, `requirement-analyst` into `jira-analyst`; merged unit and integration testing into `testing`.
- `refactoring`, `documentation-generation` and `pull-request-preparation` are now main-session skills without dedicated agents.

## [1.3.0] - Phase 4 (unreleased)
- Added 15 categorized skills covering analysis, development, quality and delivery.
- Replaced the seven-agent set with 14 focused agents and an explicit agent/skill responsibility matrix.
- Added synthetic evaluation datasets, human scoring rubrics and deterministic dataset-structure validation.
- Documented plugin-root layout, workflow gates and evaluation limitations.

## [1.2.0] - 2026-12-21

### Added
- Project-local `/start-task` skill with bounded Jira retrieval and an explicit human scope-confirmation stop.
- Path-scoped frontend, API and database rules installed by the project initializer.
- Context engineering standard and automated validation for generated context templates.

### Changed
- Reduced the generated root `CLAUDE.md` to persistent essentials.
- Jira intake now fetches child issues, linked issues and comments only when they are relevant.
- Updated workflow, onboarding and token-optimization documentation for progressive context loading.

## [1.1.0] - Unreleased
- Hardened the seven agent contracts with explicit inputs, boundaries, output formats, stop conditions and preloaded skills.
- Clarified that test-only/documentation-only write boundaries are instructions unless separately enforced by path permissions.
- Updated agent and workflow documentation to match actual agent capabilities and human approval gates.
- Added CI validation for the seven agent definitions, six skills, preloaded skill references and role/tool boundaries.

## [1.0.0] - Unreleased
- Security: pass Jira branch input through environment variables and validate issue/transition identifiers; build Jira JSON with `jq`.
- Security: isolate pull-request code in a subdirectory, keep trusted base-branch configuration at the workspace root, restrict AI review tools to read-only review, and disable persisted checkout credentials.
- Security: make the Bash guard fail closed on malformed input and expand dangerous-command tests.
- Safety: validate initializer arguments and destination paths; reject symlink escapes and add integration tests.
- Validation: add JSON and MCP server-prefix checks to CI.
- Plugin: 7 agents, 6 skills, guard hook, Atlassian MCP config
- Reusable workflows: CI, AI review, Jira update (`workflow_call`)
- Templates: CLAUDE.md, settings.json, PR template, CODEOWNERS, caller workflows
- `scripts/init-project.js` to bootstrap a project
