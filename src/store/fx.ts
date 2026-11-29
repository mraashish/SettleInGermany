import { createPersistedStore } from '@/lib/createStore';
import type { FxAlert, FxCurrency, FxDay, FxRates } from '@/features/fx/rates';

/** Exchange-rate card settings, last rates and the optional rate alert — on this phone only. */
export interface FxState {
  /** null → follow nationality (India → INR, otherwise NPR). */
  currency: FxCurrency | null;
  amount: number;
  last: (FxRates & { fetchedAt: string }) | null;
  history: FxDay[];
  alert: FxAlert;
}

export const fxStore = createPersistedStore<FxState>('fx.v1', {
  currency: null,
  amount: 100,
  last: null,
  history: [],
  alert: { enabled: false, currency: 'NPR', above: 0, armed: true },
});
export const useFx = fxStore.useStore;
