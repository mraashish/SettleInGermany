-- Neighborhood: a shared map of text pins (shops, places, tips, jobs). Spec: docs/NEIGHBORHOOD.md.
--
-- Privacy model
--  * Clients never read the pins table directly. They call neighborhood_pins(), which applies the
--    audience rules, hides and blocks, and returns the poster only as a masked name ("ra*****").
--  * Every write goes through a security-definer function that validates it.
--  * Nationality is stored only with explicit consent (GDPR Art. 9). University is stored only after
--    an email-code check; the university email itself is never stored, only a salted hash.
--  * Deleting the account (auth.users) deletes everything here (on delete cascade).

-- ───────────────────────────── Reference data ─────────────────────────────

-- Statutory minimum wage per hour (Mindestlohn). Jobs below it are rejected.
create table public.minimum_wage (
  valid_from date primary key,
  eur_per_hour numeric(5, 2) not null check (eur_per_hour > 0)
);
insert into public.minimum_wage (valid_from, eur_per_hour) values ('2026-01-01', 13.90), ('2027-01-01', 14.60);

create or replace function public.current_minimum_wage(on_day date default current_date)
returns numeric language sql stable set search_path = public as $$
  select eur_per_hour from public.minimum_wage where valid_from <= on_day order by valid_from desc limit 1
$$;

-- Universities whose email domains we accept for "Same university".
create table public.universities (
  id text primary key,                 -- e.g. 'uni-leipzig'
  name text not null,
  city text not null,                  -- city slug as in the app
  domains text[] not null              -- accepted email domains, subdomains included (e.g. 'uni-leipzig.de')
);
insert into public.universities (id, name, city, domains) values
  ('uni-leipzig', 'Universität Leipzig', 'leipzig', array['uni-leipzig.de']),
  ('htwk-leipzig', 'HTWK Leipzig', 'leipzig', array['htwk-leipzig.de']),
  ('fu-berlin', 'Freie Universität Berlin', 'berlin', array['fu-berlin.de']),
  ('hu-berlin', 'Humboldt-Universität zu Berlin', 'berlin', array['hu-berlin.de']),
  ('tu-berlin', 'Technische Universität Berlin', 'berlin', array['tu-berlin.de']),
  ('uni-hamburg', 'Universität Hamburg', 'hamburg', array['uni-hamburg.de']),
  ('tum', 'Technische Universität München', 'munchen', array['tum.de']),
  ('lmu', 'LMU München', 'munchen', array['lmu.de', 'campus.lmu.de']),
  ('uni-paderborn', 'Universität Paderborn', 'paderborn', array['uni-paderborn.de']),
  ('uni-bremen', 'Universität Bremen', 'bremen', array['uni-bremen.de']),
  ('tu-dresden', 'TU Dresden', 'dresden', array['tu-dresden.de']),
  ('goethe-frankfurt', 'Goethe-Universität Frankfurt', 'frankfurt-am-main', array['uni-frankfurt.de']),
  ('uni-stuttgart', 'Universität Stuttgart', 'stuttgart', array['uni-stuttgart.de']),
  ('kit', 'Karlsruher Institut für Technologie', 'karlsruhe', array['kit.edu']),
  ('rwth', 'RWTH Aachen', 'aachen', array['rwth-aachen.de']),
  ('uni-koeln', 'Universität zu Köln', 'koln', array['uni-koeln.de', 'smail.uni-koeln.de'])
on conflict do nothing;

-- One random salt per database for hashing university emails and codes. Nobody but these functions reads it.
create table public.neighborhood_secret (id boolean primary key default true check (id), salt text not null);
insert into public.neighborhood_secret (salt) values (replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''));

create or replace function public.nb_hash(value text)
returns text language sql stable security definer set search_path = public as $$
  select encode(sha256(convert_to((select salt from public.neighborhood_secret) || ':' || lower(trim(value)), 'UTF8')), 'hex')
