---
name: distance-aware-rendering
description: "Make big fields of small things (flowers, grass, particles, confetti, dots) look full and readable far away while rendering less. Scale up and thin out by distance band, bleed texture colour into transparent pixels, then bias mips and lower the alpha cutoff with distance. Learned from @memoryfloater's flower-field breakdown. Use for Three.js / WebGL scenes, canvas particle fields, generative art and experimental web pieces that get dense, slow or turn to noise when zoomed out."
metadata:
  category: performance
  tags: [performance, lod, three-js, webgl, shaders, instancing, foliage, particles, alpha, textures, generative]
source: https://www.instagram.com/p/DgAFMl4o27h/
---

# Distance-aware rendering

**The one idea:** far away, an object is only a few pixels. Don't spend work on detail nobody can see. Spend it on keeping the **pixel coverage** (how much of the screen the field fills) and the colour right. Every trick below either adds visible pixels or removes invisible work, and the good ones do both.

Full breakdown of the source video, frame by frame: [references/flower-field-breakdown.md](references/flower-field-breakdown.md).

## The steps, in order

Do them in this order and check the scene after each one. Each step depends on the one before.

### 1. Measure what a far object actually covers
Zoom out to the farthest view people will see. Count roughly how many pixels one instance covers (the video's flower got down to a sliver of grey). If it's a few pixels, the far field is a texture problem, not a geometry problem.

### 2. Scale up with distance
Grow each instance as the camera gets farther, so it still covers enough pixels. On its own this makes the field **too dense**: everything overlaps into mush.

### 3. Thin out with distance bands
Draw fewer instances the farther a region is (the video went from every plant to about **30%**, then **8%** at the farthest band). Thinning fixes the overlap from step 2 **and** is the big performance win. Rules:
- Give every instance a fixed random rank (0 to 1). Keep the ones whose rank is under the band's keep fraction, so the same flowers always survive and nothing flickers.
- Shrink the ones being dropped to zero over a short range instead of popping them out.
- To keep the same coverage, the survivors' scale should grow by about `1 / sqrt(keep)` on top of step 2.
- Best: sort instances by rank once, then just draw the first `keep * N` per chunk (`InstancedMesh.count`), so dropped ones cost nothing at all.

### 4. Pick the geometry on purpose
A cut-out card (**6 triangles**, a flat image with alpha) is cheap but full of empty transparent space you still pay to fill. A full mesh (**284 triangles**) has no wasted space but costs vertices. How well the next steps work depends on which you chose. The video's advice: **aim for something in between**, a card that hugs the silhouette.

### 5. Bleed colour into the transparent pixels
Transparent pixels in a PNG usually store **black** (or nothing). When the GPU samples small mips or you lower the alpha cutoff, that black leaks in as dark fringes. Fill the RGB under transparent pixels with the nearest painted colour, leaving alpha exactly as drawn:

```bash
pip install pillow numpy
python scripts/bleed_alpha.py flower.png        # writes flower.bled.png
```

Watch out:
- Some export tools throw away colour in transparent pixels. GIMP keeps it, and it's free.
- Game engines and texture pipelines may "optimise" it away on import. Check the setting.
- **Web too:** browsers can drop the colour under fully transparent pixels when they decode a PNG. Load it with `createImageBitmap(blob, { premultiplyAlpha: "none" })`, or keep alpha in a separate texture, and check the far view to confirm.

### 6. Change mip bias and alpha cutoff with distance (in the shader)
Now that the colour is safe to sample, make far instances **thicker** instead of breaking up:

```glsl
f   = saturate((dist - from) / (to - from));   // 0 near, 1 far
lod = mip + f * bias;                          // softer, wider mip far away
draw if alpha >= lerp(cutoff, cutoffFar, f);   // lower cutoff far away = thicker stem
```

Thicker far shapes also mean **less alpha overdraw** (fewer half-empty layers stacked on each pixel), so it's faster as well as better looking.

### 7. Then batch it
The video's next step is drawing every flower in **one draw call**. On the web that's `THREE.InstancedMesh` (or one big buffer for canvas/WebGL). Do it after steps 2 to 6 so you're batching the already-thinned set.

## Three.js starting point

Custom `ShaderMaterial` on an `InstancedMesh`. Each instance needs a fixed `aRank` attribute (random 0 to 1). Pivot the geometry at the base of the stem so scaling grows it upward.

```js
const material = new THREE.ShaderMaterial({
  uniforms: {
    uMap:       { value: bledTexture },          // from step 5, mipmaps on
    uBand:      { value: new THREE.Vector2(15, 80) }, // near, far distance
    uKeepFar:   { value: 0.15 },   // fraction drawn at the far end
    uScaleFar:  { value: 2.5 },    // scale at the far end
    uCutoff:    { value: 0.5 },
    uCutoffFar: { value: 0.2 },
    uMipBias:   { value: 1.5 },
  },
  vertexShader: /* glsl */`
    attribute float aRank;
    uniform vec2 uBand; uniform float uKeepFar, uScaleFar;
    varying vec2 vUv; varying float vF;
    void main() {
      vec4 root = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      float f = clamp((distance(root.xyz, cameraPosition) - uBand.x) / (uBand.y - uBand.x), 0.0, 1.0);
      float keep = mix(1.0, uKeepFar, f);
      float fade = 1.0 - smoothstep(keep - 0.05, keep, aRank); // shrink out, no popping
      float s = mix(1.0, uScaleFar, f) * fade;
      vUv = uv; vF = f;
      gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position * s, 1.0);
    }`,
  fragmentShader: /* glsl */`
    uniform sampler2D uMap; uniform float uCutoff, uCutoffFar, uMipBias;
    varying vec2 vUv; varying float vF;
    void main() {
      vec4 c = texture2D(uMap, vUv, vF * uMipBias);
      if (c.a < mix(uCutoff, uCutoffFar, vF)) discard;
      gl_FragColor = vec4(c.rgb, 1.0);
    }`,
  side: THREE.DoubleSide,
});
```

Starting numbers only: tune `uBand`, `uKeepFar`, `uScaleFar` and the cutoffs by looking at the far view, near view and the band in between. Shrinking in the shader still runs the vertex work, so for large fields do the step 3 "first `keep * N`" trick per chunk on the CPU too.

## Beyond 3D: the same rule for 2D and UI

- **Canvas / SVG particle fields and generative art:** thin out and scale up dots when zoomed out, and never let a 1px stroke shrink below about 1 device pixel. Thicken it instead.
- **Thin illustration lines at small sizes** (thumbnails, grid tiles, mobile): hairlines vanish the same way the stem did. Swap to a heavier stroke at small sizes rather than letting it break up.
- The test is always the same: look at the farthest / smallest view people will actually see, and judge it at real pixel size.

## Check before calling it done

- Far view: field reads as full colour, no black fringes, no broken stems.
- Middle band: no visible popping or flicker as you dolly the camera.
- Near view: unchanged from before.
- Frame time and draw calls measured before and after (Chrome DevTools Performance, or `renderer.info.render`).
