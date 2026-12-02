---
name: spectral-js
description: "Spectral.js: a paint-like color mixing library that uses Kubelka-Munk pigment theory, so blue + yellow makes green instead of gray. Includes a GLSL version for shaders. Use for gradients, generative art, painting or blending UIs, and color pickers where mixes should feel physical rather than RGB-muddy."
tags: [color, mixing, pigment, gradients, generative, glsl]
source: https://github.com/rvanwijnen/spectral.js
license: MIT
status: favorite
categories: ["[[Libraries]]"]
created: 2026-10-14
---

# Spectral.js

**Install:** `npm i spectral.js` (v3.0.0), or from the CDN via jsDelivr (`spectral.js` package)
**Docs and live demo:** https://spectraljs.com

## When I reach for it

- Gradients that stay vivid through the middle (RGB and even OKLab blends of complementary colors go gray).
- Generative or painting pieces where colors should mix like real paint.
- Shaders: there's a GLSL `spectral_mix(...)` port.

## Minimal example

```js
import spectral from "spectral.js";

const blue = new spectral.Color("#002185");
const yellow = new spectral.Color("#FCD200");
const green = spectral.mix([blue, 0.5], [yellow, 0.5]);   // weighted pigment mix
// shorthand: spectral.mix("#002185", "#FCD200", 0.5)
// three or more pigments: spectral.mix([c1, 1], [c2, 1], [c3, 1])
```

## Notes / gotchas

- The mix weight isn't linear: effective concentration = factor² × tinting-strength² × luminance, so dark, strong pigments dominate, just like real paint.
- It uses OKLab/OKLCh internally for gamut mapping. Outputs are hex, RGB or CSS strings.
- v3 changed the API from earlier versions, so older code samples online may not match.
