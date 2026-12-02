---
name: design-to-code
description: Jen's personal design library (C:\dev\design-to-code, github.com/jhfyj/design-to-code) of skills, brands, fonts, libraries, portfolios and references, routed by use case, plus her taste rules. Use before any design or front-end work for Jen, such as portfolio and case study pages, slide decks, app prototypes, UI animation, motion pieces, graphics, matching a brand, AI or agent UI, creative coding and design writing, or when she says "use my design-to-code repo", "pull the right skills", "find a reference" or "add this to my library".
---

# design-to-code

Jen keeps one library of what she reaches for when designing with AI. Pull from it before inventing.

## Every time

1. **Refresh it.** `git -C C:\dev\design-to-code pull --ff-only` (skip quietly if offline). If the folder doesn't exist, read from https://github.com/jhfyj/design-to-code instead.
2. **Find the use case.** `node C:\dev\design-to-code\scripts\find.mjs --uc` lists them. Then `node C:\dev\design-to-code\scripts\find.mjs --uc <name>` prints its Pull first entries, backups, rules and what was learned. No fit? Search instead: `node C:\dev\design-to-code\scripts\find.mjs <words>` (add `--type skill|brand|font|library|resource` or `--status favorite`).
3. **Read the taste rules**: `C:\dev\design-to-code\use-cases\taste-rules.md`. They apply to everything.
4. **Open only the entries you picked** and follow `C:\dev\design-to-code\AGENTS.md` for how to pull each type into the project (brands copy DESIGN.md, skills copy the folder, libraries install, resources are read only).
5. **Say what you used** in one short line ("Pulled from design-to-code: emmi-wu, transitions-dev").

## When Jen corrects a pick or states a preference

Add a dated line under **Learned** in that use case note (or to `taste-rules.md` if it applies everywhere), then commit it in the repo. That's how the library keeps learning.

## When Jen asks to add something

Follow "Adding to this repo" in `C:\dev\design-to-code\AGENTS.md`: template, right folder, "Use when" description, link it from the use cases it fits, run `node scripts/build-index.mjs`, commit. The repo is public: no font files, paid assets or personal details.
