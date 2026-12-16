// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Pages statiques (rapides, idéales pour le référencement) ; seules les routes /api/* tournent côté serveur.
export default defineConfig({
  site: 'https://pyramides-energies.com',
  output: 'static',
  adapter: vercel(),
  trailingSlash: 'never',
  build: { format: 'directory' },
  compressHTML: true,
});
