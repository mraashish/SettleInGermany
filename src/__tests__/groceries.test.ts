import { describe, expect, it } from '@jest/globals';

import { checkDeal, dedupe, savingPercent, type ExtractedDeal } from '@/features/groceries/checks';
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
