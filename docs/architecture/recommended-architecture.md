# Recommended Architecture

```
Developer (terminal/IDE)
   |  Claude Code + engineering-standards plugin
   |    agents (8) | skills (11) | hook (guard-bash) | MCP: Atlassian
   |
   +--> Jira Cloud  (read epics/stories, comment)
   +--> GitHub      (branch, PR)  --> GitHub Actions: CI, AI review, Jira update
                                      |
                       human approval + branch protection
                                      |
                                    main --> CI migrate job (production env, approvals) --> Supabase
```

## Layers
- **Distribution**: marketplace repo (this repo) -> plugin install per developer.
- **Project config**: `CLAUDE.md` + `.claude/settings.json` from `templates/`.
- **Enforcement**: managed settings, hook, GitHub branch protection and environments.
- **Quality gates**: sub-agent review (local), CI (required checks), AI review (PR), human approval.

## Application monorepo (target projects)
```
apps/web        Next.js + React + TS
apps/api        Node + Express + TS
supabase/       migrations, seed, config
adr/  docs/
CLAUDE.md  .claude/settings.json  .github/workflows/
```
