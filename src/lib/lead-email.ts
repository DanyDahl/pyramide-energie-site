// Mise en forme de l'e-mail d'alerte « nouvelle demande », lisible par un conseiller.
import { esc } from './mail';

const LABELS: Record<string, Record<string, string>> = {
  travaux: {
    'pac-air-eau': 'Pompe à chaleur air/eau', 'pac-air-air': 'Pompe à chaleur air/air', ballon: 'Chauffe-eau thermodynamique',
    murs: 'Isolation des murs', combles: 'Isolation des combles', plancher: 'Isolation du plancher bas', vmc: 'Ventilation (VMC)',
    fenetres: 'Fenêtres', interieur: 'Rénovation intérieure', nsp: 'À définir avec un conseiller',
  },
  prio: { factures: 'Réduire les factures', chaud: 'Plus chaud l\'hiver', frais: 'Plus frais l\'été', panne: 'Équipement ancien ou en panne', valeur: 'Valoriser la maison', air: 'Air plus sain', bruit: 'Moins de bruit' },
  delai: { asap: 'Dès que possible', '3m': 'Dans les 3 mois', '6m': 'Dans les 6 mois', info: 'Se renseigne' },
  occupant: { po: 'Propriétaire occupant', pb: 'Propriétaire bailleur', loc: 'Locataire', rs: 'Résidence secondaire' },
  age: { lt2: 'Moins de 2 ans', mid: '2 à 15 ans', gt15: 'Plus de 15 ans', nsp: 'Ne sait pas' },
  chauffage: { gaz: 'Chaudière gaz', fioul: 'Chaudière fioul', elec: 'Électrique', bois: 'Bois', pac: 'Pompe à chaleur', autre: 'Autre' },
  categorie: { tm: 'Très modestes', m: 'Modestes', i: 'Intermédiaires', s: 'Supérieurs', nsp: 'Non communiqués' },
  profil: { part: 'Particulier', copro: 'Copropriété ou syndic', bailleur: 'Bailleur social', invest: 'Propriétaire bailleur ou investisseur', pro: 'Professionnel (local)' },
  bien: { maison: 'Maison', appart: 'Appartement', immeuble: 'Immeuble (parties communes)', local: 'Local professionnel' },
  intTrav: { complete: 'Rénovation complète', sdb: 'Salle de bain', cuisine: 'Cuisine', sols: 'Sols', murs: 'Murs et peinture', platre: 'Plâtrerie, cloisons, faux plafonds', macon: 'Maçonnerie', communs: 'Parties communes', autre: 'Autre' },
  occup: { occupe: 'Occupé pendant les travaux', vide: 'Vide pendant les travaux' },
  budget: { lt10: 'Moins de 10 000 €', '10-30': '10 000 à 30 000 €', '30-60': '30 000 à 60 000 €', gt60: 'Plus de 60 000 €', nsp: 'Ne sait pas' },
  docs: { plans: 'A des plans', photos: 'A des photos', proj: 'Souhaite une projection visuelle', memoire: 'Besoin d\'un mémoire technique' },
  creneau: { matin: 'le matin', midi: 'le midi', aprem: 'l\'après-midi', soir: 'en fin de journée' },
};
const label = (k: string, v: unknown) => LABELS[k]?.[String(v)] ?? String(v ?? '');
const list = (k: string, v: unknown) => (Array.isArray(v) ? v.map((x) => label(k, x)).filter(Boolean).join(', ') : '');
const eur = (n: number) => new Intl.NumberFormat('fr-FR').format(Math.round(n)) + ' €';

