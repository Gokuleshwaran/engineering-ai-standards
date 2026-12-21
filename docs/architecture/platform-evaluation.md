# Platform Evaluation

> Draft. Fill in the comparison after hands-on testing with the POC; scores below are initial hypotheses, not measurements.

## Criteria
Agentic coding depth, customization (skills/.claude/agents/hooks/MCP), enterprise controls (managed settings, audit), CI integration, Jira/GitHub integration, cost predictability, developer adoption effort.

## Options
| Option | Strengths | Concerns |
|---|---|---|
| Claude Code (CLI/IDE) + plugin | Full customization via agents, skills, hooks, MCP; scriptable in CI via GitHub Action; managed settings | Needs conventions and training; usage-based cost |
| IDE-only assistants | Low friction | Limited workflow automation and org-level standardization |
| Custom agent framework | Total control | High build/maintenance cost |

## Recommendation (to validate in demo)
Standardize on **Claude Code** distributed as an internal **plugin**, with GitHub Actions for CI/AI review and Atlassian MCP for Jira. Revisit after the POC with real metrics (see `token-optimization.md`).
