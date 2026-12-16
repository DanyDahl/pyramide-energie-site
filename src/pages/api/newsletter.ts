// Inscription à la lettre « Les flash de la rénovation ».
import type { APIRoute } from 'astro';
import { insert, json, clean } from '../../lib/supabase';

export const prerender = false;

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export const POST: APIRoute = async ({ request }) => {
  let b: Record<string, unknown>;
  try {
    b = await request.json();
  } catch {
    return json({ ok: false, error: 'Requête invalide.' }, 400);
  }
  if (clean(b.website)) return json({ ok: true }); // robot

  const email = clean(b.email, 160).toLowerCase();
  if (!EMAIL.test(email)) return json({ ok: false, error: 'Adresse e-mail invalide.' }, 422);
  if (b.consentement !== true) return json({ ok: false, error: 'Consentement requis.' }, 422);

  try {
    await insert('newsletter', { email, profil: b.profil === 'pro' ? 'pro' : 'particulier', source: clean(request.headers.get('referer'), 300) });
    return json({ ok: true });
  } catch (e) {
    // Adresse déjà inscrite : on répond comme si tout allait bien.
    if (String(e).includes('23505')) return json({ ok: true });
    console.error(e);
    return json({ ok: false, error: "L'inscription a échoué." }, 500);
  }
};
