# Development Methodology

How every developer works with Claude Code.

## Principles
1. **Humans own decisions.** Scope, technical-plan approval and merge are human gates.
2. **Plan before build.** Confirm the approach before editing implementation files.
3. **Minimum code that solves the ticket.** Avoid speculative features and unrelated refactors.
4. **Define success first.** Map acceptance criteria to observable tests.
5. **Least privilege.** Agents receive only the tools needed for their specialist role.
6. **Evidence over claims.** Report exact files, commands, outputs and limitations.

## Development loop
| Phase | Specialist agents | Exit criteria |
|---|---|---|
| Analyze | `jira-analyst` | Human confirms scope and criteria |
| Design | `designer` | Human approves the plan |
| Implement | Relevant `frontend-developer`, `backend-developer`, `database-developer` | Approved scope implemented |
| Quality | `tester`, independent `code-reviewer` | Relevant tests executed; blocking findings resolved |
| Fix/improve | `bug-fixer`, the `refactoring` skill when needed | Root cause or refactor scope evidenced |
| Deliver | `documentation-generation` and `pull-request-preparation` skills (main session) | Documentation and PR evidence match actual diff |

## Skills
The 11 reusable skills live in `skills/`, one folder per skill. Agents preload only the skills relevant to their role. The main session orchestrates agents on demand; agents do not invoke other agents.

## Permissions and boundaries
- The Jira analyst, designer and code reviewer are read-only.
- Developer agents can edit within approved scope; their tool allowlists are not path-level sandboxes.
- The tester is instructed to focus changes on tests; inspect the actual diff.
- Database work must use local/test environments. Production migrations remain an approved CI/release operation.
- Agents never merge or deploy.

## Context and token discipline
- One ticket per session; clear unrelated context between tickets.
- Keep project `CLAUDE.md` compact; load detailed skills on demand.
- Point agents at relevant files rather than scanning the entire repository.
- Use independent contexts for reviews so the reviewer evaluates the actual diff, not only the implementer's summary.

## Definition of Done
- Acceptance criteria met and mapped to tests.
- Lint, typecheck, tests and build checks pass where configured.
- Independent review completed and blocking findings resolved or explicitly accepted.
- Migrations and RLS reviewed when applicable.
- Documentation updated when behavior changes.
- PR approved by a human; Jira updated through the approved workflow.
