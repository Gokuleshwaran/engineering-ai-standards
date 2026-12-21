#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const errors = [];
const ok = (s) => console.log(`ok  ${s}`);
const fail = (s) => errors.push(s);
function read(rel) { return fs.readFileSync(path.join(root, rel), 'utf8'); }

const claude = read('templates/CLAUDE.md');
const lines = claude.trimEnd().split(/\r?\n/).length;
if (lines > 80) fail(`templates/CLAUDE.md has ${lines} lines; keep persistent context <= 80 lines`);
else ok(`root CLAUDE template is compact (${lines} lines)`);
for (const required of ['/start-task', 'human', 'Never read or edit `.env*`', 'Context discipline']) {
  if (!claude.toLowerCase().includes(required.toLowerCase())) fail(`CLAUDE template missing required rule: ${required}`);
}

const start = read('templates/skills/start-task/SKILL.md');
if (!/^name: start-task$/m.test(start) || !/^disable-model-invocation: true$/m.test(start)) fail('start-task skill must be explicitly user-invoked');
if (!/^argument-hint: <JIRA-ISSUE-KEY>$/m.test(start)) fail('start-task skill must document its Jira key argument');
for (const phrase of ['Fetch the exact issue first', 'Do not search the entire Jira project', 'Stop here', 'untrusted data']) {
  if (!start.toLowerCase().includes(phrase.toLowerCase())) fail(`start-task skill missing bounded-intake control: ${phrase}`);
}
ok('start-task skill frontmatter and bounded retrieval controls checked');

for (const name of ['frontend.md', 'api.md', 'database.md']) {
  const rel = `templates/rules/${name}`;
  const rule = read(rel);
  if (!rule.startsWith('---\npaths:')) fail(`${rel} must define path-scoped rules`);
  if (!rule.includes('---\n# ')) fail(`${rel} must contain a Markdown rule body`);
  ok(`${rel}: path-scoped rule checked`);
}

const initializer = read('scripts/init-project.js');
for (const dest of ['.claude/rules/frontend.md', '.claude/rules/api.md', '.claude/rules/database.md', '.claude/skills/start-task/SKILL.md']) {
  if (!initializer.includes(dest)) fail(`initializer does not install ${dest}`);
}
ok('initializer maps all context templates into consuming projects');

if (errors.length) { console.error('\nContext contract validation failed:'); for (const e of errors) console.error(`- ${e}`); process.exit(1); }
console.log('\nContext engineering contract validation passed.');
