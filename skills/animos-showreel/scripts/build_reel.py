"""Assemble a showreel from an edit-decision JSON spec with ffmpeg.

Usage: python build_reel.py spec.json [--dry-run]

Spec:
{
  "output": "reel.mp4",
  "width": 1920, "height": 1080, "fps": 30,
  "background": "#0f0f10",          // pad colour when a clip's ratio differs
  "fit": "contain",                 // contain (pad) | cover (crop)
  "bpm": 120,                       // optional: snap clip durations to whole beats
  "crf": 18,
  "clips": [
    {"file": "a.mp4", "in": 2.0, "duration": 4.0},
    {"file": "b.mp4", "in": 0.5, "duration": 3.0, "transition": "fade", "transition_duration": 0.5},
    {"file": "c.mp4", "in": 6.0, "duration": 2.0, "transition": "cut"}
  ],
  "audio": {"file": "track.mp3", "in": 0, "volume": 1.0, "fade_in": 0, "fade_out": 1.5},
  "fade_in": 0.3, "fade_out": 0.6   // video fade from/to black at reel start/end
}

A clip's "transition" describes how it enters from the previous clip.
Use "cut" (default) or any ffmpeg xfade name: fade, dissolve, fadeblack,
fadewhite, slideleft, smoothleft, circleopen, pixelize, radial, zoomin, ...
A crossfade overlaps the two clips, so the reel gets shorter by the
transition's duration. Clip paths are resolved relative to the spec file.
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path


def clip_len(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    return float(out)


def build(spec, base):
    W, H, FPS = spec.get("width", 1920), spec.get("height", 1080), spec.get("fps", 30)
    bg = spec.get("background", "#000000").replace("#", "0x")
    fit = spec.get("fit", "contain")
    beat = 60.0 / spec["bpm"] if spec.get("bpm") else None
    clips = spec["clips"]
    if not clips:
        sys.exit("Spec has no clips.")

    args, chains = ["ffmpeg", "-y", "-v", "error", "-stats"], []
    for i, c in enumerate(clips):
        path = (base / c["file"]).resolve()
        if not path.exists():
            sys.exit(f"Missing clip: {path}")
        start = float(c.get("in", 0))
        dur = float(c.get("duration", clip_len(path) - start))
        if beat:
            dur = max(beat, round(dur / beat) * beat)
        c["_dur"] = dur
        # Loop the input so a window that runs past the end of the file wraps
        # around seamlessly. Animos exports are perfect loops.
        args += ["-stream_loop", "-1", "-ss", f"{start:.3f}", "-t", f"{dur:.3f}", "-i", str(path)]
        if fit == "cover":
            scale = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}"
        else:
            scale = (f"scale={W}:{H}:force_original_aspect_ratio=decrease,"
                     f"pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color={bg}")
        chains.append(f"[{i}:v]{scale},fps={FPS},setsar=1,format=yuv420p,settb=AVTB,setpts=PTS-STARTPTS[v{i}]")

    acc, total = "v0", clips[0]["_dur"]
    for i, c in enumerate(clips[1:], start=1):
        t = c.get("transition", "cut")
        out = f"x{i}"
        if t == "cut":
            chains.append(f"[{acc}][v{i}]concat=n=2:v=1:a=0[{out}]")
            total += c["_dur"]
        else:
            td = min(float(c.get("transition_duration", 0.5)), c["_dur"] / 2, total / 2)
            chains.append(f"[{acc}][v{i}]xfade=transition={t}:duration={td:.3f}:offset={total - td:.3f}[{out}]")
            total += c["_dur"] - td
        acc = out

    fi, fo = float(spec.get("fade_in", 0)), float(spec.get("fade_out", 0))
    post = []
    if fi:
        post.append(f"fade=t=in:st=0:d={fi}")
    if fo:
        post.append(f"fade=t=out:st={max(0, total - fo):.3f}:d={fo}")
    chains.append(f"[{acc}]{','.join(post) if post else 'null'}[vout]")

    maps = ["-map", "[vout]"]
    audio = spec.get("audio")
    if audio:
        apath = (base / audio["file"]).resolve()
        args += ["-ss", f"{float(audio.get('in', 0)):.3f}", "-i", str(apath)]
        ai = len(clips)
        af = [f"atrim=0:{total:.3f}", "asetpts=PTS-STARTPTS", f"volume={audio.get('volume', 1.0)}"]
        if audio.get("fade_in"):
            af.append(f"afade=t=in:st=0:d={audio['fade_in']}")
        if audio.get("fade_out"):
            af.append(f"afade=t=out:st={max(0, total - audio['fade_out']):.3f}:d={audio['fade_out']}")
        chains.append(f"[{ai}:a]{','.join(af)}[aout]")
        maps += ["-map", "[aout]", "-c:a", "aac", "-b:a", "192k"]

    output = (base / spec.get("output", "reel.mp4")).resolve()
    args += ["-filter_complex", ";\n".join(chains), *maps,
             "-c:v", "libx264", "-preset", "slow", "-crf", str(spec.get("crf", 18)),
             "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-t", f"{total:.3f}", str(output)]
    return args, total, output


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    spec_path = Path(a.spec).resolve()
    spec = json.loads(spec_path.read_text())
    args, total, output = build(spec, spec_path.parent)
    print(f"Reel length: {total:.2f}s  ->  {output}")
    for c in spec["clips"]:
        print(f"  {Path(c['file']).name:40s} in={c.get('in', 0):>6}  dur={c['_dur']:.2f}  {c.get('transition', 'cut')}")
    if a.dry_run:
        print("\n" + " ".join(f'"{x}"' if " " in x or "\n" in x else x for x in args))
        return
    subprocess.run(args, check=True)
    print(f"Done: {output}")


if __name__ == "__main__":
    main()
