-- Base de données du site Pyramide Énergie (Supabase).
-- À exécuter une fois : Supabase → SQL Editor → New query → coller ce fichier → Run.

-- Demandes « Parlons de votre projet »
create table if not exists public.leads (
  id                uuid primary key default gen_random_uuid(),
  cree_le           timestamptz not null default now(),
  ref               text,
  statut            text not null default 'nouveau',   -- nouveau, rappelé, visite, devis, signé, perdu
  prenom            text not null,
  nom               text not null,
  telephone         text not null,
  email             text,
  code_postal       text,
  commune           text,
  travaux           text[] default '{}',
  categorie_revenus text,                               -- tm, m, i, s
  aides_estimees    integer,
  fiche             jsonb not null,                     -- fiche complète saisie par le visiteur
  source            text
);
create index if not exists leads_cree_le_idx on public.leads (cree_le desc);

-- Inscriptions à la lettre « Les flash de la rénovation »
create table if not exists public.newsletter (
  id        uuid primary key default gen_random_uuid(),
  cree_le   timestamptz not null default now(),
  email     text not null unique,
  profil    text not null default 'particulier',        -- particulier, pro
  source    text
);

-- Sécurité : aucune lecture ni écriture publique. Seul le serveur du site (clé service_role) écrit.
alter table public.leads enable row level security;
alter table public.newsletter enable row level security;

-- Autorisations : seul le rôle serveur (clé secrète du site) peut écrire et lire ces tables.
grant usage on schema public to service_role;
grant select, insert, update on public.leads to service_role;
grant select, insert, update on public.newsletter to service_role;
revoke all on public.leads from anon, authenticated;
revoke all on public.newsletter from anon, authenticated;
