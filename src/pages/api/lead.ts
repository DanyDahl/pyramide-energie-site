// Reçoit une fiche projet (formulaire « Parlons de votre projet ») et l'enregistre dans Supabase.
import type { APIRoute } from 'astro';
import { insert, json, clean } from '../../lib/supabase';
import { mailReady, sendMail } from '../../lib/mail';
import { leadEmail } from '../../lib/lead-email';

export const prerender = false;

const PHONE = /^(?:\+33|0)[1-9](?:[ .-]?\d{2}){4}$/;

export const POST: APIRoute = async ({ request }) => {
  let f: Record<string, unknown>;
  try {
    f = await request.json();
  } catch {
    return json({ ok: false, error: 'Requête invalide.' }, 400);
  }

  // Champ piège invisible : rempli uniquement par les robots.
  if (clean(f.website)) return json({ ok: true });

  const prenom = clean(f.prenom, 80), nom = clean(f.nom, 80), tel = clean(f.tel, 30);
  const email = clean(f.email, 160);
  if (!prenom || !nom || !PHONE.test(tel) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, error: 'Coordonnées incomplètes.' }, 422);
  if (f.consentement !== true) return json({ ok: false, error: 'Consentement requis.' }, 422);

  try {
    await insert('leads', {
      ref: clean(f.ref, 30),
      prenom,
      nom,
      telephone: tel,
      email,
      code_postal: clean(f.cp, 5),
      commune: clean(f.commune, 120),
      travaux: Array.isArray(f.travaux) ? f.travaux.map((v) => clean(v, 40)) : [],
      categorie_revenus: clean(f.categorie, 4) || null,
      aides_estimees: typeof (f.simulation as { total?: unknown } | null)?.total === 'number' ? (f.simulation as { total: number }).total : null,
      fiche: f, // fiche complète, pour le conseiller
      source: clean(request.headers.get('referer'), 300),
    });
  } catch (e) {
    console.error(e);
    return json({ ok: false, error: "L'enregistrement a échoué." }, 500);
  }

  // Alerte e-mail au service projet. La demande est déjà enregistrée : un échec d'envoi ne bloque pas le visiteur.
  if (mailReady) {
    try {
      await sendMail(leadEmail({ ...f, prenom, nom, tel }));
    } catch (e) {
      console.error('Alerte e-mail non envoyée', e);
    }
  }
  return json({ ok: true });
};
