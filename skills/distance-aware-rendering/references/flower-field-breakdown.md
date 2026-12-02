# Flower field breakdown (@memoryfloater)

Source: [Instagram post by @memoryfloater](https://www.instagram.com/p/DgAFMl4o27h/), "I have some flowers for everyone!" #gamedev #foliage #performance. About 94 seconds, an indie game dev showing how the flower fields in their game stay full looking far away while getting faster.

## What happens in the video, in order

1. **The goal.** A single flower far away renders into only a few pixels. So the goal is to raise density by raising the number of **rendered pixels**, not detail.
2. **Scale up while zooming out.** The obvious trick. Shown on a lone cornflower that shrinks to almost nothing at distance.
3. **Too dense.** Scaling every flower makes them overlap into mush.
4. **Distance bands.** Side by side "every plant" vs "distance band" at several zoom levels. With bands, far patches stay colourful and textured instead of flat blocks of colour. Overlay counters show "flowers drawn 30%" and then "8.0%".
5. **Cards vs meshes.** "6 triangles" (an alpha card, drawn in pink to show its empty space) vs "284 triangles" (a full mesh). Caption: how strongly the trick works depends on how you made your flowers, so the two extremes are shown, and you want something in between.
6. **The empty alpha space.** The card has lots of transparent area. Far away the texture covers only a few pixels: at a small mip with cutoff 0.5, "the stem breaks up".
7. **Lower cutoff fails by default.** Shown as THE TEXTURE / NO BLEED / WITH BLEED. With colour ignored in transparent pixels, the texture is black there, so a lower cutoff gives "black fringes". After bleeding the colour, the lower cutoff gives a "thicker green stem".
   - Caution card: some tools can't export colour in transparent pixels (GIMP can, and it's free), and your engine's import settings might strip it.
8. **The shader.** On-screen pseudocode, "how the shader samples a flower texel":
   - `f = saturate((dist - from) / (to - from))`
   - `lod = mip + f * bias`
   - `draw if alpha >= lerp(cutoff, cutoffFar, f)`
   Result: thicker flowers at distance and **less alpha overdraw**, so it's faster too.
9. **All optimisations together**, then the same field inside the game.
10. **Next episode:** rendering all the flowers in a single draw call.

## What to take from it

- Judge far views by **pixel coverage**, not by how detailed one object looks up close.
- Every trick here is a pair: thinning fixes the overlap from scaling, colour bleed makes the lower cutoff possible. Do them as pairs.
- The cheap fix (scale up) is only good once the side effect (overlap) is handled.
- Show it the way the video does: side-by-side before/after panels with tiny labels ("every plant" / "distance band", "no bleed" / "with bleed"). That format is a good pattern for explaining any technical design decision in a case study.
