-- Regular shelf prices of everyday staples per shop, for the "Compare prices" section of Groceries.
-- Researched by AI from public price trackers; may contain mistakes (the app says so).
-- Written with the service role / psql only (scripts/groceries/prices.ts generates the upsert).

create table public.grocery_prices (
  id uuid primary key default gen_random_uuid(),
  item text not null,                        -- camelCase id, i18n key groceries.items.<item>
  item_name text not null,                   -- English name (fallback)
  category text not null check (category in ('staples', 'vegetables', 'dairy', 'meat', 'drinks', 'household', 'other')),
  unit text not null check (unit in ('kg', 'l', 'pack', '10eggs')),
  chain text not null,                       -- chain id from src/features/groceries/chains.ts
  product text,                              -- product as sold (German); null for estimates
  pack text,
  pack_price numeric(8, 2) check (pack_price is null or pack_price > 0),
  price_per_unit numeric(8, 2) not null check (price_per_unit > 0),
  status text not null check (status in ('verified', 'promo', 'assumed', 'estimate')),
  checked_on date not null,
  created_at timestamptz not null default now(),
  unique (item, chain, checked_on)
);
create index grocery_prices_item_idx on public.grocery_prices (item, checked_on desc);

alter table public.grocery_prices enable row level security;

create policy "anyone reads grocery prices" on public.grocery_prices
  for select to anon, authenticated using (true);
