"""Inventory video clips and make a contact sheet per clip.

Usage: python inspect_clips.py <folder-or-files...> [--out DIR] [--frames N]

Prints duration / resolution / fps / audio for each clip, and writes
<out>/<clip-stem>_sheet.jpg: N frames sampled evenly across the clip,
tiled in a row, with timestamps, so the motion can be read from one image.
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

VIDEO_EXT = {".mp4", ".webm", ".mov", ".mkv", ".m4v", ".gif"}
FONTS = [
    "C:/Windows/Fonts/arial.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "/Library/Fonts/Arial.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]


def probe(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-print_format", "json", "-show_format", "-show_streams", str(path)],
        capture_output=True, text=True, check=True,
    ).stdout
    data = json.loads(out)
    v = next((s for s in data["streams"] if s["codec_type"] == "video"), None)
    has_audio = any(s["codec_type"] == "audio" for s in data["streams"])
    num, den = (v.get("avg_frame_rate") or "0/1").split("/")
    fps = float(num) / float(den) if float(den) else 0.0
    return {
        "file": str(path),
        "duration": round(float(data["format"].get("duration", 0)), 3),
        "width": v["width"] if v else None,
        "height": v["height"] if v else None,
        "fps": round(fps, 3),
        "audio": has_audio,
    }


def contact_sheet(info, out_dir, frames):
    out = out_dir / (Path(info["file"]).stem + "_sheet.jpg")
    dur = max(info["duration"], 0.1)
    step = dur / frames
    # Timestamp each tile. drawtext needs an explicit font file (no fontconfig
    # on Windows), and colons inside the filter must be escaped.
    label = ""
    font = next((f for f in FONTS if Path(f).exists()), None)
    if font:
        font = font.replace("\\", "/").replace(":", "\\:")
        label = (f"drawtext=fontfile='{font}':text='%{{pts\\:hms}}':x=8:y=8:fontsize=18:"
                 "fontcolor=white:box=1:boxcolor=black@0.6,")
    vf = f"fps=1/{step:.4f},scale=360:-2,{label}tile={frames}x1:padding=4:color=0x222222"
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", info["file"], "-vf", vf, "-frames:v", "1", str(out)],
        check=True,
    )
    return str(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("inputs", nargs="+")
    ap.add_argument("--out", default="reel_inspect")
    ap.add_argument("--frames", type=int, default=6)
    a = ap.parse_args()

    files = []
    for p in map(Path, a.inputs):
        if p.is_dir():
            files += sorted(f for f in p.iterdir() if f.suffix.lower() in VIDEO_EXT)
        elif p.exists():
            files.append(p)
    files = list(dict.fromkeys(f.resolve() for f in files))
    if not files:
        sys.exit("No video files found.")

    out_dir = Path(a.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    results = []
    for f in files:
        info = probe(f)
        info["sheet"] = contact_sheet(info, out_dir, a.frames)
        results.append(info)
        print(f"{f.name}: {info['duration']}s  {info['width']}x{info['height']}  "
              f"{info['fps']}fps  audio={info['audio']}  -> {info['sheet']}")
    (out_dir / "inventory.json").write_text(json.dumps(results, indent=2))
    print(f"\nWrote {out_dir / 'inventory.json'}")


if __name__ == "__main__":
    main()
