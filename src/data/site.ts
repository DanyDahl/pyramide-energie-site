// Données partagées du site : coordonnées, menus, logos et icônes.
// Modifier ici met à jour l'en-tête, le menu mobile et le pied de page de toutes les pages.

export const SITE = {
  name: 'Pyramide Énergie',
  url: 'https://www.pyramides-energies.com',
  tagline: "L'expert de la rénovation énergétique de votre habitat",
  phone: '01 88 81 21 00',
  phoneHref: 'tel:+33188812100',
  email: 'contact@pyramides-energies.com',
  street: '3 bis rue Magnier Bedu',
  postalCode: '95410',
  city: 'Groslay',
  hours: ['Du lundi au vendredi', '9 h – 12 h 30 et 14 h – 17 h 30'],
  openingHours: ['Mo-Fr 09:00-12:30', 'Mo-Fr 14:00-17:30'],
};

/** Tracés SVG (24×24, trait) utilisés par le composant Icon. */
export const ICONS: Record<string, string> = {
  "pac": "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><circle cx=\"9\" cy=\"12\" r=\"3.2\"/><path d=\"M15 10h3M15 14h3\"/>",
  "clim": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"7\" rx=\"2\"/><path d=\"M7 16c0 2 1 3 1 3M12 15v4M17 16c0 2-1 3-1 3\"/>",
  "ballon": "<rect x=\"7\" y=\"3\" width=\"10\" height=\"18\" rx=\"5\"/><path d=\"M10 9h4M12 13v4\"/>",
  "mur": "<path d=\"M3 5h18v14H3zM3 10h18M3 15h18M8 5v5M15 10v5M9 15v4\"/>",
  "toit": "<path d=\"M3 12l9-7 9 7\"/><path d=\"M6 10.5V19h12v-8.5\"/><path d=\"M8 14h8\"/>",
  "sol": "<path d=\"M3 9h18v4H3zM5 13v6M19 13v6M8 16h8\"/>",
  "vmc": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M12 12c0-3 2-4 3-4M12 12c-3 0-4 2-4 3M12 12c0 3-2 4-3 4M12 12c3 0 4-2 4-3\"/>",
  "win": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"1\"/><path d=\"M12 3v18M5 12h14\"/>",
  "mpr": "<path d=\"M3 21h18M5 21V10M19 21V10M9 21v-6h6v6\"/><path d=\"M2 10l10-6 10 6\"/>",
  "cee": "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>",
  "ptz": "<rect x=\"3\" y=\"6\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M3 10h18M7 15h4\"/>",
  "tva": "<path d=\"M19 5L5 19\"/><circle cx=\"7\" cy=\"7\" r=\"2.5\"/><circle cx=\"17\" cy=\"17\" r=\"2.5\"/>",
  "grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>",
  "home": "<path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v10h14V10\"/>",
  "calc": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M16 11v4\"/>",
  "tel": "<path d=\"M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2\"/>",
  "cv": "<path d=\"M6 9l6 6 6-6\"/>",
  "menu": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>",
  "x": "<path d=\"M6 6l12 12M18 6L6 18\"/>",
  "chk": "<path d=\"M5 12.5l4.5 4.5L19 7.5\"/>",
  "flash": "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>",
  "team": "<circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6\"/><circle cx=\"17\" cy=\"9\" r=\"2.4\"/><path d=\"M15.5 14.2c2.9.3 5.5 2.6 5.5 5.8\"/>",
  "star": "<path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z\"/>",
  "badge": "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"M8.5 14L7 21l5-2.5L17 21l-1.5-7\"/>",
  "pin": "<path d=\"M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.5\"/>",
  "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
  "brush": "<path d=\"M14 4l6 6-8 8H6v-6z\"/><path d=\"M4 20l2-2\"/>"
};

export type Link = { href: string; icon: string; title: string; sub: string; tag?: string };

