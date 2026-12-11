import { describe, expect, it } from '@jest/globals';

import { checkDeal, dedupe, savingPercent, type ExtractedDeal } from '@/features/groceries/checks';
import { compareItem, itemId, latestRows, parseCsv, rowsFromCsv, type PriceRow } from '@/features/groceries/prices';
import { PRICES_SEED } from '@/features/groceries/pricesSeed';
import en from '@/i18n/locales/en';
import { robotsAllows } from '../../scripts/groceries/robots';

const TODAY = '2026-11-30'; // a Monday
const deal = (p: Partial<ExtractedDeal> = {}): ExtractedDeal => ({
  product: 'Basmati Reis', brand: 'Golden Sun', category: 'staples', price: 1.99, regular_price: 2.49, unit: '1 kg',
  valid_from: '2026-11-30', valid_to: '2026-12-05', confidence: 0.9, ...p,
});

describe('grocery deal sanity checks', () => {
  it('accepts a normal deal', () => expect(checkDeal(deal(), TODAY)).toEqual({ ok: true }));
  it('holds a misread price that is too high for the category', () => expect(checkDeal(deal({ price: 199 }), TODAY).ok).toBe(false));
  it('holds prices with more than 2 decimals', () => expect(checkDeal(deal({ price: 1.999 }), TODAY).ok).toBe(false));
  it('accepts normal float prices', () => expect(checkDeal(deal({ price: 0.29, regular_price: null }), TODAY).ok).toBe(true));
  it('holds a regular price below the deal price', () => expect(checkDeal(deal({ regular_price: 1.5 }), TODAY).ok).toBe(false));
  it('holds an implausible discount', () => expect(checkDeal(deal({ price: 0.2, regular_price: 2.49 }), TODAY).ok).toBe(false));
  it('holds ended deals', () => expect(checkDeal(deal({ valid_from: '2026-11-20', valid_to: '2026-11-25' }), TODAY).ok).toBe(false));
  it('holds deals that start far ahead', () => expect(checkDeal(deal({ valid_from: '2026-12-20', valid_to: '2026-12-24' }), TODAY).ok).toBe(false));
  it('holds bad dates', () => expect(checkDeal(deal({ valid_to: 'Samstag' }), TODAY).ok).toBe(false));
  it('holds low-confidence reads', () => expect(checkDeal(deal({ confidence: 0.5 }), TODAY)).toEqual({ ok: false, reason: 'low confidence (0.5)' }));
  it('holds empty names', () => expect(checkDeal(deal({ product: ' ' }), TODAY).ok).toBe(false));
  it('dedupes the same product, price and start', () => {
    expect(dedupe([deal(), deal({ product: 'basmati reis ' }), deal({ price: 2.19 })])).toHaveLength(2);
  });
  it('computes the saving', () => {
    expect(savingPercent(1.99, 2.49)).toBe(20);
    expect(savingPercent(1.99, null)).toBeNull();
  });
});

describe('robots.txt check', () => {
  const txt = `User-agent: *\nDisallow: /checkout\nDisallow: /*.pdf$\nAllow: /checkout/help\n\nUser-agent: BadBot\nDisallow: /`;
  it('allows paths not disallowed', () => expect(robotsAllows(txt, 'SettleInGermanyDealsBot', '/angebote')).toBe(true));
  it('blocks disallowed paths', () => expect(robotsAllows(txt, 'SettleInGermanyDealsBot', '/checkout/cart')).toBe(false));
  it('prefers the longer allow rule', () => expect(robotsAllows(txt, 'SettleInGermanyDealsBot', '/checkout/help')).toBe(true));
  it('supports wildcards and $', () => {
    expect(robotsAllows(txt, 'SettleInGermanyDealsBot', '/flyer/kw49.pdf')).toBe(false);
    expect(robotsAllows(txt, 'SettleInGermanyDealsBot', '/flyer/kw49.pdf?x=1')).toBe(true);
  });
  it('uses our own group when there is one', () => {
    expect(robotsAllows('User-agent: *\nAllow: /\n\nUser-agent: SettleInGermanyDealsBot\nDisallow: /', 'SettleInGermanyDealsBot', '/angebote')).toBe(false);
  });
  it('allows everything for an empty file', () => expect(robotsAllows('', 'SettleInGermanyDealsBot', '/x')).toBe(true));
});

