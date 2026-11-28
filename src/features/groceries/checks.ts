/**
 * Automatic sanity checks for AI-extracted deals. Nobody reviews deals before they go
 * live, so anything implausible is held back (status 'held') instead of published.
 * Used by the weekly crawler; pure so it is unit-tested.
 */
export const CATEGORIES = ['staples', 'vegetables', 'dairy', 'meat', 'drinks', 'household', 'other'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface ExtractedDeal {
  product: string;
  brand: string | null;
  category: Category;
  price: number;
  regular_price: number | null;
  unit: string | null;
  valid_from: string; // yyyy-mm-dd
  valid_to: string;
  confidence: number; // 0..1, the model's own estimate
}

/** Highest plausible deal price per category, in euros. */
export const MAX_PRICE: Record<Category, number> = {
  staples: 30, vegetables: 15, dairy: 15, meat: 40, drinks: 30, household: 40, other: 60,
};
export const MIN_CONFIDENCE = 0.7;
const MAX_DAYS_VALID = 21;
const MAX_DAYS_AHEAD = 10;

const DAY = 86_400_000;
const isDate = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const days = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);

export type CheckResult = { ok: true } | { ok: false; reason: string };

/** `today` is yyyy-mm-dd (Europe/Berlin) so tests are deterministic. */
export function checkDeal(d: ExtractedDeal, today: string): CheckResult {
  const fail = (reason: string): CheckResult => ({ ok: false, reason });
  const name = (d.product ?? '').trim();
  if (name.length < 2 || name.length > 120) return fail('product name missing or too long');
  if (!CATEGORIES.includes(d.category)) return fail('unknown category');
  if (!(typeof d.price === 'number' && Number.isFinite(d.price) && d.price > 0)) return fail('no price');
  if (d.price > MAX_PRICE[d.category]) return fail(`price above ${MAX_PRICE[d.category]} € for ${d.category}`);
  if (Math.abs(d.price * 100 - Math.round(d.price * 100)) > 1e-6) return fail('price has more than 2 decimals');
  if (d.regular_price !== null) {
    if (!(d.regular_price > d.price)) return fail('regular price not above deal price');
    if (d.regular_price > d.price * 5) return fail('discount implausibly large');
  }
  if (!isDate(d.valid_from) || !isDate(d.valid_to)) return fail('missing validity dates');
  if (d.valid_to < d.valid_from) return fail('ends before it starts');
  if (d.valid_to < today) return fail('already ended');
  if (days(today, d.valid_from) > MAX_DAYS_AHEAD) return fail('starts too far ahead');
  if (days(d.valid_from, d.valid_to) > MAX_DAYS_VALID) return fail('valid for too long');
  if (!(d.confidence >= MIN_CONFIDENCE)) return fail(`low confidence (${d.confidence})`);
  return { ok: true };
}

/** Same product at the same price and start date counts once. */
export function dedupe<T extends Pick<ExtractedDeal, 'product' | 'price' | 'valid_from'>>(deals: T[]): T[] {
  const seen = new Set<string>();
  return deals.filter((d) => {
    const k = `${d.product.trim().toLowerCase()}|${d.price}|${d.valid_from}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** Percent saved against the regular price, or null. */
export function savingPercent(price: number, regular: number | null | undefined): number | null {
  if (!regular || regular <= price) return null;
  return Math.round((1 - price / regular) * 100);
}

/** yyyy-mm-dd in Germany for a given instant. */
export function berlinDate(at: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(at);
}
