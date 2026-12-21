// Tests hooks/guard-bash.js: blocked commands exit 2, safe commands exit 0.
const { spawnSync } = require("child_process");
const path = require("path");
const hook = path.join(__dirname, "..", "hooks", "guard-bash.js");
const cases = [
  ["git push origin main", 2],
  ["git push --force origin feat", 2],
  ["git push --force-with-lease origin feat", 2],
  ["git push -f origin feat", 2],
  ["git -C repo push origin main", 2],
  ["command git push origin master", 2],
  ["echo start && git push origin main", 2],
  ["sudo supabase db push", 2],
  ["sudo gh pr merge 5", 2],
  ["sudo rm -rf /tmp/work", 2],
  ["git push origin HEAD:refs/heads/main", 2],
  ["git push origin feature/PROJ-1-x", 0],
  ["supabase db push", 2],
  ["env supabase db push", 2],
  ["gh pr merge 5", 2],
  ["git reset --hard HEAD~1", 2],
  ["rm -rf /", 2],
  ["rm -fr ../important", 2],
  ["npm run test", 0],
  ["git status", 0],
  ["git push --tags origin feature/test", 0],
];

let failed = 0;
for (const [command, want] of cases) {
  const result = spawnSync("node", [hook], {
    input: JSON.stringify({ tool_input: { command } }),
    encoding: "utf8",
  });
  const ok = result.status === want;
  if (!ok) failed += 1;
  console.log(`${ok ? "ok  " : "FAIL"} exit=${result.status} want=${want}  ${command}`);
}

for (const [label, input] of [
  ["malformed JSON", "{"],
  ["missing command", JSON.stringify({ tool_input: {} })],
]) {
  const result = spawnSync("node", [hook], { input, encoding: "utf8" });
  const ok = result.status === 2;
  if (!ok) failed += 1;
  console.log(`${ok ? "ok  " : "FAIL"} exit=${result.status} want=2  ${label}`);
}

process.exit(failed ? 1 : 0);
