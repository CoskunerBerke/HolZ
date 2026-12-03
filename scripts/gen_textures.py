"""Generates clean, seamless, tileable PBR textures (colour + normal) for the 3D models.
Usage: python scripts/gen_textures.py
"""
import os
import numpy as np
from PIL import Image

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'textures')
os.makedirs(OUT, exist_ok=True)
S = 512


def periodic_noise(size, beta, aniso=(1.0, 1.0), seed=0):
    r = np.random.default_rng(seed)
    fx = np.fft.fftfreq(size)[None, :] * aniso[0]
    fy = np.fft.fftfreq(size)[:, None] * aniso[1]
    f = np.sqrt(fx ** 2 + fy ** 2)
    f[0, 0] = 1
    spec = (r.normal(size=(size, size)) + 1j * r.normal(size=(size, size))) / (f ** beta)
    spec[0, 0] = 0
    n = np.real(np.fft.ifft2(spec))
    return (n - n.min()) / (n.max() - n.min())


def palette(t, stops):
    t = np.clip(t, 0, 1)
    xs = [s[0] for s in stops]
    cols = np.array([s[1] for s in stops], dtype=np.float32)
    out = np.zeros(t.shape + (3,), dtype=np.float32)
    for c in range(3):
        out[..., c] = np.interp(t, xs, cols[:, c])
    return out


def normal_map(h, strength):
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * strength
    dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * strength
    nz = np.ones_like(h)
    n = np.sqrt(dx * dx + dy * dy + nz * nz)
    img = np.stack([(-dx / n) * 0.5 + 0.5, (-dy / n) * 0.5 + 0.5, (nz / n) * 0.5 + 0.5], axis=2)
    return (img * 255).astype(np.uint8)


def save(name, color, height, strength):
    Image.fromarray(np.clip(color, 0, 255).astype(np.uint8)).save(os.path.join(OUT, f'{name}-map.jpg'), quality=92)
    Image.fromarray(normal_map(height, strength)).save(os.path.join(OUT, f'{name}-normal.jpg'), quality=90)
    print('ok', name)


yy, xx = np.mgrid[0:S, 0:S] / S

# Walnut: refined straight-grained quarter-sawn American walnut (long subtle horizontal fibers)
fine_fibers = periodic_noise(S, 0.9, (6.0, 0.35), 2)
med_grain = periodic_noise(S, 1.5, (4.5, 0.6), 4)
broad_tone = periodic_noise(S, 2.4, (2.2, 0.8), 1)
pores = periodic_noise(S, 0.35, (8.0, 0.5), 3)
g = 0.42 * fine_fibers + 0.36 * med_grain + 0.22 * broad_tone
walnut = palette(
    g,
    [
        (0.0, (70, 44, 28)),
        (0.35, (96, 62, 39)),
        (0.7, (118, 79, 51)),
        (1.0, (136, 94, 62)),
    ],
)
walnut *= (0.94 + 0.11 * pores)[..., None]
save('real-walnut-wood', walnut, g * 0.55 + pores * 0.45, 1.2)

# Cream bouclé
b1 = periodic_noise(S, 0.55, seed=11)
b2 = periodic_noise(S, 1.4, seed=12)
loops = np.abs(np.sin(b1 * 18)) * 0.6 + b2 * 0.4
cream = palette(loops, [(0.0, (214, 204, 188)), (0.5, (234, 227, 214)), (1.0, (249, 245, 237))])
save('real-cream-boucle', cream, loops, 4.0)

# Grey nubuck
n1 = periodic_noise(S, 1.1, seed=21)
n2 = periodic_noise(S, 0.45, seed=22)
nap = n1 * 0.55 + n2 * 0.45
grey = palette(nap, [(0.0, (92, 94, 99)), (0.5, (112, 114, 119)), (1.0, (132, 134, 139))])
save('real-grey-nubuck', grey, nap, 2.0)

# Leather: pebbled grain
p1 = periodic_noise(S, 0.2, seed=31)
p2 = periodic_noise(S, 1.6, seed=32)
peb = np.abs(np.sin(p1 * 40)) * 0.55 + p2 * 0.45
cog = palette(peb, [(0.0, (104, 60, 34)), (0.5, (128, 77, 44)), (1.0, (150, 94, 56))])
save('real-cognac-leather', cog, peb, 2.6)
esp = palette(peb, [(0.0, (36, 24, 18)), (0.5, (54, 36, 26)), (1.0, (74, 50, 36))])
save('real-espresso-leather', esp, peb, 2.6)

# Travertine: honed horizontal mineral strata with delicate natural pores
strata = periodic_noise(S, 1.4, (5.5, 0.55), 41)
cloud = periodic_noise(S, 2.2, (2.5, 0.8), 42)
fine = periodic_noise(S, 0.7, (3.0, 0.8), 44)
pr = periodic_noise(S, 0.2, (3.5, 0.8), 43)
tr = 0.45 * strata + 0.35 * cloud + 0.20 * fine
trav = palette(tr, [(0.0, (194, 183, 168)), (0.5, (214, 204, 189)), (1.0, (232, 224, 211))])
pits = (pr > 0.93).astype(np.float32)
trav *= (1 - 0.18 * pits)[..., None]
save('real-travertine', trav, tr - pits * 0.4, 1.6)
