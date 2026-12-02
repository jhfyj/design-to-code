# Templates

Copy the one you need, rename it, fill in the frontmatter, then run `node scripts/build-index.mjs`.

| Adding a… | Copy | To |
|---|---|---|
| skill | `skill.SKILL.md` | `skills/<name>/SKILL.md` |
| font | `font.README.md` | `fonts/<category>/<name>/README.md` (font files stay local, never committed) |
| library | `library.md` | `libraries/<category>/<name>.md` |
| resource | `resource.md` | `resources/<category>/<name>.md` |
| snippet | `snippet.README.md` | `snippets/<category>/<name>/README.md` (+ code) |
| note | `note.md` | `notes/<Title>.md` |
| daily note | `daily.md` | `Daily/YYYY-MM-DD.md` (Obsidian's Daily notes button does this for you) |

`{{date}}` is filled in by Obsidian's Insert template. When copying a template by hand or as an agent, replace it with today's date (`YYYY-MM-DD`).

`bases/` holds the Obsidian Bases that the notes in `Categories/` embed. They aren't templates to copy.
