---
name: 60fps
description: "60fps.design: an endless library of 2,000+ motion shots from best-in-class mobile apps (Airbnb, Revolut, Duolingo, Apple, CRED...), filterable by gesture, pattern, effect and UI element. It also has app-site, motion and snippet sections, and a paid MCP that gives agents the real timing and SwiftUI code for a shot. Use when designing or prototyping mobile motion and micro-interactions: onboarding, splash, success states, bottom sheets, card morphs, streaks, loaders."
tags: [gallery, mobile, ios, motion, micro-interaction, onboarding, gestures, mcp]
source: https://60fps.design/
status: trying
categories: ["[[Resources]]"]
created: 2026-12-02
---

# 60fps

Tagline: "Endless collection of delightful details from best-in-class apps." Each shot is a short screen recording of one moment in a real app, numbered and named by app and interaction (e.g. "Revolut Card Ready Animation", "Airbnb Gift Feature Intro Card Split Interaction").

## What's in it (Dec 2026)

- **Shots:** 2,150 clips from 499 apps
- **App Sites** (96), **Motion** (98), **Snippets** (32), **Storyboards** (67)
- Filters that are useful for briefing an agent:
  - **Gestures:** drag, flick, long press, pinch, pull, scrub, swipe...
  - **Patterns:** onboarding, splash, success state, empty state, streak, reward, recap, pricing, shared element...
  - **Effects:** spring physics, stagger, morph, confetti, shimmer, parallax, blur...
  - **Elements:** bottom sheet, card, checkmark, counter, liquid glass, segmented control, toast...

## Best for

- Finding 2 or 3 real references before animating a mobile screen, so motion is borrowed from shipped apps, not guessed.
- Fintech motion (Revolut, CRED, Circle, Plasma cards and wallets), relevant to card and money prototypes.
- Success and celebration moments: checkmarks, gifts, rewards, streaks.

## For agents

- **The site is free to browse.** Find the shot, name it in the brief, and describe the trigger, the motion and where it settles.
- **60fps MCP (paid, $29/mo, not included in the PRO plan):** tools like `search_shots`, `get_motion_breakdown` (trigger, start, move, settle, and why) and `get_motion_code` (compile-checked SwiftUI). There are also free MIT skills (find where to animate, motion system, feedback states, motion spec, motion reference) in [60fps-Design/plugin](https://github.com/60fps-Design/plugin), but they need the paid MCP to work.
- The code is **SwiftUI / iOS only**. For web or Expo prototypes, use the shot as a timing and feel reference and build it with [emil-kowalski-skills](../../skills/emil-kowalski/README.md) or [motion-dev-examples](../../libraries/motion/motion-dev-examples.md).

## Related

- [spotted-in-prod](spotted-in-prod.md): iOS interactions as video
- [design-spells](design-spells.md): one-off delightful details
- [mobbin](mobbin.md): full static flows (Mobbin sponsors 60fps)
