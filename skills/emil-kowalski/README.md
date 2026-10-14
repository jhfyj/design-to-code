---
name: emil-kowalski-skills
description: External skill pack by Emil Kowalski (ex-Vercel/Linear, MIT, ~46k★) for UI and animation craft. 15 skills covering building and reviewing animations, animation performance, motion vocabulary, Apple-style fluid design, stress-testing UI with bad data, picking UI libraries, making web apps feel native on mobile, prototyping variants, Sonner toasts, Expo/React Native motion and Swift. Use when building, polishing or reviewing interface motion and UI details.
category: motion
tags: [animation, ui, taste, polish, review, external]
source: https://github.com/emilkowalski/skills
license: MIT
status: favorite
---

# Emil Kowalski — Skills for designers and engineers

External pack. The files stay upstream. Checked 2026-10-14 (last upstream push 2026-10-11).

```bash
npx skills@latest add emilkowalski/skills
```

Local clone: `C:\dev\emil-skills` (run `git pull` before copying). To pull just one skill, copy `skills/<name>/` from upstream into the project's `.claude/skills/`.

## Which skill when

| Skill | Use when |
|---|---|
| `emil-design-eng` | You want his overall philosophy on UI polish, component design and invisible details. A good default. |
| `animate` | Building an animation from scratch: should it animate, why, which tool, which properties, which curve. |
| `animate-expo` | Doing the same in React Native / Expo (threads, springs). |
| `animation-performance` | **New.** An animation drops frames. Keep it to composite-only properties and off the main thread. |
| `animation-vocabulary` | You can describe a motion but not name it ("the bouncy popover thing" → *pop in*). |
| `apple-design` | Building gesture-driven UI: springs, drag, swipe, sheets, Apple-style fluid motion on the web. |
| `find-animation-opportunities` | Read-only scan of a codebase or UI for places that *should* animate, with exact values. |
| `improve-animations` | Prioritized audit of existing motion code, plus implementation plans other agents can execute. |
| `review-animations` | Strict review of motion code against his craft bar. Flags by default. |
| `break-ui` | Stress-testing a UI with worst-case data (long names, emoji, zero items, huge counts, RTL text). |
| `mobile-native` | Making a web app feel installed on a phone (sticky hover, tap highlight, safe areas, meta tags). |
| `pick-ui-library` | Choosing a library for a specific job (OTP input, charts, command menu, drag and drop, toasts…). |
| `prototype` | Building several genuinely different versions of a UI piece behind a live picker. |
| `ask-sonner` | Anything about the Sonner toast library. |
| `write-swift` | Writing modern Swift 6 (concurrency, value types, protocols). |

## Pairs with

- [canvas-first-design](../canvas-first-design/SKILL.md): `prototype` fits step 3, and `break-ui` fits step 6 (every state).
- [web-design-guidelines](../web-design-guidelines/): a general UI audit, alongside `review-animations` for motion.
- `mobile-native` and `apple-design` suit touch-first projects like mothersDay.
- He also wrote [Agents with Taste](https://emilkowal.ski/ui/agents-with-taste) and runs [animations.dev](https://animations.dev).
