"""Bleed (dilate) colour into the transparent pixels of a cut-out texture.

Alpha is left exactly as drawn. Only the RGB under transparent pixels changes:
each empty pixel takes the average colour of its nearest painted neighbours,
ring by ring, until the whole texture is filled. Lower alpha cutoffs and small
mip levels then sample real colour instead of black fringes.

    pip install pillow numpy
    python bleed_alpha.py flower.png                 # writes flower.bled.png
    python bleed_alpha.py flower.png -o out.png --threshold 8
"""
import argparse
from pathlib import Path

import numpy as np
from PIL import Image


def bleed(rgba: np.ndarray, threshold: int = 1, max_rings: int = 4096) -> np.ndarray:
    rgb = rgba[..., :3].astype(np.float64)
    alpha = rgba[..., 3]
    known = alpha >= threshold
    if not known.any():
        return rgba.copy()

    for _ in range(max_rings):
        if known.all():
            break
        k = known.astype(np.float64)
        pad_k = np.pad(k, 1)
        pad_rgb = np.pad(rgb * k[..., None], ((1, 1), (1, 1), (0, 0)))
        h, w = known.shape
        count = np.zeros((h, w))
        total = np.zeros((h, w, 3))
        for dy in (0, 1, 2):
            for dx in (0, 1, 2):
                if dy == 1 and dx == 1:
                    continue
                count += pad_k[dy:dy + h, dx:dx + w]
                total += pad_rgb[dy:dy + h, dx:dx + w]
        ring = (~known) & (count > 0)
        if not ring.any():
            break
        rgb[ring] = total[ring] / count[ring][:, None]
        known = known | ring

    out = rgba.copy()
    out[..., :3] = np.clip(np.rint(rgb), 0, 255).astype(np.uint8)
    out[..., 3] = alpha  # alpha untouched
    return out


def main():
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("src")
    p.add_argument("-o", "--out")
    p.add_argument("--threshold", type=int, default=1,
                   help="alpha (0-255) at or above which a pixel counts as painted")
    a = p.parse_args()
    src = Path(a.src)
    out = Path(a.out) if a.out else src.with_name(src.stem + ".bled.png")
    img = np.array(Image.open(src).convert("RGBA"))
    Image.fromarray(bleed(img, a.threshold), "RGBA").save(out)
    print(f"wrote {out}")


if __name__ == "__main__":
    main()
