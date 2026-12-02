---
name: design-to-code
description: A public design library (github.com/jhfyj/design-to-code) of agent skills, brand kits, fonts, libraries, portfolios and references, routed by use case, plus a set of taste rules. Use before design or front-end work, such as portfolio and case study pages, slide decks, app prototypes, UI animation, motion pieces, graphics, matching a brand, AI or agent UI, creative coding and design writing, or when the user says "use the design-to-code library", "pull the right skills", "find a reference" or "add this to my library".
---

# design-to-code

A curated library of what to reach for when designing with AI. Pull from it before inventing.

## Find the library

Use the first one that exists:

1. `~/design-to-code` (the default clone location; on Windows `$HOME\design-to-code`).
2. Any other clone the user points you to.
3. None? Clone it: `git clone https://github.com/jhfyj/design-to-code ~/design-to-code`. If you can't run git, read files straight from GitHub: `https://raw.githubusercontent.com/jhfyj/design-to-code/main/<path>`, starting with `catalog.json` and `use-cases/README.md`.

Below, `<lib>` means that folder.

## Every time

1. **Refresh it.** `git -C <lib> pull --ff-only` (skip quietly if offline).
2. **Find the use case.** `node <lib>/scripts/find.mjs --uc` lists them. Then `node <lib>/scripts/find.mjs --uc <name>` prints its Pull first entries, backups, rules and what was learned. No fit? Search instead: `node <lib>/scripts/find.mjs <words>` (add `--type skill|brand|font|library|resource` or `--status favorite`). No Node? Read `<lib>/catalog.json` and the note in `<lib>/use-cases/`.
3. **Check the taste rules**: `<lib>/use-cases/taste-rules.md`. They are the library owner's defaults. Use them when the user and project have no preference of their own. The user's instructions and the project's own rules always win.
4. **Open only the entries you picked** and follow `<lib>/AGENTS.md` for how to pull each type into the project (brands copy DESIGN.md, skills copy the folder, libraries install, fonts load from their link, resources are read only).
5. **Say what you used** in one short line ("Pulled from design-to-code: emmi-wu, transitions-dev").

## When the user corrects a pick or states a preference

- **The clone is the user's own** (their fork, or they own the repo and you can push to `origin`): add a dated line under **Learned** in that use case note (or to `taste-rules.md` if it applies everywhere), then commit it.
- **Otherwise:** write the lesson into the current project's `CLAUDE.md` / `AGENTS.md`. Never push to or open pull requests on the upstream repo unless the user asks.

## When the user asks to add something

Follow "Adding to this repo" in `<lib>/AGENTS.md`: template, right folder, "Use when" description, link it from the use cases it fits, run `node scripts/build-index.mjs`, commit. Only in a clone the user owns. Public repos get no font files, paid assets or personal details.
