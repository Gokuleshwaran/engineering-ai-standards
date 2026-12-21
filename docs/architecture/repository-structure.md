# Repository Structure

- `agents/`: 8 active specialist agent definitions (plugin root).
- `skills/`: 11 active reusable skills, one folder per skill (plugin root).
- `.claude/rules/`: this repository's own engineering rules; not shipped by the plugin.
- `hooks/`: active Claude Code lifecycle hooks (plugin root).
- `.claude/settings.json`: project-level Claude Code settings when this repository is used directly.
- `templates/`: files copied into consuming application repositories; these are templates, not duplicate active plugin definitions.
- `evals/`: synthetic evaluation datasets, rubrics and structural validation.
- `scripts/`: repository validation and project bootstrap utilities.
- `.github/workflows/`: CI and repository automation.
- `docs/`: architecture, workflow and contributor guidance.
- `.claude-plugin/`: Claude Code plugin metadata.
- `.mcp.json`: Atlassian MCP server configuration.
