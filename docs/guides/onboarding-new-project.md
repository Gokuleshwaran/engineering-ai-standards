# Onboarding a New Project (~15 min)

## 0. One-time org setup (admin)
- Standards repo -> Settings -> Actions -> General -> Access: **Accessible from repositories in the organization** (needed for reusable workflows from a private repo).
- Create a read-only token for the standards repo (fine-grained PAT or GitHub App) and store it as org secret `STANDARDS_REPO_TOKEN`.
- Org secrets: `ANTHROPIC_API_KEY`, `JIRA_BASE_URL`, `JIRA_USER_EMAIL`, `JIRA_API_TOKEN` (dedicated service account).
- Tag the standards repo: `v1.0.0` and a moving `v1` tag.
- Deploy org-level managed settings (deny rules from `templates/settings.json`) so they cannot be overridden.

## 1. Bootstrap the project
```
cd engineering-ai-standards
node scripts/init-project.js <path-to-project> --org <github-org> --project "Name" --jira KEY --team <team-slug>
```
Existing files are skipped; use `--force` to overwrite.

## 2. Install the plugin (each developer)
```
/plugin marketplace add <github-org>/engineering-ai-standards
/plugin install engineering-standards@company-engineering-standards
```
Authenticate the Atlassian MCP server when prompted.

## 3. Customize
- `CLAUDE.md`: purpose, real commands and layout. Keep persistent context short; do not paste the entire handbook here.
- `.claude/rules/`: verify the path globs match this repository's actual frontend, API and migration locations; edit or remove rules that do not apply.
- `/start-task KEY-123`: invoke the generated skill to fetch and analyze one Jira issue. It must stop for human scope confirmation before design or coding.
- `docs/guides/context-engineering.md` in the standards repo explains what should load always, by path, on demand or in a subagent.
- `ci.yml`: set `run-migrations: true` only if the project owns a Supabase database; create the `production` environment with required reviewers and secrets `SUPABASE_ACCESS_TOKEN`, `SUPABASE_PROJECT_REF`, `SUPABASE_DB_PASSWORD`.
- Repo variables `JIRA_TRANSITION_IN_REVIEW` and `JIRA_TRANSITION_DONE` (find IDs via `GET /rest/api/3/issue/KEY/transitions`).
- `package.json` must define `lint`, `typecheck`, `test`, `build` scripts.

## 4. Branch protection on `main`
Require PR, >= 1 approval, CODEOWNERS review, status checks (`ci / verify`, `ci / security`, `review`), no force push, dismiss stale approvals.

## 5. Smoke test
Open a small PR on branch `chore/KEY-1-smoke-test`: CI runs, AI review comments, Jira ticket gets a comment.

## Upgrading
Standards changes land in this repo with a CHANGELOG entry. Minor/patch updates move the `v1` tag and reach all projects automatically. Breaking changes ship as `v2`; projects opt in by editing the `@v1` references.
