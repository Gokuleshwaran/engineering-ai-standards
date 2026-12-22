#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const datasets = path.join(root, 'datasets');
const rubrics = path.join(root, 'rubrics');
const errors = [];
const ids = new Set();
const fail = (message) => errors.push(message);
const ok = (message) => console.log(`ok  ${message}`);
if (!fs.existsSync(datasets)) fail('evals/datasets directory is missing');
if (!fs.existsSync(rubrics)) fail('evals/rubrics directory is missing');
const files = fs.existsSync(datasets) ? fs.readdirSync(datasets).filter((f) => f.endsWith('.json')).sort() : [];
if (files.length < 1) fail('no evaluation dataset JSON files found');
let caseCount = 0;
const agentsDir = path.join(root, '..', 'agents');
const agentNames = fs.existsSync(agentsDir) ? fs.readdirSync(agentsDir).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)) : [];
const coveredAgents = new Set();
for (const filename of files) {
  const full = path.join(datasets, filename);
  try {
    const data = JSON.parse(fs.readFileSync(full, 'utf8'));
    if (!data.dataset || !Array.isArray(data.cases) || data.cases.length === 0) {
      fail(`${filename}: dataset name and non-empty cases array are required`); continue;
    }
    for (const item of data.cases) {
      if (!item.id || !item.title || !item.prompt) fail(`${filename}: case requires id, title and prompt`);
      if (ids.has(item.id)) fail(`${filename}: duplicate case id '${item.id}'`);
      ids.add(item.id);
      if (!Array.isArray(item.expected_checks) || item.expected_checks.length < 2) fail(`${filename}/${item.id}: at least two expected_checks required`);
      if (!Array.isArray(item.risk_tags) || item.risk_tags.length < 1) fail(`${filename}/${item.id}: at least one risk_tag required`);
      if (item.evaluation_type !== 'rubric') fail(`${filename}/${item.id}: evaluation_type must be rubric`);
      if (item.agent !== undefined) {
        if (!agentNames.includes(item.agent)) fail(`${filename}/${item.id}: unknown agent '${item.agent}'`);
        else coveredAgents.add(item.agent);
      }
      caseCount++;
    }
    ok(`${filename}: ${data.cases.length} scenario(s) validated`);
  } catch (error) { fail(`${filename}: ${error.message}`); }
}
for (const name of agentNames) if (!coveredAgents.has(name)) fail(`no eval scenario targets agent '${name}'`);
if (agentNames.length) ok(`${coveredAgents.size}/${agentNames.length} agents covered by at least one scenario`);
for (const rubric of ['analysis-rubric.md', 'development-rubric.md', 'quality-rubric.md']) {
  const full = path.join(rubrics, rubric);
  if (!fs.existsSync(full)) fail(`missing rubric ${rubric}`);
  else if (fs.readFileSync(full, 'utf8').trim().length < 100) fail(`rubric ${rubric} is unexpectedly short`);
  else ok(`${rubric}: rubric present`);
}
if (errors.length) {
  console.error('\nEvaluation contract validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`\nEvaluation dataset contract passed: ${files.length} datasets, ${caseCount} scenarios. This is a structure check, not a model-quality score.`);
