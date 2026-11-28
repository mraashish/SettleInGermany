-- Weekly supermarket deals, curated by AI from the chains' official online Prospekte.
-- Written only by the weekly crawler (service role, scripts/groceries/crawl.ts).
-- The app reads live, current deals and can report a mistake; 3 reports hide a deal.

create table public.grocery_deals (
  id uuid primary key default gen_random_uuid(),
  chain text not null,                       -- chain id from src/features/groceries/chains.ts
  product text not null,                     -- product name as printed (German)
  brand text,
  category text not null check (category in ('staples', 'vegetables', 'dairy', 'meat', 'drinks', 'household', 'other')),
  price numeric(8, 2) not null check (price > 0),
  regular_price numeric(8, 2) check (regular_price is null or regular_price > 0),
  unit text,                                 -- e.g. "1 kg", "500 g", "6 x 1.5 l"
  valid_from date not null,
  valid_to date not null check (valid_to >= valid_from),
  source_url text not null,                  -- the official Prospekt / offers page
  status text not null default 'live' check (status in ('live', 'held', 'hidden')),
  hold_reason text,                          -- why a sanity check held it back
  confidence real,
  reports integer not null default 0,
  run_id text not null,
  created_at timestamptz not null default now(),
  unique (chain, product, price, valid_from)
);
create index grocery_deals_live_idx on public.grocery_deals (status, valid_to, chain);

alter table public.grocery_deals enable row level security;

-- Everyone reads live deals that have not ended. Nobody writes directly (the crawler uses the service role).
create policy "anyone reads live grocery deals" on public.grocery_deals
  for select to anon, authenticated using (status = 'live' and valid_to >= current_date);

-- "Report a mistake": anyone can report; a deal with 3 reports is hidden until someone checks it.
create or replace function public.report_grocery_deal(deal_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.grocery_deals
     set reports = reports + 1,
         status = case when reports + 1 >= 3 then 'hidden' else status end
   where id = deal_id and status = 'live';
end;
$$;
revoke all on function public.report_grocery_deal(uuid) from public;
grant execute on function public.report_grocery_deal(uuid) to anon, authenticated;
