# Pyramide Énergie — site internet

Site de Pyramide Énergie (rénovation énergétique, pompes à chaleur), construit avec [Astro](https://astro.build) et hébergé sur Vercel.

- **Pages statiques** : rapides et faciles à référencer.
- **Routes serveur** (`/api/*`) pour les formulaires, enregistrés dans Supabase.

## Lancer le site sur un ordinateur

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # version de production dans dist/ et .vercel/output/
```

Node.js 20 ou plus récent est nécessaire.

## Organisation

```
src/
  data/site.ts          Coordonnées, menus, logos, icônes : un seul endroit à modifier
  layouts/Base.astro    Gabarit commun (balises SEO, données structurées, en-tête, pied de page)
  components/           Header, Footer, EndBand (bandeau de fin de page), Icon
  pages/                Une page = un fichier ; l'URL reprend le nom du fichier
  pages/api/            lead.ts (demandes de projet), newsletter.ts (inscriptions)
  pages/sitemap.xml.ts  Plan du site généré automatiquement
  lib/supabase.ts       Écriture dans Supabase, côté serveur uniquement
public/                 Images, film de l'accueil, styles et script communs (site.css, site.js)
supabase/schema.sql     Tables à créer dans Supabase
```

## Variables d'environnement (Vercel → Settings → Environment Variables)

| Nom | Rôle |
|---|---|
| `SUPABASE_URL` | Adresse du projet Supabase |
| `SMTP_USER` | Adresse Google Workspace qui envoie les alertes (ex. contact@pyramides-energies.com) |
| `SMTP_PASS` | Mot de passe d'application Google de cette adresse (secret) |
| `LEAD_NOTIFY_EMAIL` | Destinataire des alertes : projet@pyramides-energies.com |
| `SUPABASE_SERVICE_ROLE_KEY` | Clé secrète Supabase (`sb_secret_…` ou ancienne clé `service_role`). Jamais dans le code ni dans un message. |

Sans ces variables, le site fonctionne, mais l'envoi des formulaires affiche un message d'erreur invitant à appeler.

## Mettre à jour

- **Téléphone, adresse, horaires, menus** : `src/data/site.ts`.
- **Contenu d'une page** : le fichier correspondant dans `src/pages/`.
- **Nouveau flash** : dupliquer une page `flash-*.astro`, puis l'ajouter à la page `flash-renovation.astro`. Une gestion par fichiers Markdown est prévue.

Chaque modification poussée sur la branche `main` est mise en ligne automatiquement par Vercel.

## Feuille de route

1. Mise en ligne de la version reprise du prototype (en cours).
2. Découpage des styles et scripts propres à chaque page en composants réutilisables.
3. Flashs en Markdown (collection de contenu Astro).
4. Alerte e-mail à chaque nouvelle demande, puis Espace Pyramide (suivi client).

## Performance et référencement (16/12/2026)
- **Images** : toutes en WebP (`scripts/optimize_images.py` convertit les nouveaux .jpg déposés dans `public/`). L'image de partage `og-pyramide-energie.jpg` reste en JPEG.
- **Film de l'accueil** : seuls l'ouverture et le premier plan se chargent à l'arrivée ; le reste du film se charge dès que le visiteur fait défiler.
- **Polices** : Inter et Poppins hébergées dans `public/fonts` (plus de Google Fonts).
- **Contenu pré-rendu** : le texte des pages produits (titre h1, chapitres, cartes) est inséré dans le HTML statique depuis `src/prerender/`. Après une modification de `window.DATA` ou des textes d'une page produit, relancer `scripts/prerender.py` (mode d'emploi en tête du fichier).
- **Cache** : `npm run build` ajoute des en-têtes de cache (`scripts/headers.mjs`) : polices 1 an, images 1 semaine, CSS/JS 1 heure.
