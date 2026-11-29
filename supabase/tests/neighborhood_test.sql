-- Tests for the Neighborhood map (supabase/migrations/20261129000000_neighborhood.sql). Run with scripts/test-db.sh.
-- Users: a1 posts; b1, c1, d1 are old accounts; e1 is a new account; ed is a CMS editor.
insert into auth.users (id, email, created_at) values
  ('00000000-0000-0000-0000-0000000000a1', 'a@x.test', now() - interval '30 days'),
  ('00000000-0000-0000-0000-0000000000b1', 'b@x.test', now() - interval '30 days'),
  ('00000000-0000-0000-0000-0000000000c1', 'c@x.test', now() - interval '30 days'),
  ('00000000-0000-0000-0000-0000000000d1', 'd@x.test', now() - interval '30 days'),
  ('00000000-0000-0000-0000-0000000000e1', 'e@x.test', now()),
  ('00000000-0000-0000-0000-0000000000ed', 'ed@x.test', now() - interval '30 days');
insert into public.cms_editors (user_id, email, role) values ('00000000-0000-0000-0000-0000000000ed', 'ed@x.test', 'editor');

create or replace function pg_temp.as_user(id text) returns void language sql as $$
  select set_config('request.jwt.claim.sub', id, false)
$$;

-- Masking
do $$ begin
  if public.mask_name('rameshor') <> 'ra*****' then raise exception 'mask rameshor'; end if;
  if public.mask_name('Sita Sharma') <> 'Si*****' then raise exception 'mask uses first name only, fixed length'; end if;
  if public.mask_name('  ') is not null then raise exception 'empty name has no mask'; end if;
end $$;

set role authenticated;

-- Posting needs a profile
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
do $$ begin
  begin
    perform public.create_pin('shop', 'Nepali shop', 'Spices', 51.34, 12.37, 'leipzig');
    raise exception 'posting without a profile must fail';
  exception when sqlstate '22023' then null;
  end;
end $$;

select public.save_community_profile('rameshor', 'leipzig', 'NP', true);
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
select public.save_community_profile('Bina', 'leipzig', 'IN', true);
select pg_temp.as_user('00000000-0000-0000-0000-0000000000c1');
select public.save_community_profile('Chandra', 'berlin', 'NP', true);
select pg_temp.as_user('00000000-0000-0000-0000-0000000000d1');
select public.save_community_profile('Deepak', 'leipzig', 'NP', false);
select pg_temp.as_user('00000000-0000-0000-0000-0000000000e1');
select public.save_community_profile('Esha', 'leipzig');

-- Nationality is stored only with consent
reset role;
do $$ begin
  if (select nationality from public.community_profiles where user_id = '00000000-0000-0000-0000-0000000000d1') is not null then
    raise exception 'nationality stored without consent';
  end if;
  if (select name_mask from public.community_profiles where user_id = '00000000-0000-0000-0000-0000000000a1') <> 'ra*****' then
    raise exception 'profile mask';
  end if;
end $$;
set role authenticated;

-- Posting and validation
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
create temp table ids (name text primary key, id uuid);
grant all on ids to authenticated;
insert into ids select 'shop', public.create_pin('shop', 'Himalaya Store', 'Nepali spices and momo flour', 51.3397, 12.3731, 'leipzig');
insert into ids select 'nation', public.create_pin('place', 'Dashain meet-up spot', 'Nice park', 51.33, 12.36, 'leipzig', 'nation');
insert into ids select 'city', public.create_pin('tip', 'Short queue on Tuesdays', 'Ausländerbehörde', 51.3412, 12.3789, 'leipzig', 'city');
do $$
declare j uuid;
begin
  begin
    perform public.create_pin('shop', 'Call me', 'ring 0176 12345678 now', 51.34, 12.37, 'leipzig');
    raise exception 'phone numbers must be rejected';
  exception when sqlstate '22023' then null;
  end;
  begin
    perform public.create_pin('place', 'Uni spot', '', 51.34, 12.37, 'leipzig', 'university');
    raise exception 'university audience needs a verified university';
  exception when sqlstate '22023' then null;
  end;
  begin
    perform public.create_pin('job', 'Kitchen help', '', 51.34, 12.37, 'leipzig', 'anyone',
      '{"kind":"minijob","pay":9.5,"hours":10,"apply":"jobs@example.com"}');
    raise exception 'pay below minimum wage must be rejected';
  exception when sqlstate '22023' then null;
  end;
  -- A job asked for "nation" is stored as public.
  j := public.create_pin('job', 'Kitchen help', 'Evenings, Indian restaurant', 51.3401, 12.3702, 'leipzig', 'nation',
    '{"kind":"minijob","pay":15,"hours":10,"tags":["evenings"],"apply":"jobs@example.com"}');
  insert into ids values ('job', j);
  if (select count(*) from public.neighborhood_pins()) <> 4 then raise exception 'poster sees all own pins'; end if;
  if (select audience from public.neighborhood_pins() where id = j) <> 'anyone' then raise exception 'jobs must be public'; end if;
  if (select lat from public.neighborhood_pins() where id = j) <> 51.34 then raise exception 'job location must be snapped'; end if;
  if (select posted_by from public.neighborhood_pins() where id = j) <> 'ra*****' then raise exception 'posted_by must be the mask'; end if;
  -- Compulsory internships may pay less.
  perform public.create_pin('job', 'Pflichtpraktikum lab', '', 51.34, 12.37, 'leipzig', 'anyone',
    '{"kind":"internship","compulsory_internship":true,"pay":5,"hours":20,"apply":"https://example.com"}');
  begin
    perform public.create_pin('shop', 'Sixth pin', '', 51.34, 12.37, 'leipzig');
    raise exception 'more than 5 pins a day must be rejected';
  exception when sqlstate '54000' then null;
  end;
