# Save to design-to-code (Chrome extension)

One click saves the current page into this repo as a catalog entry, with an optional screenshot. The repo is the database: each save is a markdown file with frontmatter, and the [Rebuild catalog](../.github/workflows/build-index.yml) action updates `catalog.json` and the README on every push.

## Install (once)

1. Chrome → `chrome://extensions` → turn on **Developer mode**.
2. **Load unpacked** → pick this `extension/` folder.
3. Pin it. The popup opens with **Alt+Shift+S**.
4. Open the extension's **Settings** and paste a GitHub token:
   [create a fine-grained token](https://github.com/settings/personal-access-tokens/new) → *Only select repositories* → `design-to-code` → **Contents: Read and write**. Click **Test connection**.

## Use

- **Popup:** it pre-fills the title, description (on Instagram, the post caption), author and preview image, and guesses the type from the site. Edit the "Use when…" line, add tags, then **Save**.
- **Right-click** any page, link, image or selected text → *Save to design-to-code*.
- New saves get `status: inbox`, so you can triage later (or tick **Favorite**).

## Where saves go

| Type | Path |
|---|---|
| Inspiration | `resources/inspiration/<slug>.md` (+ `_media/<slug>.jpg`) |
| Resource | `resources/<category>/<slug>.md` |
| Library | `libraries/<category>/<slug>.md` |
| Portfolio | `resources/portfolios/<slug>.md` |
| Skill (external) | `skills/<slug>/README.md` |
| Brand | `brands/<slug>/README.md` |
| Font | `fonts/<category>/<slug>/README.md` |

If a name is already taken, it adds `-2`, `-3` and so on. It never overwrites.

## Notes

- The token is stored only in this Chrome profile (`chrome.storage.local`), and the extension only talks to `api.github.com`.
- Screenshots capture the visible part of the tab.
- After saving, run `git pull` in your local clone.
