/**
 * Weekly grocery-deals crawler.
 *
 * For each chain with `crawl: true` (src/features/groceries/chains.ts) it opens the chain's
 * official offers page in a headless browser, takes a few screenshots, asks Claude to read
 * the deals that matter to students, runs the automatic sanity checks and writes the result
 * to Supabase (`grocery_deals`). Screenshots are never stored or published.
 *
 * Rules we keep: robots.txt is checked first, one visit per chain per run, an honest user
 * agent, no logins and no bypassing of bot protection (a blocked page is just skipped).
 *
 * Usage:  npx tsx scripts/groceries/crawl.ts [--dry-run] [--chain=lidl]
 * Env:    ANTHROPIC_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (not needed with --dry-run)
 * Runs every Monday from .github/workflows/grocery-deals.yml (template: grocery-deals.workflow.yml).
 */
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';
import { chromium, type Page } from 'playwright';

import { CHAINS, type Chain } from '../../src/features/groceries/chains';
import { berlinDate, CATEGORIES, checkDeal, dedupe, type ExtractedDeal } from '../../src/features/groceries/checks';
import { robotsAllows } from './robots';

const AGENT_TOKEN = 'SettleInGermanyDealsBot';
const USER_AGENT = `Mozilla/5.0 (compatible; ${AGENT_TOKEN}/1.0; weekly student deals digest)`;
const MAX_SHOTS = 6;
const MAX_DEALS_PER_CHAIN = 40;
const MODEL = 'claude-opus-5-5';

const args = new Set(process.argv.slice(2));
const DRY = args.has('--dry-run');
const ONLY = [...args].find((a) => a.startsWith('--chain='))?.slice('--chain='.length);

const log = (...a: unknown[]) => console.log(new Date().toISOString(), ...a);

async function allowedByRobots(url: string): Promise<boolean> {
  const u = new URL(url);
  try {
    const res = await fetch(`${u.origin}/robots.txt`, { headers: { 'User-Agent': USER_AGENT } });
    if (res.status === 404 || res.status === 410) return true;
    if (!res.ok) { log(`robots.txt ${u.host}: HTTP ${res.status}, skipping to be safe`); return false; }
    return robotsAllows(await res.text(), AGENT_TOKEN, u.pathname + u.search);
  } catch (e) {
    log(`robots.txt ${u.host}: unreachable (${String(e)}), skipping`);
    return false;
  }
}

async function dismissCookieBanner(page: Page) {
  const names = /^(alle akzeptieren|akzeptieren|alle zulassen|alle cookies akzeptieren|zustimmen|einverstanden|accept all)$/i;
  for (const frame of page.frames()) {
    const btn = frame.getByRole('button', { name: names }).first();
    if (await btn.isVisible({ timeout: 1500 }).catch(() => false)) {
      await btn.click({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(800);
      return;
    }
  }
}

async function capture(page: Page, chain: Chain): Promise<{ shots: string[]; text: string }> {
  await page.goto(chain.prospektUrl, { waitUntil: 'domcontentloaded', timeout: 60_000 });
  await page.waitForTimeout(2500);
  await dismissCookieBanner(page);
  const shots: string[] = [];
  const vh = page.viewportSize()?.height ?? 1600;
  for (let i = 0; i < MAX_SHOTS; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), i * vh);
    await page.waitForTimeout(1200); // let lazy images load
    shots.push((await page.screenshot({ type: 'jpeg', quality: 70 })).toString('base64'));
    const bottom = await page.evaluate(() => window.scrollY + window.innerHeight >= document.body.scrollHeight - 4);
    if (bottom) break;
  }
  const text = (await page.evaluate(() => document.body.innerText)).replace(/\s+\n/g, '\n').slice(0, 20_000);
  return { shots, text };
}

const DEAL_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['deals'],
  properties: {
    deals: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['product', 'brand', 'category', 'price', 'regular_price', 'unit', 'valid_from', 'valid_to', 'confidence'],
        properties: {
          product: { type: 'string' },
          brand: { type: ['string', 'null'] },
          category: { type: 'string', enum: [...CATEGORIES] },
          price: { type: 'number' },
          regular_price: { type: ['number', 'null'] },
          unit: { type: ['string', 'null'] },
          valid_from: { type: 'string' },
          valid_to: { type: 'string' },
          confidence: { type: 'number' },
        },
      },
    },
  },
} as const;

