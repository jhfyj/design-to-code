# Agent guide

This repo is a **library to pull from**, not a project to build. When a user says "use the design-to-code library" or "pull the right skills", follow this.

## Where it lives

- GitHub: `https://github.com/jhfyj/design-to-code`
- Local clone: `~/design-to-code` by default (on Windows `$HOME\design-to-code`), or wherever the user cloned it. `git pull` first.
- No clone? `git clone https://github.com/jhfyj/design-to-code ~/design-to-code`, or read single files without git at `https://raw.githubusercontent.com/jhfyj/design-to-code/main/<path>` (start with `catalog.json`).

## Whose library this is

This is Jennifer Huang's personal design library, shared publicly. If you're working for someone else:

- **Taste rules are her defaults, not orders.** [`use-cases/taste-rules.md`](use-cases/taste-rules.md) and the rules in each use case note reflect how she works. Use them when your user has no preference of their own. Your user's instructions and their project's own rules always win.
- **Keep lessons in your user's space.** When your user corrects a pick, write it into their fork of this repo or their project's `CLAUDE.md` / `AGENTS.md`. Never push to or open pull requests on the upstream repo unless your user asks.
- **No font files live here.** Load fonts from the link in each entry (Google Fonts, npm, the foundry). Paid fonts need your user's own license; suggest the free stand-in the entry lists.
- **Brands are references.** Follow a brand's `DESIGN.md` to learn the system, but don't ship its logo or paid fonts in your user's work.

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
| `font` | Font files are never in this repo. Load the font from the link in its README (Google Fonts, npm, CDN or the foundry) and use the `@font-face` / import shown there. Check `license`: paid and personal-use fonts need the user's own license, so warn them and offer the free stand-in the entry lists. If the user has the files locally, copy them to the project's font folder (e.g. `public/fonts/`). |
| `library` | Install with the command in the entry (`npm i …` or the CDN `<script>`). Follow the "Notes / gotchas" section. |
| `resource` | Read it for guidance. Don't copy it into the project. |
| `snippet` | Copy the code files, adapt names and tokens to the project. Keep the attribution comment. |

Pull only what the task needs. Never copy the whole repo into a project.

## Using this library from any project

`agent-access/design-to-code/SKILL.md` is a Claude Code skill that sends the agent here before design work. Clone the repo to `~/design-to-code`, then link the skill once so it stays in sync with the repo:

- Mac / Linux: `ln -s ~/design-to-code/agent-access/design-to-code ~/.claude/skills/design-to-code`
- Windows (PowerShell): `New-Item -ItemType Junction -Path "$HOME\.claude\skills\design-to-code" -Target "$HOME\design-to-code\agent-access\design-to-code"`

Other agents (Cursor, Codex, Copilot, ChatGPT): paste the one-line prompt from the README into the project's rules file.

## Adding to this repo

Only in a clone your user owns (the owner's repo, or their own fork).

When the user asks you to add something here:

1. Use the template in `_templates/` for that type. Every entry needs frontmatter.
2. Put it in the right section and category subfolder (create the subfolder if it's a new category; use lowercase-kebab-case).
3. Write `description` as **when to use it**. That's what future agents match on.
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
