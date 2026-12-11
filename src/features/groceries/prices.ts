/**
 * Regular shelf prices of everyday staples, compared across chains.
 *
 * Source data is a CSV per check date in scripts/groceries/prices/ (one row per item and shop).
 * `npm run groceries:prices` turns the newest CSV into the bundled seed (pricesSeed.ts) and into
 * SQL for the Supabase table `grocery_prices`. The app reads the table and falls back to the seed.
 */
import type { Category } from './checks';
import type { ChainId } from './chains';

/** verified = shelf price seen online; promo = this week's offer price; assumed = copied from a sister chain; estimate = shop publishes no price. */
export type PriceStatus = 'verified' | 'promo' | 'assumed' | 'estimate';
export type PriceUnit = 'kg' | 'l' | 'pack' | '10eggs';

export interface PriceRow {
  item: string;          // camelCase id, also the i18n key groceries.items.<item>
  item_name: string;     // English name, used when a translation is missing
  category: Category;
  unit: PriceUnit;
  chain: ChainId;
  product: string | null; // product name as sold (German)
  pack: string | null;
  pack_price: number | null;
  price_per_unit: number;
  status: PriceStatus;
  checked_on: string;    // YYYY-MM-DD
}

export interface ComparedRow extends PriceRow {
  best: boolean;
  /** Percent above the best price, rounded; null for the best row or when there is no best. */
  aboveBest: number | null;
}

/** Only prices someone actually saw can win; estimates and assumed prices never get the "best value" mark. */
export const isReal = (s: PriceStatus) => s === 'verified' || s === 'promo';

/** Rows for one item, cheapest per unit first, with the best value(s) marked. Ties are all marked. */
export function compareItem(rows: PriceRow[]): ComparedRow[] {
  const real = rows.filter((r) => isReal(r.status)).map((r) => r.price_per_unit);
  const best = real.length ? Math.min(...real) : null;
  return [...rows]
    .sort((a, b) => a.price_per_unit - b.price_per_unit || Number(isReal(b.status)) - Number(isReal(a.status)) || a.chain.localeCompare(b.chain))
    .map((r) => {
      const isBest = best !== null && isReal(r.status) && Math.abs(r.price_per_unit - best) < 0.005;
      return {
        ...r,
        best: isBest,
        aboveBest: best === null || isBest ? null : Math.round(((r.price_per_unit - best) / best) * 100),
      };
    });
}

/** Keeps the newest check per item and shop. */
export function latestRows(rows: PriceRow[]): PriceRow[] {
  const byKey = new Map<string, PriceRow>();
  for (const r of rows) {
    const k = `${r.item}|${r.chain}`;
    const prev = byKey.get(k);
    if (!prev || r.checked_on > prev.checked_on) byKey.set(k, r);
  }
  return [...byKey.values()];
}

export interface ItemOption { item: string; item_name: string; category: Category; unit: PriceUnit }

/** Distinct items in first-seen order. */
export function itemsOf(rows: PriceRow[]): ItemOption[] {
  const seen = new Map<string, ItemOption>();
  for (const r of rows) if (!seen.has(r.item)) seen.set(r.item, { item: r.item, item_name: r.item_name, category: r.category, unit: r.unit });
  return [...seen.values()];
}

// ---- CSV import (used by scripts/groceries/prices.ts and the tests) ----

const STORE_TO_CHAIN: Record<string, ChainId> = {
  'aldi nord': 'aldi-nord', 'aldi süd': 'aldi-sued', 'aldi sued': 'aldi-sued', lidl: 'lidl', penny: 'penny',
  netto: 'netto', kaufland: 'kaufland', rewe: 'rewe', edeka: 'edeka',
};
const GROUP_TO_CATEGORY: Record<string, Category> = {
  pantry: 'staples', 'dairy & eggs': 'dairy', meat: 'meat', 'fresh produce': 'vegetables', drinks: 'drinks', household: 'household',
};
const UNITS: Record<string, PriceUnit> = { kg: 'kg', l: 'l', pack: 'pack', '10 eggs': '10eggs' };

export const itemId = (name: string) =>
  name.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim().split(' ')
    .map((w, i) => (i === 0 ? w : w[0]!.toUpperCase() + w.slice(1))).join('');

/** Minimal RFC 4180 parser: quoted fields, doubled quotes, commas inside quotes. */
export function parseCsv(text: string): string[][] {
  const out: string[][] = [];
  let row: string[] = [];
  let f = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (q) {
      if (ch === '"' && text[i + 1] === '"') { f += '"'; i++; }
      else if (ch === '"') q = false;
      else f += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { row.push(f); f = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(f); f = '';
      if (row.some((c) => c !== '')) out.push(row);
      row = [];
    } else f += ch;
  }
  row.push(f);
  if (row.some((c) => c !== '')) out.push(row);
  return out;
}

const num = (s: string | undefined) => (s && s.trim() !== '' && Number.isFinite(Number(s)) ? Number(s) : null);

/** Turns the research CSV into rows; throws on anything it does not understand, so a bad file is never published. */
export function rowsFromCsv(text: string): PriceRow[] {
  const [head, ...body] = parseCsv(text);
  if (!head) throw new Error('empty CSV');
  const col = (name: string) => {
    const i = head.indexOf(name);
    if (i < 0) throw new Error(`CSV has no "${name}" column`);
    return i;
  };
  const c = { item: col('item'), group: col('group'), unit: col('unit'), store: col('store'), product: col('product'), pack: col('pack'),
    packPrice: col('pack_price'), ppu: col('price_per_unit'), status: col('status'), date: col('date') };
  return body.map((r, n) => {
    const where = `CSV line ${n + 2}`;
    const chain = STORE_TO_CHAIN[(r[c.store] ?? '').trim().toLowerCase()];
    const category = GROUP_TO_CATEGORY[(r[c.group] ?? '').trim().toLowerCase()];
    const unit = UNITS[(r[c.unit] ?? '').trim().toLowerCase()];
    const status = (r[c.status] ?? '').trim() as PriceStatus;
    const ppu = num(r[c.ppu]);
    const date = (r[c.date] ?? '').trim();
    if (!chain) throw new Error(`${where}: unknown store "${r[c.store]}"`);
    if (!category) throw new Error(`${where}: unknown group "${r[c.group]}"`);
    if (!unit) throw new Error(`${where}: unknown unit "${r[c.unit]}"`);
    if (!['verified', 'promo', 'assumed', 'estimate'].includes(status)) throw new Error(`${where}: unknown status "${status}"`);
    if (ppu === null || ppu <= 0 || ppu > 100) throw new Error(`${where}: implausible price per unit "${r[c.ppu]}"`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`${where}: bad date "${date}"`);
    const product = (r[c.product] ?? '').trim();
    const name = (r[c.item] ?? '').trim();
    return {
      item: itemId(name), item_name: name, category, unit, chain,
      // "(no online price)" / "(not listed)" are notes, not product names.
      product: product && !product.startsWith('(') ? product : null,
      pack: (r[c.pack] ?? '').trim() || null,
      pack_price: num(r[c.packPrice]),
      price_per_unit: ppu, status, checked_on: date,
    };
  });
}
