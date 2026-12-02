---
categories: ["[[Notes]]"]
topics: ["[[Obsidian]]"]
related: ["[[Use cases]]"]
created: 2026-12-02
tags: [meta]
---

This repo is a library for agents and an Obsidian vault for me. The vault side borrows from Steph Ango's (kepano) [vault template](https://github.com/kepano/kepano-obsidian) and his post [How I use Obsidian](https://stephango.com/vault), adapted so nothing breaks for agents, the extension or the catalog script.

## What I took from kepano

- **Organize by property, not by folder.** Every entry has `categories` (e.g. `[[Libraries]]`). The folders stay because agents, `build-index.mjs` and the extension depend on them, but day to day I browse through the notes in `Categories/`, the quick switcher and backlinks.
- **Category notes plus Bases.** Each note in `Categories/` embeds a Base (in `_templates/bases/`) with views for All, Recently added, Favorites and Inbox.
- **Templates for everything.** Insert template picks from `_templates/`. Every template fills `categories` and `created`.
- **Link a lot.** Wikilinks go in properties (`categories`, `topics`, `related`), so they work in Obsidian. Links in note bodies stay plain Markdown so they still click through on GitHub and agents can follow them. Unresolved links are fine: they're placeholders for notes I haven't written yet.
- **Dates as `YYYY-MM-DD`.** `created` on every entry; daily notes are named by date.

## Where things go

| I want to… | Put it in |
|---|---|
| save a tool, gallery, portfolio, font, library | its section folder, via the extension or a template |
| write down my own thinking | `notes/` with the `note` template |
| log what I did today | `Daily/`, opened with the Daily notes button |
| tell agents what to pull for a kind of request | `use-cases/` |

## Heads-up

This repo is public. Notes and daily notes are public too, so keep anything private in a different vault.
