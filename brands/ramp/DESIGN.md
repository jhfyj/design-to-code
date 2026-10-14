---
version: alpha
name: Ramp-design-analysis
description: "Warm, quiet fintech marketing on white and warm-gray (#f4f2f0) with near-black ink (#0c0a08). One acid-lime accent (#e4f222) is reserved for primary CTAs. Everything is set in Lausanne at a single weight (400), so hierarchy comes from size and opacity alone. Secondary text is ink at 60% opacity. Atmospheric sky gradients (daylight, dusk, midnight) separate sections instead of hard color blocks."
source: https://ramp.com (extracted 2026-10-14)

colors:
  canvas: "#ffffff"
  surface-warm: "#f4f2f0"
  gray-medium: "#d2cecb"
  gray-dark: "#6e6a68"
  ink: "#0c0a08"
  ink-secondary: "rgba(12,10,8,0.6)"
  surface-dark: "#1a1919"
  surface-dark-2: "#1f1f1d"
  on-dark: "#ffffff"
  on-dark-secondary: "rgba(255,255,255,0.6)"
  accent: "#e4f222"
  on-accent: "#0c0a08"
  hairline: "rgba(33,33,33,0.1)"
  glass-light: "rgba(255,255,255,0.55)"

gradients:
  daylight: "linear-gradient(in oklab to bottom, #d2dff3 22%, #f2f5f9 93%)"
  dusk: "linear-gradient(in oklab to top, #e4ebf6 8%, #c3d3ef 20%, #5683d2 48%, #001b4a 100%)"
  midnight: "linear-gradient(in oklab to bottom, #000 0%, #112d5b 100%)"

typography:
  family: "Lausanne, Arial, sans-serif"
  mono: "IBM Plex Mono, ui-monospace, monospace"
  display:  { size: 64px, lineHeight: 64px, weight: 400, letterSpacing: -0.01px }
  headline: { size: 28px, lineHeight: 32px, weight: 400 }
  title:    { size: 24px, lineHeight: 28px, weight: 400 }
  body:     { size: 16px, lineHeight: 24px, weight: 400 }
  small:    { size: 14px, lineHeight: 20px, weight: 400 }
  nav:      { size: 13px, lineHeight: 19px, weight: 400 }

radius: { sm: 4px, md: 6px, lg: 8px, xl: 12px, 2xl: 16px, 3xl: 24px }
shadow: { md: "0 3px 3px #0000001f", lg: "0 4px 4px #00000026" }
---

## Overview

Ramp feels like a well-made financial instrument: plain, warm and exact. The page is mostly white and warm gray with near-black type. One color, acid lime, marks the action you're meant to take.

## Rules

1. **One weight.** Lausanne 400 everywhere, headlines included. Never bold for emphasis. Use size or opacity.
2. **Opacity for hierarchy.** Secondary text is `ink` at 60%. On dark surfaces, white at 60%.
3. **Lime is a CTA, not a decoration.** Use it for one or two primary buttons per view. Text on lime is ink.
4. **Gradients for sections.** Use the sky gradients as full-bleed section backgrounds behind product shots.
5. **Small, tight radii.** 6px buttons, 8px large CTAs, 12–16px cards.

## Components

- **Primary button:** bg `accent`, text `ink`, 14px/400, padding 12px, radius 6px. The large variant is 16px with `0 20px` padding and radius 8px.
- **Dark button:** bg `surface-dark`, text white, same sizing.
- **Ghost on dark:** bg `rgba(255,255,255,0.05)`, text white.
- **Nav:** 13px links, dark translucent bar over the hero.
- **Cards:** `surface-warm` or white with a `hairline` border, radius 12–16px, no heavy shadows.

## Substitutes

Lausanne is a paid typeface. Free stand-ins: **Inter** at 400 with -0.01em tracking, or **Geist**.
