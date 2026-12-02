---
name: animos-showreel
description: Plan and cut a showreel from Animos (animos.app) motion-template exports. Use when the user hands over Animos videos or asks to make a reel, showreel, portfolio reel or sizzle from Animos clips, asks which Animos template to use for a piece of work, or wants a shot list or export plan for Animos. Includes a catalog of all 66 Animos templates (motion, defaults, controls, energy, reel role), reel-structure rules, and ffmpeg scripts that inspect the clips and assemble the reel.
metadata:
  category: motion
  tags: [video, showreel, animos, ffmpeg, portfolio]
---

# Animos showreel

Animos (https://animos.app/editor) is a browser tool. You pick a motion template, drop images or videos into its slots, and export a seamless loop as MP4/WebM. This skill turns a set of those exports into one paced showreel.

Reference files (read as needed):
- `references/animos-catalog.md`: every template with its slots, default loop, motion, controls, energy (1–5), density and reel role. Read it before recommending templates or identifying clips.
- `references/reel-craft.md`: energy curve, window lengths, sequencing rules, transition choices and the cohesion checklist.
- `scripts/inspect_clips.py`: probes the clips and writes a contact sheet for each one.
- `scripts/build_reel.py`: renders the reel from a JSON edit spec with ffmpeg.

- `scripts/cleanup_inputs.py`: clears the source clips out of the skill folder after rendering.

Requires `ffmpeg`/`ffprobe` on PATH and Python 3.

## Where files go
- **Input:** the user drops their Animos exports (and any music) directly into this skill folder (`~/.claude/skills/animos-showreel/`), next to SKILL.md. Treat every video or audio file at that top level as an input clip.
- **Working files:** put `_inspect/` and `reel_spec.json` in the skill folder too. The spec references clips by bare filename.
- **Output:** never write the reel into the skill folder. The default is `Showreels/<name>_<YYYY-MM-DD>.mp4` inside the user's Videos folder (`~/Videos`, or `~/Movies` on a Mac) (create the folder if needed), unless the user names another place. Set `"output"` in the spec to that absolute path.
- **Cleanup:** the user wants the inputs cleared afterwards to save storage. See step 5.

## Workflow

### 0. If the user hasn't exported yet
Help them plan the exports. Ask for (or infer) the destination: portfolio 16:9, feed 1:1 or 4:5, Reels/TikTok 9:16. Ask for a target length (default 30–45 s) and what work they're showing (UI/app, posters, photography, brand). Then propose 6–10 templates from the catalog along the energy curve. For each one, give the slot count and the settings to change. Give them the cohesion checklist from `reel-craft.md` too (same ratio, background, radius and resolution).

### 0b. If the inputs are raw project demos, not Animos exports
Ask whether to cut them directly or run them through Animos first. For Animos, prepare slot-ready assets in `_prep/<n>_<project>/`, plus an `_prep/ANIMOS_PLAN.md` that gives the template, slots, settings and reel role per project:
- Trim each long demo into silent 4–8 s segments of its best moments. Use one segment per slot, and pull PNG stills to fill any extra slots.
- Mockup videos often have a moving camera. Before cropping into UI content, tile frames every 0.25 s and use only the windows where the layout sits still.
- Sheets of graphics laid out in a grid (e.g. a card set) can be sliced into individual images for many-slot templates.
- A zoompan "push" from a full mockup into one element is a strong lead-in to the Animos clip for that project. Cut it in with build_reel, not Animos.

### 1. Inspect the clips
```bash
python "<skill-dir>/scripts/inspect_clips.py" "<clips-folder>" --out "<clips-folder>/_inspect"
```
Open each `*_sheet.jpg` with Read to see the motion. Match each clip to its catalog template by its motion signature. Filenames often name the template too. Flag any clip whose ratio, resolution or fps differs from the others, and any background that clashes.

### 2. Plan the edit
Using `reel-craft.md`:
- Assign each clip a role (Hook / Build / Breath / Peak / Close) from its catalog energy and density.
- Order the clips to follow the energy curve, alternate density, carry motion direction across cuts and avoid back-to-back repeats from one template family.
- Choose an `in` point and duration for each clip: the most legible window, and for multiscene templates a window that contains one scene change.
- Choose transitions. Default to `cut`. Use crossfades only around calm beats.

Show the user the plan as a short table (order, clip, template, role, in, duration, transition, and why) before rendering. Tweak it if they ask.

### 3. Render
Write `reel_spec.json` next to the clips (format in the docstring of `build_reel.py`). Set width, height and fps to the clips' majority format. If the user supplies music, add `audio` and set `bpm` when known, so cuts land on beats. Run `--dry-run` first to check the timings, then render:
```bash
python "<skill-dir>/scripts/build_reel.py" "<clips-folder>/reel_spec.json"
```

### 4. Review
Run `inspect_clips.py` on the output reel with `--frames 12`. Read the sheet and check the order, the absence of black or empty frames, and the cuts. Report the reel's length and path. Offer quick variants: a 15 s social cut (Hook, Build, Peak, Close; no breath), a 9:16 version (`fit: "cover"` only when the subject stays centred; re-exporting from Animos at 9:16 is better), or a version without music.

### 5. Clear the inputs
Once the user is happy with the reel, or has said to go ahead, clear the source clips:
```bash
python "<skill-dir>/scripts/cleanup_inputs.py" --reel "<rendered reel path>" --dry-run
python "<skill-dir>/scripts/cleanup_inputs.py" --reel "<rendered reel path>"
```
The script refuses to run unless the reel exists outside the skill folder. It sends only top-level media files, `_inspect/`, `_prep/` and `reel_spec.json` to the Recycle Bin, and leaves SKILL.md, references/ and scripts/ alone. Tell the user how much space was freed and that it is reclaimed once they empty the Recycle Bin. If they want more cuts of the same clips (a 15 s or 9:16 version), make those before cleaning up.

## Notes
- Animos exports loop perfectly. `build_reel.py` loops each input, so a window may run past the end of the file and wrap around.
- Free Animos exports are 720p. If clips are 720p, render the reel at 1280×720. Upscaling to 1080p adds no detail.
- Keep the reel silent unless the user provides music. Never pick or download a track for them.
- Let a logo or end card come from an Animos export (text/logo layers) on the closing clip, rather than being drawn in ffmpeg.

## When Animos can't export (no account)
`scripts/renderer/` recreates templates in code: Center Stage, Totem Wall, Focus Shift, Zoom Parallax, Fan Shuffle and Deck Peel, as scenes in `reel.html`. `render.js` drives headless Chrome frame by frame and pipes the frames to ffmpeg at 1080p:
```bash
NODE_PATH=C:/tmp/pw-driver/node_modules node scripts/renderer/render.js <scene> <out.mp4> <mediaDir> 30
```
It needs `puppeteer-core` (installed in C:\tmp\pw-driver) and the Chrome install. Encode media with `-g 1` (a keyframe on every frame) so per-frame seeks are fast. The scene code names its media files (pg_*.mp4, city1–8.mp4, club_*, phone.mp4, card_01–18.png, ticket1–4.mp4), so adapt the names when you reuse it. Then assemble the scenes with build_reel.py.
