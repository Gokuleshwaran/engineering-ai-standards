#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const agentsDir = path.join(root, 'agents');
const skillsDir = path.join(root, 'skills');
const expectedAgents = ['backend-developer','bug-fixer','code-reviewer','database-developer','designer','frontend-developer','jira-analyst','tester'].sort();
const expectedSkills = ['backend-development','bug-fixing','code-review','database-development','design','documentation-generation','frontend-development','jira-story-analysis','pull-request-preparation','refactoring','testing'].sort();
const errors=[]; const ok=(s)=>console.log(`ok  ${s}`); const fail=(s)=>errors.push(s);
function walk(dir) { if (!fs.existsSync(dir)) return []; return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]); }
function parse(file) { const content=fs.readFileSync(file,'utf8'); const m=content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/); if(!m) throw new Error(`${path.relative(root,file)}: missing frontmatter`); const fm=m[1]; const scalar=(key)=>{const x=fm.match(new RegExp(`^${key}:\\s*(.+)$`,'m'));return x?x[1].trim().replace(/^['"]|['"]$/g,''):null;}; const list=(key)=>{const x=fm.match(new RegExp(`^${key}:\\s*\\r?\\n((?:[ \\t]+-\\s+[^\\r\\n]+\\r?\\n?)+)`,'m'));return x?[...x[1].matchAll(/^\s+-\s+(.+)$/gm)].map(a=>a[1].trim()):[];}; return {content,fm,scalar,list}; }
const agentFiles=walk(agentsDir).filter(f=>f.endsWith('.md')).sort();
const actualAgents=agentFiles.map(f=>path.basename(f,'.md')).sort();
ok(`${actualAgents.length} agent definitions found`);
const skillFiles=walk(skillsDir).filter(f=>path.basename(f)==='SKILL.md');
const skillMap=new Map();
for(const file of skillFiles){try{const p=parse(file);const n=p.scalar('name');if(!n)fail(`${path.relative(root,file)}: missing skill name`);else if(skillMap.has(n))fail(`duplicate skill name '${n}'`);else skillMap.set(n,{file,...p});}catch(e){fail(e.message);}}
const actualSkills=[...skillMap.keys()].sort();
ok(`${actualSkills.length} skill definitions found recursively`);
// Docs must agree with the folders (folders are the single source of truth).
const read=(f)=>fs.readFileSync(path.join(root,f),'utf8');
const matrix=read('docs/architecture/agent-skill-matrix.md')+read('docs/architecture/agents.md')+read('docs/architecture/skill-architecture.md');
for(const a of actualAgents) if(!matrix.includes('| '+a+' |')&&!matrix.includes('`'+a+'`')) fail(`docs/architecture does not list agent '${a}'`);
for(const k of actualSkills) if(!matrix.includes('`'+k+'`')&&!matrix.includes('| '+k+' |')) fail(`docs/architecture does not list skill '${k}'`);
const counts=[[`${actualAgents.length} (specialist )?agents`,'agents'],[`${actualSkills.length} (active |reusable )?skills`,'skills']];
for(const f of ['README.md','docs/architecture/agents.md','docs/architecture/repository-structure.md','docs/architecture/skill-architecture.md','docs/architecture/recommended-architecture.md']){const t=read(f);for(const m of t.matchAll(/\b(\d+)[- ](?:active |focused |specialist )?(agents?|skills?)\b/g)){const n=+m[1],kind=m[2].startsWith('agent')?actualAgents.length:actualSkills.length;if(n!==kind)fail(`${f}: stale count '${m[0]}' (actual ${kind})`);}if(/(agents|skills) \(\d+\)/.test(t)){for(const m of t.matchAll(/(agents|skills) \((\d+)\)/g)){const kind=m[1]==='agents'?actualAgents.length:actualSkills.length;if(+m[2]!==kind)fail(`${f}: stale count '${m[0]}'`);}}}

for(const file of agentFiles){try{const p=parse(file);const name=path.basename(file,'.md');if(p.scalar('name')!==name)fail(`${name}: frontmatter name must match filename`);if(!p.scalar('description')||p.scalar('description').length<25)fail(`${name}: description is missing or too short`);if(!['haiku','sonnet','opus','inherit'].includes(p.scalar('model')))fail(`${name}: unsupported/missing model`);const tools=p.scalar('tools');if(!tools)fail(`${name}: explicit tools allowlist required`);const refs=p.list('skills');if(refs.length<1)fail(`${name}: at least one preloaded skill required`);for(const ref of refs){const prefix='engineering-standards:';if(!ref.startsWith(prefix))fail(`${name}: skill ref '${ref}' must use ${prefix}`);else if(!skillMap.has(ref.slice(prefix.length)))fail(`${name}: missing skill ${ref}`);}if(!p.content.includes('# Output contract'))fail(`${name}: missing output contract`);const writes=/\b(Edit|Write)\b/.test(tools||'');if(['jira-analyst','designer','code-reviewer'].includes(name)&&writes)fail(`${name}: read-only agent must not have Edit/Write`);if(['backend-developer','database-developer','frontend-developer','tester','bug-fixer'].includes(name)&&!writes)fail(`${name}: assigned role requires write capability`);ok(`${name}: frontmatter, skill links and tool boundary checked`);}catch(e){fail(e.message);}}
if(errors.length){console.error('\nAgent/skill contract validation failed:');for(const e of errors)console.error(`- ${e}`);process.exit(1);}console.log('\nAgent and skill contract validation passed.');
