# Security & Governance

## Layers of control (strongest first)
1. **GitHub**: branch protection/rulesets, required checks, CODEOWNERS, protected `production` environment, and least-privilege workflow token permissions. Claude cannot bypass correctly configured repository controls.
2. **Managed settings** (organization-level, not overridable): deny rules for secrets, force push, merge, and production DB push. Deploy via MDM/admin policy.
3. **Plugin hook** (`guard-bash.js`): defense-in-depth check for known dangerous Bash command forms. It fails closed on malformed hook input, but it is not a shell parser or sandbox and must not be treated as a security boundary.
4. **Project `settings.json`** (`templates/settings.json`): allow/ask/deny lists. These are developer-level safeguards, not a replacement for GitHub controls.
5. **`CLAUDE.md` and agent prompts**: behavioral guidance only. They do not technically enforce permissions.

## GitHub Actions security
- Treat every value from the `github` event context (including branch names, titles, bodies and comments) as untrusted input.
- Never interpolate event-context values directly into `run:` scripts. Pass values through `env:` and validate them inside the script.
- Use `permissions:` at job level and grant only the permissions needed by that job.
- Use `persist-credentials: false` on checkout steps that do not need Git credentials.
- Do not use `pull_request_target` to check out or execute untrusted pull-request code.
- AI review jobs must keep the trusted base commit at the workspace root and place PR code in an isolated subdirectory. Do not check out an untrusted PR ref into the workspace root. Do not give a read-only reviewer shell execution or file-edit tools; the prompt alone is not an enforcement mechanism. The reusable workflow assumes the standards repository is named `engineering-ai-standards` under the same GitHub owner as the consuming project.
- Keep third-party Actions updated. Before production rollout, pin third-party Actions to verified full commit SHAs and use an automated update process to review SHA changes.
- Keep secrets scoped to the step/job that needs them. Never print credentials or enable shell tracing in secret-bearing steps.

## Rules
- No secrets in prompts, repos or Claude's context. `.env*`, keys and credentials are denied for Read/Edit.
- Least privilege: use a dedicated Jira/GitHub service account with minimal scopes; no personal admin tokens.
- Human gates: scope (stage 1), plan (stage 2), merge (stage 7). Claude never merges or pushes to `main`.
- Production database changes only via CI after merge, in the protected `production` environment.
- MCP servers: allowlist only approved servers (Atlassian, GitHub). New servers need Platform Team approval. Agent tool names use the configured server ID as their prefix (for example, `.mcp.json` server ID `atlassian` maps to `mcp__atlassian__...`). Verify the exact exposed tool names in Claude Code using `/mcp`; do not copy tool names from a different connector/runtime. Servers shipped in a plugin's `.mcp.json` are normally exposed as `mcp__plugin_<plugin>_<server>__<tool>` (here `mcp__plugin_engineering-standards_atlassian__...`), so agents in this plugin list that form; the bare `mcp__atlassian__...` form is kept for projects that configure the server themselves.
- Dependencies: new packages require justification; `npm audit` is a required check.
- Reviewer agents are read-only. Agent frontmatter tool lists and workflow `claude_args` must be checked against the tools actually exposed by the installed Claude Code/action version.

## Data handling
- Don't paste customer data or production dumps into sessions; use seed/fake data.
- Confirm your organization's Anthropic plan terms on data retention and training before rollout (Team/Enterprise or API terms apply, not consumer terms).

## Audit and accountability
- All changes land through PRs linked to a Jira key; the human approver is accountable.
- PR template records which AI reviews ran.
- Review `.claude/settings.json` and plugin changes via CODEOWNERS (Platform Team).
- Validate the reusable workflows in a test repository before enabling them on production repositories.

## Incident handling
Leaked secret: rotate first, then purge from git history. Bad AI change reached `main`: revert PR, add an eval case or rule so it can't recur.
