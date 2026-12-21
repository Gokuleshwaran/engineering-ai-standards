#!/usr/bin/env node
'use strict';
// templates/ is the source of truth; this repo's own .claude/ copies must match it.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const pairs = [
  ['templates/settings.json', '.claude/settings.json'],
  ['templates/coding-standards.md', '.claude/rules/coding-standards.md'],
  ...['api', 'frontend', 'database'].map((n) => [`templates/rules/${n}.md`, `.claude/rules/${n}.md`]),
];
let failed = false;
for (const [src, dest] of pairs) {
  if (fs.readFileSync(path.join(root, src), 'utf8') !== fs.readFileSync(path.join(root, dest), 'utf8')) {
    failed = true;
    console.error(`FAIL ${dest} differs from ${src}; copy the template over it.`);
  }
}
if (failed) process.exit(1);
console.log(`Template sync OK (${pairs.length} files).`);
