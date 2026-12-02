---
name: fishdraw
description: "fishdraw (Lingdong Huang): procedurally generates detailed, engraving-style drawings of imaginary fish with pseudo-Latin names. It's a single dependency-free JS file that outputs polylines as SVG, animated SVG (SMIL), JSON or CSV, built for pen plotters. Use for generative illustration, seeded unique artwork (one fish per user or ID), plotter art, or as a study of procedural drawing techniques."
tags: [generative, procedural, svg, plotter, illustration, creative-coding]
source: https://github.com/LingDong-/fishdraw/tree/a514372de1d05b4aa32a9e35aadec9a5299689a2
license: MIT
status: favorite
categories: ["[[Libraries]]"]
created: 2026-10-14
---

# fishdraw

**Repo:** https://github.com/LingDong-/fishdraw (pinned commit `a514372`) · **Demo:** https://fishdraw.glitch.me/ (also at unglitch.netlify.app/fishdraw)
**Install:** none. Copy `fishdraw.js` (a single file, no dependencies).

## When I reach for it

- **Seeded, unique illustrations:** the same seed string always gives the same fish, and the seed is printed as its name. Good for per-user avatars, collectibles or 404 pages.
- **Drawing animations:** `smil` output draws the fish stroke by stroke.
- **Plotter art:** the output is pure polylines with no fills.
- Learning procedural drawing. Lingdong's code is a great study (hatching, scales and fins built from noise and polylines).

## Minimal example

```bash
node fishdraw.js > fish.svg
node fishdraw.js --seed "Biggus fishus" --format smil --speed 2 > fish-animated.svg
# formats: svg | smil | csv | json
```

```js
const { fish, generate_params } = require("./fishdraw.js");
const polylines = fish(generate_params());   // array of [x, y] polylines
```

## Notes / gotchas

- It's CommonJS (`require`). Wrap it or convert it to use in an ESM or Vite app.
- Output is black strokes on a transparent background. Restyle the stroke color and width in the SVG to fit a brand.
- Lingdong Huang has many other procedural-drawing projects in the same spirit, worth browsing on GitHub.
