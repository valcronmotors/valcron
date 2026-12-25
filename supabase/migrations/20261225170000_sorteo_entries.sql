-- Sorteo público de Instagram (2026-12-25): la página /sorteo registra
-- participaciones (nombre, WhatsApp y usuario de Instagram) para el sorteo
-- de combustible que se anuncia en la promo y la bio de IG.
-- Un registro por número de WhatsApp: la unicidad va sobre los dígitos
-- normalizados (whatsapp_digits), porque el mismo número llega con
-- formatos distintos (809-555-0100, +1 809 555 0100, 8095550100).
-- Anon solo puede INSERTAR (con las validaciones de la policy); la lectura
-- y gestión quedan para el admin del website en /admin/sorteo.

create table if not exists public.sorteo_entries (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(trim(nombre)) > 0),
  whatsapp text not null check (char_length(trim(whatsapp)) > 0),
  whatsapp_digits text not null unique,
  instagram text not null check (char_length(trim(instagram)) > 0),
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  created_at timestamptz not null default timezone('utc', now())
);

comment on table public.sorteo_entries is 'Participaciones del sorteo público de /sorteo. Insert público, lectura solo admin. Un registro por número de WhatsApp (whatsapp_digits único).';

create index if not exists sorteo_entries_created_idx
  on public.sorteo_entries (created_at desc);

alter table public.sorteo_entries enable row level security;

revoke all on table public.sorteo_entries from public;

grant insert on table public.sorteo_entries to anon, authenticated;
grant select, insert, update, delete on table public.sorteo_entries to authenticated;

drop policy if exists sorteo_entries_insert_public on public.sorteo_entries;
create policy sorteo_entries_insert_public
  on public.sorteo_entries
  for insert
  to anon, authenticated
  with check (
    char_length(trim(nombre)) > 0
    and char_length(trim(whatsapp)) > 0
    and char_length(trim(instagram)) > 0
    and whatsapp_digits ~ '^1[0-9]{10}$'
  );

drop policy if exists sorteo_entries_admin_all on public.sorteo_entries;
create policy sorteo_entries_admin_all
  on public.sorteo_entries
  for all
  to authenticated
  using (public.is_website_admin())
  with check (public.is_website_admin());
