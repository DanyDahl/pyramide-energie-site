// Écriture dans Supabase via son API REST, côté serveur uniquement.
// Les clés sont lues dans les variables d'environnement de Vercel : elles ne sont jamais envoyées au navigateur.

const url = import.meta.env.SUPABASE_URL ?? process.env.SUPABASE_URL;
const key = import.meta.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

export const supabaseReady = Boolean(url && key);

export async function insert(table: string, row: Record<string, unknown>): Promise<void> {
  if (!supabaseReady) throw new Error('Supabase non configuré (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).');
  const res = await fetch(`${url}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      apikey: key!,
      // Anciennes clés « service_role » (JWT) : à transmettre aussi en Authorization. Nouvelles clés « sb_secret_… » : apikey suffit.
      ...(key!.startsWith('eyJ') ? { Authorization: `Bearer ${key}` } : {}),
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(row),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status} : ${await res.text()}`);
}

/** Réponse JSON courte. */
export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

/** Nettoie une chaîne saisie par un visiteur (longueur bornée, espaces superflus). */
export const clean = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
