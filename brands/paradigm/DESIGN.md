---
version: alpha
name: Paradigm-design-analysis
description: "Editorial research-lab look on white with black ink. One pure-green accent (#00ff00) marks highlights in live diagrams and text. A custom serif (Paradigm Serif) sets titles and the wordmark; a custom semi-monospace (Paradigm SemiMono) sets body, UI, dates and buttons. Everything is weight 400. Buttons and nav show bracketed keyboard shortcuts. Very generous white space; hero is an animated explanatory visual."
source: https://www.paradigm.xyz (extracted 2026-12-02 from the live CSS and pages)

colors:
  canvas: "#ffffff"
  surface-subtle: "#f6f6f6"
  grey-200: "#eeeeee"
  grey-300: "#dddddd"
  grey-400: "#cccccc"
  muted: "#999999"
  grey-600: "#666666"
  grey-700: "#333333"
  surface-dark: "#161616"
  ink: "#000000"
  ink-75: "rgba(0,0,0,0.75)"
  accent: "#00ff00"
  link: "#0a82e1"
  error: "#e04545"
  divider: "rgba(0,0,0,0.08)"
  divider-dark: "rgba(255,255,255,0.12)"
  button-surface: "rgba(224,224,224,0.6)"
  hover: "rgba(0,0,0,0.04)"

typography:
  serif: "\"Paradigm Serif\", Georgia, \"Times New Roman\", serif"
  semi-mono: "\"Paradigm SemiMono\", SFMono-Regular, Menlo, Monaco, Consolas, monospace"
  weight: 400 everywhere (serif has a true italic)
  mono-letter-spacing: 0.02em
  title-letter-spacing: -0.03em
  sizes-desktop:
    title-xx-large: 56px
    title-x-large: 38px
    title-large: 28px
    headline-large: 25px
    headline-small: 21px
    body-large: 18px
    body: 16px
    navigation: 16px
    button: 12px
    small: 12px
    x-small: 10px
  sizes-mobile:
    title-xx-large: 28px
    title-x-large: 28px
    title-large: 22px
    body: 15px
    button: 14px

layout:
  columns: { mobile: 6, tablet: 8, desktop: 12 }
  gutter: { mobile: 16px, tablet: 24px, desktop: 24px, desktop-large: 36px }
  margin: { mobile: 16px, tablet: 24px, desktop: 24px, desktop-large: 36px }
  max-width: 1752px
  breakpoints: { tablet: 600px, desktop: 1024px, desktop-large: 1360px }

radius: { small: 4px, medium: 12px (14px on mobile), checkbox: 1px }
button: { height: 30px desktop / 34px mobile, padding: 12px, gap: 6px }
blur: { control: 12px, panels: 17.5px }
easing: { emphasized: "cubic-bezier(.22, 1, .36, 1)", standard: ease }
---

## Overview

Paradigm feels like a well-funded research lab that also has great taste: plain white pages, black text, a literary serif next to a technical mono, and one electric green that only lights up what matters. Nothing is bold. Nothing is decorated. The work (essays, diagrams, live demos) is the visual.

## Rules

1. **Serif for titles, semi-mono for the rest.** Wordmark, page titles and article titles use the serif. Body, dates, labels, buttons and nav use the semi-mono. Never swap them.
2. **One weight.** 400 everywhere. Hierarchy comes from size, the serif/mono switch, and grey (`#999999`) for secondary text.
3. **Green is a highlight.** `#00ff00` only on the active word, the chosen path in a diagram, or a duotone image. Never on buttons, backgrounds or large text blocks. On white it's hard to read as body text, so keep it short.
4. **Brackets for shortcuts.** Show keys inside square brackets: `[M]`, `Find [F]`, `[2] All Writing`. An empty `[ ]` marks the current item in a list.
5. **Explain, don't decorate.** Hero visuals are live, technical illustrations (token streams with attention scores, branching curves with +/- nodes) on white or `#f6f6f6`.
6. **Space.** Keep the top of the page empty except a centered serif title. Let content start well below the fold line.
7. **Tight mono tracking, tight serif tracking.** Mono at +0.02em, large serif titles at -0.03em.

## Components

- **Pill button:** bg `button-surface` (light grey at 60%) with backdrop blur, ink text in semi-mono 12px, height 30px, radius 12px, e.g. `[M]` and `Find [F]`.
- **Dark pill:** bg `#161616` at 90%, white text, same sizing.
- **Nav list:** semi-mono shortcut column (`[ ]`, `[2]`) next to serif labels; the active label is underlined.
- **Article card:** image or diagram on `#f6f6f6`, no border or shadow, then a mono date (`2026-11-20`) and a serif title below.
- **Slider:** 1px black line with a short tick, mono labels at both ends (Detailed / Realtime) and a mono caption above.
- **Captions:** small semi-mono text, bottom-left of the page, a short explanation of what the visual is doing.

## Substitutes

Paradigm Serif and Paradigm SemiMono are custom and not available. Free stand-ins:

- Serif: **Newsreader** or **Source Serif 4** (Google Fonts), weight 400, -0.03em on large titles.
- Semi-mono: **Geist Mono** (see [geist](../../fonts/sans/geist/README.md)) or **IBM Plex Mono**, weight 400, +0.02em.

## Don't

- Don't add a second accent color or gradients.
- Don't use the green as a big brand fill; it's a signal.
- Don't copy the token-stream hero itself. Borrow the idea: a live visual that explains your product.
