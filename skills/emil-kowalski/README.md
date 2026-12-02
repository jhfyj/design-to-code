---
name: emil-kowalski-skills
description: External skill pack by Emil Kowalski (ex-Vercel/Linear, MIT, ~62k★) for UI and animation craft, documented at aiforui.dev/skills. 19 skills covering motion vocabulary, building, choreographing and reviewing animations, gestures, Apple-style fluid motion, animation performance, stress-testing UI with bad data, picking UI libraries, making web apps feel native on mobile, prototyping variants, removing unneeded motion, Sonner toasts, Expo motion and Swift. Use when building, polishing or reviewing interface motion and UI details.
category: motion
tags: [animation, ui, taste, polish, review, gestures, external]
source: https://github.com/emilkowalski/skills
docs: https://aiforui.dev/skills
license: MIT
status: favorite
categories: ["[[Skills]]"]
created: 2026-10-14
---

# Emil Kowalski: Skills for building better interfaces

External pack. The files stay upstream. Checked 2026-12-01 (19 skills, site updated 2026-11-15).

- Docs and skill picker: https://aiforui.dev/skills (each skill has example prompts, plus ready-made workflows)
- Repo: https://github.com/emilkowalski/skills

```bash
npx skills@latest add emilkowalski/skills
```

Local clone: `C:\dev\emil-skills` (run `git pull` before copying). To pull just one skill, copy `skills/<name>/` from upstream into the project's `.claude/skills/`.

## Which skill when

| Skill | Use when |
|---|---|
| `ask-emil` | **New.** Not sure which skill fits. It points you to the right one. |
| `animation-vocabulary` | You can describe a motion but not name it ("the bouncy popover thing" → *pop in*). |
| `pick-ui-library` | Choosing a library for a specific job (OTP input, charts, command menu, drag and drop, toasts…). |
| `prototype` | Building several genuinely different versions of a UI piece behind a live picker. |
| `emil-design-eng` | His overall philosophy on UI polish, component design and invisible details. A good default. |
| `animate` | Building an animation from scratch: should it animate, why, which tool, which properties, which curve. |
| `choreograph` | **New.** Several elements moving together (a list reflowing after a delete, staggered entrances). |
| `apple-design` | Springs and fluid, physical motion the way Apple builds it (sheets, PiP snapping to corners). |
| `gestures` | **New.** Drag, swipe to dismiss, draggable sheets and drawers that feel right when you let go. |
| `mobile-native` | Making a web app feel installed on a phone (tap highlight, safe areas, input zoom, meta tags). |
| `animation-performance` | An animation drops frames. Keep it to composite-only properties and off the main thread. |
| `break-ui` | Stress-testing a UI with worst-case data (long names, emoji, zero items, huge counts, RTL text). |
| `review-animations` | Strict review of motion code. Ends in an approve or block decision. |
| `find-animation-opportunities` | Read-only scan of an app for places that *should* (and shouldn't) animate. |
| `improve-animations` | Prioritized audit of existing motion, plus plans other agents can execute. |
| `remove-animations` | **New.** The app animates too much or feels slow. Strips motion that isn't earning its place. |
| `animate-expo` | Motion in React Native / Expo (built with the Expo team). |
| `ask-sonner` | Anything about the Sonner toast library. |
| `learn-taste` | **New.** Turns your corrections into rules the next agent follows. |
| `write-swift` | Writing modern Swift 6 (concurrency, value types, protocols). In the repo, not listed on the site. |

## Workflows (from aiforui.dev)

- **Build something new:** prototype → animate → break-ui → review-animations → learn-taste
- **Fix an existing app:** remove-animations → improve-animations → find-animation-opportunities → animate → animation-performance
- **Build for mobile:** pick-ui-library → gestures → mobile-native → animation-performance

## Pairs with

- [canvas-first-design](../canvas-first-design/SKILL.md): `prototype` fits step 3, and `break-ui` fits step 6 (every state).
- [web-design-guidelines](../web-design-guidelines/): a general UI audit, alongside `review-animations` for motion.
- [designbookmark-motion](../../libraries/motion/designbookmark-motion.md): ready-made animated components to start from before running `review-animations`.
- `mobile-native`, `gestures` and `apple-design` suit touch-first projects like mothersDay and the OV app.
- He also wrote [Agents with Taste](https://emilkowal.ski/ui/agents-with-taste) and runs [animations.dev](https://animations.dev). The skills come out of his AI for UI course.
