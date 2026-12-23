-- Seguimiento de importación por código (Transformación 2026-12-22, Fase 6).
-- El cliente consulta el estado de SU importación con un código exacto.
-- La tabla NO es legible por anon: la consulta pública pasa solo por la
-- función SECURITY DEFINER track_import(), que devuelve una sola fila y
-- únicamente si el código coincide exactamente. El admin (authenticated)
-- gestiona las filas desde /admin/seguimiento.

create table if not exists public.import_orders (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  vehicle_label text not null,
  customer_name text,
  status text not null default 'comprado'
    check (status in ('comprado', 'en_puerto', 'en_transito', 'en_aduana', 'entregado')),
  status_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.import_orders is 'Seguimiento de importaciones por código (Fase 6, 2026-12-22). Código exacto por cliente; sin acceso directo para anon.';

alter table public.import_orders enable row level security;

drop policy if exists import_orders_admin_all on public.import_orders;
create policy import_orders_admin_all
  on public.import_orders
  for all
  to authenticated
  using (true)
  with check (true);

create or replace function public.track_import(p_code text)
returns jsonb
language sql
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'vehicle_label', o.vehicle_label,
    'status', o.status,
    'status_note', o.status_note,
    'updated_at', o.updated_at
  )
  from public.import_orders o
  where o.code = upper(btrim(p_code))
  limit 1;
$$;

revoke all on function public.track_import(text) from public;
grant execute on function public.track_import(text) to anon, authenticated;
