"""Convertit les photos JPEG/PNG du dossier public en WebP (qualité 76), en limitant la largeur.
Usage : python3 scripts/optimize_images.py  (les .jpg convertis sont supprimés ; l'image de partage og-*.jpg est conservée)."""
import os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image

PUB = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public')
KEEP = {'og-pyramide-energie.jpg'}            # les réseaux sociaux veulent du JPEG
MAXW = 1600                                     # largeur max des photos (hors planches du film)

def conv(path):
    rel = os.path.relpath(path, PUB)
    im = Image.open(path)
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') and path.endswith('.png') else 'RGB')
    if not rel.startswith(('f/', 'fm/')) and im.width > MAXW:
        im = im.resize((MAXW, round(im.height * MAXW / im.width)), Image.LANCZOS)
    out = os.path.splitext(path)[0] + '.webp'
    im.save(out, 'WEBP', quality=76, method=4)
    a, b = os.path.getsize(path), os.path.getsize(out)
    os.remove(path)
    return rel, a, b

if __name__ == '__main__':
    files = [os.path.join(d, f) for d, _, fs in os.walk(PUB) for f in fs
             if f.lower().endswith('.jpg') and f not in KEEP]
    with ProcessPoolExecutor(2) as ex:
        res = list(ex.map(conv, files, chunksize=8))
    A = sum(r[1] for r in res); B = sum(r[2] for r in res)
    print(f'{len(res)} images : {A/1e6:.1f} Mo -> {B/1e6:.1f} Mo')
