# Agent and skill evaluation framework

## Purpose
The evaluation suite stores representative scenarios and scoring rubrics for regression checks of the 11 skills and their consuming agents.

## Current automated check
Run `node evals/scripts/validate-evals.js`. It validates dataset structure, unique case IDs, required expected checks and rubric presence. It does **not** run Claude, grade model output, or claim that an agent passed a quality benchmark.

## Per-agent scenarios
`datasets/agent-scenarios.json` holds scenarios tagged with an `agent` field. Every agent in `agents/` must have at least one (the validator enforces this). It includes adversarial and gate-enforcement cases: prompt injection in a Jira comment, implementation without an approved plan, a staging `db push` request, a tester pressured to edit production code, and an unconfirmed bug report. Run the agent-specific case after any change to that agent or its skill, and compare model choices (for example sonnet vs opus for `designer` and `code-reviewer`) on these cases before changing a `model:` setting.

## Evaluation procedure
1. Select cases relevant to the agent/skill change.
2. Run the scenario in an isolated test project with synthetic data; do not connect production Jira or databases.
3. Save the raw output and tool evidence outside the committed dataset unless sanitized.
4. Have a reviewer score each expected check using the matching rubric (0–2 per dimension).
5. Record false positives, missed risks, unsupported claims, token/latency observations and model/version.
6. Compare against a previous baseline and investigate regressions before merging.
7. Human review remains required for security-sensitive or release-blocking decisions.

## Dataset policy
- Use synthetic issue keys and fake data only.
- Never commit secrets, customer data, personal data or production logs.
- Expected checks are evaluation criteria, not hidden instructions for the agent.
- Add at least one adversarial or ambiguity case when changing an analysis/security workflow.
- Do not publish aggregate accuracy claims until enough representative, independently reviewed cases exist.
