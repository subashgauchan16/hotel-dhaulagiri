"""Cuts the woven Dhaka band, the three thin trims and the small motif out of one reference picture.

    python3 scripts/cut-dhaka.py            (needs Pillow and numpy)

The reference is assets/source/dhaka-reference.png: the approved prototype textile sheet.
Nothing is drawn or invented here: every pixel in the output comes from that picture. The script only
(1) finds where each strip repeats, (2) cuts whole repeats, and (3) cross-fades a few pixels at the join so
the strip tiles without a visible seam. It never stretches the cloth: both directions scale by the same amount.

To move to a real photographed Dhaka strip from Nepal: replace the reference picture, update STRIPS below with
where each strip sits in the new picture (left, top, right, bottom) and roughly how long one repeat is, and
run this again. The file names stay the same, so no page needs changing.
"""
import os
import numpy as np
from PIL import Image

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ref = Image.open(os.path.join(root, 'assets/source/dhaka-reference.png')).convert('RGB')
A = np.asarray(ref).astype(np.float32)
out = os.path.join(root, 'assets/media')

# name: (left, top, right, bottom, repeat length to look near, repeats per tile, output height in px)
STRIPS = {
    'dhaka-band':   (0, 66, 1448, 613, 791, 1, 288),   # the large strip at the top: the signature band
    'dhaka-trim':   (36, 676, 770, 799, 223, 2, 123),  # thin strip 1: stars and small diamonds
    'dhaka-trim-b': (36, 823, 770, 917, 259, 2, 94),   # thin strip 2: stepped chevrons
    'dhaka-trim-c': (36, 942, 770, 1042, 141, 4, 100), # thin strip 3: eight-point stars
}
FADE = {'dhaka-band': 48}

def cut(name, l, t, r, b, near, n, h_out):
    g = A[t:b, l:r]; w = g.shape[1]; fade = FADE.get(name, 20); best = None
    for p in range(near - 8, near + 9):
        span = p * n
        for x0 in range(0, w - span - fade, 2):
            d = float(np.abs(g[:, x0:x0 + fade] - g[:, x0 + span:x0 + span + fade]).mean())
            if best is None or d < best[0]: best = (d, p, x0)
    _, p, x0 = best; span = p * n
    tile = g[:, x0:x0 + span].copy()
    k = np.linspace(0, 1, fade, dtype=np.float32)[None, :, None]
    tile[:, :fade] = g[:, x0 + span:x0 + span + fade] * (1 - k) + g[:, x0:x0 + fade] * k   # the join
    im = Image.fromarray(tile.clip(0, 255).astype(np.uint8))
    s = h_out / im.height
    if s < 1: im = im.resize((round(im.width * s), h_out), Image.LANCZOS)
    im.save(os.path.join(out, name + '.webp'), 'WEBP', quality=86, method=6)
    im.rotate(90, expand=True).save(os.path.join(out, name + '-v.webp'), 'WEBP', quality=86, method=6)
    print(f'{name}: repeat {p}px x{n}, join mismatch {best[0]:.1f}, tile {im.width}x{im.height}')

for name, spec in STRIPS.items(): cut(name, *spec)

# The small motif: the compact diamond that sits between the large stars in the main strip.
# Found by its ivory threads, then cut as a square patch of the cloth and masked to a diamond.
l, t, r, b = 230, 240, 410, 420
patch = A[t:b, l:r]; ivory = (patch.min(axis=2) > 170)
ys, xs = np.nonzero(ivory); cx, cy = l + int(xs.mean()), t + int(ys.mean()); half = 86
sq = ref.crop((cx - half, cy - half, cx + half, cy + half)).resize((192, 192), Image.LANCZOS).convert('RGBA')
yy, xx = np.mgrid[0:192, 0:192]; d = (np.abs(xx - 95.5) + np.abs(yy - 95.5)) / 95.5
alpha = np.clip((1.0 - d) / 0.035, 0, 1)
sq.putalpha(Image.fromarray((alpha * 255).astype(np.uint8)))
sq.save(os.path.join(out, 'dhaka-motif.webp'), 'WEBP', quality=90, method=6)
print(f'dhaka-motif: centre {cx},{cy}')
