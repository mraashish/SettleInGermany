# Groceries: weekly supermarket deals

**Tools → Groceries** shows this week's deals from Lidl, Aldi Süd, Aldi Nord, Penny, Netto and Kaufland. Each deal shows the name, price, pack size, the regular price if there is one, and the dates it's valid. The screen says "Curated by AI, may contain mistakes" and links to each shop's official Prospekt. Rewe and Edeka set prices per store, so for now they appear only as links.

## How it works

1. Every Monday at 05:00 UTC, the GitHub Actions workflow `.github/workflows/grocery-deals.yml` (template in `scripts/groceries/grocery-deals.workflow.yml`) runs `scripts/groceries/crawl.ts`.
2. For each chain with `crawl: true` in `src/features/groceries/chains.ts`, the crawler:
   - checks the site's robots.txt and skips the chain if robots.txt disallows the page or can't be read
   - opens the chain's official offers page in headless Chromium, with an honest user agent, no login and no bypassing of bot protection
   - takes up to 6 screenshots and reads the page text
   - sends the screenshots and text to Claude (`claude-opus-5-5`), which returns the deals that matter to students as JSON
3. Automatic sanity checks (`src/features/groceries/checks.ts`) decide what goes live. A deal is held back (`status = 'held'`, with a `hold_reason`) when its price is too high for its category, it has more than two decimals, the discount is implausible, the dates are missing or wrong, or the model's confidence is below 0.7.
4. Live deals are written to the Supabase table `grocery_deals` (migration `20261128000000_grocery_deals.sql`). The app reads only live deals that haven't ended.
5. Any user can tap "Wrong price? Report it". After 3 reports a deal is hidden (`status = 'hidden'`).

Screenshots are never stored or shown in the app. Only the facts (name, price, unit, dates) and a link to the official page are published.

## Setup (one time)

0. Add the weekly workflow: copy `scripts/groceries/grocery-deals.workflow.yml` to `.github/workflows/grocery-deals.yml` and commit it. (Claude can't create workflow files in this repository, so this one step is manual.)
1. Apply the migration to your Supabase project, for example with `supabase db push`, or by running the SQL file in the SQL editor.
2. In GitHub, go to **Settings → Secrets and variables → Actions** and add three secrets:
   - `ANTHROPIC_API_KEY`: a Claude API key
   - `SUPABASE_URL`: the project URL (the same value as `EXPO_PUBLIC_SUPABASE_URL`)
   - `SUPABASE_SERVICE_ROLE_KEY`: the service role key. Keep it secret and never put it in the app.
3. Test it: go to **Actions → Grocery deals → Run workflow**, choose one chain (for example `lidl`) and tick "dry run". The log prints the deals it found without writing anything.
4. Run it again without "dry run" to fill the table. After that it runs every Monday on its own.

Locally: `npm run groceries:crawl -- --dry-run --chain=lidl` (needs `ANTHROPIC_API_KEY`, and `npx playwright install chromium` once).

## Costs

One run is 6 chains, each with up to 6 screenshots plus page text. That is roughly 6 Claude requests a week, a few cents to well under a euro per run depending on page size.

## Maintenance

- **A chain returns 0 items or fails:** the site changed, blocked the visit, or moved its offers page. Update `prospektUrl` in `chains.ts`. If the site blocks automated visits, set `crawl: false` and the chain stays link-only.
- **Look at held deals** in the Supabase table editor (filter `status = held`). If a check is too strict, adjust `MAX_PRICE` or the rules in `checks.ts`. To publish a held deal, set its status to `live`.
- **Reported deals:** filter `status = hidden`. Fix the row and set it back to `live`, or leave it hidden.
- **Rewe and Edeka:** prices are per store. Crawling them needs one store per city on their offers page. That's a later step.

## Legal notes (summary of research/grocery-deals.md)

- Prices, product names and dates are facts, so we publish them in our own table. Brochure images and layouts are protected, so we never show them.
- We take only a selection of items each week, not whole brochures, which keeps us clear of German database rights (§87b UrhG).
- We read only the chains' own sites, never kaufDA or marktguru, whose terms forbid reuse.
- If a shop ever pays to be listed, mark that deal as an ad ("Anzeige").