describe('grocery price comparison', () => {
  type Row = PriceRow;
  const row = (p: Partial<Row>): Row => ({
    item: 'basmatiRice', item_name: 'Basmati rice', category: 'staples', unit: 'kg', chain: 'aldi-nord', product: 'Reis', pack: '1 kg',
    pack_price: 2.49, price_per_unit: 2.49, status: 'verified', checked_on: '2026-12-11', ...p,
  });

  it('sorts cheapest first and marks the best value', () => {
    const out = compareItem([row({ chain: 'rewe', price_per_unit: 3 }), row({ chain: 'aldi-sued', price_per_unit: 2 })]);
    expect(out.map((r) => [r.chain, r.best, r.aboveBest])).toEqual([['aldi-sued', true, null], ['rewe', false, 50]]);
  });
  it('marks every shop that ties for best', () => {
    expect(compareItem([row({ chain: 'rewe' }), row({ chain: 'aldi-sued' })]).every((r) => r.best)).toBe(true);
  });
  it('never marks an estimate or assumed price as best, even when it is cheapest', () => {
    const out = compareItem([row({ chain: 'penny', status: 'estimate', price_per_unit: 1 }), row({ chain: 'rewe', price_per_unit: 2 })]);
    expect(out.find((r) => r.chain === 'penny')!.best).toBe(false);
    expect(out.find((r) => r.chain === 'rewe')!.best).toBe(true);
  });
  it('counts an offer price as real', () => {
    expect(compareItem([row({ chain: 'rewe', status: 'promo', price_per_unit: 0.9 }), row({ price_per_unit: 0.93 })])[0]!.best).toBe(true);
  });
  it('keeps the newest check per item and shop', () => {
    expect(latestRows([row({ checked_on: '2026-12-01', price_per_unit: 3 }), row({ price_per_unit: 2 })])).toEqual([row({ price_per_unit: 2 })]);
  });
  it('parses quoted CSV fields', () => {
    expect(parseCsv('a,b\n"x, y","say ""hi"""\n')).toEqual([['a', 'b'], ['x, y', 'say "hi"']]);
  });
  it('makes stable item ids', () => {
    expect(itemId('Wheat flour (Type 405)')).toBe('wheatFlour');
    expect(itemId('Black tea, 50 bags')).toBe('blackTea50Bags');
  });
  it('rejects an unknown shop or a bad price', () => {
    const head = 'item,group,unit,basket_qty,store,product,pack,pack_price,price_per_unit,basket_cost,status,note,source,date\n';
    expect(() => rowsFromCsv(head + 'Rice,Pantry,kg,1,Spar,x,1 kg,1,1,1,verified,,,2026-12-11')).toThrow(/unknown store/);
    expect(() => rowsFromCsv(head + 'Rice,Pantry,kg,1,Rewe,x,1 kg,1,abc,1,verified,,,2026-12-11')).toThrow(/implausible/);
  });
  it('bundled seed has 4 shops per item and Penny is always an estimate', () => {
    const items = new Set(PRICES_SEED.map((r) => r.item));
    expect(items.size).toBe(17);
    for (const it of items) expect(PRICES_SEED.filter((r) => r.item === it)).toHaveLength(4);
    expect(PRICES_SEED.filter((r) => r.chain === 'penny').every((r) => r.status === 'estimate')).toBe(true);
  });
  it('has a translated name for every seeded item', () => {
    const names: Record<string, string> = en.groceries.items;
    for (const r of PRICES_SEED) expect(names[r.item]).toBeTruthy();
  });
});
