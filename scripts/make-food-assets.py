"""Makes the web copies of the isolated food pictures (transparent background).

    python3 scripts/make-food-assets.py            (needs Pillow and numpy)

Masters live in assets/source/food/<menu-slug>.webp (or .png): one cut-out per menu item, transparent
background, the plate's own edge as the outline. This script trims the empty margin, then writes
assets/media/food/<menu-slug>-<width>.webp at phone, tablet and desktop widths, and the list the website reads.

To replace a dish with a real photograph: cut the plate out of the new photo (any editor's "remove background"),
save it over the master with the same name, run this again, and set the item's approval in
packages/core/src/data/food-assets.ts. Layout and animation never need to change.
"""
import json, os
import numpy as np
from PIL import Image

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src, out = os.path.join(root, 'assets/source/food'), os.path.join(root, 'assets/media/food')
os.makedirs(out, exist_ok=True)
WIDTHS, manifest = [200, 400, 800, 1400], {}
for f in sorted(os.listdir(src)):
    slug, ext = os.path.splitext(f)
    if ext.lower() not in ('.webp', '.png'): continue
    im = Image.open(os.path.join(src, f)).convert('RGBA'); a = np.asarray(im)[..., 3]
    ys, xs = np.nonzero(a > 12); pad = round(0.012 * im.width)
    box = (max(0, xs.min() - pad), max(0, ys.min() - pad), min(im.width, xs.max() + pad), min(im.height, ys.max() + pad))
    im = im.crop(box); made = []
    for w in WIDTHS:
        w = min(w, im.width)
        if w in made: continue
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(os.path.join(out, f'{slug}-{w}.webp'), 'WEBP', quality=80, alpha_quality=90, method=4)
        made.append(w)
    manifest[slug] = {'widths': made, 'w': im.width, 'h': im.height}
    print(slug, im.size, [os.path.getsize(os.path.join(out, f'{slug}-{w}.webp')) // 1024 for w in made], 'KB')
json.dump(manifest, open(os.path.join(root, 'apps/web/src/lib/food-manifest.json'), 'w'), indent=0, sort_keys=True)
