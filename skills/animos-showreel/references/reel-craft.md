# Showreel craft for Animos clips

## Structure (energy curve)

A reel is an energy curve, not a playlist. Default shape for 30–60 s:

| Section | Share of runtime | Energy | Typical templates |
|---|---|---|---|
| Hook | first 2–4 s | 4–5 | Card Tunnel, Grid Zoom Strip, Showcase Stream, Position Dance |
| Build | ~35% | 3 | Orbits, Cover Flow/Ring, Iso, Spread Rows, Grid templates |
| Breath | 1 beat, ~8% | 1–2 | Zoom Parallax, Film Strip, Diagonal Wipe |
| Peak | ~30% | 4–5 | Focus Orbit, Spiral Stream, Fan Shuffle, Triple Scene, Card Toss |
| Close | last 3–5 s | 2–3, with a logo | Mosaic Marquee, Ticker Loop, Hero Reel, Zoom Parallax |

Short cuts (15 s, social): Hook → Build → Peak → Close. Skip the breath.

## Clip window rules

- Animos exports loop seamlessly, so any window is usable. Choose the most legible
  2.5–5 s rather than the first seconds of the file.
- Multiscene templates: include one scene change inside the window. That change is the payoff.
- Step-per-card / Stop-at-center modes: start the window just before a step and end on a hold,
  so the cut lands on rest.
- Energy 1–2 clips: 4–6 s. Energy 3: 3–4 s. Energy 4–5: 1.5–3 s.
- With music: snap clip lengths to beats (`bpm` in the spec does this). Cut on downbeats in the peak.

## Sequencing rules

1. **Alternate density.** Don't put two Wall or two Many templates back to back.
   Follow a Wall with a Hero or Few template.
2. **Carry motion direction across cuts.** If clip A moves right-to-left, clip B should start
   moving R→L, or cut hard. Reversing direction at a cut feels like a jolt.
3. **Match scale at cuts.** End a zoom-in (Grid Zoom Strip, Focus Orbit spotlight) on a hero
   card, then open the next clip on a hero card.
4. **No family repeats in a row.** Two orbits or two tickers back to back read as the same shot.
5. **Hero pieces get Hero templates.** Put the user's strongest single piece in Zoom Parallax,
   Hero Reel, Wheel Carousel or the Focus Orbit spotlight. Volume of work goes in walls, tickers and marquees.

## Transitions (build_reel.py `transition` values)

| Use | Transition | Duration |
|---|---|---|
| Energy 4–5 to anything; beat hits | `cut` | — |
| Calm to calm | `fade`, `dissolve` | 0.4–0.8 s |
| Directional motion continuing | `slideleft` / `slideright` / `slideup` / `slidedown`, `smoothleft`… | 0.3–0.5 s |
| Into or out of a breath | `fadeblack` / `fadewhite` | 0.5–0.8 s |
| Playful | `circleopen`, `pixelize`, `radial`, `zoomin` | 0.4 s |

Any ffmpeg `xfade` transition name works. Prefer `cut` most of the time. If a template already
has a built-in transition (wipes, Grid Zoom Strip, Card Tunnel), hard-cut into and out of it.

## Cohesion checklist (pass this to the user before they export from Animos)

- Use the **same frame ratio** for every clip (16:9 portfolio, 1:1 or 4:5 feed, 9:16 reels).
- Use the **same background colour/gradient** in every template, or the reel will flicker between looks.
- Keep the **same corner radius, card ratio and shadow** across templates.
- Export at the **same resolution** (1080p needs Pro; 720p is free).
- Make loop durations long enough to choose a window from: 10–15 s.
- Put the logo or text only on the closing clip.
