---
tags: [use-case, index]
---

# Use cases: what to pull for what

**Agents: start here.** Match my request to a use case below, open that note, pull its "Pull first" entries, and follow its rules plus the [taste rules](taste-rules.md). Say which entries you used.

This is built from how I've actually been working with AI (portfolio pages, decks, app prototypes, motion tests, class projects) and keeps learning. See "Keeping it trained" below.

| Use case | Sounds like |
|---|---|
| [Portfolio site and case study pages](portfolio-case-study.md) | "make this case study page feel less static", "add an Impact section" |
| [Presentation decks and web slideshows](presentation-deck.md) | "draft a presentation for this final", "make this slide more visual" |
| [Mobile app prototypes](mobile-app-prototype.md) | "add an onboarding flow", "make this a half-height panel" |
| [Matching or building a visual identity](match-a-brand.md) | "match the real app's branding", "make it look like Ramp" |
| [Animation and micro-interactions in UI](ui-motion.md) | "slide this in from the right like a native push", "make the ring expand from the middle" |
| [Motion pieces, reels and social assets](motion-video.md) | "make a motion test for the holiday box", "pick a better frame for the video still" |
| [Graphics, illustration and posters](graphics-illustration.md) | "redraw this from my sketch", "make the icons riso style" |
| [AI and agent interfaces](ai-agent-ui.md) | "make the chat box feel like Claude", "add a thinking state" |
| [Experimental web and creative coding](experimental-web.md) | "help with my Networked Media project", "a website that decays over time" |
| [Writing for design work](writing-copy.md) | "write the process doc in first person", "tighten this section" |
| [Reviewing and polishing before it ships](review-and-ship.md) | "check everything before I send this", "something feels off" |
| [Research and finding new tools](research-and-discovery.md) | "find apps that do this", "is there a skill for this" |

Nothing fits? Search `catalog.json` by tags and description, then add a new use case note here.

## Keeping it trained

When you work from this library for me (or for whoever owns this clone or fork):

1. **I correct a pick or a rule** ("no, use X", "too much text"): add a dated line under **Learned** in that use case note, and move the entry up or down.
2. **A new entry gets added to the repo**: link it from every use case it fits, in "Pull first" only if it's clearly the best starting point.
3. **A request doesn't fit any use case**: make a new note from an existing one and add a row to the table above.
4. **A rule applies everywhere**: put it in [taste rules](taste-rules.md), not in each note.

Working for someone who doesn't own this clone? Save their corrections in their project's `CLAUDE.md` / `AGENTS.md` instead, and never push to the upstream repo.

## Obsidian

This whole repo opens as an Obsidian vault (Open folder as vault, pick the repo folder). Links are plain relative Markdown links, so they work in Obsidian's graph and backlinks and on GitHub. Notes carry `#use-case` tags. Your `.obsidian/` settings stay local and aren't committed.

In Obsidian, open **Library.base** (bookmarked) to browse every entry as a table, with views for Favorites, Trying, Inbox and Portfolios. New entries: Insert template picks from `_templates/`.

From a terminal or agent: `node scripts/find.mjs --uc portfolio` or `node scripts/find.mjs scroll motion`.
