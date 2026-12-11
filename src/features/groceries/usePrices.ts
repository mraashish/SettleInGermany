import { useQuery } from '@tanstack/react-query';

import { supabase } from '@/services/auth';
import { latestRows, type PriceRow } from './prices';
import { PRICES_SEED } from './pricesSeed';

/** Reads grocery_prices; uses the prices bundled with the app when the table is empty or unreachable. */
async function fetchPrices(): Promise<PriceRow[]> {
  if (!supabase) return latestRows(PRICES_SEED);
  const { data, error } = await supabase
    .from('grocery_prices')
    .select('item, item_name, category, unit, chain, product, pack, pack_price, price_per_unit, status, checked_on')
    .order('checked_on', { ascending: false })
    .limit(2000);
  if (error || !data || data.length === 0) return latestRows(PRICES_SEED);
  const rows = data.map((r) => ({
    ...r, pack_price: r.pack_price === null ? null : Number(r.pack_price), price_per_unit: Number(r.price_per_unit),
  })) as PriceRow[];
  return latestRows(rows);
}

/** Regular prices change rarely; refetch at most once a day. Starts from the bundled seed so it never shows a spinner. */
export function usePrices() {
  return useQuery({
    queryKey: ['grocery-prices'], queryFn: fetchPrices, staleTime: 1000 * 60 * 60 * 24,
    placeholderData: () => latestRows(PRICES_SEED),
  });
}
