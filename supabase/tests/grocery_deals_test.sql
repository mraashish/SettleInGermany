-- Tests for grocery_deals. Run with scripts/test-db.sh.
insert into public.grocery_deals (id, chain, product, category, price, valid_from, valid_to, source_url, status, run_id) values
  ('00000000-0000-0000-0000-0000000000d1', 'lidl', 'Basmati Reis', 'staples', 1.99, current_date, current_date + 5, 'https://www.lidl.de/', 'live', 't'),
  ('00000000-0000-0000-0000-0000000000d2', 'lidl', 'Paneer', 'dairy', 2.49, current_date, current_date + 5, 'https://www.lidl.de/', 'held', 't'),
  ('00000000-0000-0000-0000-0000000000d3', 'lidl', 'Linsen', 'staples', 0.99, current_date - 9, current_date - 3, 'https://www.lidl.de/', 'live', 't');

set role anon;
do $$
begin
  if (select count(*) from public.grocery_deals) <> 1 then raise exception 'anon should see only the live, current deal'; end if;
  begin
    insert into public.grocery_deals (chain, product, category, price, valid_from, valid_to, source_url, run_id)
      values ('lidl', 'x', 'other', 1, current_date, current_date, 'https://x', 't');
    raise exception 'anon must not insert deals';
  exception when insufficient_privilege then null;
  end;
  perform public.report_grocery_deal('00000000-0000-0000-0000-0000000000d1');
  perform public.report_grocery_deal('00000000-0000-0000-0000-0000000000d1');
  if (select count(*) from public.grocery_deals) <> 1 then raise exception '2 reports must not hide a deal'; end if;
  perform public.report_grocery_deal('00000000-0000-0000-0000-0000000000d1');
  if (select count(*) from public.grocery_deals) <> 0 then raise exception '3 reports must hide a deal'; end if;
end $$;
reset role;
do $$
begin
  if (select status from public.grocery_deals where id = '00000000-0000-0000-0000-0000000000d1') <> 'hidden' then raise exception 'reported deal should be hidden'; end if;
end $$;
