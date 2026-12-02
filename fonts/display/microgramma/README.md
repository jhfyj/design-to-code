---
name: microgramma
description: "Microgramma (Butti and Novarese, Nebiolo 1952): a wide, squared-off geometric sans, the original retro-future typeface of sci-fi films, cars, electronics and racing numbers. Paid (Linotype / URW). Use for short display moments that should feel technical, futuristic or 60s-70s space age: titles, labels, numbers, posters and tech-y branding."
category: display
tags: [display, sans, extended, wide, retro-future, sci-fi, technical, designy, paid]
license: commercial
source: https://catalog.monotype.com/family/linotype/microgramma
status: trying
categories: ["[[Fonts]]"]
created: 2026-12-02
---

# Microgramma

**Designers:** Alessandro Butti and Aldo Novarese, for the Nebiolo foundry in Turin, 1952. Digital versions from Linotype and URW.
**License:** commercial. Buy from [Monotype / MyFonts (Linotype)](https://catalog.monotype.com/family/linotype/microgramma). Font files are not kept in this repo.
**Free stand-in:** [Michroma](https://fonts.google.com/specimen/Michroma) on Google Fonts (OFL, by Vernon Adams), a reworking of the same rounded-square style. Its own description credits Microgramma as the face that started it.

**Why it's good:** wide letters with rounded-square curves, which reads instantly as "the future, as imagined in 1970". It began as capitals only (Linotype and URW added lowercase later), and Novarese's Eurostile (1962) grew out of it. It shows up on the Alien films' Weyland-Yutani logo, Star Trek ship hulls, car dashboards, synth keyboards and F1 and NASCAR numbers.

## Use it

```css
@font-face {
  font-family: "Microgramma";
  src: url("/fonts/Microgramma-Extended.woff2") format("woff2");
  font-display: swap;
}
.label { font-family: "Microgramma", "Michroma", sans-serif; text-transform: uppercase; letter-spacing: 0.04em; }
```

Free stand-in:

```html
<link href="https://fonts.googleapis.com/css2?family=Michroma&display=swap" rel="stylesheet">
```

## Pairs well with

- A quiet neutral sans for body text (it's not a text face)
- Monospace for data, for a dashboard / instrument-panel feel
- [itc-serif-gothic](../itc-serif-gothic/README.md) for a full 70s sci-fi poster

## Notes

- Display only: short titles, numbers, labels, all caps. Long lowercase text in it gets tiring fast.
- The iconic cut is Bold Extended, but on case-study pages keep titles at 500 or lighter (see [taste-rules](../../../use-cases/taste-rules.md)). Save the heavy cut for posters and graphics.
- It can turn into a cliche fast (gaming, "tech" startups). Use it for one strong moment, not a whole UI.
