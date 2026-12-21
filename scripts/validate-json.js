#!/usr/bin/env node
// Validate tracked JSON files without shell word-splitting file paths.
const fs = require("fs");
const { spawnSync } = require("child_process");

const result = spawnSync("git", ["ls-files", "-z"], { encoding: "buffer" });
if (result.status !== 0) {
  console.error("Unable to list tracked files. Run this validation inside a Git repository.");
  process.exit(1);
}

const files = result.stdout
  .toString("utf8")
  .split("\0")
  .filter((file) => file && (file.endsWith(".json") || file === ".mcp.json"));

let failed = false;
for (const file of files) {
  try {
    JSON.parse(fs.readFileSync(file, "utf8"));
    console.log(`ok  ${file}`);
  } catch (error) {
    failed = true;
    console.error(`FAIL ${file}: ${error.message}`);
  }
}

if (failed) process.exit(1);
console.log(`Validated ${files.length} JSON file(s).`);
