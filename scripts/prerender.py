"""Pré-rendu du contenu généré en JavaScript (référencement + affichage plus rapide).

Certaines pages construisent leur contenu principal (titre h1, chapitres, cartes) en
JavaScript à partir de window.DATA. Ce script ouvre chaque page construite dans un
navigateur sans interface, récupère le HTML produit et l'enregistre dans
src/prerender/<page>/<id>.html. Les pages l'insèrent dans leur HTML statique ; le
JavaScript le régénère ensuite à l'identique.

À relancer après toute modification de window.DATA / des textes d'une page produit :
    npx astro build
    python3 -m http.server 8790 --directory .vercel/output/static &
    python3 scripts/prerender.py
    npx astro build   # reconstruit avec le contenu à jour
"""
import os, re
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'src', 'prerender')
BASE = os.environ.get('PRERENDER_BASE', 'http://localhost:8790')

PAGES = {
    'chauffage': ['cards'],
    'chauffe-eau-thermodynamique': ['sub', 'chapters', 'cards'],
    'fenetres': ['sub', 'chapters', 'cards'],
    'isolation-combles': ['sub', 'chapters', 'cards'],
    'isolation-murs-exterieur': ['sub', 'chapters', 'cards'],
    'isolation-murs-interieur': ['sub', 'chapters', 'cards'],
    'isolation-murs': ['cards', 'aideshub'],
    'isolation-planchers': ['sub', 'chapters', 'cards'],
    'pompe-a-chaleur-air-air': ['sub', 'chapters', 'cards'],
    'pompe-a-chaleur-air-eau': ['sub', 'chapters', 'cards'],
    'ventilation': ['sub', 'chapters', 'cards'],
}

# Capture le HTML juste après le premier rendu, avant les animations au défilement.
GRAB = """(ids) => Object.fromEntries(ids.map(i => [i, document.getElementById(i)?.innerHTML || '']))"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1440, 'height': 900})
    for page, ids in PAGES.items():
        pg.goto(f'{BASE}/{page}', wait_until='domcontentloaded')
        html = pg.evaluate(GRAB, ids)
        os.makedirs(os.path.join(OUT, page), exist_ok=True)
        for i, h in html.items():
            h = re.sub(r'\s(style="[^"]*(?:transform|opacity)[^"]*")', '', h)  # états d'animation
            open(os.path.join(OUT, page, f'{i}.html'), 'w', encoding='utf-8').write(h.strip() + '\n')
            print(f'{page}/{i}.html  {len(h)//1024} Ko')
    b.close()
