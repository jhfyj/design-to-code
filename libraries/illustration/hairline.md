---
name: hairline
description: "Hairline: 33 isometric line-drawing figures (terrain, vault, padlock, router, sieve, laptop…) in SVG that react to the pointer. No dependencies, works in React or plain DOM, with light/dark themes. Use for empty states, hero illustrations and feature sections that need a quiet, technical, interactive illustration instead of stock art."
tags: [illustration, svg, isometric, interactive, empty-state, react]
source: https://hairline.lucasmarkes.com/
license: MIT
status: favorite
categories: ["[[Libraries]]"]
created: 2026-10-14
---

# Hairline

**Install:** `npm i @lucasmarkes/hairline` (v0.5, ESM only, 63.5 kB gzipped for all 33; importing one figure ships only that one)
**Docs:** https://hairline.lucasmarkes.com/docs · figures: `/figures` · LLM-friendly docs: [llms.txt](https://hairline.lucasmarkes.com/llms.txt)
**Repo:** https://github.com/lucasmarkes/hairline
**Make new figures:** the [hairline-create](../../skills/hairline-create/) skill

## When I reach for it

- **Empty states:** a figure at 160–240px above a heading and one action. The rest pose works as a still picture, and the pointer interaction is a bonus.
- Feature or hero sections on technical products (dev tools, infra, security).

## Minimal example

```tsx
import { Sieve } from "@lucasmarkes/hairline/react";

<Sieve style={{ width: 200 }} label="An empty sieve" intensity={0.5} theme="auto" />
```

```js
import { terrain } from "@lucasmarkes/hairline";
const fig = terrain(el, { intensity: 0.7 });   // fig.update({...}), fig.destroy()
```

## Options (the same five on every figure)

| Option | Default | Notes |
|---|---|---|
| `intensity` | 0.5 | 0 = subtle, 1 = strong pointer response |
| `theme` | `"auto"` | follows a `.dark` or `data-theme="dark"` ancestor, then `color-scheme` |
| `label` | description | accessible name |
| `onRead` | — | callback with the figure's live caption |
| `play` | false | auto-tours until pointer or focus arrives; respects `prefers-reduced-motion` |

## Notes / gotchas

- Fills its parent's width at a 5:4 aspect ratio, so size it with the parent's width.
- The React entry is a client module, but Server Components can render it without adding `"use client"`.
- The site's `/inspo` page lists what inspired the style. Worth a look.
