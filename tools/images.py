"""Derive web images from the brand originals in brand/images. Run: python3 -I tools/images.py
Originals are never changed. Output goes to static/img."""
from PIL import Image, ImageDraw
import os
SRC, OUT = 'brand/images', 'static/img'
FOREST, PARCH = (32, 43, 37), (241, 237, 227)
os.makedirs(OUT, exist_ok=True)

def webp(im, name, widths):
    for w in widths:
        r = im if w >= im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(f'{OUT}/{name}-{r.width}.webp', 'WEBP', quality=80, method=6)

webp(Image.open(f'{SRC}/hero-ancient-questions-new-minds.png').convert('RGB'), 'hero', [1672, 1100, 720])
for n in ['intelligence', 'freedom', 'the-good']:
    webp(Image.open(f'{SRC}/{n}.png').convert('RGB'), n, [1200, 640])

# Wordmark: trim the empty margin, then make a dark and a light copy from its own alpha.
logo = Image.open(f'{SRC}/logo-wordmark.png').convert('RGBA')
logo = logo.crop(logo.getbbox())
alpha = logo.split()[3]
def tint(rgb, a=alpha):
    im = Image.new('RGBA', a.size, rgb + (0,)); im.putalpha(a); return im
for name, rgb in [('logo-forest', FOREST), ('logo-parchment', PARCH)]:
    t = tint(rgb); w = 720
    t.resize((w, round(t.height * w / t.width)), Image.LANCZOS).save(f'{OUT}/{name}.png')
print('logo size', logo.size)

# Small mark for icons: the two paths and the point, cut from the wordmark (everything left of the M).
cols = [x for x in range(alpha.width) if alpha.crop((x, 0, x + 1, alpha.height)).getbbox()]
gap_start = next(x for i, x in enumerate(cols[:-1]) if cols[i + 1] - x > 12 and x > 200)
mark_a = alpha.crop((0, 0, gap_start + 1, alpha.height)); mark_a = mark_a.crop(mark_a.getbbox())
print('mark size', mark_a.size)
for size in [512, 180, 64]:
    S = size * 4
    tile = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(tile).rounded_rectangle((0, 0, S - 1, S - 1), radius=round(S * 0.19), fill=FOREST + (255,))
    box = round(S * 0.70); sc = box / max(mark_a.size)
    m = mark_a.resize((round(mark_a.width * sc), round(mark_a.height * sc)), Image.LANCZOS)
    tile.paste(tint(PARCH, m), ((S - m.width) // 2, (S - m.height) // 2), m)
    tile.resize((size, size), Image.LANCZOS).save(f'{OUT}/icon-{size}.png')
