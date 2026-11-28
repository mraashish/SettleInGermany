import { useQuery } from '@tanstack/react-query';

import { supabase } from '@/services/auth';
import { createPersistedStore } from '@/lib/createStore';
import type { Category } from './checks';

export interface Deal {
  id: string;
  chain: string;
  product: string;
  brand: string | null;
  category: Category;
  price: number;
  regular_price: number | null;
  unit: string | null;
  valid_from: string;
  valid_to: string;
  source_url: string;
}

/** True when this build reads deals from the database. */
export const DEALS_LIVE = !!supabase;

async function fetchDeals(): Promise<Deal[]> {
  if (!supabase) return [];
  // RLS returns only live deals that have not ended.
  const { data, error } = await supabase
    .from('grocery_deals')
    .select('id, chain, product, brand, category, price, regular_price, unit, valid_from, valid_to, source_url')
    .order('valid_from', { ascending: false })
    .order('price', { ascending: true })
    .limit(500);
  if (error) throw error;
  return (data ?? []).map((d) => ({ ...d, price: Number(d.price), regular_price: d.regular_price === null ? null : Number(d.regular_price) })) as Deal[];
}

/** Deals change once a week; refetch at most every 6 hours, keep the last list offline. */
export function useDeals() {
  return useQuery({ queryKey: ['grocery-deals'], queryFn: fetchDeals, staleTime: 1000 * 60 * 60 * 6 });
}

/** Deals this phone already reported, so one person can report a deal only once. */
export const reportedStore = createPersistedStore<{ ids: string[] }>('groceries.reported.v1', { ids: [] });

export async function reportDeal(id: string): Promise<boolean> {
  if (!supabase || reportedStore.get().ids.includes(id)) return false;
  const { error } = await supabase.rpc('report_grocery_deal', { deal_id: id });
  if (error) return false;
  reportedStore.set((s) => ({ ids: [...s.ids, id].slice(-200) }));
  return true;
}
