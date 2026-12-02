---
name: libraries-dev
description: "Libraries.dev (Jakub Antalik): seven open-source React effects for AI interfaces (border beam, thinking orbs, gooey, voice visualizer, bot avatars, liquid metal, image-generation loader) plus an agent skill that scans a project for where each fits and installs it. Use when building AI chat, agent or voice UIs and you want crafted waiting states, input glows, mic visualizers or bot faces instead of generic spinners."
category: ai-ui
tags: [ai-ui, react, effects, loading, voice, avatars, external, skill]
source: https://libraries.dev/
license: MIT
status: favorite
categories: ["[[Skills]]"]
created: 2026-10-14
---

# Libraries.dev

**Site:** https://libraries.dev · **Repo:** https://github.com/Jakubantalik/Libraries.dev · about 8.8M installs. Praised by Guillermo Rauch, Des Traynor and Kris Puckett.

## The libraries (MIT, free on npm, React 18+, zero runtime dependencies except Image)

| Effect | Package | What it does | Use for |
|---|---|---|---|
| Border beam | `border-beam` | A soft glow riding the border | AI chat input, "active" cards, primary CTA |
| Thinking orbs | `thinking-orbs` | Dotted orbs with 9 states | Agent status. See [thinking-orbs](../../libraries/ui/thinking-orbs.md) |
| Gooey | `liquid-gooey` | Pieces that merge like goo | Menus, toggles, playful transitions |
| Voice | (see site) | A glow that rises with your voice | Mic buttons, voice mode |
| Bot avatars | (see site) | Animated faces for AI agents | Multi-agent UIs, assistant identity |
| Liquid metal | `metal-fx` | Liquid metal surface | Hero or premium buttons |
| Image generation | `img-fx` | A loader that becomes the image | Image-gen placeholders |

## Install the skill

```bash
npx skills add Jakubantalik/Libraries.dev        # free: all 7 libraries + commands
npx libraries-dev skill --pro                     # Pro plan: Studio options, palettes, shader-level customization
```

## Commands (say them to the agent)

- `libraries reveal`: list the seven, with what each is for.
- `libraries review`: **read-only** scan of the project for spots that fit (waiting states, chat inputs, mic buttons, bot avatars, image placeholders, primary buttons), with a per-file list of what goes where and why.
- `libraries apply [name]`: installs the best fit, places it with the right options, and wires it to real app state.
- Pro: `libraries tune` turns a description ("calmer, slower orb", "warmer beam") into exact values.

## Workflow tip

Each library page has a **"copy the prompt"** button that packs the install line, usage and every prop into one paste for Claude Code. Tune it visually in the playground first, or in the Studio with Pro.

Sibling project: [transitions-dev](../transitions-dev/README.md) (same author).
