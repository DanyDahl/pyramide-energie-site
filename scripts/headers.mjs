// Après « astro build » : ajoute des en-têtes de cache aux fichiers statiques dans la config Vercel.
// Polices : 1 an. Images : 1 semaine, puis rafraîchies en arrière-plan. CSS/JS : 1 heure.
import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../.vercel/output/config.json', import.meta.url);
const cfg = JSON.parse(readFileSync(file, 'utf8'));
const rules = [
  { src: '^/fonts/(.*)$', cc: 'public, max-age=31536000, immutable' },
  { src: '^/(.*)\\.(webp|png|svg|jpg|ico)$', cc: 'public, max-age=604800, stale-while-revalidate=2592000' },
  { src: '^/(site\\.css|site\\.js|communes\\.csv)$', cc: 'public, max-age=3600, stale-while-revalidate=86400' },
];
const routes = rules.map(r => ({ src: r.src, headers: { 'Cache-Control': r.cc }, continue: true }));
cfg.routes = [...routes, ...(cfg.routes || []).filter(r => !routes.some(x => x.src === r.src))];
writeFileSync(file, JSON.stringify(cfg, null, 2));
console.log(`headers: ${routes.length} règles de cache ajoutées`);
