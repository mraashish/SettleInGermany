import i18n from '@/i18n';
import { formatNumber } from '@/lib/format';
import { notifyNow } from '@/services/notifications';
import { fxStore } from '@/store/fx';
import { currencySymbol, evaluateAlert, fetchFxRates, type FxRates, recordDay } from './rates';

/** Save new rates, keep the daily history and send the rate alert if the level was crossed. */
export async function applyRates(r: FxRates) {
  const s = fxStore.get();
  const { notify, alert } = evaluateAlert(s.alert, r);
  fxStore.set({ last: { ...r, fetchedAt: new Date().toISOString() }, history: recordDay(s.history, r), alert });
  if (notify) {
    const lang = i18n.language;
    const sym = currencySymbol(alert.currency);
    await notifyNow({
      title: i18n.t('fx.alertNotifTitle', { rate: `${sym} ${formatNumber(r[alert.currency], lang, 2)}` }),
      body: i18n.t('fx.alertNotifBody', { level: `${sym} ${formatNumber(alert.above, lang, 2)}` }),
      href: '/tools/exchange-rate',
    });
  }
}

export async function refreshRates() {
  const r = await fetchFxRates();
  await applyRates(r);
  return r;
}
