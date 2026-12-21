# Token & Context Optimization

| Technique | How |
|---|---|
| Short root `CLAUDE.md` | Keep persistent project facts and non-negotiable rules only. Target fewer than 80 lines for this template; do not treat the number as a product limit. |
| Path-scoped rules | Put frontend, API and database conventions in `.claude/rules/` with `paths` frontmatter so irrelevant rules stay out of unrelated work. |
| On-demand skills | Keep procedures such as `/start-task`, design, test generation and review in skills; full instructions load when invoked. |
| One ticket per session | Use `/clear` between unrelated tickets. |
| Bounded Jira retrieval | Fetch the exact issue first; fetch children, linked issues and comments only when they are relevant to the requested scope. |
| Subagents for noisy work | Delegate broad searches, testing and independent reviews; pass a narrow task and return a concise evidence-based report. |
| Right-size models | Use the configured default for routine tasks; choose a stronger model only when complexity warrants it and measure results. |
| Precise prompts | Include ticket key, acceptance criteria, relevant paths and expected output. Avoid repository-wide requests without a reason. |
| Limit tool output | Prefer scoped commands (`git diff --stat`, focused test filters, targeted grep) and exclude generated output from routine inspection. |
| Plan first | A short approved plan prevents expensive rewrites and unapproved scope expansion. |
| MCP discipline | Connect only required MCP servers; retrieve the minimum Jira/Confluence information needed for the current ticket. |
| Measure | Track cost per merged PR, retrieval breadth, review-fix iterations, first-push CI failures and reopened tickets. |

For the full loading model, task lifecycle and verification checklist, see `docs/guides/context-engineering.md`.