end $$;

-- The pins table itself is not readable by other users, and nobody writes it directly.
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
do $$ begin
  if (select count(*) from public.pins) <> 0 then raise exception 'other users must not read the pins table'; end if;
  begin
    insert into public.pins (user_id, type, title, lat, lng, city) values ('00000000-0000-0000-0000-0000000000b1', 'shop', 'xxx', 51, 12, 'leipzig');
    raise exception 'direct insert must fail';
  exception when insufficient_privilege then null;
  end;
end $$;

-- Audiences: b1 (IN, leipzig) sees anyone + city, not the NP pin. c1 (NP, berlin) sees anyone + nation, not city.
do $$ begin
  if exists (select 1 from public.neighborhood_pins() where id = (select id from ids where name = 'nation')) then raise exception 'b1 must not see the nation pin'; end if;
  if not exists (select 1 from public.neighborhood_pins() where id = (select id from ids where name = 'city')) then raise exception 'b1 should see the city pin'; end if;
end $$;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000c1');
do $$ begin
  if not exists (select 1 from public.neighborhood_pins() where id = (select id from ids where name = 'nation')) then raise exception 'c1 should see the nation pin'; end if;
  if exists (select 1 from public.neighborhood_pins() where id = (select id from ids where name = 'city')) then raise exception 'c1 must not see the city pin'; end if;
end $$;
-- d1 is Nepali but did not consent: no nation pins.
select pg_temp.as_user('00000000-0000-0000-0000-0000000000d1');
do $$ begin
  if exists (select 1 from public.neighborhood_pins() where id = (select id from ids where name = 'nation')) then raise exception 'd1 did not consent'; end if;
end $$;

-- Signed out: only public pins, and no write access.
reset role;
select set_config('request.jwt.claim.sub', '', false);
set role anon;
do $$ begin
  if (select count(*) from public.neighborhood_pins(in_city => 'leipzig')) <> 3 then raise exception 'anon sees the 3 public pins'; end if;
  begin
    perform public.report_pin((select id from ids where name = 'shop'), 'spam');
    raise exception 'anon must not report';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;
set role authenticated;

-- Reporting: 1 report hides it for the reporter only; a new account doesn't count; 3 old accounts remove it.
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
do $$ declare s uuid := (select id from ids where name = 'shop'); begin
  if public.report_pin(s, 'spam') <> 'hidden' then raise exception 'first report hides'; end if;
  if exists (select 1 from public.neighborhood_pins() where id = s) then raise exception 'reporter must not see the pin any more'; end if;
  perform public.report_pin(s, 'spam');  -- a second report by the same account changes nothing
end $$;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000e1');
do $$ declare s uuid := (select id from ids where name = 'shop'); begin
  perform public.report_pin(s, 'spam');
end $$;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000c1');
do $$ declare s uuid := (select id from ids where name = 'shop'); begin
  if public.report_pin(s, 'wrong') <> 'hidden' then raise exception 'two counted reports must not remove'; end if;
end $$;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000d1');
do $$ declare s uuid := (select id from ids where name = 'shop'); begin
  if not exists (select 1 from public.neighborhood_pins() where id = s) then raise exception 'd1 still sees it before reporting'; end if;
  if public.report_pin(s, 'scam') <> 'removed' then raise exception 'third counted report removes'; end if;
end $$;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000e1');
do $$ begin
  if exists (select 1 from public.neighborhood_pins() where id = (select id from ids where name = 'shop')) then raise exception 'removed pin must leave the map'; end if;
  begin
    perform public.moderation_queue();
    raise exception 'non-editors must not read the queue';
  exception when sqlstate '42501' then null;
  end;
