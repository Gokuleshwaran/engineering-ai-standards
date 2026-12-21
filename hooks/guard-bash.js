// PreToolUse hook: defense-in-depth for dangerous Bash commands.
// Exit code 2 blocks the tool call and shows stderr to Claude.
// This hook is not a shell sandbox; enforce critical controls with GitHub/org policy too.

let raw = "";
const MAX_INPUT_BYTES = 1024 * 1024;

function block(message) {
  console.error(`Blocked by company policy: ${message}`);
  process.exit(2);
}

process.stdin.on("data", (chunk) => {
  raw += chunk;
  if (Buffer.byteLength(raw, "utf8") > MAX_INPUT_BYTES) {
    block("Hook input exceeded the maximum supported size.");
  }
});

process.stdin.on("end", () => {
  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    block("Unable to parse Bash hook input; failing closed.");
  }

  const command = payload?.tool_input?.command;
  if (typeof command !== "string" || command.trim() === "") {
    block("Missing or invalid Bash command in hook input; failing closed.");
  }

  // Normalize common formatting variations. This is intentionally conservative:
  // false positives are preferable to allowing a clearly dangerous command.
  const cmd = command
    .replace(/\\\r?\n/g, " ")
    .replace(/[\u2010-\u2015]/g, "-")
    .replace(/\s+/g, " ")
    .toLowerCase();

  const rules = [
    {
      // Covers ordinary git push and common global/repository options before `push`.
      pattern: /\b(?:(?:sudo|command|env|nohup|time)\s+)*(?:git)(?:\s+(?:-c\s+\S+|-c\S+|-c\s*\S+|-c\S*|--git-dir(?:=|\s+)\S+|--work-tree(?:=|\s+)\S+|-c\S+|-C\s+\S+))*\s+push\b/,
      check: (s) => /(?:^|\s)--force(?:-with-lease)?(?=\s|$)|(?:^|\s)-[a-z]*f[a-z]*(?:\s|$)/.test(s),
      message: "Force push is not allowed.",
    },
    {
      pattern: /\b(?:(?:sudo|command|env|nohup|time)\s+)*git(?:\s+(?:-c\s+\S+|--git-dir(?:=|\s+)\S+|--work-tree(?:=|\s+)\S+|-C\s+\S+))*\s+push\b/,
      check: (s) => /(?:^|\s)(?:main|master|refs\/heads\/(?:main|master))(?:\s|$)|:[^\s]*\b(?:main|master)(?:\s|$)/.test(s),
      message: "Pushing directly to main/master is not allowed. Open a PR.",
    },
    {
      pattern: /\b(?:(?:sudo|command|env|nohup|time)\s+)*supabase\s+db\s+push\b/,
      message: "supabase db push is not allowed from Claude. CI applies migrations after approval.",
    },
    {
      pattern: /\b(?:(?:sudo|command|env|nohup|time)\s+)*gh\s+pr\s+merge\b/,
      message: "Merging is a human step.",
    },
    {
      pattern: /\b(?:(?:sudo|command|env|nohup|time)\s+)*git(?:\s+(?:-c\s+\S+|--git-dir(?:=|\s+)\S+|--work-tree(?:=|\s+)\S+|-C\s+\S+))*\s+reset\s+[^;&|]*--hard\b/,
      message: "git reset --hard is not allowed.",
    },
    {
      // Block common recursive force-delete forms, including option ordering.
      pattern: /(?:^|[;&|]\s*|\s)(?:(?:sudo|command|env|nohup|time)\s+)*(?:rm|rmdir)\s+(?=[^;&|]*-[a-z]*r[a-z]*(?:\s|$))(?=[^;&|]*-[a-z]*f[a-z]*(?:\s|$))[^;&|]*\s(?:\/|~|\.\.?)[^;&|]*/,
      message: "Dangerous recursive delete blocked.",
    },
  ];

  for (const rule of rules) {
    if (rule.pattern.test(cmd) && (!rule.check || rule.check(cmd))) {
      block(rule.message);
    }
  }

  process.exit(0);
});
