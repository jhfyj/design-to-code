---
name: allo
description: "Allo (Josh Puckett): a warm, friendly UI sans built from Inter, with variable weight, roundness and automatic optical size, true obliques, built-in interface symbols and typed arrows. Free (OFL). Use for friendly product UI, consumer and mobile app prototypes, onboarding, and any interface that should feel warm instead of cold or technical."
category: sans
tags: [sans, friendly, rounded, variable, ui, screen, free]
license: OFL
source: https://allo.joshpuckett.me/
status: trying
categories: ["[[Fonts]]"]
created: 2026-12-02
---

# Allo (Josh Puckett)

**Designer:** [Josh Puckett](https://joshpuckett.me). Code and releases: [github.com/joshpuckett/allo](https://github.com/joshpuckett/allo). Specimen: [allo.joshpuckett.me](https://allo.joshpuckett.me/).
**Family:** Allo (18 static fonts, Thin to Black, each with a true oblique) and Allo Variable.
**License:** SIL Open Font License 1.1, free for personal and commercial use. Font files are not kept in this repo; load them from npm or the release zip.

**Why it's good:** it starts from Inter, but every glyph is redrawn to feel warm without being cute. Its roundness axis means one family covers sharp and serious (`ROND 0`) through soft and playful (`ROND 100`). It's tuned for screens, with lots of small UI details: interface symbols (⌘ ⇧ ⏎ ★ ✓), arrows that appear when you type `->`, tabular figures and fractions.

## Use it

npm:

```bash
npm i allo-font
```

```js
import "allo-font";              // full variable font plus obliques
// import "allo-font/friendly";  // roundness fixed at 50, about half the size
```

```css
body { font-family: "Allo", system-ui, sans-serif; }
```

Self-host from the [latest release](https://github.com/joshpuckett/allo/releases/latest) (`fonts/webfonts`):

```css
@font-face {
  font-family: "Allo";
  src: url("AlloVariable.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
```

## Axes and features worth knowing

- **Roundness** `ROND` 0 to 100 (default 50). There's no CSS property for it: `font-variation-settings: "ROND" 0` for sharp, `"ROND" 100` for round.
- **Optical size** `opsz` 9 to 32 follows the font size by default (`font-optical-sizing: auto`), so headlines get tighter on their own.
- **Weight** 100 to 900.
- **Stylistic sets:** `ss01` single-story a, `ss02` clearer I / l / 1 / 0, `ss03` open 4 6 9.
- **Numbers:** `tnum` for prices and stats that line up, `frac` for fractions.
- **Typed arrows** (`clig`) are on by default. Turn them off in code blocks with `font-feature-settings: "clig" 0`.

## Pairs well with

- A mono for code and stats (Geist Mono or similar), since Allo has no mono
- A warm serif for a single editorial moment
- Rounded icons, soft corners and pastel or warm color

## Notes

- The middle ground between Inter (neutral) and a rounded display face. Pick it when Inter or Geist feels too cold for the product.
- `ROND 100` at heavy weights gets playful fast. Use high roundness for one big moment, not every label.
- Variable weights go up to 900. Keep within the 500 weight cap on case-study pages (see [taste-rules](../../../use-cases/taste-rules.md)).
- The friendly webfont is about half the size of the full variable one. Use it when you don't need to change roundness.