/** Menu « Rénovation énergétique ». */
export const SOLUTIONS: { group: string; items: Link[]; more: { href: string; title: string } | null }[] = [
  {
    "group": "Chauffage et eau chaude",
    "items": [
      {
        "href": "/pompe-a-chaleur-air-eau",
        "icon": "pac",
        "title": "Pompe à chaleur air/eau",
        "sub": "Remplace votre chaudière",
        "tag": "Jusqu'à 100 % financée"
      },
      {
        "href": "/pompe-a-chaleur-air-air",
        "icon": "clim",
        "title": "Pompe à chaleur air/air",
        "sub": "Chauffe et rafraîchit"
      },
      {
        "href": "/chauffe-eau-thermodynamique",
        "icon": "ballon",
        "title": "Chauffe-eau thermodynamique",
        "sub": "L'eau chaude à petit prix"
      }
    ],
    "more": {
      "href": "/chauffage",
      "title": "Toutes les solutions de chauffage"
    }
  },
  {
    "group": "Isolation",
    "items": [
      {
        "href": "/isolation-murs",
        "icon": "mur",
        "title": "Isolation des murs",
        "sub": "Par l'extérieur ou l'intérieur"
      },
      {
        "href": "/isolation-combles",
        "icon": "toit",
        "title": "Isolation des combles",
        "sub": "Perdus ou aménagés"
      },
      {
        "href": "/isolation-planchers",
        "icon": "sol",
        "title": "Isolation des planchers bas",
        "sub": "Fini les sols froids"
      }
    ],
    "more": null
  },
  {
    "group": "Air et menuiseries",
    "items": [
      {
        "href": "/ventilation",
        "icon": "vmc",
        "title": "Ventilation (VMC)",
        "sub": "Un air sain, sans humidité"
      },
      {
        "href": "/fenetres",
        "icon": "win",
        "title": "Fenêtres",
        "sub": "Lumière et confort"
      },
      {
        "href": "/renovation-interieure",
        "icon": "brush",
        "title": "Rénovation intérieure",
        "sub": "Second œuvre, salles de bain…"
      }
    ],
    "more": null
  }
];

/** Menu « Aides & Primes » (la Prime énergie passe avant MaPrimeRénov'). */
export const FINANCEMENTS: Link[] = [
  {
    "href": "/financements",
    "icon": "grid",
    "title": "Vue d'ensemble",
    "sub": "Toutes les aides en un coup d'œil"
  },
  {
    "href": "/financement-prime-energie",
    "icon": "cee",
    "title": "Prime énergie (CEE)",
    "sub": "Renforcée pour la pompe à chaleur"
  },
  {
    "href": "/financement-maprimerenov",
    "icon": "mpr",
    "title": "MaPrimeRénov'",
    "sub": "Pour les rénovations d'ampleur"
  },
  {
    "href": "/financement-eco-ptz",
    "icon": "ptz",
    "title": "Éco-prêt à taux zéro",
    "sub": "Le reste à charge sans intérêts"
  },
  {
    "href": "/financement-autres-aides",
    "icon": "tva",
    "title": "TVA réduite et aides locales",
    "sub": "Des économies en plus"
  }
];

/** Menu « À propos ». */
export const ABOUT: Link[] = [
  {
    "href": "/qui-sommes-nous",
    "icon": "team",
    "title": "Qui sommes-nous",
    "sub": "Notre histoire et nos engagements"
  },
  {
    "href": "/qui-sommes-nous#labels",
    "icon": "badge",
    "title": "Nos qualifications",
    "sub": "RGE, MaPrimeRénov', CEE"
  },
  {
    "href": "/qui-sommes-nous#avis",
    "icon": "star",
    "title": "Ils nous ont fait confiance",
    "sub": "Témoignages de clients"
  },
  {
    "href": "/flash-renovation",
    "icon": "flash",
    "title": "Les flash de la rénovation",
    "sub": "Actualités des aides, MaPrimeRénov', CEE"
  }
];

/** Logos des aides et qualifications. */
export const LOGOS = [
  {
    "file": "logo-maprimerenov.webp",
    "w": 317,
    "h": 200,
    "alt": "MaPrimeRénov'",
    "href": "/financement-maprimerenov"
  },
  {
    "file": "logo-cee.webp",
    "w": 515,
    "h": 200,
    "alt": "Certificats d'économies d'énergie",
    "href": "/financement-prime-energie"
  },
  {
    "file": "logo-rge-qualibat.webp",
    "w": 167,
    "h": 200,
    "alt": "RGE Qualibat",
    "href": "/qui-sommes-nous#labels"
  },
  {
    "file": "logo-rge-qualipac.webp",
    "w": 609,
    "h": 200,
    "alt": "RGE QualiPAC (Qualit'EnR)",
    "href": "/qui-sommes-nous#labels"
  }
];

/** Produit présélectionné dans le simulateur, selon la page d'où l'on vient. */
export const PAGE_PRODUCT: Record<string, string> = {
  "/pompe-a-chaleur-air-eau": "pac-air-eau",
  "/pompe-a-chaleur-air-air": "pac-air-air",
  "/chauffe-eau-thermodynamique": "ballon",
  "/isolation-murs-exterieur": "ite",
  "/isolation-murs-interieur": "iti",
  "/isolation-combles": "combles",
  "/isolation-planchers": "plancher",
  "/ventilation": "vmc",
  "/fenetres": "fenetres"
};
