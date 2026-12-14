"""Makes the smaller WebP copies the website serves to phones and laptops.

Run after adding or replacing a .jpg in assets/media:   python3 scripts/make-image-variants.py
Needs Pillow (pip install pillow). Writes assets/media/w/<name>-<width>.webp and the list the website reads.
The original .jpg stays as the fallback and as the master copy.
"""
import json, os, sys
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src, out = os.path.join(root, 'assets/media'), os.path.join(root, 'assets/media/w')
os.makedirs(out, exist_ok=True)
WIDTHS, manifest, before, after = [400, 800, 1400], {}, 0, 0
for f in sorted(os.listdir(src)):
    if not f.lower().endswith(('.jpg', '.jpeg')): continue
    im = Image.open(os.path.join(src, f)).convert('RGB'); w0, h0 = im.size; base = os.path.splitext(f)[0]; made = []
    for w in WIDTHS:
        w = min(w, w0)
        if w in made: continue
        im.resize((w, round(h0 * w / w0)), Image.LANCZOS).save(os.path.join(out, f'{base}-{w}.webp'), 'WEBP', quality=76, method=6); made.append(w)
    manifest[f] = {'widths': made, 'w': w0, 'h': h0}
    before += os.path.getsize(os.path.join(src, f)); after += os.path.getsize(os.path.join(out, f'{base}-{made[-1]}.webp'))
json.dump(manifest, open(os.path.join(root, 'apps/web/src/lib/pic-manifest.json'), 'w'), indent=0, sort_keys=True)
print(f'{len(manifest)} pictures; largest copies total {after // 1024} KB against {before // 1024} KB of originals')
