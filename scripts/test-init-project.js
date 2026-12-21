// Integration tests for scripts/init-project.js. Uses only Node's built-in modules.
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const script = path.join(__dirname, "init-project.js");
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "engineering-standards-test-"));
let failed = 0;

function run(args) {
  return spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });
}

function test(name, fn) {
  try {
    fn();
    console.log(`ok  ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL ${name}: ${error.message}`);
  }
}

try {
  const project = path.join(tempRoot, "sample-project");
  const created = run([project, "--org", "example-org", "--project", "Sample App", "--jira", "ABC", "--team", "platform"]);
  test("creates the expected project files", () => {
    assert.strictEqual(created.status, 0, created.stderr);
    for (const file of ["CLAUDE.md", ".claude/settings.json", ".github/workflows/ai-review.yml", ".github/workflows/jira-update.yml", ".github/pull_request_template.md", "docs/architecture/decisions/0000-template.md", ".claude/rules/frontend.md", ".claude/rules/api.md", ".claude/rules/database.md", ".claude/skills/start-task/SKILL.md"]) {
      assert.ok(fs.statSync(path.join(project, file)).isFile(), `${file} was not created`);
    }
  });

  test("replaces placeholders without leaving the Jira placeholder", () => {
    const claude = fs.readFileSync(path.join(project, "CLAUDE.md"), "utf8");
    assert.ok(claude.includes("# Sample App"));
    assert.ok(claude.includes("feature/ABC-123-short-name"));
    assert.ok(!claude.includes("__JIRA_KEY__"));
    const startTask = fs.readFileSync(path.join(project, ".claude/skills/start-task/SKILL.md"), "utf8");
    assert.ok(startTask.includes("/start-task"));
    assert.ok(fs.readFileSync(path.join(project, ".claude/rules/frontend.md"), "utf8").includes("apps/web"));
    const prTemplate = fs.readFileSync(path.join(project, ".github/pull_request_template.md"), "utf8");
    assert.ok(prTemplate.includes("ABC-123"));
    const adrTemplate = fs.readFileSync(path.join(project, "docs/architecture/decisions/0000-template.md"), "utf8");
    assert.ok(adrTemplate.includes("ABC-123"));
  });

  test("does not overwrite existing files without --force", () => {
    const file = path.join(project, "CLAUDE.md");
    fs.writeFileSync(file, "developer-owned content", "utf8");
    const result = run([project, "--org", "example-org"]);
    assert.strictEqual(result.status, 0, result.stderr);
    assert.strictEqual(fs.readFileSync(file, "utf8"), "developer-owned content");
  });

  test("overwrites an existing regular file only when --force is supplied", () => {
    const file = path.join(project, "CLAUDE.md");
    const result = run([project, "--org", "example-org", "--project", "Updated Name", "--force"]);
    assert.strictEqual(result.status, 0, result.stderr);
    assert.ok(fs.readFileSync(file, "utf8").includes("# Updated Name"));
  });

  test("rejects an invalid GitHub organization", () => {
    const result = run([path.join(tempRoot, "invalid-org"), "--org", "bad org"]);
    assert.notStrictEqual(result.status, 0);
    assert.match(result.stderr, /--org must be/);
  });

  test("rejects unknown options", () => {
    const result = run([path.join(tempRoot, "unknown-flag"), "--org", "example-org", "--unsafe"]);
    assert.notStrictEqual(result.status, 0);
    assert.match(result.stderr, /Unknown option/);
  });

  if (process.platform !== "win32") {
    test("refuses a destination directory symlink that points outside the project", () => {
      const projectWithLink = path.join(tempRoot, "symlink-project");
      const outside = path.join(tempRoot, "outside");
      fs.mkdirSync(projectWithLink, { recursive: true });
      fs.mkdirSync(outside, { recursive: true });
      fs.writeFileSync(path.join(outside, "sentinel.txt"), "must remain unchanged", "utf8");
      fs.symlinkSync(outside, path.join(projectWithLink, ".claude"), "dir");
      const result = run([projectWithLink, "--org", "example-org"]);
      assert.notStrictEqual(result.status, 0);
      assert.match(result.stderr, /outside the target directory/);
      assert.strictEqual(fs.readFileSync(path.join(outside, "sentinel.txt"), "utf8"), "must remain unchanged");
    });
  } else {
    console.log("skip symlink test on Windows (symlink creation may require Developer Mode or elevation)");
  }
} finally {
  fs.rmSync(tempRoot, { recursive: true, force: true });
}

process.exit(failed ? 1 : 0);
