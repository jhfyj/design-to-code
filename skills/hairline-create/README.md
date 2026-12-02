---
name: hairline-create
description: "External skill from Hairline that draws a new pointer-reactive isometric line figure from an idea (e.g. 'a sales funnel', 'git branches', or an empty state built from a company's mark). It follows Hairline's ten rules and outputs one dependency-free HTML file. Use when you need a custom interactive illustration in the Hairline style that the 33 stock figures don't cover."
category: illustration
tags: [illustration, svg, isometric, interactive, empty-state, external]
source: https://hairline.lucasmarkes.com/skill
license: MIT
categories: ["[[Skills]]"]
created: 2026-10-14
---

# hairline-create

```bash
npx skills add lucasmarkes/hairline
```

Then: `/hairline-create <idea>`. If you already have the metaphor, give it too and the concepts step is skipped.

**Flow:** it offers 2–3 one-line concepts (object, what the pointer does, what the caption says) → you pick one → it writes only the figure on Hairline's engine → a script checks it against the rules and the agent looks at it in a browser → you get `hairline-<name>.html` with an intensity slider, a theme switch and a play button → ask for changes and it rechecks.

**Good prompts** (from the docs): "a rate limiter", "weather over a city", or "an empty state for 'No deployments yet', from Vercel's mark". Follow-ups like "make it read as a railway at a glance" work well.

Library of ready-made figures: [libraries/illustration/hairline](../../libraries/illustration/hairline.md).
