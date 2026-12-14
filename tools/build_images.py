"""Turn project photos into fast web images.

Put each project's pictures in  originals/<slug>/  and run:
    python tools/build_images.py
It writes public/work/<slug>/ and src/data/images.json.
Files are sorted by name (natural order), the first one is the cover.
Needs: pip install pillow
"""
import json, os, re, sys
from PIL import Image, ImageOps

Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'originals')
OUT = os.path.join(ROOT, 'public', 'work')
DATA = os.path.join(ROOT, 'src', 'data', 'images.json')
LARGE, SMALL = 3200, 1000          # longest side / card width, in pixels

def natural(s):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r'(\d+)', s)]

manifest = json.load(open(DATA)) if os.path.exists(DATA) else {}
for slug in sorted(os.listdir(SRC)):
    folder = os.path.join(SRC, slug)
    if not os.path.isdir(folder):
        continue
    files = sorted((f for f in os.listdir(folder)
                    if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp'))), key=natural)
    os.makedirs(os.path.join(OUT, slug), exist_ok=True)
    items = []
    for n, name in enumerate(files, 1):
        im = ImageOps.exif_transpose(Image.open(os.path.join(folder, name)))
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA')
            bg = Image.new('RGB', im.size, 'white')
            bg.paste(im, mask=im.getchannel('A'))
            im = bg
        im = im.convert('RGB')
        big = im.copy()
        big.thumbnail((LARGE, LARGE), Image.LANCZOS)     # never enlarges
        small = im.copy()
        small.thumbnail((SMALL, SMALL * 2), Image.LANCZOS)
        base = f'work/{slug}/{n:02d}'
        big.save(os.path.join(ROOT, 'public', base + '.webp'), 'WEBP', quality=90, method=5)
        small.save(os.path.join(ROOT, 'public', base + '-s.webp'), 'WEBP', quality=86, method=5)
        items.append({'src': base + '.webp', 'small': base + '-s.webp',
                      'w': big.width, 'h': big.height, 'sw': small.width})
    manifest[slug] = items
    print(slug, len(items))
json.dump(manifest, open(DATA, 'w'), indent=1)
