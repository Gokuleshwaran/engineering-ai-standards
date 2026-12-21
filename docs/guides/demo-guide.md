# Demo Guide (~20 min)

Prereq: POC repo on GitHub, plugin installed, Atlassian MCP authenticated, a demo Jira epic with 2-3 small stories.

1. **Setup (2 min)**: `/plugin marketplace add`, `/plugin install`; show `CLAUDE.md` and `settings.json`.
2. **Analyze (3 min)**: "Analyze epic PROJ-1" -> `jira-story-analysis` + `jira-analyst`. Show questions raised; answer them.
3. **Design (3 min)**: `design` plan + `designer`; approve.
4. **Develop (5 min)**: implement one story with tests; show lint/typecheck/test passing.
5. **Guardrails (2 min)**: ask Claude to read `.env` and to push to `main`; show the denials/hook block.
6. **Sub-agents (2 min)**: run `code-reviewer`, `code-reviewer`; fix a seeded issue (e.g. table without RLS).
7. **PR + CI (3 min)**: open PR from template; show CI checks, AI review comment, human approval, merge.
8. **Jira update (1 min)**: ticket moves to Done with PR link.
9. **Wrap-up**: metrics, security model, rollout roadmap.

## Roadmap (rollout)
1. Pilot team (2 weeks) -> collect metrics and fix standards
2. Org-wide managed settings + plugin v1.0
3. Training session; office hours
4. Quarterly review of agents and skills with evals
