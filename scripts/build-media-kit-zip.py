"""Rebuilds public/media-kit/celtic-worship-media-kit.zip from the files the
media kit page shows, so the zip never drifts from the page.

Run from the repo root:  python3 scripts/build-media-kit-zip.py
"""
import json
import pathlib
import re
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
KIT = ROOT / "public" / "media-kit"
DATA = ROOT / "app" / "media-kit" / "media-kit-data.ts"
TEXT = json.loads((ROOT / "app" / "media-kit" / "media-kit-text.json").read_text(encoding="utf-8"))
PHOTOS = json.loads((ROOT / "app" / "media-kit" / "media-kit-photos.json").read_text(encoding="utf-8"))

# Each photo set goes in its own folder, named like its tab on the page.
groups = [
    (f"{i:02d} {g['label'].replace('&', 'and')}", [p["file"] for p in g["photos"]])
    for i, g in enumerate(PHOTOS["photoGroups"], 1)
]
photos = [f for _, files in groups for f in files]
names = re.findall(r'name: "([^"]+)"', DATA.read_text(encoding="utf-8"))
logos = [f"{n}.{ext}" for n in names for ext in ("svg", "png")]

missing = (
    [f"photos/{f}" for f in photos if not (KIT / "photos" / f).exists()]
    + [f"thumbs/{f}" for f in photos if not (KIT / "thumbs" / f).exists()]
    + [f"logos/{f}" for f in logos if not (KIT / "logos" / f).exists()]
)
if missing:
    raise SystemExit(f"Missing files: {missing}")

readme = "\n".join(
    [
        "CELTIC WORSHIP MEDIA KIT",
        "celticworship.co.uk/media-kit",
        "",
        "Thanks for helping us share what we do. Please use only the photos and logo in this folder.",
        "Gig slides for church notices are on the web page.",
        "",
        "PLEASE DO",
        *[f"- {line}" for line in TEXT["usageDo"]],
        "",
        "PLEASE DON'T",
        *[f"- {line}" for line in TEXT["usageDont"]],
        "",
        "SHORT BIO",
        TEXT["shortBio"],
        "",
        "LONG BIO",
        *[p + "\n" for p in TEXT["longBio"]],
        "Questions, larger files or approvals: info@celticworship.co.uk",
        "",
    ]
)

# Fixed timestamps and no compression (JPEGs barely shrink) so rebuilding an
# unchanged kit produces a byte-identical zip and adds nothing to git history.
STAMP = (2026, 1, 1, 0, 0, 0)


def add(z, name, data):
    info = zipfile.ZipInfo(f"Celtic Worship Media Kit/{name}", STAMP)
    info.external_attr = 0o644 << 16
    info.create_system = 3  # always mark as Unix so every OS builds the same bytes
    z.writestr(info, data, zipfile.ZIP_STORED)


out = KIT / "celtic-worship-media-kit.zip"
with zipfile.ZipFile(out, "w") as z:
    add(z, "README.txt", readme.encode())
    for folder, files in groups:
        for f in files:
            add(z, f"Photos/{folder}/{f}", (KIT / "photos" / f).read_bytes())
    for f in logos:
        add(z, f"Logo/{f}", (KIT / "logos" / f).read_bytes())
print(f"Wrote {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB): {len(photos)} photos in {len(groups)} sets, {len(logos)} logos")