function prompt(chain: Chain, today: string, pageText: string) {
  const weekday = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', weekday: 'long' }).format(new Date());
  return `These are screenshots of the official weekly offers page of the German supermarket ${chain.name} (${chain.prospektUrl}), plus the page text below.
Today is ${weekday}, ${today} (Europe/Berlin).

List the current offers that matter to international students on a budget, especially those cooking Indian and Nepali food:
rice, flour/atta, lentils/dal, chickpeas, beans, oil, ghee, spices, onions, potatoes, tomatoes and other vegetables, fruit, milk, yoghurt, paneer, cheese, eggs, butter, chicken, meat, fish, bread, pasta, tea, coffee, juice, water, and basic household items (detergent, toilet paper, dish soap).
Leave out non-food items (electronics, clothes, garden, toys, furniture) and alcohol. At most ${MAX_DEALS_PER_CHAIN} items, the best value first.

For each item:
- product: the product name as printed, in German. brand: the brand if shown, else null.
- price: the offer price in euros as a number (1.99). If a price is only valid with the app or a loyalty card, skip the item.
- regular_price: the crossed-out or "statt" price if shown, else null.
- unit: pack size as printed ("1 kg", "500 g", "6 x 1,5 l"), else null.
- valid_from / valid_to: dates as yyyy-mm-dd. Use the dates printed on the page. If only a weekday is printed ("ab Montag"), use that day of the current week, and Saturday as the end unless the page says otherwise.
- category: staples (rice, flour, dal, oil, spices, pasta, bread), vegetables (incl. fruit), dairy (incl. eggs, paneer), meat (incl. fish), drinks, household, other.
- confidence: 0 to 1, how sure you are that name, price and dates are read correctly. Use below 0.7 if any part is unclear or cut off.
Only report what you can see. Never guess a price. If the page shows no offers (an error, a store picker or a block page), return an empty list.

Page text:
${pageText}`;
}

async function extract(client: Anthropic, chain: Chain, shots: string[], text: string, today: string): Promise<ExtractedDeal[]> {
  const res = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'medium', format: { type: 'json_schema', schema: DEAL_SCHEMA } },
    messages: [{
      role: 'user',
      content: [
        ...shots.map((data) => ({ type: 'image' as const, source: { type: 'base64' as const, media_type: 'image/jpeg' as const, data } })),
        { type: 'text' as const, text: prompt(chain, today, text) },
      ],
    }],
  });
  if (res.stop_reason === 'refusal') { log(`${chain.id}: model declined`); return []; }
  if (res.stop_reason === 'max_tokens') log(`${chain.id}: output cut off at max_tokens`);
  const out = res.content.find((b) => b.type === 'text');
  if (!out || out.type !== 'text') return [];
  try {
    return (JSON.parse(out.text) as { deals: ExtractedDeal[] }).deals ?? [];
  } catch {
    log(`${chain.id}: could not parse model output`);
    return [];
  }
}

async function main() {
  const today = berlinDate();
  const runId = `${today}-${Date.now().toString(36)}`;
  const anthropic = new Anthropic();
  const url = process.env.SUPABASE_URL ?? process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!DRY && (!url || !key)) throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required (or use --dry-run)');
  const db = DRY ? null : createClient(url!, key!, { auth: { persistSession: false } });

  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const ctx = await browser.newContext({ userAgent: USER_AGENT, locale: 'de-DE', timezoneId: 'Europe/Berlin', viewport: { width: 1280, height: 1600 } });
  let live = 0, held = 0, failed = 0;
  try {
    for (const chain of CHAINS.filter((c) => c.crawl && (!ONLY || c.id === ONLY))) {
      try {
        if (!(await allowedByRobots(chain.prospektUrl))) { log(`${chain.id}: not allowed by robots.txt, skipped`); continue; }
        const page = await ctx.newPage();
        const { shots, text } = await capture(page, chain).finally(() => page.close());
        const raw = dedupe(await extract(anthropic, chain, shots, text, today)).slice(0, MAX_DEALS_PER_CHAIN);
        const rows = raw.map((d) => {
          const check = checkDeal(d, today);
          return {
            chain: chain.id, product: d.product.trim(), brand: d.brand, category: d.category, price: d.price,
            regular_price: d.regular_price, unit: d.unit, valid_from: d.valid_from, valid_to: d.valid_to,
            source_url: chain.prospektUrl, status: check.ok ? 'live' : 'held', hold_reason: check.ok ? null : check.reason,
            confidence: d.confidence, run_id: runId,
          };
        });
        // Rows that fail the date checks can't be stored (valid_to >= valid_from); log them only.
        const storable = rows.filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r.valid_from) && /^\d{4}-\d{2}-\d{2}$/.test(r.valid_to) && r.valid_to >= r.valid_from && r.price > 0);
        const nLive = rows.filter((r) => r.status === 'live').length;
        live += nLive; held += rows.length - nLive;
        log(`${chain.id}: ${rows.length} items, ${nLive} live, ${rows.length - nLive} held`);
        for (const r of rows.filter((x) => x.status === 'held')) log(`  held: ${r.product} ${r.price} € (${r.hold_reason})`);
        if (DRY) { console.table(rows.map((r) => ({ product: r.product, price: r.price, unit: r.unit, from: r.valid_from, to: r.valid_to, status: r.status }))); continue; }
        if (storable.length) {
          const { error } = await db!.from('grocery_deals').upsert(storable, { onConflict: 'chain,product,price,valid_from', ignoreDuplicates: true });
          if (error) throw error;
        }
      } catch (e) {
        failed++;
        log(`${chain.id}: failed: ${String(e)}`);
      }
    }
  } finally {
    await browser.close();
  }
  log(`done: ${live} live, ${held} held, ${failed} chains failed`);
  if (failed > 0 && live === 0) process.exit(1);
}

void main();
