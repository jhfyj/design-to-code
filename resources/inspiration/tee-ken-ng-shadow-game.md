---
name: tee-ken-ng-shadow-game
description: "Tee Ken Ng's 'Plato's game': a projected platformer where real objects' shadows become the level. A webcam reads the shadows, TouchDesigner turns them into a collision map, and Godot uses it as live physics. Use as reference for physical-digital installations, projection mapping, camera-as-input interactions and playful tangible interfaces."
category: inspiration
tags: [instagram, installation, projection, touchdesigner, godot, tangible, game]
source: https://www.instagram.com/p/DeB5R7DhJjC/
status: favorite
categories: ["[[Resources]]"]
created: 2026-10-14
---

# @teekenng — Using real shadows to make a video game

**Post:** https://www.instagram.com/p/DeB5R7DhJjC/ (Oct 3, 2026, 121K likes)
**Saved:** 2026-10-14

You play Plato, a small green square collecting coins. The levels are whatever you place in front of the projector: object shadows become surfaces Plato can run, roll and jump on, in real time.

## How it's built (from the caption)

1. A **webcam** watches the projection surface.
2. **TouchDesigner** isolates the shadows and turns them into a low-resolution collision map.
3. The camera, projector and game are **calibrated to the same space**, so collisions line up with the visible shadows.
4. The map streams live into **Godot**, where it becomes physics geometry.

## What to steal

- Treat a physical, analog input (shadows, hands, objects) as the level editor. Anyone gets it in a second, so no tutorial is needed.
- Use a low-res collision map on purpose. It keeps physics stable and fast, and the coarseness doesn't show.
- A tiny, characterful avatar plus one simple goal (collect coins) keeps the focus on the novel input.
- Commenters immediately ask "where to buy?" and "could you cheat by holding a block?", which is a sign of strong play value.

## Related

- [ya-demidov-1bit-express](ya-demidov-1bit-express.md): interactive creative-coding visuals
- [pepepepebrick-av-for-dogs](pepepepebrick-av-for-dogs.md): AV performance that designs around its audience
