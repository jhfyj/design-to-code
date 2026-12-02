---
name: itc-serif-gothic
description: "ITC Serif Gothic (Herb Lubalin and Tony DiSpigna, 1972): a hybrid of a geometric sans and tiny pointed serifs, the face of 70s sci-fi posters. Paid (ITC / Monotype). Use for posters, album and book covers, event branding and retro-future titles that need more character than a plain sans."
category: display
tags: [display, hybrid, serif, sans, 70s, sci-fi, lubalin, poster, designy, paid]
license: commercial
source: https://www.myfonts.com/collections/serif-gothic-font-itc/
status: trying
categories: ["[[Fonts]]"]
created: 2026-12-02
---

# ITC Serif Gothic

**Designers:** Herb Lubalin and Tony DiSpigna, for the International Typeface Corporation (ITC), 1972. First released in Regular and Bold; later weights were drawn by DiSpigna.
**Family:** 6 weights (Light, Roman, Bold, ExtraBold, Heavy, Black), no italics.
**License:** commercial. Buy from [MyFonts / Monotype](https://www.myfonts.com/collections/serif-gothic-font-itc/). Font files are not kept in this repo.
**Free stand-in:** none that's close. [Typewolf](https://www.typewolf.com/itc-serif-gothic) also finds nothing close on Adobe Fonts.

**Why it's good:** it's loosely based on Lubalin's Avant Garde geometric sans, with small flared serifs added. That hybrid makes it feel more crafted and more "70s" than almost any other face. [Typewolf](https://www.typewolf.com/itc-serif-gothic) notes it was used on the original Star Wars and Star Trek posters.

## Use it

```css
@font-face {
  font-family: "ITC Serif Gothic";
  src: url("/fonts/SerifGothic-Regular.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}
h1 { font-family: "ITC Serif Gothic", serif; }
```

## Pairs well with

- Futura (Typewolf's suggested pairing) or another geometric sans for body text
- [microgramma](../microgramma/README.md) for labels and numbers on a sci-fi poster

## Notes

- Display only: titles, covers, posters. Not for body text or UI.
- It's strongly tied to one era. Lean into it on purpose (a retro concept), or use it for a single headline against modern layout and color.
- Light and Roman fit the 500 weight cap on case-study pages (see [taste-rules](../../../use-cases/taste-rules.md)). The Heavy and Black cuts are for posters.
