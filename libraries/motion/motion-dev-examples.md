---
name: motion-dev-examples
description: "Motion (motion.dev, formerly Framer Motion) examples library: about 500 production-ready animation snippets for React, JavaScript, Vue, Svelte and Three.js (buttons, carousels, cursors, dialogs, 3D, layout, scroll, text and more), each graded with a 'MotionScore'. Copy-paste or adapt with AI. Use when you need a working animation pattern in code quickly."
tags: [motion, animation, react, javascript, vue, snippets, framer-motion]
source: https://motion.dev/examples
license: MIT (library); some examples Motion+
status: favorite
categories: ["[[Libraries]]"]
created: 2026-10-14
---

# Motion — examples

**Library:** https://motion.dev/examples. Filter by platform (React, JS, Vue, Svelte, Three.js), category, and MotionScore (S–F, a performance grade). Some examples need **Motion+** (paid).

```bash
npm install motion
```

```tsx
import { motion } from "motion/react";
<motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0 }} />
```

## Notes

- Prefer examples graded S or A, since they animate transform and opacity only.
- Motion also has a UI kit, an **AI Kit** (docs for agents) and Studio. Check the site tabs.
- Learn the principles in [Zajno Motion](../../resources/references/zajno-motion.md). For judgment, use the [Emil Kowalski pack](../../skills/emil-kowalski/README.md). For ready recipes, use [transitions-dev](../../skills/transitions-dev/README.md).
