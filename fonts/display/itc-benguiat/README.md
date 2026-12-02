---
name: itc-benguiat
description: "ITC Benguiat / Benguiat Pro (Ed Benguiat, 1977): a decorative Art Nouveau-flavored serif with a very high x-height, the face of 80s Stephen King covers and the Stranger Things logo. Paid (ITC / Monotype). Use for titles, posters, book and album covers, and moody retro or supernatural branding."
category: display
tags: [display, serif, decorative, art-nouveau, 70s, 80s, stranger-things, poster, designy, paid]
license: commercial
source: https://www.myfonts.com/collections/benguiat-font-itc
status: trying
categories: ["[[Fonts]]"]
created: 2026-12-02
---

# ITC Benguiat (Benguiat Pro)

**Designer:** [Ed Benguiat](https://fontsinuse.com/type_designers/59/ed-benguiat), for ITC, 1977. The ITC Board first turned it down, and it was approved when he resubmitted it.
**Family:** 3 weights in 2 widths (regular and condensed), each with an italic. **ITC Benguiat Pro** (2008) is the OpenType version with Central and Eastern European characters, so buy the Pro. There's also a sans sibling, ITC Benguiat Gothic (1979).
**License:** commercial. Buy from [MyFonts / Monotype](https://www.myfonts.com/collections/benguiat-font-itc). Font files are not kept in this repo.

**Why it's good:** loosely inspired by Art Nouveau, not a strict revival. It has a huge x-height, and its stress sits high in the capitals, giving it a strange, theatrical elegance. It was used on the 80s Stephen King covers (which inspired the Stranger Things logo), the Choose Your Own Adventure books, and actor names in Pulp Fiction's titles.

## Use it

```css
@font-face {
  font-family: "ITC Benguiat";
  src: url("/fonts/BenguiatPro-Book.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}
h1 { font-family: "ITC Benguiat", serif; }
```

## Pairs well with

- A quiet sans for body text, so the headline does all the talking
- [bookmania](../../serif/bookmania/README.md) for a warmer 70s editorial pair (headline in Benguiat, deck or pull quote in Bookmania)

## Notes

- Display only: titles, covers, posters. The high x-height makes text set in it look crowded.
- Very recognizable as "Stranger Things". If that's not the point, avoid red outlined caps on black, and use a lighter weight, lowercase, or unexpected color.
- The original 1977 metal-era version had extra ligatures (AB, LA, TT and more) that the digital version doesn't include.
- Keep it at Book or Medium on case-study pages (see [taste-rules](../../../use-cases/taste-rules.md)).
