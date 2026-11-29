import { useQuery } from '@tanstack/react-query';

import { usePrefs } from '@/store/prefs';
import { useFx } from '@/store/fx';
import { refreshRates } from './check';
import type { FxCurrency } from './rates';

/** Rates refresh at most every 3 hours; the last rates stay visible offline. */
export function useFxRates() {
  const last = useFx((s) => s.last);
  const q = useQuery({ queryKey: ['fx-rates'], queryFn: refreshRates, staleTime: 1000 * 60 * 60 * 3, gcTime: 0 });
  return { rates: last, loading: q.isLoading && !last, error: q.isError && !last, refetch: q.refetch };
}

export function useMyCurrency(): FxCurrency {
  const chosen = useFx((s) => s.currency);
  const nationality = usePrefs((s) => s.profile.nationality);
  return chosen ?? (nationality === 'india' ? 'INR' : 'NPR');
}
