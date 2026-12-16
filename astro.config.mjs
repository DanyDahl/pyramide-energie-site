// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Pages statiques (rapides, idéales pour le référencement) ; seules les routes /api/* tournent côté serveur.
export default defineConfig({
  site: 'https://www.pyramides-energies.com',
  output: 'static',
  adapter: vercel(),
  trailingSlash: 'never',
  build: { format: 'directory' },
  compressHTML: true,
  // Anciennes pages du site Squarespace -> nouvelles pages (redirections permanentes, pour conserver le référencement).
  redirects: {
    '/home': { status: 301, destination: '/' },
    '/contact': { status: 301, destination: '/projet' },
    '/about': { status: 301, destination: '/qui-sommes-nous' },
    '/b-to-b-1': { status: 301, destination: '/qui-sommes-nous' },
    '/les-professionnels': { status: 301, destination: '/qui-sommes-nous' },
    '/isolation-des-combles': { status: 301, destination: '/isolation-combles' },
    '/murs-inter-iti': { status: 301, destination: '/isolation-murs-interieur' },
    '/murs-ext-ite': { status: 301, destination: '/isolation-murs-exterieur' },
    '/sous-face-de-plancher-bas-iti': { status: 301, destination: '/isolation-planchers' },
    '/la-pompe-chaleur': { status: 301, destination: '/pompe-a-chaleur-air-eau' },
    '/la-pompe-chaleur-1euro': { status: 301, destination: '/pompe-a-chaleur-air-eau' },
    '/les-panneaux-solaires': { status: 301, destination: '/chauffage' },
    '/vmc': { status: 301, destination: '/ventilation' },
    '/les-menuiseries': { status: 301, destination: '/fenetres' },
    '/nouvelle-page': { status: 301, destination: '/' },
  },
});
