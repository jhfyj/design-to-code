---
name: taste-skill
description: "External skill pack (Leonxlnx, MIT, ~96k★) that gives coding agents design taste: art direction, reference images and a browser check instead of generic AI pages. Includes brandkit, minimalist, brutalist, soft, redesign and image-to-code variants. Use when an agent is building a frontend from scratch and the output looks generic."
category: design-taste
tags: [frontend, taste, art-direction, external]
source: https://github.com/Leonxlnx/taste-skill
license: MIT
status: favorite
categories: ["[[Skills]]"]
created: 2026-10-14
---

# taste-skill

External pack. The files stay upstream so they keep updating.

```bash
npx skills add https://github.com/Leonxlnx/taste-skill
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"   # just one
```

In Claude Code: `/plugin install taste-skill@taste-skill`. The default skill needs **Node 22+** and Chrome, Edge or Chromium installed. No API keys.

**Skills in the pack:** taste-skill (v1, v2-experimental), gpt-tasteskill, brandkit, minimalist-skill, brutalist-skill, soft-skill, redesign-skill, image-to-code-skill, imagegen-frontend-web, imagegen-frontend-mobile, stitch-skill, output-skill.

**Pairs with:** `brands/*/DESIGN.md` (give it a target look) and [web-design-guidelines](../web-design-guidelines/) (audit afterwards).
