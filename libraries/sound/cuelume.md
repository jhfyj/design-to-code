---
name: cuelume
description: "Cuelume (danielwh2): a tiny, dependency-free library of 14 interaction sounds (tap, type, select, toggle, open, close, success, error, navigate, …) synthesized live with Web Audio, so there are no audio files. Has an agents.md, and Vercel uses it in fx. Use when adding subtle UI sound feedback to a web app."
tags: [sound, audio, interaction, web-audio, micro-interactions, open-source]
source: https://github.com/danielwh2/cuelume
status: favorite
categories: ["[[Libraries]]"]
created: 2026-10-14
---

# Cuelume

"Interfaces that sound as good as they feel." **Site:** https://cuelume-site.pages.dev · **npm:** `cuelume` · **Repo:** https://github.com/danielwh2/cuelume

```bash
npm install cuelume
```

Check the docs for the API. There is one cue per job: **tap, type, select, toggle, open, close, success, error, navigate**, and more, 14 in total. The site ships an **agents.md** for coding agents.

## Notes

- Sounds are synthesized live, so the bundle stays tiny and nothing is downloaded.
- Keep sound **opt-in** or very quiet, and respect a mute setting.
- Used by Vercel in [vercel-labs/fx](https://github.com/vercel-labs/fx). Pairs with [transitions-dev](../../skills/transitions-dev/README.md) so motion and sound fire together.
