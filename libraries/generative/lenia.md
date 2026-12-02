---
name: lenia
description: "Lenia (Bert Chan): a continuous cellular automaton, like Game of Life but with smooth space, time and states, that produces lifelike, organic, self-moving creatures. It has interactive versions in the browser (JS), Python (GPU, multi-channel) and Matlab, plus published papers. Use for organic generative backgrounds, living or breathing motion, artificial-life visuals, or as a study of emergent systems."
tags: [generative, cellular-automata, artificial-life, simulation, organic, creative-coding]
source: https://github.com/Chakazul/Lenia/tree/adfc542939266de7f4bb7ebb552e8499701ee107
license: MIT
categories: ["[[Libraries]]"]
created: 2026-10-14
---

# Lenia — Mathematical Life Forms

**Repo:** https://github.com/Chakazul/Lenia (pinned commit `adfc542`) · **Portal:** https://chakazul.github.io/lenia.html
**Try it in the browser:** https://chakazul.github.io/Lenia/JavaScript/Lenia.html
**Videos:** [Lenia: Expanded Universe](https://youtu.be/HT49wpyux-k) · [original showcase](https://youtu.be/iE46jKYcI4Y)

## How it works (short)

Each cell holds a continuous value (0–1). Each step, a ring-shaped **kernel** sums up a cell's neighbors, and a smooth **growth function** decides whether that cell grows or shrinks. Tuning the kernel radius and the growth curve's center and width produces stable gliding creatures ("Orbium"), rotators and oscillators. The multi-kernel, multi-channel versions produce cell-like, almost biological forms.

## When I reach for it

- **Organic generative backgrounds or hero motion:** things that look alive without a video file.
- Artificial-life and "living system" visuals for science, biotech or AI brands.
- Studying emergence for creative-coding work. It's a good next step after Game of Life.

## Versions in the repo

| Folder | Notes |
|---|---|
| `JavaScript/` | The original. Slower but has the most features (3D view via plot.ly). Easiest to look at. |
| `Python/` | The fastest, with GPU support. `python LeniaNDKC.py -c3 -k3`, then press **B** for the most advanced creatures. |
| `Matlab/` | Statistics tools (needs Matlab). |
| `Jupyter/`, `R/` | Non-interactive demos. Good for reading the math. |

## Notes / gotchas

- For a website, write a small WebGL or fragment-shader version (the kernel is a convolution, often done with FFT) rather than shipping the research JS app. Search for "Lenia shader" or "Lenia WebGL" for minimal ports.
- Papers: [Lenia — Biology of Artificial Life](https://arxiv.org/abs/1812.05433) (Complex Systems, 2019) and [Lenia and Expanded Universe](https://arxiv.org/abs/2005.03742) (ALIFE 2020).
- Pairs with [fishdraw](fishdraw.md) (procedural drawing) and the [ya-demidov-1bit-express](../../resources/inspiration/ya-demidov-1bit-express.md) inspiration.
