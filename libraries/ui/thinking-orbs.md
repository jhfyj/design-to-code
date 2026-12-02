---
name: thinking-orbs
description: "thinking-orbs (Jakub Antalik, MIT, ~3.7k★): animated dotted-orb loading indicators for AI and agent UIs, as a React component. It has 9 states named after what an agent is doing (working, searching, solving, listening, connecting, weaving, composing, breathing, shaping), two tuned sizes (64px avatar, 20px inline), automatic monochrome dark/light theming, and plain 2D canvas. Use for AI chat, agent status and 'thinking…' states instead of a generic spinner."
tags: [loading, ai-ui, agent-ui, animation, react, canvas, status]
source: https://github.com/Jakubantalik/thinking-orbs
license: MIT
status: favorite
categories: ["[[Libraries]]"]
created: 2026-10-14
---

# thinking-orbs

**Install:** `npm install thinking-orbs`
**Demo / playground:** https://orbs.jakubantalik.com

## When I reach for it

- Any AI or agent surface where the wait state should say **what** is happening: "searching" vs. "composing" vs. "listening" (voice).
- Chat avatars (`size={64}`) and inline status text (`size={20}`, e.g. "⦿ Analysing repository…").

## Minimal example

```tsx
import { ThinkingOrb } from "thinking-orbs";

<ThinkingOrb state="searching" size={64} />
<ThinkingOrb state="composing" size={20} speed={1.5} aria-label="Writing reply…" />
```

## States

| State | Animation | Fits |
|---|---|---|
| `working` | particles on tilted orbits | generic busy |
| `searching` | a scan line sweeps a dotted globe | web or file search |
| `solving` | bands scramble, then snap back solved | reasoning, code |
| `listening` | a waveform rolls through the rings | voice input |
| `connecting` | a constellation wires itself | tools or integrations |
| `weaving` | three strands braid around the sphere | merging sources |
| `composing` | an undulating multi-band sash | writing |
| `breathing` | a ring slowly morphing | idle or waiting |
| `shaping` | dotted outline: circle → triangle → square | generating design or images |

## Notes / gotchas

- **The two sizes are separate designs, not scaled versions.** Stick to 64 or 20.
- Strictly monochrome. `theme="auto"` reads an ancestor `data-theme` or `.dark`/`.light` class (Tailwind/shadcn convention), then `prefers-color-scheme`. You can't recolor the dots, by design.
- `prefers-reduced-motion` shows a static frame. Orbs pause when offscreen or when the tab is hidden, and all instances share one clock.
- Plain canvas arcs (no WebGL or filters), so the pixels match across browsers and it's cheap on low-end devices.
- Part of [Libraries.dev](../../skills/libraries-dev/README.md) (same author, 6 sibling effects).
- Pairs with the ElevenLabs orb picker on [Design Spells](../../resources/galleries/design-spells.md), and with `animation-vocabulary` in the [Emil Kowalski pack](../../skills/emil-kowalski/README.md).
