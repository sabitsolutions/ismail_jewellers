#!/usr/bin/env python3
"""Creates one small preview page per design in share/.
Run again whenever you add or change products:

    python3 tools/make_share_pages.py https://yourdomain.com/

With no argument it uses https://YOUR-DOMAIN/ as a placeholder.
When someone opens share/IJ-GD-001.html they see the design (via index.html?item=...),
and WhatsApp/Facebook show that design's photo, name and weight in the link preview.
"""
import re, sys, os, html
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))

site = (sys.argv[1] if len(sys.argv) > 1 else "https://YOUR-DOMAIN/").rstrip("/") + "/"
src = open("js/products.js", encoding="utf-8").read()
block = src[src.index("const PRODUCTS"):src.index("const CATEGORIES")]
rows = re.findall(r'\{\s*id:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*category:\s*"([^"]+)".*?weight:\s*"([^"]+)",\s*image:\s*"([^"]+)"', block, re.S)
os.makedirs("share", exist_ok=True)
for pid, name, cat, weight, image in rows:
    e = html.escape
    title = f"{name} | Ismail Jewellers"
    desc = f"{cat} jewellery, approx. {weight}. SKU {pid}. Ask for today's price on WhatsApp."
    page = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title><meta name="description" content="{e(desc)}">
<meta property="og:type" content="website"><meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{site}{e(image)}">
<meta property="og:url" content="{site}share/{e(pid)}.html"><meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="noindex"><link rel="canonical" href="{site}">
<meta http-equiv="refresh" content="0; url=../index.html?item={e(pid)}">
<script>location.replace("../index.html?item={e(pid)}");</script></head>
<body><p><a href="../index.html?item={e(pid)}">Open {e(name)}</a></p></body></html>
'''
    open(f"share/{pid}.html", "w", encoding="utf-8").write(page)
print(f"Wrote {len(rows)} pages to share/")
