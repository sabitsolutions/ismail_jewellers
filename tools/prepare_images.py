#!/usr/bin/env python3
"""Turns phone/camera photos into website-ready WebP files.

1. Drop photos (.jpg .jpeg .png) into the right folder under images/
   (necklaces, rings, bridal ... ) named after the SKU, e.g. ij-gd-003.jpg
2. Run:  python3 tools/prepare_images.py
3. Upload the images/ folder.

Needs Python 3 and Pillow:  pip install pillow
Originals are moved to _originals/ (not uploaded to GitHub).
Afterwards it lists products whose photo is still missing.
"""
import os, re, shutil
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from PIL import Image, ImageOps

SIZES = {"hero": (1000, 1150), "bridal": (900, 990)}   # files named hero/bridal in images/site
done = 0
for folder in sorted(os.listdir("images")):
    path = os.path.join("images", folder)
    if not os.path.isdir(path): continue
    for f in os.listdir(path):
        base, ext = os.path.splitext(f)
        if ext.lower() not in (".jpg", ".jpeg", ".png"): continue
        size = SIZES.get(base.lower(), (800, 1000)) if folder == "site" else (800, 1000)
        im = ImageOps.exif_transpose(Image.open(os.path.join(path, f))).convert("RGB")
        ImageOps.fit(im, size, Image.LANCZOS).save(os.path.join(path, base.lower() + ".webp"), "WEBP", quality=82)
        os.makedirs(os.path.join("_originals", folder), exist_ok=True)
        shutil.move(os.path.join(path, f), os.path.join("_originals", folder, f))
        done += 1
        print("converted", folder + "/" + f)
print(f"{done} photo(s) converted.")

src = open("js/products.js", encoding="utf-8").read()
block = src[src.index("const PRODUCTS"):src.index("const CATEGORIES")]
missing = [(i, p) for i, p in re.findall(r'id:\s*"([^"]+)".*?image:\s*"([^"]+)"', block, re.S) if not os.path.exists(p)]
print("\nProducts still without a photo:" if missing else "\nEvery product has a photo.")
for i, p in missing: print(" ", i, "->", p)
