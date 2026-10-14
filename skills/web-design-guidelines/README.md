---
name: web-design-guidelines
description: Vercel's audit skill that reviews UI code against the Web Interface Guidelines (accessibility, UX, interaction details) and reports file:line findings. Use after building UI, or when asked to 'review my UI', 'check accessibility' or 'audit design'.
category: review
tags: [audit, accessibility, ux, vercel, external]
source: https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md
---

# web-design-guidelines (Vercel)

A tiny skill. Each time it runs, it fetches the latest rules from
`https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md`, reads the files you name, and lists violations as `file:line`.

```bash
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
```

Or copy `skills/web-design-guidelines/` from the upstream repo into the project's `.claude/skills/`. The repo has no license file, so link to it rather than vendoring it here.