export function leadEmail(f: Record<string, any>) {
  const sim = f.simulation && typeof f.simulation === 'object' ? f.simulation : null;
  const ri = f.interieur && typeof f.interieur === 'object' ? f.interieur : null;
  const travaux = list('travaux', f.travaux) || 'Non précisé';
  const rows: [string, string][] = [
    ['Téléphone', f.tel],
    ['E-mail', f.email],
    ['Rappel souhaité', list('creneau', f.creneau) || 'Indifférent'],
    ['Adresse', [f.cp, f.commune].filter(Boolean).join(' ')],
    ['Travaux', travaux],
    ['Délai', label('delai', f.delai)],
    ['Demandeur', ri ? label('profil', ri.profil) : ''],
    ['Bien', ri ? [label('bien', ri.bien), ri.surface && `${ri.surface} m² concernés`].filter(Boolean).join(' · ') : ''],
    ['Travaux intérieurs', ri ? list('intTrav', ri.travaux) : ''],
    ['Pendant les travaux', ri ? label('occup', ri.occupation) : ''],
    ['Budget envisagé', ri ? label('budget', ri.budget) : ''],
    ['Préparation', ri ? list('docs', ri.documents) : ''],
    ['Priorités', list('prio', f.prio)],
    ['Logement', [f.logement === 'maison' ? 'Maison' : f.logement === 'appart' ? 'Appartement' : '', f.surface && `${f.surface} m²`, label('age', f.age)].filter(Boolean).join(' · ')],
    ['Occupation', label('occupant', f.occupant)],
    ['Chauffage actuel', label('chauffage', f.chauffage)],
    ['DPE', f.dpe === 'nsp' ? 'Non connu' : f.dpe],
    ['Foyer', [f.personnes && `${f.personnes} personne${f.personnes > 1 ? 's' : ''}`, f.categorie && `revenus ${label('categorie', f.categorie).toLowerCase()}`, f.rfr && `RFR ${eur(Number(f.rfr))}`].filter(Boolean).join(' · ')],
    ['Aides estimées', sim && typeof sim.total === 'number' ? eur(sim.total) : ''],
    ['Précisions', f.precisions],
    ['Intention', ({ info: 'Se renseigne', devis: 'Souhaite un devis', conseiller: 'Souhaite être contacté par un conseiller' } as Record<string, string>)[f.motif] ?? ''],
    ['Reste à charge estimé', sim && sim.full ? '0 € (financement à 100 %)' : sim && typeof sim.reste === 'number' ? eur(sim.reste) : ''],
    ['Origine', f.source === 'simulateur' ? 'Simulateur d\'aides' : 'Formulaire « Parlons de votre projet »'],
    ['Dossier', f.ref],
  ].filter(([, v]) => v) as [string, string][];

  const who = `${f.prenom ?? ''} ${f.nom ?? ''}`.trim();
  const subject = `Nouvelle demande : ${who} · ${travaux} · ${[f.cp, f.commune].filter(Boolean).join(' ')}`.slice(0, 180);
  const text = `Nouvelle demande depuis le site\n\n${who}\n` + rows.map(([k, v]) => `${k} : ${v}`).join('\n');
  const html = `<div style="font-family:Arial,sans-serif;color:#16232B;max-width:620px">
  <p style="margin:0 0 4px;color:#5E8A0E;font-weight:bold">Nouvelle demande depuis le site</p>
  <h2 style="margin:0 0 6px;font-size:22px">${esc(who)}</h2>
  <p style="margin:0 0 18px"><a href="tel:${esc(String(f.tel ?? '').replace(/\s/g, ''))}" style="font-size:18px;color:#174A65;font-weight:bold">${esc(f.tel)}</a></p>
  <table style="border-collapse:collapse;width:100%;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="padding:7px 10px;border-bottom:1px solid #E6EBEE;color:#56656C;width:38%;vertical-align:top">${esc(k)}</td><td style="padding:7px 10px;border-bottom:1px solid #E6EBEE">${esc(v)}</td></tr>`)
    .join('')}</table>
  <p style="margin:18px 0 0;font-size:12px;color:#8A979D">Fiche complète enregistrée dans Supabase (table « leads »).</p>
</div>`;
  return { subject, text, html, replyTo: f.email || undefined };
}
