-- Public auction sale date, exposed through auction_public_facts with the
-- same pattern as run_and_drive (20261111043640). The public site cannot read
-- auction_opportunities (RLS: authenticated admins only), so the sale date
-- stored in auction_metadata.auction_date never reached the public catalog:
-- normalizeVehicle builds `auction` without saleDate and the direct
-- enrichment from auction_opportunities is unusable with the anon key.
-- This adds the date to the public facts table and keeps it in sync.

alter table public.auction_public_facts
  add column if not exists auction_date text;

create or replace function public.sync_auction_public_fact() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if TG_OP = 'DELETE' then
    delete from public.auction_public_facts where vehicle_id = OLD.linked_vehicle_id;
    return OLD;
  end if;
  if TG_OP = 'UPDATE' and OLD.linked_vehicle_id is distinct from NEW.linked_vehicle_id then
    delete from public.auction_public_facts where vehicle_id = OLD.linked_vehicle_id;
  end if;
  if NEW.linked_vehicle_id is not null then
    insert into public.auction_public_facts(vehicle_id, run_and_drive, auction_date)
    values (NEW.linked_vehicle_id, NEW.status = 'published' and
      lower(regexp_replace(trim(coalesce(NEW.auction_metadata->>'run_and_drive', '')), '\s+', ' ', 'g'))
        in ('run and drive', 'reported run and drive'),
      case when NEW.status = 'published' then NEW.auction_metadata->>'auction_date' end)
    on conflict (vehicle_id) do update set
      run_and_drive = excluded.run_and_drive,
      auction_date = excluded.auction_date;
  end if;
  return NEW;
end;
$$;

-- Backfill for opportunities already published (facts rows may already exist
-- from the run_and_drive sync, so upsert on conflict).
insert into public.auction_public_facts(vehicle_id, run_and_drive, auction_date)
select a.linked_vehicle_id,
  lower(regexp_replace(trim(coalesce(a.auction_metadata->>'run_and_drive', '')), '\s+', ' ', 'g'))
    in ('run and drive', 'reported run and drive'),
  a.auction_metadata->>'auction_date'
from public.auction_opportunities a
join public.vehicles v on v.id = a.linked_vehicle_id
where a.status = 'published' and v.published = true and v.source_type = 'other'
  and v.status in ('available', 'reserved', 'sold')
on conflict (vehicle_id) do update set
  run_and_drive = excluded.run_and_drive,
  auction_date = excluded.auction_date;
