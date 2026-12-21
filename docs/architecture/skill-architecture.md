# Skill architecture

## Layout

All 11 skills sit flat under `skills/`, one folder per skill, each with a single `SKILL.md`. This is the plugin default location, so `plugin.json` needs no path overrides.

| Skill | Used by |
|---|---|
| `jira-story-analysis` | `jira-analyst` |
| `design` | `designer` |
| `backend-development` | `backend-developer` |
| `frontend-development` | `frontend-developer` |
| `database-development` | `database-developer` |
| `testing` | `tester` |
| `code-review` | `code-reviewer` |
| `bug-fixing` | `bug-fixer` |
| `refactoring` | main session |
| `documentation-generation` | main session |
| `pull-request-preparation` | main session |

Skill identifiers are the `name` values in each skill's frontmatter and references use `engineering-standards:<name>`.

## Agent versus skill

- **Agent:** who performs a specialist task, what tools it may use, when it should be invoked, and what output it must return.
- **Skill:** the reusable procedure, inputs, guardrails and output expectations for a capability.
- **Rule:** persistent engineering constraints applied to relevant project files.
- **Hook:** deterministic lifecycle-time checks or command guards.
- **CI:** repository-level automated validation and test execution.

Do not duplicate full skill procedures in agent definitions. Agents preload only their relevant skills. The main session loads specialists on demand rather than invoking all agents for every ticket. Add an agent only when a task needs an isolated context or a narrower tool allowlist; otherwise keep it as a skill.
