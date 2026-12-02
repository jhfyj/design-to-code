---
name: canvas-ui
description: "Canvas UI (David Haz, creator of React Bits; MIT, ~4.9k★): 35+ open-source 'HTML-in-canvas' effects that run WebGL or WebGPU shaders over live HTML, such as particle reveal, distortions and transitions. Framework-agnostic (React, Solid, Preact, Vue, Svelte, vanilla), installs via the shadcn CLI. Use for striking GPU effects on real, still-interactive DOM content."
tags: [ui, components, webgl, webgpu, shaders, canvas, effects, open-source, shadcn]
source: https://github.com/DavidHDev/canvas-ui
license: open source
status: favorite
categories: ["[[Libraries]]"]
created: 2026-10-14
---

# Canvas UI

**Site:** https://canvasui.dev · **Playground** on the site · **Repo:** https://github.com/DavidHDev/canvas-ui

## Install

```bash
npx shadcn@latest add @canvas-ui/particle-reveal-react
```

Every effect has WebGL and WebGPU builds (WebGPU via `vgpu`) and a version for each framework.

## Notes

- The trick is **HTML-in-canvas**: the effect renders over live DOM, so text stays real.
- Check performance on low-end phones, and provide a `prefers-reduced-motion` fallback.
- Related: [Aceternity UI](aceternity-ui.md), [Componentry](componentry.md), [generative](../generative/) art libraries, and the shaders on [AI UX Playground](../../resources/galleries/aiux-playground.md).
