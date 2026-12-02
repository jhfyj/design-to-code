---
name: drawably
description: "drawably: hand-drawn UI controls (buttons, checkboxes, radios, toggles, inputs, selects, cards, badges, tabs, tooltips, arrows, underlines, highlights, circles…) where each mount draws a fresh seeded pen sketch and the strokes 'boil' like an animated doodle. Real HTML inputs underneath, zero dependencies, about 4 KB JS + one stylesheet, React or vanilla. Use for playful, sketchy, hand-made interfaces, prototypes that should look unfinished, or annotating a page with drawn arrows and circles."
tags: [ui, hand-drawn, sketch, playful, react, zero-deps, annotation]
source: https://www.drawably.dev/
license: MIT
status: favorite
categories: ["[[Libraries]]"]
created: 2026-10-14
---

# drawably

**Install:** `npm i drawably` (v0.4.x) · **Site:** https://www.drawably.dev · **Repo:** https://github.com/danielwh2/drawably
**Agent docs:** the repo ships `AGENTS.md` and `.github/agent.md`. Point an agent there for the full API.

## When I reach for it

- Playful or whimsical products and portfolio bits that should feel hand-made (pairs with the [Itsy Bitsy](../../fonts/display/itsy-bitsy/README.md) font).
- **Annotation:** `drawablyArrow(from, to)`, `drawablyCircle`, `drawablyUnderline` and `drawablyHighlight` to mark up a page, which suits hand-off notes in [canvas-first-design](../../skills/canvas-first-design/SKILL.md) step 8.
- Low-fidelity prototypes where a sketchy look signals "not final".

## Minimal example

```jsx
import { DrawablyButton } from "drawably/react";
<DrawablyButton seed={3329167231} state="loading">Ship it</DrawablyButton>
```

```js
import { drawablyButton, drawablyCheckbox, drawablyArrow } from "drawably";
import "drawably/style.css";

drawablyButton(document.querySelector("#done"), { variant: "solid" });
drawablyCheckbox(document.querySelector("#check"));          // wrapper must contain <input type="checkbox">
drawablyArrow(document.querySelector("#a"), document.querySelector("#b"));
// each returns { resketch(seed?), destroy() }; buttons also have setState("loading" | "success" | …)
```

## Notes / gotchas

- **Lock the look with a `seed`.** Without one, every mount draws a different sketch. The site's "Pick" tool lets you shuffle (25 pieces × 12 hands × 6 inks) until the set reads as one hand, then copy the seeds.
- Tune with `roughness` and `boil` (how much the stroke wobbles).
- Fonts aren't loaded by default. Install Inter yourself or import the optional `drawably/font.css`.
- Wrappers must contain the real input, and attachers throw if it's missing. `select` reserves the width of its widest option, so the layout never shifts.
