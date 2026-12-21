# Agent and skill responsibility matrix

The main Claude Code session is the orchestrator. Agents are specialists with bounded responsibilities; skills are reusable procedures. An agent may preload more than one skill, and a skill may be reused by multiple agents.

| Agent | Preloaded skill(s) | Responsibility | Write access |
|---|---|---|---|
| jira-analyst | jira-story-analysis | Jira intake, requirement decomposition, acceptance criteria | No |
| designer | design | Implementation design and architecture planning | No |
| backend-developer | backend-development | Express API routes and server-side business logic | Yes, approved scope |
| frontend-developer | frontend-development | Next.js/React UI | Yes, approved scope |
| database-developer | database-development | PostgreSQL/Supabase changes | Yes, approved scope; test DB only |
| tester | testing | Unit and integration test design and execution | Yes; test-focused |
| code-reviewer | code-review | Independent diff review | No |
| bug-fixer | bug-fixing | Evidence-based defect correction | Yes, approved scope |

Skills without a dedicated agent, run by the main session: `refactoring`, `documentation-generation`, `pull-request-preparation`.

## Workflow mapping

1. **Intake:** `jira-analyst` retrieves one issue and clarifies business intent and acceptance criteria.
2. **Plan:** `designer` creates the plan and reviews cross-boundary impact. Human approval is required before implementation, consistent with the team's plan-approval gate.
3. **Build:** invoke only the relevant frontend, backend or database developer. A story may require more than one specialist.
4. **Quality:** `tester` writes/runs unit and integration tests; `code-reviewer` independently reviews the actual diff.
5. **Fix and improve:** `bug-fixer` handles defects; the main session applies the `refactoring` skill only for explicitly approved behavior-preserving cleanup.
6. **Deliver:** the main session applies `documentation-generation` and `pull-request-preparation` for affected docs and the PR summary with evidence.

Agents do not invoke other agents. The main session coordinates the sequence, resolves conflicts and obtains human approvals. Tool allowlists are capability boundaries, not complete path-level enforcement; review actual changed paths.
