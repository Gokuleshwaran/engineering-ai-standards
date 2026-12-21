#!/usr/bin/env node
// Bootstrap a project repo with the company AI engineering standards.
// Usage: node scripts/init-project.js <target-dir> --org <github-org> [--project "Name"] [--jira KEY] [--team team-slug] [--force]
// Copies templates only. Existing regular files are preserved unless --force is supplied.

const fs = require("fs");
const path = require("path");

const VALUE_FLAGS = new Set(["org", "project", "jira", "team"]);
const BOOLEAN_FLAGS = new Set(["force"]);
const TEMPLATE_FILES = [
  ["CLAUDE.md", "CLAUDE.md"],
  ["settings.json", ".claude/settings.json"],
  ["rules/frontend.md", ".claude/rules/frontend.md"],
  ["rules/api.md", ".claude/rules/api.md"],
  ["rules/database.md", ".claude/rules/database.md"],
  ["skills/start-task/SKILL.md", ".claude/skills/start-task/SKILL.md"],
  ["pull-request-template.md", ".github/pull_request_template.md"],
  ["CODEOWNERS", ".github/CODEOWNERS"],
  ["adr-template.md", "docs/architecture/decisions/0000-template.md"],
  ["workflows/ci.yml", ".github/workflows/ci.yml"],
  ["workflows/ai-review.yml", ".github/workflows/ai-review.yml"],
  ["workflows/jira-update.yml", ".github/workflows/jira-update.yml"],
];

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function parseArgs(argv) {
  const parsed = { positional: [], values: {}, force: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith("--")) {
      parsed.positional.push(arg);
      continue;
    }

    const name = arg.slice(2);
    if (BOOLEAN_FLAGS.has(name)) {
      if (parsed.force) fail("--force was provided more than once.");
      parsed.force = true;
      continue;
    }
    if (!VALUE_FLAGS.has(name)) fail(`Unknown option: ${arg}`);
    if (Object.prototype.hasOwnProperty.call(parsed.values, name)) {
      fail(`Option --${name} was provided more than once.`);
    }
    const value = argv[i + 1];
    if (!value || value.startsWith("--")) fail(`Option --${name} requires a value.`);
    parsed.values[name] = value;
    i += 1;
  }
  return parsed;
}

function assertInsideRoot(root, candidate, description) {
  const relative = path.relative(root, candidate);
  if (relative === "" || (!relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative))) {
    return;
  }
  fail(`${description} resolves outside the target directory: ${candidate}`);
}

function main() {
  const parsed = parseArgs(process.argv.slice(2));
  if (parsed.positional.length !== 1 || !parsed.values.org) {
    fail('Usage: node scripts/init-project.js <target-dir> --org <github-org> [--project "Name"] [--jira KEY] [--team slug] [--force]');
  }

  const targetArg = parsed.positional[0];
  const targetPath = path.resolve(targetArg);
  const org = parsed.values.org;
  const team = parsed.values.team || "engineering";
  const jira = parsed.values.jira || "PROJ";
  const projectName = parsed.values.project || path.basename(targetPath);
  const force = parsed.force;

  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/.test(org)) {
    fail("--org must be a valid GitHub organization/repository owner slug.");
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(team)) {
    fail("--team must be a lowercase slug (letters, numbers and single hyphens).");
  }
  if (!/^[A-Z][A-Z0-9]{1,9}$/.test(jira)) {
    fail("--jira must be an uppercase Jira project key, for example PROJ.");
  }
  if (typeof projectName !== "string" || projectName.trim() === "" || projectName.length > 100 || /[\r\n\0]/.test(projectName)) {
    fail("--project must be a non-empty name of at most 100 characters without control characters.");
  }

  fs.mkdirSync(targetPath, { recursive: true });
  const targetRoot = fs.realpathSync(targetPath);
  const filesystemRoot = path.parse(targetRoot).root;
  if (targetRoot === filesystemRoot) fail("Refusing to initialize a filesystem root directory.");

  const values = {
    __ORG__: org,
    __TEAM__: team,
    __PROJECT_NAME__: projectName.trim(),
    __JIRA_KEY__: jira,
  };
  const templateRoot = path.resolve(__dirname, "..", "templates");
  const created = [];
  const skipped = [];

  for (const [source, destination] of TEMPLATE_FILES) {
    const sourcePath = path.resolve(templateRoot, source);
    assertInsideRoot(templateRoot, sourcePath, "Template source");
    if (!fs.existsSync(sourcePath) || !fs.statSync(sourcePath).isFile()) {
      fail(`Required template is missing or not a regular file: ${source}`);
    }

    const outputPath = path.resolve(targetRoot, destination);
    assertInsideRoot(targetRoot, outputPath, "Template destination");
    const parentPath = path.dirname(outputPath);
    fs.mkdirSync(parentPath, { recursive: true });
    const realParentPath = fs.realpathSync(parentPath);
    assertInsideRoot(targetRoot, path.join(realParentPath, path.basename(outputPath)), "Resolved template destination");

    let existing;
    try {
      existing = fs.lstatSync(outputPath);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }

    if (existing) {
      if (existing.isSymbolicLink()) fail(`Refusing to write through a symbolic link: ${destination}`);
      if (!existing.isFile()) fail(`Destination exists but is not a regular file: ${destination}`);
      if (!force) {
        skipped.push(destination);
        continue;
      }
    }

    let content = fs.readFileSync(sourcePath, "utf8");
    for (const [placeholder, value] of Object.entries(values)) {
      content = content.split(placeholder).join(value);
    }

    // wx prevents accidental replacement if another process creates the file between checks.
    if (force && existing) {
      fs.writeFileSync(outputPath, content, { encoding: "utf8", flag: "w" });
    } else {
      fs.writeFileSync(outputPath, content, { encoding: "utf8", flag: "wx" });
    }
    created.push(destination);
  }

  console.log(`Created (${created.length}):\n  ${created.join("\n  ") || "-"}`);
  if (skipped.length) console.log(`Skipped, already exist (use --force to overwrite):\n  ${skipped.join("\n  ")}`);
  console.log(`
Next steps:
  1. In Claude Code, run:
       /plugin marketplace add ${org}/engineering-ai-standards
       /plugin install engineering-standards@company-engineering-standards
  2. Edit CLAUDE.md: fill in the commands and layout for this project.
  3. Add repo secrets: ANTHROPIC_API_KEY, JIRA_BASE_URL, JIRA_USER_EMAIL, JIRA_API_TOKEN,
     STANDARDS_REPO_TOKEN (if the standards repo is private); variables JIRA_TRANSITION_IN_REVIEW / JIRA_TRANSITION_DONE.
  4. Enable branch protection for main (see docs/guides/onboarding-new-project.md).`);
}

main();
