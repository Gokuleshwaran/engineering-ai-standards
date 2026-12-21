# Agent reference

The plugin currently defines 8 specialist agents and 11 reusable skills. The repository root is the Claude Code plugin root: `agents/`, `skills/` and `hooks/` sit at the root and are intentionally not nested under `.claude/`. The repo's own `.claude/` folder holds only its project-level settings and rules. Consuming projects receive project-level `.claude/` settings, rules and `/start-task` through the initializer templates.

## Operating model
- The main Claude Code session is the orchestrator and owns the conversation, task sequence and human gates.
- Agents run in separate contexts and return bounded reports; they do not invoke other agents.
- Each agent declares a narrow tool allowlist and preloads relevant plugin skills.
- Read-only analysts/reviewers must not receive Edit or Write tools.
- Tool allowlists do not provide path-level enforcement; inspect changed paths and use repository protections.

## Agents

| Agent | Responsibility | Write capability |
|---|---|---|
| jira-analyst | Jira issue and business-requirement analysis, acceptance criteria | No |
| designer | Technical design and architecture planning | No |
| backend-developer | Express API routes, contracts and business logic | Yes |
| frontend-developer | Next.js/React UI | Yes |
| database-developer | PostgreSQL/Supabase changes | Yes; test database only |
| tester | Unit and integration testing | Yes; test-focused |
| code-reviewer | Independent diff review | No |
| bug-fixer | Evidence-based bug fixes | Yes |

Refactoring, documentation generation and pull request preparation are skills run by the main session; they do not need an isolated agent context.

See [`agent-skill-matrix.md`](agent-skill-matrix.md) for exact skill mapping and workflow sequence.

## Human gates
1. Confirm requirement scope and acceptance criteria.
2. Obtain explicit human approval of the technical plan before implementation.
3. Obtain independent code review after implementation and tests.
4. Resolve or explicitly accept blocking findings through authorized human review.
5. Agents never merge or deploy.

## Model choices
All agents use `sonnet` as an initial configuration, not a benchmark conclusion. Evaluate model choice using representative, independently reviewed cases before optimizing cost/latency.
