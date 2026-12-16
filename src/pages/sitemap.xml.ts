// Plan du site pour les moteurs de recherche, généré à partir des pages existantes.
import type { APIRoute } from 'astro';

const EXCLUDE = new Set(['404']);
const PRIORITY: Record<string, string> = { '': '1.0', simulateur: '0.9', 'pompe-a-chaleur-air-eau': '0.9', financements: '0.8', 'financement-prime-energie': '0.8' };

export const GET: APIRoute = ({ site }) => {
  const pages = Object.keys(import.meta.glob('./**/*.astro'))
    .map((p) => p.replace(/^\.\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, ''))
    .filter((p) => !EXCLUDE.has(p) && !p.startsWith('api'))
    .sort();
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map((p) => {
      const loc = new URL(p ? `/${p}` : '/', site).href;
      const prio = PRIORITY[p] ?? (p.startsWith('flash-') ? '0.6' : '0.7');
      return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${prio}</priority></url>`;
    })
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
