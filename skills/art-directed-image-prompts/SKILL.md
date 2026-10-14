---
name: art-directed-image-prompts
description: Write image-generation prompts that read like an art director's brief (medium, composition, palette, texture, production flaws, exclusions) instead of a vague "make it cool". Use when generating posters, editorial graphics, key visuals, textures or experimental imagery with Recraft, Midjourney, GPT Image, Flux or similar, or when an image output looks like generic AI slop.
metadata:
  category: image-gen
  tags: [prompting, image-generation, art-direction, poster, recraft]
  source: https://filatov.design/collections/experimental-graphics
---

# Art-directed image prompts

Based on Daniil Filatov's (@filatov.design) free "Experimental Graphics" collection: 12 prompts for Recraft V4.1 Pro at 2K. The full original prompts are on [his collection page](https://filatov.design/collections/experimental-graphics). [references/experimental-graphics.md](references/experimental-graphics.md) lists what each one does and which techniques it shows.

His pitch: "Stop making AI slop. Start art-directing it." In practice, each prompt reads as a production spec, not a description.

## The structure (use this order)

Every prompt in the collection follows roughly the same eight steps:

1. **Medium + genre first.** Open with what the physical or cultural artifact is, not the subject: "two-color risograph poster", "handmade paper-collage illustration", "Swiss-modernist editorial poster", "corrupted Windows 95 error window printed on an office printer". This one phrase sets the model's whole visual vocabulary.
2. **Subject and exact arrangement.** Count things ("nine", "three", "four") and place them with grid language: "precise 3×3 grid", "vertical stack with clear gaps", "lower-center with generous empty space above". Say where each item goes (upper-right, overlapping, rotated, cropped at the edge).
3. **Bulleted variations.** When there are several items, give each one its own line or bullet with its own treatment, such as a different palette per scan or a different design language per apple. This is how you get variety *inside* a consistent system.
4. **A tight palette by name.** Name 2–5 specific colors ("ultramarine and unbleached cream", "scarlet, coral, pale pink, black, white", "fluorescent scarlet paper with matte-black ink"), and say which element is the *only* colored one when that matters.
5. **Material and production artifacts.** This is the core of the anti-slop effect. Spell out the imperfections: misregistration, toner dust, roller marks, scissor-cut edges, paper fibers, scan lines, chromatic bleed, JPEG compression, halftone dots, stochastic grain, faded film, scanner marks.
6. **Reference era or discipline.** Anchor the look to a time or field: "late-1990s 3D clip art", "early medical-imaging software", "obsolete ergonomic research diagrams", "late-20th-century technological archaeology".
7. **Mood in 2–4 adjectives,** usually with tension: "playful but unsettling", "clinical but visually strange", "solemn, fragile and unsettling".
8. **A long exclusion list.** End with explicit negatives: no text, no labels, no logo, no signature, no watermark, no border, no gradients, no glossy 3D, no extra objects. When text *is* wanted, give the exact string in quotes and the exact font style.

## Recipe

```
[Medium/genre] of [subject], [composition: count + grid/placement + negative space].
[Per-item bullets if several elements.]
Use only [palette: named colors]; [which element carries color].
[Materials + production imperfections: 3–6 specific artifacts].
[Era/discipline reference]. [Mood: 2–4 adjectives with tension].
[Exact text in quotes + type style, OR "no text"]. No [exclusions…], no logo, no signature, no watermark.
```

## Checklist before generating

- [ ] Does the first phrase name a medium or artifact, not just a subject?
- [ ] Are counts and positions explicit?
- [ ] Is the palette named and limited?
- [ ] Are there at least three physical or digital imperfections?
- [ ] Is there an era or discipline anchor?
- [ ] Do the exclusions cover text, logos, watermarks and extra objects?
- [ ] If there's text: is the exact string quoted, and is it short?

## Tips from the collection

- Contrast is the idea: sacred vs. discarded tech, soft decaying flower vs. cold tracking mesh, cheerful collage vs. "You are the product."
- Turning the subject into a *study sheet* (one subject, nine treatments) is a reliable way to make design-y posters.
- Low fidelity on purpose (pixel art, 90s clip art, photocopy) reads as intentional when the prompt names the source era.
- Keep requested text very short. Single words or one sentence render best.
