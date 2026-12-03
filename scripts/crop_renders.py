"""Crops each transparent render to its visible bounds (+padding) and converts it to WebP."""
import glob
import os
from PIL import Image
import numpy as np

folder = os.path.join(os.path.dirname(__file__), '..', 'public', 'renders')
pad_ratio = 0.035

for path in sorted(glob.glob(os.path.join(folder, '*.png'))):
    im = Image.open(path).convert('RGBA')
    alpha = np.array(im)[..., 3]
    ys, xs = np.where(alpha > 14)
    if len(xs) == 0:
        print('empty', path)
        continue
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    pad = int(max(x1 - x0, y1 - y0) * pad_ratio)
    box = (max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad))
    cropped = im.crop(box)
    out = os.path.splitext(path)[0] + '.webp'
    cropped.save(out, 'WEBP', quality=90, method=6)
    os.remove(path)
    print(os.path.basename(out), cropped.size, os.path.getsize(out) // 1024, 'KB')
