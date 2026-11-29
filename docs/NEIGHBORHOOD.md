# Neighborhood — feature spec

Status: **implemented (29 Nov 2026)** in the same PR as this spec. See §13 for what was built, what differs from the plan, and the setup steps.
Written: 29 Nov 2026. Owner decisions are marked **(decided)**; everything else is a proposal to confirm.

## 1. What it is

Neighborhood is its own page in the app menu. It shows one shared map. Signed-in users can pin a short text on it: a shop that sells Nepali or Indian groceries, a place worth visiting, a part-time or full-time job. Everyone who is allowed to see a pin sees the same map.

It is **not** a social network:

- **No chat anywhere in the app (decided).** If people want to talk, they do it outside the app, through contact details the poster chose to add to a job. We store no conversations.
- **No friends system (decided).**
- **No images (decided)**, for now. Text only.
- **No profiles to browse.** The only thing shown about a poster is a masked name (see §4).

Why it matters: it gives users a reason to open the app every week (new jobs, new places), which supports the retention goal next to the daily German lesson and deadline reminders.

## 2. Where it lives

- Route: `app/(tabs)/neighborhood.tsx` (screen code in `src/features/neighborhood/`).
- Menu placement **(decided)**: Neighborhood **takes the Guides tab's place**. The tabs become **Home · Neighborhood · Assist · Tools · Me**, so the app keeps five tabs.
  - **Tools stays a tab (decided)**; it is important.
  - **Guides move inside the Tools page** as their own section at the top ("Guides", opening the existing guides list). Home already surfaces most guides through the roadmap, so users lose little.
  - Existing guide URLs (`/guides/[slug]`) keep working; only the tab entry moves. Search still finds guides from Home.
  - This changes HANDOFF §7.1 ("Five tabs everywhere: Home · Guides · Assist · Tools · Me"); update that section when this is built.
- Reading the map needs no account. **Posting and reporting need an account** (Supabase Auth, already in `src/services/auth.ts`), so every pin and report traces to one account.
- Offline: show the last loaded pins with the usual offline banner; posting shows "Needs internet".

## 3. Pins

### 3.1 Pin types

| Type | Examples | Required fields | Expiry |
|---|---|---|---|
| Shop | Nepali/Indian grocery, spice shop, halal butcher | name, category, address or map point, short note | 12 months, then "Still here?" prompt to poster |
| Place | Lake, viewpoint, temple, festival spot | name, short note | none (can be reported as gone) |
| Tip | "Ausländerbehörde queue is shorter on Tuesdays" | short note, map point | 6 months |
| Job | Minijob, Werkstudent, full-time | structured form, see §6 | **30 days**, one-tap "Still open" renew |

- Text limits: title 60 characters, note 280 characters. Plain text only, links only in the job "how to apply" field.
- Language: users write in any language. The pin shows a "Translate" button (later; can reuse the AI backend).
- "Still accurate" button: one tap per account, shown as a count. Pins with recent confirmations rank higher. No downvotes (reporting covers bad pins).

### 3.2 Location rules

- **Public places only.** Shops, businesses, sights, public buildings. No "Home" category, no pins on private houses or flats. The posting form says so, and pins that point at a home are a removal reason.
- **We never show where a user is.** The map can use the phone's location to centre itself, but that location is never uploaded. A tip or a job without a fixed business address is snapped to the neighbourhood level (about 500 m grid), never to an exact address.
- Pins are tied to a city (the cities that have pages in the app, plus "other"). The default view is the user's city from their profile.

## 4. Who posted it: masked names (decided)

- Shown as the first two letters of the account's real first name plus a **fixed-length** mask, always five stars: `rameshor` → `ra*****`, `Sita` → `Si*****`. The fixed length stops people guessing a name from its length.
- **No nicknames (decided)**: people could choose offensive ones.
- **No other poster details** are shown: no university, nationality, city, join date or list of their other pins.
- The server stores only the mask on the pin. The full name is needed once, at account level, to build it. Real names are not verified; the mask is a privacy measure, not identity proof.
- The poster's account id is never sent to other clients. Pins are read through a view or RPC that returns the mask, not `user_id`.

## 5. Who can see a pin (decided)

When posting a shop, place or tip, the poster picks one audience (jobs are always public, §6.3):

| Audience | Who sees it | What we need to know about the viewer |
|---|---|---|
| Anyone | Everyone, also without an account | nothing |
| Same nation | Users who chose the same nationality and opted in | nationality, with explicit consent |
| Same university | Users verified at the same university | verified university |
| Something in common (to define) | Proposed: same city, or same language | city / app language from profile |