end $$;

-- Illegal content leaves the map at once.
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
do $$ begin
  if public.report_pin((select id from ids where name = 'city'), 'illegal') <> 'removed' then raise exception 'illegal report removes at once'; end if;
end $$;

-- Owner review
select pg_temp.as_user('00000000-0000-0000-0000-0000000000ed');
do $$ declare s uuid := (select id from ids where name = 'shop'); begin
  if (select count(*) from public.moderation_queue()) <> 2 then raise exception 'queue has the 2 removed pins'; end if;
  if not (select urgent from public.moderation_queue() order by urgent desc limit 1) then raise exception 'illegal reports come first'; end if;
  perform public.moderate_pin(s, 'restore');
  perform public.moderate_pin((select id from ids where name = 'city'), 'remove', 'Contains personal data');
  if (select count(*) from public.moderation_queue()) <> 0 then raise exception 'queue empty after review'; end if;
end $$;

-- Restored: back for everyone who didn't hide or report it, and the same reporters can't remove it again.
do $$ begin
  if not exists (select 1 from public.neighborhood_pins() where id = (select id from ids where name = 'shop')) then raise exception 'restored pin is back'; end if;
end $$;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000d1');
do $$ begin
  perform public.report_pin((select id from ids where name = 'shop'), 'scam');
end $$;
reset role;
do $$ begin
  if (select status from public.pins where id = (select id from ids where name = 'shop')) <> 'restored' then raise exception 'restored pin is immune to the same reporters'; end if;
  if (select removal_reason from public.pins where id = (select id from ids where name = 'city')) <> 'Contains personal data' then raise exception 'poster gets the reason'; end if;
  if (select count(*) from public.moderation_actions) < 4 then raise exception 'moderation is logged'; end if;
end $$;
set role authenticated;

-- Block: hides every pin from that poster for the blocker only.
select pg_temp.as_user('00000000-0000-0000-0000-0000000000e1');
do $$ begin
  perform public.block_poster((select id from ids where name = 'job'));
  if exists (select 1 from public.neighborhood_pins() where posted_by = 'ra*****') then raise exception 'blocked poster hidden'; end if;
  perform public.unblock_all();
  if not exists (select 1 from public.neighborhood_pins() where posted_by = 'ra*****') then raise exception 'unblock shows them again'; end if;
end $$;

-- Withdrawing nationality consent removes the stored nationality and the poster's nation pins.
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
select public.save_community_profile('rameshor', 'leipzig', null, false);
reset role;
do $$ begin
  if (select nationality from public.community_profiles where user_id = '00000000-0000-0000-0000-0000000000a1') is not null then raise exception 'consent withdrawn'; end if;
  if (select status from public.pins where id = (select id from ids where name = 'nation')) <> 'removed' then raise exception 'nation pins removed after withdrawal'; end if;
end $$;

-- University verification (start is service-role only), then confirm with the code.
do $$
declare c text;
begin
  select code into c from public.start_university_verification('00000000-0000-0000-0000-0000000000a1', 'ram@studserv.uni-leipzig.de');
  perform set_config('test.code', c, false);
  begin
    perform public.start_university_verification('00000000-0000-0000-0000-0000000000b1', 'x@gmail.com');
    raise exception 'unknown domains must be rejected';
  exception when sqlstate 'P0002' then null;
  end;
end $$;
set role authenticated;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
do $$ begin
  begin
    perform public.start_university_verification('00000000-0000-0000-0000-0000000000a1', 'ram@uni-leipzig.de');
    raise exception 'clients must not start verification directly (they would get the code)';
  exception when insufficient_privilege then null;
  end;
  if public.confirm_university_code('000000') is not null and current_setting('test.code') <> '000000' then raise exception 'wrong code accepted'; end if;
  if public.confirm_university_code(current_setting('test.code')) <> 'uni-leipzig' then raise exception 'right code verifies'; end if;
end $$;
reset role;
do $$ begin
  begin
    perform public.start_university_verification('00000000-0000-0000-0000-0000000000b1', 'RAM@studserv.uni-leipzig.de');
    raise exception 'the same university email must not verify a second account';
  exception when sqlstate '23505' then null;
  end;
end $$;

-- Account deletion removes everything of that user.
set role authenticated;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
select public.delete_my_neighborhood_data();
reset role;
do $$ begin
  if exists (select 1 from public.pins where user_id = '00000000-0000-0000-0000-0000000000a1') then raise exception 'pins deleted'; end if;
  if exists (select 1 from public.community_profiles where user_id = '00000000-0000-0000-0000-0000000000a1') then raise exception 'profile deleted'; end if;
end $$;
select set_config('request.jwt.claim.sub', '', false);
