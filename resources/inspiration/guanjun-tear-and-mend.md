---
name: guanjun-tear-and-mend
description: "'Tear & Mend' by @cc.guanjun: a hand-tracked web experiment where you grab the live webcam image with your fingers and rip it apart like paper, with jagged torn edges, then mend it back. Built with Three.js, MediaPipe hand tracking and Web Audio. Use as reference for gesture or hand-tracking interactions, tactile webcam effects and physical metaphors in WebGL."
category: inspiration
tags: [instagram, creative-coding, threejs, mediapipe, hand-tracking, webcam, web-audio, gesture]
source: https://www.instagram.com/p/DcvuZg4MRHM/
status: favorite
categories: ["[[Resources]]"]
created: 2026-10-14
---

# @cc.guanjun — Tear & Mend

**Post:** https://www.instagram.com/p/DcvuZg4MRHM/ (Sep 1, 2026, 28K likes, 16s video) · inspired by @lucasmartinic
**Saved:** 2026-10-14

## What it does

You pinch the edge of your own webcam feed and pull. The image tears along a jagged, paper-like edge that follows your hand, and the torn piece hangs loose as a separate sheet. The "mend" part puts it back together. Sound reacts to the tearing.

## Stack (from the caption)

| Piece | Role |
|---|---|
| **MediaPipe** (Hands) | Tracks fingertip and pinch positions from the webcam in the browser |
| **Three.js** | The webcam as a video texture on a mesh, split along a generated jagged tear line |
| **Web Audio API** | Tearing and mending sounds driven by gesture speed |

## What to steal

- **A physical metaphor, applied to your own image:** tearing paper is instantly understood, and using the viewer's own face makes it personal and shareable (28K likes on a 16-second clip).
- **Pinch as the grab gesture:** MediaPipe's thumb-to-index distance is a dependable "hold" signal with no hardware.
- **Sound sells the material:** a tear noise tied to drag speed makes a flat texture feel like paper.

## Related

- [tee-ken-ng-shadow-game](tee-ken-ng-shadow-game.md): camera as the controller, real-world input to a game
- [ya-demidov](../creators/ya-demidov.md): interactive creative coding
- Check out @lucasmartinic, who inspired this piece.
