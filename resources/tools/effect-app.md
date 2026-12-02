---
name: effect-app
description: "Effect.app: a browser and desktop tool with 40+ real-time image and video effects (VHS, CRT, motion blur, duotone, threshold, film and instant film, thermal, JPEG glitch, Apple II, grid split…), presets, keyframe animation, batch export and 4K video export. Runs locally (NDA-safe). Also available as a Figma plugin, After Effects plugin (beta), browser extension, iOS app, and an MCP server so Claude can apply looks by prompt. Use for art-directing photos, video and AI renders: film grain, retro or glitch looks, consistent grading across a batch."
tags: [tool, effects, image, video, film, glitch, retro, figma-plugin, mcp, batch]
source: https://effect.app/
status: favorite
categories: ["[[Resources]]"]
created: 2026-10-14
---

# Effect.app

The tagline is "Get the effect. Skip the software." **App:** https://effect.app · **Effects library:** https://effect.app/explore · **Changelog:** https://effect.app/changelog

## When I reach for it

- **Finishing AI renders and mockups:** add grain, contrast or a film look so they stop looking synthetic (pairs with [art-directed-image-prompts](../../skills/art-directed-image-prompts/SKILL.md)).
- **Batch consistency:** build a look once and run a whole set of portfolio or case-study images through it.
- **Retro and texture looks:** VHS, CRT, threshold, 1-bit and Apple II, for posters and social posts (see [ya-demidov](../creators/ya-demidov.md)).
- **Animated effects:** keyframe any parameter, then export video for reels (alongside [freemockup-video](freemockup-video.md) and [animos-showreel](../../skills/animos-showreel/SKILL.md)).

## Where it runs

Browser app · desktop app · [Figma plugin](https://effect.app/figma-plugin) (apply to any frame) · [Photoshop](https://effect.app/photoshop) · [After Effects plugin (beta)](https://effect.app/after-effects) · [browser extension](https://effect.app/extension) (send any image to the editor) · [iOS beta](https://effect.app/ios-app)

## MCP: let Claude drive it

**Needs the Studio plan** and the **desktop app** open (it works on the visible window, and Ctrl/Cmd+Z undoes agent actions). No API key. The easiest setup is in Effect.app: **Tools → Connect to Claude Desktop / Claude Code**. Manual config on Windows (default install path):

```json
{
  "mcpServers": {
    "effect-app": {
      "command": "C:\\Users\\YOUR_USERNAME\\AppData\\Local\\Programs\\effect.app\\effect.app.exe",
      "args": ["C:\\Users\\YOUR_USERNAME\\AppData\\Local\\Programs\\effect.app\\resources\\effect-mcp-server.mjs"],
      "env": { "ELECTRON_RUN_AS_NODE": "1" }
    }
  }
}
```

Example prompts from their page: "Make this image look like this reference", "Add a film look to this render, heavy grain and contrast", "Give me three color grading directions", "Keyframe the motion blur direction, make it bounce, and add a strobe on top."

## Notes

- Everything is processed locally, and files aren't uploaded.
- New effects ship often (Apple II, Instant Film, Crop and Grid Split all landed Sep–Oct 2026). Check the changelog.
- Example work is on Instagram at @effect_app.