$$;

-- "rameshor" → "ra*****". Always five stars, so the length of the name doesn't leak.
create or replace function public.mask_name(full_name text)
returns text language sql immutable as $$
  select case
    when coalesce(trim(full_name), '') = '' then null
    else left(split_part(trim(full_name), ' ', 1), 2) || '*****'
  end
$$;

-- ───────────────────────────── Profiles ─────────────────────────────

create table public.community_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  name_mask text not null,
  city text,
  nationality text,                    -- only while nationality_consent_at is set
  nationality_consent_at timestamptz,
  university_id text references public.universities (id),
  university_verified_at timestamptz,
  uni_email_hash text unique,          -- stops one university email verifying many accounts
  posting_suspended_until timestamptz,
  accepted_rules_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((nationality is null) = (nationality_consent_at is null)),
  check ((university_id is null) = (university_verified_at is null))
);

-- Pending university email codes (one per user).
create table public.university_verifications (
  user_id uuid primary key references auth.users (id) on delete cascade,
  university_id text not null references public.universities (id),
  email_hash text not null,
  code_hash text not null,
  attempts integer not null default 0,
  expires_at timestamptz not null
);

-- ───────────────────────────── Pins ─────────────────────────────

create table public.pins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade,  -- null = posted by the Settle in Germany team
  is_team boolean not null default false,
  name_mask text,                                              -- copied at post time; 'team' pins show the team label
  type text not null check (type in ('shop', 'place', 'tip', 'job')),
  title text not null check (char_length(title) between 3 and 60),
  note text not null default '' check (char_length(note) <= 280),
  lat double precision not null check (lat between 47 and 55.2),   -- Germany's bounding box
  lng double precision not null check (lng between 5.5 and 15.5),
  city text not null,
  audience text not null default 'anyone' check (audience in ('anyone', 'nation', 'university', 'city')),
  audience_value text,                                         -- 'NP', 'uni-leipzig', 'leipzig' … copied from the poster
  job jsonb,
  status text not null default 'live' check (status in ('live', 'removed_pending_review', 'removed', 'restored')),
  urgent boolean not null default false,                       -- reported as illegal: review first
  removal_reason text,                                         -- shown to the poster (DSA statement of reasons)
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (audience = 'anyone' or audience_value is not null),
  check ((type = 'job') = (job is not null)),
  check (type <> 'job' or audience = 'anyone'),                -- jobs are always public (AGG §11)
  check (is_team or user_id is not null)
);
create index pins_city_idx on public.pins (city, status);
create index pins_geo_idx on public.pins (lat, lng);
create index pins_user_idx on public.pins (user_id, created_at);

create table public.pin_reports (
  pin_id uuid not null references public.pins (id) on delete cascade,
  reporter_id uuid not null references auth.users (id) on delete cascade,
  reason text not null check (reason in ('wrong', 'spam', 'scam', 'offensive', 'private', 'illegal', 'cash_job', 'other')),
  counts boolean not null,             -- false if the reporter's account was younger than 3 days
  cleared boolean not null default false,  -- set when the owner restores the pin
  created_at timestamptz not null default now(),
  primary key (pin_id, reporter_id)    -- one report per account per pin; restored pins stay immune to the same reporters
);

-- Pins one user chose to hide (and every pin they reported).
create table public.pin_hides (
  user_id uuid not null references auth.users (id) on delete cascade,
  pin_id uuid not null references public.pins (id) on delete cascade,
  primary key (user_id, pin_id)
);

-- "Hide everything from this poster". The blocker never learns who the poster is.
create table public.user_blocks (
  user_id uuid not null references auth.users (id) on delete cascade,
  blocked_user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, blocked_user_id)
);