### 5.1 Same nation: special-category data

Nationality used this way can reveal ethnic origin, which is special-category data under GDPR Art. 9. So:

- It is **strictly opt-in**: a separate toggle "Use my nationality in Neighborhood" with its own explanation, off by default, withdrawable any time in Me › Privacy. Legal basis: explicit consent, Art. 9(2)(a).
- Without that consent the user can't post or see "Same nation" pins. Everything else still works.
- Today nationality lives only on the phone (`Profile.nationality` in `src/store/prefs.ts`). This feature would upload it to the server for consenting users only.

### 5.2 Same university: verified

- The user enters their university email (e.g. `name@uni-leipzig.de`). We send a one-time code (same flow as email sign-in).
- We keep only the university id and the verification date, **not the email address**. A salted hash of the address stops one university email being used by many accounts.
- University domains come from a list we curate per city (start with universities in cities that have pages). Students re-verify once a year.

### 5.3 Visibility is enforced on the server

The audience check runs in Postgres row-level security (or a `security definer` RPC), never only in the app. A modified client must not be able to read pins it isn't allowed to see.

## 6. Jobs

### 6.1 Structured form (no free-text dumping)

- Job type: Minijob · Werkstudent · Part-time · Full-time · Internship
- Audience: none, always Anyone (§6.3)
- City and area (snapped to neighbourhood level unless it's a business address)
- Hourly pay in € (required)
- Hours per week (required)
- Language needed: German level (none / A2 / B1 / B2+), English OK yes/no
- Tags: "No German needed", "Weekend only", "Evenings", "Near campus"
- How to apply: link, email or phone, whichever the poster chooses to share. This is the only contact detail in the whole feature.
- Short description (280 characters)

### 6.2 Built-in checks

- **Block pay below the minimum wage**: €14.60/hour from 1 Jan 2027 (€13.90 in 2026). Value comes from the CMS, not hard-coded. Exception: compulsory internships (Pflichtpraktikum), which are exempt; show a note.
- **Work-limit note on every job** for non-EU students: 140 full days or 280 half days a year, and in term time Werkstudent jobs up to 20 hours/week. Links to the existing Work-limit tool (`/tools/work-limit`).
- **Minijob earnings limit** shown on Minijob posts (€603/month in 2026; it rises with the minimum wage, take the 2027 value from the CMS).
- **Scam warning** on every job: "Never pay a fee to get a job. Never send your passport or residence permit before you have a written contract."
- Cash jobs: the earlier idea was a "pays cash ⚠" tag. Recommendation: **drop the tag** and add "Job pays cash only / no contract" as a report reason instead, so the app isn't seen as advertising undeclared work.

### 6.3 Jobs are always public (decided)

Jobs have **no audience choice**: every job is visible to Anyone. The posting form skips the audience step for jobs.

Why: German anti-discrimination law (AGG §11) says job ads must not exclude people because of ethnic origin, religion and similar. A job shown only to "Same nation" could count as a discriminatory job ad. Public jobs also give the Jobs layer the widest reach.

Shops, places and tips keep every audience option.

### 6.4 Lifecycle

- Expires after 30 days; the poster gets a reminder on day 27 with one-tap "Still open".
- Poster can mark "Filled" at any time (removes it).
- Later: seed the Jobs layer with curated listings from university job boards and Werkstudent portals, marked "From [source]" with a link, so it isn't empty at launch.

## 7. Reporting and moderation (decided)

### 7.1 Report button

Every pin has a Report button. Reasons: wrong or closed, spam/advert, scam, offensive or hateful, private home or personal data, illegal content, job pays cash / no contract, other.

- **1 report** → the pin is hidden **for the reporter** at once.
- **3 reports** → the pin is removed from the map for everyone and goes to the owner's review queue.
- Counting rules, to stop one person with spare accounts wiping a pin:
  - one report per account per pin;
  - only accounts older than 3 days count toward the 3;
  - reports on a pin the owner restored don't count again from the same reporters.
- Reports of clearly illegal content (threats, hate speech, CSAM) skip the counter: the pin is hidden at once and flagged "urgent" in the queue.

### 7.2 Block

App Store and Google Play require users to be able to block abusive users. "Hide everything from this poster" hides all pins from that account for the blocker. The blocker never learns who the poster is; it works on the hidden account id.

### 7.3 Owner review dashboard

A new section in the existing CMS (`cms/`, editors and admins only):

- Queue of removed pins with: text, type, audience, city, report count, reasons, report dates, poster mask, poster's earlier removals.
- Actions: **Restore** (back on the map, immune to those reporters), **Remove** (stays off, poster notified with a reason), **Remove + suspend poster** (no posting for 30 days / permanent).
- Every action is logged (who, when, why) for DSA records.

### 7.4 Notices to posters (Digital Services Act)

As a hosting service the app must (DSA Art. 16 and 17):

- give anyone an easy way to report illegal content (the Report button, plus a web form for people without the app);
- tell the poster **why** their pin was removed, which rule, and how to object (in-app message on their pin: "Removed: reason. Reply via support to contest");
- publish clear rules for Neighborhood in the terms (what's allowed, what gets removed).

## 8. Seeding: the map must not look empty at launch

- Before launch, add curated pins for every city with a page: Nepali/Indian grocery shops, temples, Indian and Nepali restaurants, international student offices, a few must-see places.
- Shown as posted by "Settle in Germany team" with a small badge, visibility Anyone.
- Source: our own research (city research files in the project) and OpenStreetMap data (allowed with ODbL attribution). **Do not copy from Google Maps**; its terms forbid it.
- Same AI-first approach as grocery deals: AI drafts the pins, an editor approves them in the CMS before publishing.

## 9. Technical design

### 9.1 Map

- Library: MapLibre (`@maplibre/maplibre-react-native`), which needs a development build (not Expo Go). Web: MapLibre GL JS.
- Tiles: OpenStreetMap **data**, but **not** the `tile.openstreetmap.org` servers: their usage policy forbids heavy app traffic. Use a hosted vector-tile provider with a free tier (e.g. MapTiler, Stadia) or self-hosted Protomaps on Supabase Storage/CDN. Show "© OpenStreetMap contributors".
- Clustering for dense areas; a list view under the map for accessibility (WCAG 2.2 AA: the map alone is not accessible).
- Filters: pin type, audience, "new this week".

### 9.2 Data (Supabase + PostGIS)

```sql
-- community_profiles: one row per account that uses Neighborhood
user_id uuid primary key references auth.users,
name_mask text not null,            -- 'ra*****'
nationality text,                   -- only with nationality_consent_at
nationality_consent_at timestamptz,
university_id text,                 -- only after verification
university_verified_at timestamptz,
uni_email_hash text unique,         -- salted, to stop reuse
city text,
created_at timestamptz default now(),
posting_suspended_until timestamptz

-- pins
id uuid primary key,
user_id uuid references auth.users, -- never returned to other clients
type text check (type in ('shop','place','tip','job')),
title text, note text,
location geography(Point, 4326),
city text,
audience text check (audience in ('anyone','nation','university','city')),
audience_value text,                -- e.g. 'NP', 'uni-leipzig', 'leipzig', copied from poster at post time
job jsonb,                          -- §6 fields, only for type = 'job'
status text default 'live',         -- live | removed_pending_review | removed | restored | expired
expires_at timestamptz,
created_at timestamptz default now()

-- pin_reports (unique (pin_id, reporter_id))
-- pin_hides   (per-user hides and blocks)
-- pin_confirmations ("still accurate")
-- moderation_actions (audit log)
```

- Map query: an RPC `pins_in_view(bbox, filters)` that applies the audience check, the viewer's hides and blocks, and returns `name_mask` instead of `user_id`.
- Report counting in a trigger that applies the §7.1 rules and sets `status`.
- Expiry: a daily `pg_cron` job marks pins `expired`; the reminder push goes through the existing Edge Function / Expo push setup.
- Rate limits: max 5 new pins per account per day, max 20 reports per day.
- Automatic checks on save: block phone numbers and emails outside the job "how to apply" field, a word filter for slurs in English, Nepali and Hindi, and minimum wage for jobs.

### 9.3 Texts

All UI texts in English, Nepali and Hindi (`src/i18n/locales/`). The minimum wage, work limits and scam warnings come from the CMS so they update without an app release.

## 10. Legal checklist

| Topic | What we need |
|---|---|
| GDPR basics | Privacy policy section for Neighborhood, consent where needed, data export and account deletion also delete pins, reports and the community profile |
| GDPR Art. 9 | Explicit, separate opt-in for nationality (§5.1) |
| Data processing | DPA with Supabase and the map tile provider; EU region for the database |
| DSA | Report button + web form, statement of reasons to posters, published content rules, moderation log (§7) |
| AGG | Jobs are always public, no audience choice (§6.3) |
| Minimum wage / work limits | Pay check and notes on every job (§6.2) |
| App Store 1.2 / Google Play UGC policy | Report, block, content filtering, published rules, contact info for the developer |
| Age | Posting only for confirmed 16+ accounts (existing 16+ step) |
| Impressum | Already exists; link it from Neighborhood rules |

Not legal advice: have the privacy policy and content rules checked before launch.

## 11. Rollout

1. **Phase 0 (before launch):** CMS review dashboard, seeded pins for all cities, content rules and privacy texts.
2. **Phase 1:** map, Shops / Places / Tips, audiences Anyone and Same city, reporting, blocking.
3. **Phase 2:** Same nation (opt-in) and Same university (verified email).
4. **Phase 3:** Jobs with the structured form and checks, then curated job seeding.
5. **Later:** translate button, images (needs image moderation first).

Success measures: weekly active users of Neighborhood, pins created per city per week, share of pins reported, median time to review a removed pin (target under 48 hours).

## 12. Open questions for the owner

1. ~~Menu placement~~ Decided: Neighborhood replaces the Guides tab; Guides move inside Tools. (§2)
2. What does "something in common" mean? Proposed: same city and same language. (§5)
3. ~~Jobs audience~~ Decided: jobs are always public. (§6.3)
4. Drop the "pays cash" tag and make it a report reason instead? (§6.2)
5. Account age before reports count: 3 days OK? (§7.1)
6. Who reviews the queue, and how fast? DSA expects "timely" handling; 48 hours is a sensible target.

## 13. Implementation (29 Nov 2026)

### What was built

| Part | Where |
|---|---|
| Database: profiles, pins, reports, hides, blocks, confirmations, moderation log, minimum wage, universities | `supabase/migrations/20261129000000_neighborhood.sql` |
| Database tests (audiences, masking, 3-report rule, account age, illegal = immediate, restore immunity, blocks, consent withdrawal, university check, deletion) | `supabase/tests/neighborhood_test.sql` (run by `npm run db:test`) |
| University email code | Edge Function `supabase/functions/verify-university` |
| Neighborhood tab (map + list + pin card) | `app/(tabs)/neighborhood.tsx`, `src/features/neighborhood/` |
| Add a pin, profile (masked name, nationality opt-in, university, your pins, hidden people), rules | `app/neighborhood/new.tsx`, `profile.tsx`, `rules.tsx` |
| Guides moved into Tools; tab bar is Home · Neighborhood · Assist · Tools · Me | `src/ui/TabBar.tsx`, `src/lib/navigation.ts`, `src/features/tools/ToolsHub.tsx` |
| Owner review queue | CMS › Neighborhood › Review queue (`cms/src/pages/Moderation.tsx`) |
| Privacy policy and terms sections | `src/features/info/legal.ts` |
| Delete my account also deletes Neighborhood data | `src/features/me/MeScreens.tsx` |
| Texts in English, Nepali, Hindi | `src/i18n/locales/*.ts` (`neighborhood.*`) |

### Differences from the plan above

- **Location** is stored as plain latitude/longitude columns with an index, not PostGIS. Queries are per city, which is enough at this size and keeps the local database tests simple. Switch to PostGIS if a city gets thousands of pins.
- **"Something in common"** is implemented as **Same city** (the city from the user's profile). "Same language" is not built.
- **Map tiles** come from OpenFreeMap (OpenStreetMap data, free, no key). Change with `EXPO_PUBLIC_MAP_STYLE_URL`.
- **Nationality** uses the onboarding answer (Nepal or India). "Other country" can't use Same nation.
- **Team pins:** the database function `create_team_pin` exists (editors only), but **no seed pins are added yet**. Seeding needs checked real places per city.
- **Translate button** and **images** are not built (later phases).
- The "pays cash" tag is not offered; "Cash only, no contract" is a report reason for jobs.

### Setup before it works

1. Apply the migration to Supabase (`supabase db push`, or run the SQL file).
2. Deploy the Edge Function: `supabase functions deploy verify-university`, and set the secrets `RESEND_API_KEY` and `NEIGHBORHOOD_MAIL_FROM` (a verified sender in Resend). Without them, university checks say "not set up yet"; everything else works.
3. Build a new development or store build (`eas build`). The map uses MapLibre's native module, so Expo Go and old builds can't show it.
4. Add your CMS account as an editor (already the case if you use the CMS) to see the review queue.
5. Optional: set `EXPO_PUBLIC_MAP_STYLE_URL` for another tile provider.
