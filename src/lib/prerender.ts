// Contenu pré-rendu (voir scripts/prerender.py) : inséré dans le HTML statique des pages
// produits pour que Google et le premier affichage aient le texte sans attendre le JavaScript.
const files = import.meta.glob('../prerender/**/*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const pre = (page: string, id: string): string => files[`../prerender/${page}/${id}.html`] ?? '';
