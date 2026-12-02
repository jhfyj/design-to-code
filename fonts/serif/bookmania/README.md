---
name: bookmania
description: "Bookmania (Mark Simonson, 2011): a warm, sturdy Bookman revival with over 680 swash characters, 5 weights and real italics. Paid, also on Adobe Fonts. Use for editorial headlines, book and album covers, packaging, invitations and warm 60s-70s retro branding; it also works for text."
category: serif
tags: [serif, bookman, retro, 70s, swash, editorial, warm, designy, paid]
license: commercial
source: https://www.marksimonson.com/fonts/view/bookmania/
status: trying
categories: ["[[Fonts]]"]
created: 2026-12-02
---

# Bookmania

**Designer:** [Mark Simonson](https://www.marksimonson.com/fonts/view/bookmania/), 2011.
**Family:** 5 weights (Light, Regular, Semibold, Bold, Black), each with an italic. Small caps, old-style and lining figures, 35 optional ligatures, alternates such as a Jenson-style e and unicase caps.
**License:** commercial (desktop, web and app licenses from Mark Simonson Studio). Also on [Adobe Fonts](https://fonts.adobe.com/fonts/bookmania), so it's usable with a Creative Cloud plan. Font files are not kept in this repo.

**Why it's good:** it combines the sturdy elegance of the original Bookman Oldstyle (1901) with the swashy, exuberant Bookmans of the 60s and 70s. Over 680 swash characters, more than any earlier Bookman. Big, friendly, round serif shapes that feel warm and a little groovy, without being a costume.

## Use it

Adobe Fonts: add it to a web project, paste the kit's embed code, and use the family name the kit shows (usually lowercase):

```css
h1 { font-family: "bookmania", Georgia, serif; font-weight: 400; }
```

Swashes and alternates are OpenType features. Turn them on for one headline, never for body text:

```css
.hero { font-feature-settings: "swsh" 1, "dlig" 1; }
```

## Pairs well with

- A clean grotesk or [geist](../../sans/geist/README.md) for body text and UI
- [microgramma](../../display/microgramma/README.md) or [itc-serif-gothic](../../display/itc-serif-gothic/README.md) for a full 70s set

## Notes

- Swashes are the fun part but get busy fast. Use them on one or two letters (a first cap, a final letter), not every word.
- Many swashes are only reachable through a glyph panel in Figma, Illustrator or InDesign. Simonson's free "Bookmania Cookbook" PDF on the font's page shows how.
- Keep headlines at Regular or lighter on case-study pages (see [taste-rules](../../../use-cases/taste-rules.md)).
