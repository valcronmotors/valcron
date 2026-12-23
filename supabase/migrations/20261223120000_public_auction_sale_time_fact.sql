-- Public auction sale TIME, exposed through auction_public_facts with the
-- same pattern as the sale date (20261220160000). The opportunities store
-- the Copart sale time in auction_metadata.sale_time («10:00 AM EST»), but
-- only the DATE reached the public catalog, so the site parsed
-- «2026-12-28» as midnight UTC: cards showed a phantom «7:00 p. m.» the
-- day before and hid same-day sales as already past (defect reported by
-- Gabriel 2026-12-23: «hay tarjetas que salen muy mal»).
-- This adds the time to the public facts table and keeps it in sync; the
-- site composes date + time into the exact New York instant.

alter table public.auction_public_facts
  add column if not exists sale_time text;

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
    insert into public.auction_public_facts(vehicle_id, run_and_drive, auction_date, sale_time)
    values (NEW.linked_vehicle_id, NEW.status = 'published' and
      lower(regexp_replace(trim(coalesce(NEW.auction_metadata->>'run_and_drive', '')), '\s+', ' ', 'g'))
        in ('run and drive', 'reported run and drive'),
      case when NEW.status = 'published' then NEW.auction_metadata->>'auction_date' end,
      case when NEW.status = 'published' then NEW.auction_metadata->>'sale_time' end)
    on conflict (vehicle_id) do update set
      run_and_drive = excluded.run_and_drive,
      auction_date = excluded.auction_date,
      sale_time = excluded.sale_time;
  end if;
  return NEW;
end;
$$;

-- Backfill for opportunities already published.
insert into public.auction_public_facts(vehicle_id, run_and_drive, auction_date, sale_time)
select a.linked_vehicle_id,
  lower(regexp_replace(trim(coalesce(a.auction_metadata->>'run_and_drive', '')), '\s+', ' ', 'g'))
    in ('run and drive', 'reported run and drive'),
  a.auction_metadata->>'auction_date',
  a.auction_metadata->>'sale_time'
from public.auction_opportunities a
join public.vehicles v on v.id = a.linked_vehicle_id
where a.status = 'published' and v.published = true and v.source_type = 'other'
  and v.status in ('available', 'reserved', 'sold')
on conflict (vehicle_id) do update set
  run_and_drive = excluded.run_and_drive,
  auction_date = excluded.auction_date,
  sale_time = excluded.sale_time;
