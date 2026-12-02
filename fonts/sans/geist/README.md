---
name: geist
description: "Geist (Vercel): a clean Swiss-style geometric sans with a matching mono, pixel and serif. Free (OFL) and on Google Fonts. Use for product UI, dev-tool and AI interfaces, dashboards, and crisp headlines; Geist Mono for code, stats and labels."
category: sans
tags: [sans, geometric, swiss, variable, ui, mono, free]
license: OFL
source: https://vercel.com/font
status: trying
categories: ["[[Fonts]]"]
created: 2026-12-02
---

# Geist (Vercel)

**Foundry:** Vercel, Sans and Mono made with [Basement Studio](https://basement.studio/). Code and releases: [github.com/vercel/geist-font](https://github.com/vercel/geist-font).
**Family:** Geist Sans, Geist Mono, Geist Pixel (five shape variants), Geist Serif (high-contrast display).
**License:** SIL Open Font License 1.1, free for personal and commercial use. Font files are not kept in this repo; load them from Google Fonts or npm.

**Why it's good:** modern Swiss-style sans in the spirit of Inter, Univers and SF Pro, with a mono that truly matches it. It reads as precise and technical without feeling cold, which is why so many AI and dev-tool sites use it.

## Use it

Google Fonts (Geist, Geist Mono and Geist Pixel are there; Geist Serif is not yet):

```html
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap" rel="stylesheet">
```

```css
body { font-family: "Geist", system-ui, sans-serif; }
code, .stat { font-family: "Geist Mono", ui-monospace, monospace; }
```

npm / Next.js:

```bash
npm i geist
```

```js
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
```

## Pairs well with

- Geist Mono for code, numbers and small labels
- Geist Pixel for a single playful display moment
- A warm serif when the page needs softness against the technical sans

## Notes

- Very common on AI and dev-tool sites (Vercel and many others), so it can read as "startup default". Give it a point of view with layout, color or a display face.
- Variable weights 100 to 900. Keep within the 500 weight cap on case-study pages (see [taste-rules](../../../use-cases/taste-rules.md)).
- Used as a free stand-in in [linear](../../../brands/linear/DESIGN.md) and alongside [cognition](../../../brands/cognition/README.md) and [elevenlabs](../../../brands/elevenlabs/README.md).