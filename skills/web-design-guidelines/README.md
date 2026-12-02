---
name: web-design-guidelines
description: Vercel Labs' audit skill that reviews UI code against the Web Interface Guidelines (accessibility, UX, interaction details) and reports file:line findings. Use after building UI, or when asked to 'review my UI', 'check accessibility' or 'audit design'.
category: review
tags: [audit, accessibility, ux, design-review, vercel, external]
source: https://skills.sh/vercel-labs/agent-skills/web-design-guidelines
repo: https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines
status: favorite
categories: ["[[Skills]]"]
created: 2026-10-14
---

# web-design-guidelines (Vercel Labs)

A tiny design-review skill. It reads the files you name (or asks for a pattern), checks them against every rule in the Web Interface Guidelines, and lists violations as `file:line`.

```bash
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
```

Or copy `skills/web-design-guidelines/` from the upstream repo into the project's `.claude/skills/`. Keep its `references/` folder with it.

## Notes

- **Changed upstream (checked 2026-12-01):** it no longer fetches the rules live. They ship inside the skill at `references/command.md`, pinned to a specific commit of [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines). Reinstall to get newer rules.
- About 931k installs on skills.sh, passed the Gen Agent Trust Hub, Socket and Snyk audits.
- Upstream has no license file, so link to it rather than vendoring it here.
- For motion specifically, pair it with `review-animations` from the [Emil Kowalski pack](../emil-kowalski/README.md).
