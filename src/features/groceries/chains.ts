/**
 * Supermarket chains shown on the Groceries screen.
 * `prospektUrl` is the chain's own online Prospekt / offers page: the app links to it,
 * and the weekly crawler (scripts/groceries/crawl.ts) reads it when `crawl` is true.
 * Rewe and Edeka set prices per store, so they are link-only until we pick stores per city.
 */
export type ChainId = 'aldi-nord' | 'aldi-sued' | 'lidl' | 'penny' | 'netto' | 'kaufland' | 'rewe' | 'edeka';

export interface Chain {
  id: ChainId;
  name: string;
  prospektUrl: string;
  crawl: boolean;
  /** Offers are the same in every store of the chain (or region, for Aldi). */
  national: boolean;
}

export const CHAINS: Chain[] = [
  { id: 'lidl', name: 'Lidl', prospektUrl: 'https://www.lidl.de/c/online-prospekte/s10005610', crawl: true, national: true },
  { id: 'aldi-sued', name: 'Aldi Süd', prospektUrl: 'https://www.aldi-sued.de/angebote', crawl: true, national: true },
  { id: 'aldi-nord', name: 'Aldi Nord', prospektUrl: 'https://www.aldi-nord.de/angebote.html', crawl: true, national: true },
  { id: 'penny', name: 'Penny', prospektUrl: 'https://www.penny.de/angebote', crawl: true, national: true },
  { id: 'netto', name: 'Netto', prospektUrl: 'https://www.netto-online.de/filialangebote', crawl: true, national: true },
  { id: 'kaufland', name: 'Kaufland', prospektUrl: 'https://filiale.kaufland.de/angebote.html', crawl: true, national: true },
  { id: 'rewe', name: 'Rewe', prospektUrl: 'https://www.rewe.de/angebote/', crawl: false, national: false },
  { id: 'edeka', name: 'Edeka', prospektUrl: 'https://www.edeka.de/eh/angebote.jsp', crawl: false, national: false },
];

export const chainById = (id: string) => CHAINS.find((c) => c.id === id);
