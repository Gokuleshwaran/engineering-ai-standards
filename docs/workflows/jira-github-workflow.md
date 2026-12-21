# Jira -> Claude -> GitHub -> CI -> Merge -> Jira

## Flow
```
Epic -> 1 Analyze -> 2 Design -> 3 Develop -> 4 Sub-agent checks
     -> 5 PR -> 6 CI + AI review -> 7 Human approval + merge -> 8 Jira update
```

## Stages
| # | Stage | Actor | Tooling | Gate |
|---|---|---|---|---|
| 1 | Read epic + child stories; list gaps, assumptions, acceptance criteria | Claude (`jira-analyst`) | Atlassian MCP | Human confirms scope/questions |
| 2 | Technical plan; critique | Claude (`designer`) | Repo + ADRs | Human approves plan |
| 3 | Branch, implement, write tests | Claude | Git, npm, Supabase CLI (local) | Local lint/type/test pass |
| 4 | Parallel review | `code-reviewer`, `code-reviewer`, `tester` | Sub-agents | No blocking findings |
| 5 | Open PR with template; link Jira key | Claude | `gh pr create` | - |
| 6 | Lint, typecheck, tests, build, security scan; AI review comment | GitHub Actions | Workflows in `.github/workflows` | All required checks green |
| 7 | Review and merge to `main` | Human | Branch protection + CODEOWNERS | >= 1 approval |
| 8 | Transition ticket, comment with PR/release link | GitHub-Jira integration or Claude | Atlassian MCP | Automatic on merge |

## Conventions
- Branch: `feature/PROJ-123-short-name`, `fix/PROJ-123-...`, `chore/PROJ-123-...`
- Commit: `PROJ-123: imperative summary`
- PR title: `PROJ-123: summary`; body from `templates/pull-request-template.md`
- Current automated Jira transitions: PR opened -> In Review (when `JIRA_TRANSITION_IN_REVIEW` is configured); PR merged -> Done (when `JIRA_TRANSITION_DONE` is configured). A branch-created -> In Progress transition is not implemented by the current reusable workflow.

## Rules
- Claude never merges and never pushes to `main`.
- Stages 1 and 2 must pause for human confirmation.
- Production DB migrations are applied by CI after approval, never by Claude.
- Claude uses a dedicated Jira/GitHub service identity with least-privilege scopes, not a personal admin token.

## GitHub settings required (repo admin)
- Branch protection on `main`: require PR, >= 1 approval, required status checks, no force push, dismiss stale approvals.
- `CODEOWNERS` for `supabase/migrations`, `.github/`, and auth code.
- Required checks: lint, typecheck, test, build, security scan, AI review.

## Implementation status
- The Atlassian MCP server configuration is present in `.mcp.json`; live authentication and exact tool availability must be verified in Claude Code.
- Reusable CI, AI review and Jira update workflows are present under `.github/workflows/`.
- Project caller workflow templates and the pull-request template are present under `templates/`.
- File presence does not prove that the integrations have been exercised successfully in a consuming project repository.
