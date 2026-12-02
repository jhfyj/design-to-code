# Agent guide

This repo is a **library to pull from**, not a project to build. When a user says "reference my design-to-code repo and pull the right skills", follow this.

## Where it lives

- GitHub: `https://github.com/jhfyj/design-to-code`
- Local clone (Windows): `C:\dev\design-to-code` — prefer this if it exists; `git pull` first.
- Otherwise: `gh repo clone jhfyj/design-to-code` into a temp folder, or read single files with `gh api repos/jhfyj/design-to-code/contents/<path>`.

## How to find things

0. **Start at [`use-cases/README.md`](use-cases/README.md).** Match the request to a use case, pull that note's "Pull first" entries and follow its rules plus [`use-cases/taste-rules.md`](use-cases/taste-rules.md). Only fall back to the steps below when no use case fits.
1. **Quick lookup:** `node scripts/find.mjs --uc <use case>` prints a use case's Pull first entries, backups and rules; `node scripts/find.mjs <words>` searches the catalog (`--type`, `--status`, `--json`).
2. **Read `catalog.json` first.** It lists every entry with `name`, `type`, `category`, `tags`, `description` and `path`. Don't crawl the folders.
3. Match entries to the task by `description` (written as "use when…") and `tags`.
4. Open only the entry files you picked (`entry` field) for the details.
5. Tell the user what you picked and why, in a short list, before copying anything large.

## How to pull each type into a project

| Type | Do this |
|---|---|
| `brand` | Copy its `DESIGN.md` into the project root and follow it for tokens, type and components. Read the brand's `README.md` for live-check corrections and font substitutes. Never ship the brand's logo or paid fonts in the user's work. |
| `skill` | Copy the whole folder to the project's `.claude/skills/<name>/`. Keep `references/` and `scripts/` with it. If the entry has a `source` URL instead of files (an external skill pack), install from that source as its README says. |
| `font` | Copy the font files (kept locally, never committed) to the project's font folder (e.g. `public/fonts/`) and use the `@font-face` block in the font's README. Check `license` — some are personal-use only; warn the user if the project is commercial. |
| `library` | Install with the command in the entry (`npm i …` or the CDN `<script>`). Follow the "Notes / gotchas" section. |
| `resource` | Read it for guidance. Don't copy it into the project. |
| `snippet` | Copy the code files, adapt names and tokens to the project. Keep the attribution comment. |

Pull only what the task needs. Never copy the whole repo into a project.

### Notes, Daily, Categories

- `notes/` is my own writing (takeaways, critiques, things I learned). These notes aren't in `catalog.json`. Read one when its title or `topics` fit the task, for example my thinking on a tool I'm about to use. Never copy notes into a project.
- `Daily/` (daily log) and `Categories/` (Obsidian overview pages) are for me in Obsidian. Skip them.
- When I ask you to "add a note", use `_templates/note.md`, save it as `notes/<Title>.md`, and link the entries it mentions in `related`.

## Using this library from any project

`agent-access/design-to-code/SKILL.md` is a Claude Code skill that sends any agent here before design work. Install it once per machine so it stays in sync with the repo:

- Windows (PowerShell): `New-Item -ItemType Junction -Path "$HOME\.claude\skills\design-to-code" -Target "<repo>\agent-access\design-to-code"`
- Mac: `ln -s <repo>/agent-access/design-to-code ~/.claude/skills/design-to-code`

## Adding to this repo

When the user asks you to add something here:

1. Use the template in `_templates/` for that type. Every entry needs frontmatter.
2. Put it in the right section and category subfolder (create the subfolder if it's a new category; use lowercase-kebab-case).
3. Write `description` as **when to use it** — that's what future agents match on.
4. Link the new entry from every note in [`use-cases/`](use-cases/) it fits.
5. Run `node scripts/build-index.mjs` and commit both the entry and the regenerated `catalog.json` / `README.md`.
6. This repo is public. Never commit font files or paid assets. Font files are blocked by .gitignore and stay on the local machine only.

### Keeping the use cases trained

When the user corrects a pick or states a preference while you work from this library, update the matching use case note (a dated line under **Learned**, or move the entry). Rules that apply everywhere go in `use-cases/taste-rules.md`. Details are in [`use-cases/README.md`](use-cases/README.md).

### Frontmatter fields

| Field | Required | Notes |
|---|---|---|
| `name` | yes | kebab-case, unique |
| `description` | yes | one sentence, starts with what it is, then "Use when…" |
| `category` | no | defaults to the subfolder name (`libraries/animation/gsap.md` → `animation`) |
| `tags` | no | `[motion, scroll, webgl]` |
| `source` | no | upstream URL |
| `license` | fonts: yes | e.g. `OFL`, `MIT`, `personal-use` |
| `status` | no | `favorite`, `trying`, `archived`, `inbox` (saved by the extension, not triaged yet) |
| `categories` | yes (not in `SKILL.md`) | Obsidian wikilink to the section's category note: `["[[Libraries]]"]`. One of Skills, Brands, Fonts, Libraries, Resources, Snippets. |
| `created` | yes (not in `SKILL.md`) | date the entry was added, `YYYY-MM-DD`. Replace a template's `{{date}}` with today. |

Leave `categories` and `created` out of `SKILL.md` files, since the Claude skill format only allows certain top-level keys. The Bases find skills by folder instead.

### Inbox triage

The browser extension saves entries with `status: inbox` and a quick description. When the user asks to "triage the inbox": find those entries in `catalog.json`, visit each source, rewrite `description` as "… Use when …", fix the tags and category (move the file if needed), then set `status` to `trying` or `favorite`, or delete the entry if they say so.

Skills follow the Claude `SKILL.md` format, so extra fields go under `metadata:` (the index reads both):

```yaml
---
name: my-skill
description: … Use when …
metadata:
  category: motion
  tags: [video, ffmpeg]
---
```
