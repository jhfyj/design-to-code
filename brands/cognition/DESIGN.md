---
version: alpha
name: Cognition-design-analysis
description: "An academic-editorial page that reads like a research paper. Warm paper canvas (#f7f6f5), black ink, a serif body (stkBureau Serif) under grotesk headings (NB International), square corners everywhere, and one electric-ultramarine accent (#2200ff) for links and the active nav item. The layout has a fixed left sidebar, a narrow reading column, and visible hairline column guides marked with small section numbers."
source: https://cognition.com (extracted 2026-10-14)

colors:
  canvas: "#f7f6f5"
  surface: "#ffffff"
  surface-alt: "#f2f5fa"
  surface-muted: "#edeceb"
  ink: "#000000"
  ink-secondary: "#1919198f"
  ink-tertiary: "#19191963"
  button: "#191919"
  on-button: "#f7f6f5"
  accent: "#2200ff"
  border: "#0000000f"
  input-bg: "#00000008"
  input-bg-hover: "#0000000d"
  error: "#fa5050"

typography:
  heading: "NB International, Helvetica Neue, Arial, sans-serif"
  body: "stkBureau Serif, Georgia, serif"
  mono: "Geist Mono, ui-monospace, monospace"
  display:  { family: heading, size: 36px, lineHeight: 1.1, weight: 400, letterSpacing: -0.72px }
  headline: { family: heading, size: 20px, lineHeight: 1.3, weight: 400, letterSpacing: -0.2px }
  body:     { family: body, size: 16px, lineHeight: 24px, weight: 400 }
  ui:       { family: heading, size: 15px, lineHeight: 1.3, weight: 400 }
  caption:  { family: body, size: 10px, lineHeight: 15px, color: ink-secondary }

radius: 0
---

## Overview

Cognition presents itself like a lab publishing papers, not a startup selling software. The page is warm paper with black type, a serif body, and hairline guides that make the grid visible.

## Layout

- Fixed left sidebar: a small logomark, then a vertical nav (Home, Careers, Research, Blog, Get a Demo) in 15px grotesk, with the active item in `accent` and a 1px left rule.
- Reading column about 560px wide, offset from the sidebar.
- Faint vertical hairlines run the full page height at the column edges. Small mono numbers (`01`, `02`) mark sections on the guide lines.
- Customer logos sit in a single gray row under the hero.

## Components

- **Primary button:** bg `button`, text `on-button`, 15px grotesk, padding `0 10px`, height about 28px, **radius 0**.
- **Secondary button:** transparent with a 0.8px solid black border, same metrics.
- **Links in body text:** `accent` color with a fine underline.
- **Headings:** weight 400 only, with tight negative tracking. Never bold.

## Substitutes

NB International → **Neue Haas Unica**, **Inter Tight**, or **Helvetica Neue**. stkBureau Serif → **Newsreader**, **Source Serif 4**, or **Tiempos** (paid).
