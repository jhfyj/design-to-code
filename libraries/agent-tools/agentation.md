---
name: agentation
description: "Agentation: a click-to-annotate toolbar you drop into a React app. Click any element (or select text, or drag an area), write a note, and it copies structured markdown with the CSS selector, source file path, component tree and styles, or syncs straight to Claude Code / Codex over MCP. Use when giving a coding agent UI feedback on a running localhost build, so it finds the exact element instead of guessing from 'the blue button in the sidebar'."
tags: [feedback, annotation, react, mcp, claude-code, localhost]
source: https://www.agentation.com/
license: PolyForm-Shield-1.0.0
status: trying
categories: ["[[Libraries]]"]
created: 2026-12-01
---

# Agentation

**Install:** `npm install agentation -D` (v3.1.x as of Dec 2026)
**Docs:** https://www.agentation.com · repo https://github.com/benjitaylor/agentation

## When I reach for it

- Reviewing a prototype on localhost and sending a batch of visual fixes to the agent: annotate each element, copy, paste into chat.
- Pinning a specific animation frame: the toolbar can pause CSS animations, Web Animations and videos so I can annotate that exact state.
- With MCP connected, the agent reads my annotations directly, can ask follow-up questions on them, and marks each one resolved.

## Minimal example

```tsx
import { Agentation } from 'agentation';

function App() {
  return (
    <>
      <YourApp />
      {process.env.NODE_ENV === 'development' && <Agentation />}
    </>
  );
}
```

MCP sync: register `npx -y agentation-mcp server` with the agent, then `<Agentation endpoint="http://localhost:4747" />`.

## Notes / gotchas

- React 18+ only, and desktop browsers only (no mobile annotating). Plain HTML/JS projects can't use it as-is.
- Dev-only: gate it behind a dev check so it never ships to the live site.
- One issue per annotation works best; use text selection for copy or typo fixes.
- Overlaps with [Rivet](rivet-design.md): Rivet edits visually and writes the code itself, Agentation just hands precise notes to the agent.
- License is PolyForm Shield: free for my own and internal projects. Don't redistribute it inside a product you sell.
