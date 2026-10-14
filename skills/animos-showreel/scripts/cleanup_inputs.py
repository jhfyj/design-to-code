"""Clear the source clips out of the skill folder after a reel is rendered.

Usage: python cleanup_inputs.py --reel <rendered-reel> [--dry-run]

Refuses to run unless the reel exists outside the skill folder and is non-empty.
It removes only video and audio files at the skill folder's top level, plus the
_inspect/ and _prep/ folders and reel_spec.json. SKILL.md, references/ and scripts/ are
never touched. On Windows, files go to the Recycle Bin (recoverable); elsewhere
they move to the OS trash via `gio trash` / Finder if available.
"""
import argparse
import shutil
import subprocess
import sys
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parent.parent
MEDIA_EXT = {".mp4", ".webm", ".mov", ".mkv", ".m4v", ".gif",
             ".mp3", ".wav", ".m4a", ".aac", ".ogg", ".flac"}
KEEP = {"SKILL.md", "references", "scripts"}


def to_trash(path):
    if sys.platform == "win32":
        method = "DeleteDirectory" if path.is_dir() else "DeleteFile"
        ps = (f"Add-Type -AssemblyName Microsoft.VisualBasic; "
              f"[Microsoft.VisualBasic.FileIO.FileSystem]::{method}("
              f"'{path}', 'OnlyErrorDialogs', 'SendToRecycleBin')")
        subprocess.run(["powershell", "-NoProfile", "-Command", ps], check=True)
    elif shutil.which("gio"):
        subprocess.run(["gio", "trash", str(path)], check=True)
    elif sys.platform == "darwin":
        subprocess.run(["osascript", "-e",
                        f'tell application "Finder" to delete POSIX file "{path}"'], check=True)
    else:
        sys.exit(f"No trash available; remove manually: {path}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--reel", required=True)
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    reel = Path(a.reel).resolve()
    if not reel.exists() or reel.stat().st_size == 0:
        sys.exit(f"Reel not found or empty: {reel}. Nothing removed.")
    if SKILL_DIR in reel.parents:
        sys.exit("The reel is inside the skill folder. Move it out first. Nothing removed.")

    targets = [p for p in SKILL_DIR.iterdir()
               if p.name not in KEEP and (
                   (p.is_file() and p.suffix.lower() in MEDIA_EXT)
                   or p.name in {"_inspect", "_prep", "reel_spec.json"})]
    if not targets:
        print("Nothing to clear.")
        return
    total = sum(f.stat().st_size for p in targets
                for f in ([p] if p.is_file() else p.rglob("*")) if f.is_file())
    for p in targets:
        print(("would remove " if a.dry_run else "recycling ") + p.name)
        if not a.dry_run:
            to_trash(p)
    print(f"{'Would free' if a.dry_run else 'Moved to trash'}: {total / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
