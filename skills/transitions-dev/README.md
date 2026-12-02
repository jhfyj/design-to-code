---
name: transitions-dev
description: "Transitions.dev (Jakub Antalik): a library of 43+ production-ready UI transitions (modal open/close, menu dropdown, card resize, number pop-in, panel reveal, notification badge, text swap…), an agent skill that teaches Claude the transitions and a motion token scale, a Polish skill, a component Builder, and 'npx transitions-agent', which scores a codebase's motion 0–100 and maps each problem to a fix. Use when adding or fixing UI motion in a web app, or auditing janky transitions."
category: motion
tags: [motion, transitions, animation, audit, react, css, external, skill]
source: https://transitions.dev/
status: favorite
categories: ["[[Skills]]"]
created: 2026-10-14
---

# Transitions.dev

**Site:** https://transitions.dev · **Library:** https://transitions.dev/library.html · **Repo:** https://github.com/Jakubantalik/transitions.dev

## Install

```bash
npx skills add Jakubantalik/transitions.dev                          # main skill: 27+ free transitions
npx skills add Jakubantalik/transitions.dev -s transitions-polish    # aligns existing motion to their token scale
npx transitions-dev add --free                                       # copy free recipes into ./transitions/
# Pro plan: npx transitions-dev skill  |  npx transitions-dev add --pro
```

Works with Claude Code, Cursor, Copilot, Codex and Gemini CLI.

## Motion audit (free, local, no AI, no account)

```bash
npx transitions-agent
# → Motion score 64/100 · Modal.tsx:24 modal pops in with no transition → recipe: modal open/close …
```

It scores the codebase 0–100 and maps every finding to the recipe that fixes it. **Run it before shipping any UI project.**

## What's in the library

Essential, AI Agents, Effects and Texts categories. Examples: card resize · number pop-in (digit flip with blur and stagger) · notification badge · text states swap · menu dropdown · modal open/close · panel reveal · page side-by-side. Each has a Studio page for tuning. The Builder makes components from a description with Claude (paid credits).

## Commands

`transitions reveal` lists every transition in the skill. More commands are on the [skill page](https://transitions.dev/skill.html) (apply, refine and so on). You can also say them in plain words.

## Pairs with

- [Emil Kowalski pack](../emil-kowalski/README.md): `review-animations` and `animation-performance` for judgment, Transitions.dev for ready recipes.
- [libraries-dev](../libraries-dev/README.md) (same author) for AI-specific effects.
- [canvas-first-design](../canvas-first-design/SKILL.md) step 6 (refine every state).
