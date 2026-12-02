---
name: copywriting
description: External skill by Corey Haines (part of marketingskills, MIT, ~64k★) for writing and rewriting marketing page copy (homepage, landing, pricing, feature and about pages, headlines, proof points). Diagnoses first, keeps the author's own voice, rejects AI tells and only makes claims it can source. Use when writing or tightening copy for a landing page, portfolio, case study intro or product page.
category: writing
tags: [copywriting, marketing, landing-page, headlines, voice, external]
source: https://claudemarketplaces.com/skills/coreyhaines31/marketingskills/copywriting
repo: https://github.com/coreyhaines31/marketingskills
license: MIT
status: trying
categories: ["[[Skills]]"]
created: 2026-12-02
---

# copywriting (Corey Haines)

External skill. The files stay upstream. Checked 2026-12-01.

```bash
npx -y skills add coreyhaines31/marketingskills --skill copywriting -y
```

Installs into `.claude/skills` for Claude Code (and `.agents/skills` for other agents). Source: [SKILL.md on GitHub](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/copywriting/SKILL.md).

## How it works

- **Diagnose first.** It sorts the request into a blank brief, a real voice to keep, or a point edit before drafting anything.
- **Three-question gate** on every line: can you picture it, can it be proven wrong, could a competitor swap in their name. Plus a "leave it alone" test so good lines don't get rewritten for the sake of it.
- Reads `.agents/product-marketing.md` (or `.claude/product-marketing.md`) first if the project has one, then only asks for what's missing: page purpose, the one action, audience, objections, their words for the problem.

## Notes

- Same repo has 69 marketing skills. The closest siblings are `copy-editing` (tightening existing copy) and `page-cro` (conversion audit of a page).
- Good fit for case study intros and pitch copy, but check its output against my own voice. Keep it plain, no hype.
