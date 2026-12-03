"""Build a scroll-scrubbed frame sequence from stills.

Usage:  python tools/make_frames.py
Edit SRC / OUT / W,H / N / FADE below. Frames are named f_001.webp …
"""
from PIL import Image, ImageEnhance
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public/frames-dubai')
SRC = ['dubai-1.jpg', 'dubai-3.jpg', 'dubai-4.jpg', 'dubai-5.jpg']
W, H = 1280, 720
N = 16          # frames per still
FADE = 3        # cross-dissolve frames between stills
QUALITY = 66

imgs = []
for s in SRC:
    im = Image.open(os.path.join(ROOT, 'public/img', s)).convert('RGB')
    bw, bh = int(W * 1.16), int(H * 1.16)
    ir, br = im.width / im.height, bw / bh
    if ir > br:
        nh, nw = bh, int(bh * ir)
    else:
        nw, nh = bw, int(bw / ir)
    im = im.resize((nw, nh), Image.LANCZOS)
    l, t = (nw - bw) // 2, (nh - bh) // 2
    imgs.append(im.crop((l, t, l + bw, t + bh)))

def render(seg, local):
    base = imgs[seg]
    bw, bh = base.size
    p = local / (N - 1)
    z = 1.0 + 0.08 * (p if seg % 2 == 0 else 1 - p)
    cw, ch = int(W * z), int(H * z)
    cx = bw / 2 + (26 if seg % 2 == 0 else -26) * p
    cy = bh / 2 + (34 if seg % 2 else -34) * p
    l = int(min(max(0, cx - cw / 2), bw - cw))
    t = int(min(max(0, cy - ch / 2), bh - ch))
    return base.crop((l, t, l + cw, t + ch)).resize((W, H), Image.BILINEAR)

os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    os.remove(os.path.join(OUT, f))

n = 0
for seg in range(len(imgs)):
    prev = render(seg - 1, N - 1) if seg > 0 else None
    for local in range(N):
        cur = render(seg, local)
        if local < FADE and prev is not None:
            cur = Image.blend(prev, cur, local / FADE)
        cur = ImageEnhance.Contrast(cur).enhance(1.03)
        cur.save(f'{OUT}/f_{seg * N + local + 1:03d}.webp', 'WEBP', quality=QUALITY, method=6)
        n += 1
print('TOTAL_FRAMES', n, '->', OUT)
