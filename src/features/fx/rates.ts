/**
 * Euro → Nepali / Indian rupee reference rates from free, keyless sources:
 * 1. open.er-api.com (ExchangeRate-API open access, daily, attribution required)
 * 2. fawazahmed0/currency-api on jsDelivr (daily, public domain) as a fallback.
 * The Nepali rupee is pegged to the Indian rupee at 1.6, which fills NPR if a source lacks it.
 */
export type FxCurrency = 'NPR' | 'INR';
export const FX_CURRENCIES: FxCurrency[] = ['NPR', 'INR'];
export const NPR_PER_INR = 1.6;

export interface FxRates {
  NPR: number;
  INR: number;
  /** Day the rates are for (yyyy-mm-dd). */
  date: string;
  source: 'er-api' | 'currency-api';
}

export const FX_SOURCES = {
  'er-api': { name: 'ExchangeRate-API', url: 'https://www.exchangerate-api.com' },
  'currency-api': { name: 'fawazahmed0/currency-api', url: 'https://github.com/fawazahmed0/exchange-api' },
} as const;

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : null);

function complete(inr: number | null, npr: number | null, date: string, source: FxRates['source']): FxRates | null {
  if (!inr && !npr) return null;
  const INR = inr ?? npr! / NPR_PER_INR;
  const NPR = npr ?? INR * NPR_PER_INR;
  return { INR, NPR, date, source };
}

export function parseErApi(json: unknown): FxRates | null {
  const j = json as { result?: string; base_code?: string; time_last_update_unix?: number; rates?: Record<string, unknown> } | null;
  if (!j || j.result !== 'success' || j.base_code !== 'EUR' || !j.rates) return null;
  const date = j.time_last_update_unix ? new Date(j.time_last_update_unix * 1000).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
  return complete(num(j.rates.INR), num(j.rates.NPR), date, 'er-api');
}

export function parseCurrencyApi(json: unknown): FxRates | null {
  const j = json as { date?: string; eur?: Record<string, unknown> } | null;
  if (!j?.eur || typeof j.date !== 'string') return null;
  return complete(num(j.eur.inr), num(j.eur.npr), j.date, 'currency-api');
}

const ENDPOINTS: [string, (j: unknown) => FxRates | null][] = [
  ['https://open.er-api.com/v6/latest/EUR', parseErApi],
  ['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.min.json', parseCurrencyApi],
  ['https://latest.currency-api.pages.dev/v1/currencies/eur.min.json', parseCurrencyApi],
];

export async function fetchFxRates(fetcher: typeof fetch = fetch): Promise<FxRates> {
  for (const [url, parse] of ENDPOINTS) {
    try {
      const res = await fetcher(url);
      if (!res.ok) continue;
      const rates = parse(await res.json());
      if (rates) return rates;
    } catch {
      /* try the next source */
    }
  }
  throw new Error('No exchange-rate source reachable');
}

export interface FxDay { date: string; NPR: number; INR: number }

/** Keep one entry per day (latest wins), last 30 days. */
export function recordDay(history: FxDay[], r: FxRates): FxDay[] {
  return [...history.filter((h) => h.date !== r.date), { date: r.date, NPR: r.NPR, INR: r.INR }]
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .slice(-30);
}

/** Change against the most recent earlier day, or null without one. */
export function changeSincePrevious(history: FxDay[], r: FxRates, cur: FxCurrency): number | null {
  const prev = [...history].reverse().find((h) => h.date < r.date);
  return prev ? r[cur] - prev[cur] : null;
}

export interface FxAlert {
  enabled: boolean;
  currency: FxCurrency;
  /** Notify when 1 € buys at least this many rupees. */
  above: number;
  /** True until we notify; re-armed once the rate falls below the level again. */
  armed: boolean;
}

/** Fires once per crossing: notify when the rate reaches the level, then wait until it drops back below. */
export function evaluateAlert(alert: FxAlert, r: FxRates): { notify: boolean; alert: FxAlert } {
  if (!alert.enabled || !(alert.above > 0)) return { notify: false, alert };
  const rate = r[alert.currency];
  if (rate >= alert.above) return { notify: alert.armed, alert: { ...alert, armed: false } };
  return { notify: false, alert: alert.armed ? alert : { ...alert, armed: true } };
}

export const currencySymbol = (c: FxCurrency) => (c === 'INR' ? '₹' : 'रु');
