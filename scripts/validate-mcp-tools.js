#!/usr/bin/env node
// Ensure agent MCP tool prefixes refer to configured server IDs.
// This validates naming consistency, not whether a remote server exposes each tool.
const fs = require("fs");
const path = require("path");

const configPath = path.join(__dirname, "..", ".mcp.json");
const agentsDir = path.join(__dirname, "..", "agents");
const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
const serverIds = new Set(Object.keys(config.mcpServers || {}));
let failed = false;

for (const filename of fs.readdirSync(agentsDir).filter((name) => name.endsWith(".md"))) {
  const content = fs.readFileSync(path.join(agentsDir, filename), "utf8");
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter) continue;
  const toolsLine = frontmatter[1].split(/\r?\n/).find((line) => /^tools:\s*/.test(line));
  if (!toolsLine) continue;
  // Accept `mcp__<server>__` and plugin-scoped `mcp__plugin_<plugin>_<server>__`.
  const pluginName = JSON.parse(fs.readFileSync(path.join(__dirname, "..", ".claude-plugin", "plugin.json"), "utf8")).name;
  const prefixes = [...toolsLine.matchAll(/mcp__([A-Za-z0-9_-]+?)__/g)].map((match) => match[1].replace(`plugin_${pluginName}_`, ""));
  for (const serverId of prefixes) {
    if (!serverIds.has(serverId)) {
      failed = true;
      console.error(`FAIL ${filename}: MCP tool prefix '${serverId}' has no matching server in .mcp.json`);
    }
  }
}

if (failed) process.exit(1);
console.log(`MCP agent tool prefixes match configured server IDs: ${[...serverIds].join(", ") || "none"}.`);
console.log("Note: verify each exact tool name against the live MCP server in Claude Code.");