create table public.pin_confirmations (
  pin_id uuid not null references public.pins (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (pin_id, user_id)
);

-- Every moderation decision, for the DSA record.
create table public.moderation_actions (
  id bigint generated always as identity primary key,
  pin_id uuid references public.pins (id) on delete set null,
  actor_id uuid references auth.users (id) on delete set null,
  action text not null check (action in ('auto_removed', 'restore', 'remove', 'remove_suspend')),
  reason text,
  created_at timestamptz not null default now()
);

-- ───────────────────────────── Access ─────────────────────────────

alter table public.minimum_wage enable row level security;
alter table public.universities enable row level security;
alter table public.neighborhood_secret enable row level security;
alter table public.community_profiles enable row level security;
alter table public.university_verifications enable row level security;
alter table public.pins enable row level security;
alter table public.pin_reports enable row level security;
alter table public.pin_hides enable row level security;
alter table public.user_blocks enable row level security;
alter table public.pin_confirmations enable row level security;
alter table public.moderation_actions enable row level security;

create policy "anyone reads the minimum wage" on public.minimum_wage for select to anon, authenticated using (true);
create policy "anyone reads universities" on public.universities for select to anon, authenticated using (true);
create policy "users read their own community profile" on public.community_profiles for select to authenticated using (user_id = auth.uid());
create policy "posters read their own pins" on public.pins for select to authenticated using (user_id = auth.uid());
create policy "editors read all pins" on public.pins for select to authenticated using (public.is_editor());
create policy "editors read reports" on public.pin_reports for select to authenticated using (public.is_editor());
create policy "editors read moderation log" on public.moderation_actions for select to authenticated using (public.is_editor());

-- No direct writes at all: everything goes through the functions below.
revoke insert, update, delete on public.minimum_wage, public.universities, public.community_profiles, public.pins,
  public.pin_reports, public.pin_hides, public.user_blocks, public.pin_confirmations, public.moderation_actions
  from anon, authenticated;
revoke all on public.neighborhood_secret, public.university_verifications from anon, authenticated;
revoke all on public.community_profiles, public.pins, public.pin_reports, public.moderation_actions from anon;
revoke select on public.pin_hides, public.user_blocks, public.pin_confirmations from anon, authenticated;
revoke all on function public.nb_hash(text) from public, anon, authenticated;

-- ───────────────────────────── Profile functions ─────────────────────────────

create or replace function public.nb_require_user()
returns uuid language plpgsql stable as $$
begin
  if auth.uid() is null then raise exception 'Sign in to use Neighborhood' using errcode = '42501'; end if;
  return auth.uid();
end;
$$;

/**
 * Create or update the caller's Neighborhood profile. Nationality is stored only when
 * share_nationality is true (explicit consent); passing false deletes it.
 */
create or replace function public.save_community_profile(
  full_name text, city text, nationality text default null, share_nationality boolean default false
) returns public.community_profiles
language plpgsql security definer set search_path = public as $$
declare
  me uuid := public.nb_require_user();
  mask text := public.mask_name(full_name);
  row public.community_profiles;
begin
  if mask is null then raise exception 'A name is needed to post' using errcode = '22023'; end if;
  if share_nationality and coalesce(trim(nationality), '') = '' then raise exception 'Pick a nationality to share' using errcode = '22023'; end if;
  insert into public.community_profiles as p (user_id, name_mask, city, nationality, nationality_consent_at, accepted_rules_at)
  values (me, mask, nullif(trim(city), ''),
          case when share_nationality then upper(trim(nationality)) end,
          case when share_nationality then now() end,
          now())
  on conflict (user_id) do update set
    name_mask = excluded.name_mask,
    city = excluded.city,
    nationality = excluded.nationality,
    nationality_consent_at = case when excluded.nationality is null then null
                                  when p.nationality = excluded.nationality then p.nationality_consent_at
                                  else excluded.nationality_consent_at end,
    updated_at = now()
  returning * into row;
  -- Withdrawing consent also takes the caller's "Same nation" pins off the map.
  if not share_nationality then
    update public.pins set status = 'removed', removal_reason = 'You stopped sharing your nationality.', updated_at = now()
     where user_id = me and audience = 'nation' and status in ('live', 'restored');
  end if;
  return row;
end;
$$;

-- Step 1 of university verification. Called by the verify-university Edge Function with the
-- service role (it emails the code); returns the code so the function can send it.
create or replace function public.start_university_verification(for_user uuid, email text)
returns table (code text, university_name text)
language plpgsql security definer set search_path = public as $$
declare
  domain text := lower(split_part(trim(email), '@', 2));
  uni public.universities;
  new_code text := lpad((abs(('x' || substr(md5(gen_random_uuid()::text), 1, 8))::bit(32)::int) % 1000000)::text, 6, '0');
  h text := public.nb_hash(email);
begin
  if domain = '' or position('@' in email) = 0 then raise exception 'Enter your university email' using errcode = '22023'; end if;
  select * into uni from public.universities u
   where exists (select 1 from unnest(u.domains) d where domain = d or domain like '%.' || d) limit 1;
  if uni.id is null then raise exception 'This email domain is not on our university list yet' using errcode = 'P0002'; end if;
  if exists (select 1 from public.community_profiles where uni_email_hash = h and user_id <> for_user) then
    raise exception 'This university email is already used by another account' using errcode = '23505';
  end if;
  insert into public.university_verifications (user_id, university_id, email_hash, code_hash, attempts, expires_at)
  values (for_user, uni.id, h, public.nb_hash(new_code), 0, now() + interval '15 minutes')
  on conflict (user_id) do update set university_id = excluded.university_id, email_hash = excluded.email_hash,
    code_hash = excluded.code_hash, attempts = 0, expires_at = excluded.expires_at;
  return query select new_code, uni.name;
end;
$$;
revoke all on function public.start_university_verification(uuid, text) from public, anon, authenticated;

-- Step 2: the user types the code in the app.
create or replace function public.confirm_university_code(code text)
returns text language plpgsql security definer set search_path = public as $$
declare
  me uuid := public.nb_require_user();
  v public.university_verifications;
begin
  select * into v from public.university_verifications where user_id = me;
  if v.user_id is null or v.expires_at < now() then raise exception 'The code has expired. Ask for a new one.' using errcode = '22023'; end if;
  if v.attempts >= 5 then raise exception 'Too many wrong codes. Ask for a new one.' using errcode = '22023'; end if;
  if v.code_hash <> public.nb_hash(code) then
    update public.university_verifications set attempts = attempts + 1 where user_id = me;
    return null;
  end if;
  if not exists (select 1 from public.community_profiles where user_id = me) then
    raise exception 'Save your Neighborhood profile first' using errcode = '22023';
  end if;
  update public.community_profiles set university_id = v.university_id, university_verified_at = now(),
    uni_email_hash = v.email_hash, updated_at = now() where user_id = me;
  delete from public.university_verifications where user_id = me;
  return v.university_id;
end;
$$;

create or replace function public.forget_university()
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := public.nb_require_user();
begin
  update public.community_profiles set university_id = null, university_verified_at = null, uni_email_hash = null, updated_at = now()
   where user_id = me;
  update public.pins set status = 'removed', removal_reason = 'You removed your university.', updated_at = now()
   where user_id = me and audience = 'university' and status in ('live', 'restored');
end;
$$;

-- Account deletion from the app (Me › Privacy): removes every Neighborhood row of the caller.
create or replace function public.delete_my_neighborhood_data()
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := public.nb_require_user();
begin
  delete from public.pins where user_id = me;
  delete from public.pin_reports where reporter_id = me;
  delete from public.pin_hides where user_id = me;
  delete from public.user_blocks where user_id = me or blocked_user_id = me;
  delete from public.pin_confirmations where user_id = me;
  delete from public.university_verifications where user_id = me;
  delete from public.community_profiles where user_id = me;
end;
$$;

-- ───────────────────────────── Posting ─────────────────────────────

-- Phone numbers, email addresses and links are only allowed in a job's "how to apply" field.
create or replace function public.nb_has_contact(t text)
returns boolean language sql immutable as $$
  select t ~* '[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}'
      or t ~* '(https?://|www\.)'
      or t ~ '(\+|00)?\d[\d\s/().-]{7,}\d'
$$;

create or replace function public.nb_check_job(job jsonb)
returns jsonb language plpgsql stable set search_path = public as $$
declare
  kind text := job->>'kind';
  pay numeric := (job->>'pay')::numeric;
  hours numeric := (job->>'hours')::numeric;
  compulsory boolean := coalesce((job->>'compulsory_internship')::boolean, false);
  apply text := trim(coalesce(job->>'apply', ''));
  tags text[] := coalesce(array(select jsonb_array_elements_text(job->'tags')), '{}');
begin
  if kind is null or kind not in ('minijob', 'werkstudent', 'parttime', 'fulltime', 'internship') then
    raise exception 'Pick a job type' using errcode = '22023';
  end if;
  if pay is null or pay <= 0 then raise exception 'Hourly pay is required' using errcode = '22023'; end if;
  if pay < public.current_minimum_wage() and not (kind = 'internship' and compulsory) then
    raise exception 'Pay is below the minimum wage (€% an hour)', public.current_minimum_wage() using errcode = '22023';
  end if;
  if hours is null or hours <= 0 or hours > 48 then raise exception 'Hours per week must be between 1 and 48' using errcode = '22023'; end if;
  if coalesce(job->>'german', 'none') not in ('none', 'a2', 'b1', 'b2') then raise exception 'Unknown German level' using errcode = '22023'; end if;
  if apply = '' or char_length(apply) > 200 then raise exception 'Say how to apply (link, email or phone)' using errcode = '22023'; end if;
  if exists (select 1 from unnest(tags) t where t not in ('no_german', 'weekend', 'evenings', 'near_campus')) then
    raise exception 'Unknown job tag' using errcode = '22023';
  end if;
  return jsonb_build_object('kind', kind, 'pay', round(pay, 2), 'hours', hours, 'compulsory_internship', compulsory,
    'german', coalesce(job->>'german', 'none'), 'english_ok', coalesce((job->>'english_ok')::boolean, false),
    'tags', to_jsonb(tags), 'apply', apply);
end;
$$;

create or replace function public.create_pin(
  type text, title text, note text, lat double precision, lng double precision, city text,
  audience text default 'anyone', job jsonb default null
) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  me uuid := public.nb_require_user();
  prof public.community_profiles;
  value text;
  new_id uuid;
  p_lat double precision := lat;
  p_lng double precision := lng;
begin
  select * into prof from public.community_profiles where user_id = me;
  if prof.user_id is null then raise exception 'Set up your Neighborhood profile first' using errcode = '22023'; end if;
  if prof.posting_suspended_until is not null and prof.posting_suspended_until > now() then
    raise exception 'Posting is paused for your account until %', to_char(prof.posting_suspended_until, 'DD.MM.YYYY') using errcode = '42501';
  end if;
  if (select count(*) from public.pins where user_id = me and created_at > now() - interval '1 day') >= 5 then
    raise exception 'You can add up to 5 pins a day' using errcode = '54000';
  end if;
  if public.nb_has_contact(coalesce(title, '') || ' ' || coalesce(note, '')) then
    raise exception 'Phone numbers, emails and links are not allowed here' using errcode = '22023';
  end if;
  if type = 'job' then
    audience := 'anyone';                                  -- jobs are always public
    job := public.nb_check_job(job);
  else
    job := null;
  end if;
  value := case audience
    when 'anyone' then null
    when 'nation' then prof.nationality
    when 'university' then prof.university_id
    when 'city' then coalesce(prof.city, city)
  end;
  if audience <> 'anyone' and value is null then
    raise exception 'You can''t post to this audience yet' using errcode = '22023';
  end if;
  -- Tips and jobs never show an exact spot: snap to a ~500 m grid.
  if type in ('tip', 'job') then
    p_lat := (round(lat::numeric / 0.005) * 0.005)::double precision;
    p_lng := (round(lng::numeric / 0.007) * 0.007)::double precision;
  end if;
  insert into public.pins (user_id, name_mask, type, title, note, lat, lng, city, audience, audience_value, job, expires_at)
  values (me, prof.name_mask, type, trim(title), trim(coalesce(note, '')), p_lat, p_lng, lower(trim(city)), audience, value, job,
          case type when 'job' then now() + interval '30 days'
                    when 'tip' then now() + interval '6 months'
                    when 'shop' then now() + interval '12 months' end)
  returning id into new_id;
  return new_id;
end;
$$;

-- Team pins (seeding): editors only.
create or replace function public.create_team_pin(
  type text, title text, note text, lat double precision, lng double precision, city text
) returns uuid language plpgsql security definer set search_path = public as $$
declare new_id uuid;
begin
  if not public.is_editor() then raise exception 'Editors only' using errcode = '42501'; end if;
  if type = 'job' then raise exception 'Team pins can''t be jobs' using errcode = '22023'; end if;
  insert into public.pins (is_team, type, title, note, lat, lng, city)
  values (true, type, trim(title), trim(coalesce(note, '')), lat, lng, lower(trim(city))) returning id into new_id;
  return new_id;
end;
$$;

-- Poster actions on their own pin.
create or replace function public.renew_pin(pin uuid)
returns timestamptz language plpgsql security definer set search_path = public as $$
declare me uuid := public.nb_require_user(); result timestamptz;
begin
  update public.pins set
    expires_at = case type when 'job' then now() + interval '30 days' when 'tip' then now() + interval '6 months'
                           when 'shop' then now() + interval '12 months' else null end,
    updated_at = now()
   where id = pin and user_id = me and status in ('live', 'restored')
  returning expires_at into result;
  return result;
end;
$$;

create or replace function public.delete_pin(pin uuid)
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := public.nb_require_user();
begin
  delete from public.pins where id = pin and user_id = me;
end;
$$;

-- ───────────────────────────── Reading the map ─────────────────────────────

create or replace function public.nb_can_see(p public.pins, viewer uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select p.status in ('live', 'restored')
     and (p.expires_at is null or p.expires_at > now())
     and (
       p.audience = 'anyone'
       or (viewer is not null and p.user_id = viewer)
       or exists (
         select 1 from public.community_profiles v
          where v.user_id = viewer
            and case p.audience
                  when 'nation' then v.nationality is not null and v.nationality = p.audience_value
                  when 'university' then v.university_id is not null and v.university_id = p.audience_value
                  when 'city' then v.city is not null and v.city = p.audience_value
                  else false
                end
       )
     )
     and not exists (select 1 from public.pin_hides h where h.user_id = viewer and h.pin_id = p.id)
     and not exists (select 1 from public.user_blocks b where b.user_id = viewer and b.blocked_user_id = p.user_id)
$$;
revoke all on function public.nb_can_see(public.pins, uuid) from public, anon, authenticated;

/** The map: pins the caller may see in a box (or a whole city). Never returns the poster's id. */
create or replace function public.neighborhood_pins(
  min_lat double precision default 47, min_lng double precision default 5.5,
  max_lat double precision default 55.2, max_lng double precision default 15.5,
  in_city text default null, of_type text default null
) returns table (
  id uuid, type text, title text, note text, lat double precision, lng double precision, city text,
  audience text, job jsonb, posted_by text, is_team boolean, is_mine boolean, confirmations integer,
  confirmed_by_me boolean, created_at timestamptz, expires_at timestamptz
)
language sql stable security definer set search_path = public as $$
  select p.id, p.type, p.title, p.note, p.lat, p.lng, p.city, p.audience, p.job,
         case when p.is_team then null else p.name_mask end,
         p.is_team, coalesce(p.user_id = auth.uid(), false),
         (select count(*)::int from public.pin_confirmations c where c.pin_id = p.id),
         exists (select 1 from public.pin_confirmations c where c.pin_id = p.id and c.user_id = auth.uid()),
         p.created_at, p.expires_at
    from public.pins p
   where p.lat between min_lat and max_lat and p.lng between min_lng and max_lng
     and (in_city is null or p.city = lower(in_city))
     and (of_type is null or p.type = of_type)
     and public.nb_can_see(p, auth.uid())
   order by p.is_team, p.created_at desc
   limit 500
$$;

-- ───────────────────────────── Feedback, hide, block, report ─────────────────────────────

create or replace function public.confirm_pin(pin uuid)
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := public.nb_require_user(); p public.pins;
begin
  select * into p from public.pins where id = pin;
  if p.id is null or not public.nb_can_see(p, me) then return; end if;
  insert into public.pin_confirmations (pin_id, user_id) values (pin, me) on conflict do nothing;
end;
$$;

create or replace function public.hide_pin(pin uuid)
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := public.nb_require_user();
begin
  insert into public.pin_hides (user_id, pin_id) values (me, pin) on conflict do nothing;
end;
$$;

create or replace function public.block_poster(pin uuid)
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := public.nb_require_user(); poster uuid;
begin
  select user_id into poster from public.pins where id = pin;
  if poster is null or poster = me then return; end if;
  insert into public.user_blocks (user_id, blocked_user_id) values (me, poster) on conflict do nothing;
end;
$$;

create or replace function public.unblock_all()
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := public.nb_require_user();
begin
  delete from public.user_blocks where user_id = me;
  delete from public.pin_hides where user_id = me;
end;
$$;

/**
 * Report a pin. It disappears for the reporter at once. When 3 accounts that are at least 3 days
 * old have reported it, it leaves the map for everyone and waits in the owner's review queue.
 * A report for illegal content takes it off the map at once and marks it urgent.
 */
create or replace function public.report_pin(pin uuid, reason text)
returns text language plpgsql security definer set search_path = public as $$
declare
  me uuid := public.nb_require_user();
  p public.pins;
  old_enough boolean;
  n integer;
begin
  select * into p from public.pins where id = pin;
  if p.id is null then return 'gone'; end if;
  if p.user_id = me then raise exception 'You can delete your own pin instead' using errcode = '22023'; end if;
  if (select count(*) from public.pin_reports where reporter_id = me and created_at > now() - interval '1 day') >= 20 then
    raise exception 'Too many reports today' using errcode = '54000';
  end if;
  select coalesce(u.created_at, now()) <= now() - interval '3 days' into old_enough from auth.users u where u.id = me;
  insert into public.pin_reports (pin_id, reporter_id, reason, counts)
  values (pin, me, reason, coalesce(old_enough, false))
  on conflict (pin_id, reporter_id) do nothing;
  insert into public.pin_hides (user_id, pin_id) values (me, pin) on conflict do nothing;

  if p.status in ('live', 'restored') then
    if reason = 'illegal' then
      update public.pins set status = 'removed_pending_review', urgent = true, updated_at = now() where id = pin;
      insert into public.moderation_actions (pin_id, action, reason) values (pin, 'auto_removed', 'Reported as illegal');
      return 'removed';
    end if;
    select count(*) into n from public.pin_reports where pin_id = pin and counts and not cleared;
    if n >= 3 then
      update public.pins set status = 'removed_pending_review', updated_at = now() where id = pin;
      insert into public.moderation_actions (pin_id, action, reason) values (pin, 'auto_removed', '3 reports');
      return 'removed';
    end if;
  end if;
  return 'hidden';
end;
$$;

-- ───────────────────────────── Owner review (CMS) ─────────────────────────────

create or replace function public.moderation_queue()
returns table (
  id uuid, type text, title text, note text, city text, audience text, job jsonb, posted_by text, status text,
  urgent boolean, created_at timestamptz, updated_at timestamptz, reports jsonb, poster_removals integer
)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_editor() then raise exception 'Editors only' using errcode = '42501'; end if;
  return query
  select p.id, p.type, p.title, p.note, p.city, p.audience, p.job, p.name_mask, p.status, p.urgent, p.created_at, p.updated_at,
         coalesce((select jsonb_agg(jsonb_build_object('reason', r.reason, 'counts', r.counts, 'at', r.created_at) order by r.created_at)
                     from public.pin_reports r where r.pin_id = p.id and not r.cleared), '[]'::jsonb),
         (select count(*)::int from public.pins o where o.user_id = p.user_id and o.status = 'removed')
    from public.pins p
   where p.status = 'removed_pending_review'
   order by p.urgent desc, p.updated_at;
end;
$$;

create or replace function public.moderate_pin(pin uuid, decision text, reason text default null)
returns void language plpgsql security definer set search_path = public as $$
declare p public.pins;
begin
  if not public.is_editor() then raise exception 'Editors only' using errcode = '42501'; end if;
  select * into p from public.pins where id = pin;
  if p.id is null then raise exception 'Pin not found' using errcode = 'P0002'; end if;
  if decision = 'restore' then
    update public.pins set status = 'restored', urgent = false, removal_reason = null, updated_at = now() where id = pin;
    update public.pin_reports set cleared = true where pin_id = pin;   -- the same reporters can't report it again
  elsif decision in ('remove', 'remove_suspend') then
    if coalesce(trim(reason), '') = '' then raise exception 'Give the poster a reason' using errcode = '22023'; end if;
    update public.pins set status = 'removed', urgent = false, removal_reason = trim(reason), updated_at = now() where id = pin;
    if decision = 'remove_suspend' and p.user_id is not null then
      update public.community_profiles set posting_suspended_until = now() + interval '30 days' where user_id = p.user_id;
    end if;
  else
    raise exception 'Unknown decision' using errcode = '22023';
  end if;
  insert into public.moderation_actions (pin_id, actor_id, action, reason) values (pin, auth.uid(), decision, reason);
end;
$$;

-- Functions are callable by signed-in users (they check auth.uid() themselves); the map also works signed out.
revoke all on function public.save_community_profile(text, text, text, boolean), public.confirm_university_code(text),
  public.forget_university(), public.delete_my_neighborhood_data(), public.create_pin(text, text, text, double precision, double precision, text, text, jsonb),
  public.create_team_pin(text, text, text, double precision, double precision, text), public.renew_pin(uuid), public.delete_pin(uuid),
  public.confirm_pin(uuid), public.hide_pin(uuid), public.block_poster(uuid), public.unblock_all(), public.report_pin(uuid, text),
  public.moderation_queue(), public.moderate_pin(uuid, text, text) from public, anon;
grant execute on function public.save_community_profile(text, text, text, boolean), public.confirm_university_code(text),
  public.forget_university(), public.delete_my_neighborhood_data(), public.create_pin(text, text, text, double precision, double precision, text, text, jsonb),
  public.create_team_pin(text, text, text, double precision, double precision, text), public.renew_pin(uuid), public.delete_pin(uuid),
  public.confirm_pin(uuid), public.hide_pin(uuid), public.block_poster(uuid), public.unblock_all(), public.report_pin(uuid, text),
  public.moderation_queue(), public.moderate_pin(uuid, text, text) to authenticated;
grant execute on function public.neighborhood_pins(double precision, double precision, double precision, double precision, text, text) to anon, authenticated;
grant execute on function public.start_university_verification(uuid, text) to service_role;
