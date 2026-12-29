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

# Icons: static/favicon.svg is the small mark (brand/images/mark.svg) in parchment on a forest tile.
# The PNG sizes are rendered from it with headless Chrome by tools/icons.mjs.

# Pictures for /provocations/
for n in ['how-many', 'corporation', 'therapist', 'delete', 'person', 'consciousness']:
    webp(Image.open(f'{SRC}/provocations/{n}.png').convert('RGB'), f'prov-{n}', [1672, 900])
