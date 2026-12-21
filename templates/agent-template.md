# Agent template

```yaml
---
name: concise-kebab-case-name
description: Specific responsibility and when to invoke this agent.
tools: Read, Glob, Grep
skills:
  - engineering-standards:skill-name
model: sonnet
maxTurns: 15
---
```

Include: role, required inputs, operating procedure, explicit read/write boundaries, security constraints, stop conditions and an evidence-based output contract. Grant the minimum tools required. Reviewers and analysts should be read-only.
