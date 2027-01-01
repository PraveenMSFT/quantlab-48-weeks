-- Run this entire file as postgres in the Supabase SQL Editor after the
-- QuantLab tutor migration. All claims, role changes and fixture rows are temporary.
-- These checks simulate signed claims and exercise the database.
begin;
set local plpgsql.check_asserts = on;
do $$
begin
  perform set_config('quantlab.tutor_a',gen_random_uuid()::text,true);
  perform set_config('quantlab.tutor_b',gen_random_uuid()::text,true);
  perform set_config('request.jwt.claim.sub','',true);
  perform set_config('request.jwt.claim','',true);
  perform set_config('request.jwt.claims','{}',true);
  insert into auth.users (id) values
    (current_setting('quantlab.tutor_a')::uuid),
    (current_setting('quantlab.tutor_b')::uuid);
end;
$$;

set local role anon;
do $$
begin
  begin
    perform progress from public.quantlab_tutor where false;
    raise exception 'anonymous read succeeded';
  exception when insufficient_privilege then null; end;
  begin
    perform public.quantlab_tutor_save('{}',0);
    raise exception 'anonymous write succeeded';
  exception when insufficient_privilege then null; end;
end;
$$;
set local role authenticated;
do $$
declare
  user_a jsonb := jsonb_build_object('sub',current_setting('quantlab.tutor_a')) || '{
    "role":"authenticated","is_anonymous":false,
    "app_metadata":{"provider":"github","providers":["github"]},
    "amr":[{"method":"oauth","timestamp":123}]}'::jsonb;
  user_b jsonb := user_a || jsonb_build_object('sub',current_setting('quantlab.tutor_b'));
  blank jsonb := '{"course":"quantlab-tutor:v1","events":{}}';
  event_id text := '0123456789abcdef0123456789abcdef';
  item jsonb := '{"w":3,"s":0,"q":1,"score":2,"at":1798761600000}';
  snap jsonb := jsonb_set(blank,array['events',event_id],item);
  bad jsonb;
  result jsonb;
begin
  perform set_config('request.jwt.claims',user_a::text,true);
  assert auth.uid() = current_setting('quantlab.tutor_a')::uuid, 'Unexpected session A';
  assert row_security_active('public.quantlab_tutor'::regclass), 'RLS is inactive';
  assert not has_column_privilege('public.quantlab_tutor','owner_id','SELECT'),
    'Owner column is readable';
  assert not has_any_column_privilege('public.quantlab_tutor','INSERT, UPDATE'),
    'Direct writes are permitted';
  assert not has_table_privilege('public.quantlab_tutor','DELETE, TRUNCATE'),
    'Destructive permissions are present';
  assert (select count(revision)=0 from public.quantlab_tutor), 'Expected a new account';

  -- A creates its first snapshot, then a stale device tries to create another.
  result := public.quantlab_tutor_save(snap,0);
  assert result->'revision'='1'::jsonb and result->>'updated_at' is not null;
  assert (select progress=snap from public.quantlab_tutor);
  begin
    perform public.quantlab_tutor_save(snap,0);
    raise exception 'duplicate create succeeded';
  exception when sqlstate 'PT409' then null; end;
  -- Maximum event count, both timestamp limits and all five pilot weeks.
  select jsonb_set(blank,'{events}',jsonb_object_agg(lpad(to_hex(i),32,'0'),
    jsonb_build_object('w',(array[3,6,20,24,30])[1+i%5],
                       's',i%6,'q',i%6,'score',i%3,
                       'at',case when i%2=0 then 1000000000000 else 9999999999999 end)))
    into snap from generate_series(1,4096) as ids(i);
  result := public.quantlab_tutor_save(snap,1);
  assert result->'revision'='2'::jsonb;
  begin
    perform public.quantlab_tutor_save(blank,1);
    raise exception 'stale update succeeded';
  exception when sqlstate 'PT409' then null; end;

  begin
    perform public.quantlab_tutor_save(blank,null);
    raise exception 'missing revision accepted';
  exception when sqlstate 'PT400' then null; end;
  begin
    perform public.quantlab_tutor_save(blank,-1);
    raise exception 'negative revision accepted';
  exception when sqlstate 'PT400' then null; end;
  foreach bad in array array[
    null::jsonb, 'null'::jsonb, '[]'::jsonb, blank - 'course', blank - 'events',
    blank || '{"course":"wrong"}'::jsonb, blank || '{"events":[]}'::jsonb,
    blank || '{"owner_id":"fake"}'::jsonb, blank || '{"weeks":[]}'::jsonb,
    jsonb_set(blank,'{events,ABC}',item),
    jsonb_set(blank,array['events',upper(event_id)],item),
    jsonb_set(blank,array['events',repeat('x',32)],item),
    jsonb_set(blank,array['events',repeat('a',31)],item),
    jsonb_set(snap,array['events',event_id],item)
  ] loop
    begin
      perform public.quantlab_tutor_save(bad,2);
      raise exception 'accepted malformed or oversized snapshot';
    exception when sqlstate 'PT400' then null; end;
  end loop;
  foreach bad in array array[
    'null'::jsonb, '[]'::jsonb, '1'::jsonb,
    item - 'w', item - 's', item - 'q', item - 'score', item - 'at',
    item || '{"extra":"text"}'::jsonb, item || '{"w":1}'::jsonb,
    item || '{"w":"3"}'::jsonb, item || '{"w":null}'::jsonb,
    item || '{"s":-1}'::jsonb, item || '{"s":5}'::jsonb,
    item || '{"q":5}'::jsonb, item || '{"q":6}'::jsonb,
    item || '{"score":1.5}'::jsonb, item || '{"score":3}'::jsonb,
    item || '{"score":true}'::jsonb, item || '{"at":"1798761600000"}'::jsonb,
    item || '{"at":999999999999}'::jsonb, item || '{"at":10000000000000}'::jsonb,
    item || '{"at":1798761600000.1}'::jsonb
  ] loop
    begin
      perform public.quantlab_tutor_save(jsonb_set(blank,array['events',event_id],bad),2);
      raise exception 'accepted malformed event';
    exception when sqlstate 'PT400' then null; end;
  end loop;

  -- Missing identities, guests, forged user metadata and other sign-ins.
  foreach bad in array array[
    user_a - 'sub', user_a - 'app_metadata', user_a || '{"is_anonymous":true}'::jsonb,
    jsonb_set(user_a,'{app_metadata,providers}','["github","google"]'),
    user_a || '{"app_metadata":{"provider":"email"},"user_metadata":{"provider":"github"}}'::jsonb,
    user_a || '{"amr":[{"method":"password"}]}'::jsonb
  ] loop
    perform set_config('request.jwt.claims',bad::text,true);
    assert (select count(revision)=0 from public.quantlab_tutor);
    begin
      perform public.quantlab_tutor_save(snap,2);
      raise exception 'non-GitHub write succeeded';
    exception when sqlstate 'PT403' then null; end;
  end loop;

  -- B cannot see or overwrite A, and creating B's snapshot leaves A unchanged.
  perform set_config('request.jwt.claims',user_b::text,true);
  assert auth.uid() = current_setting('quantlab.tutor_b')::uuid, 'Unexpected session B';
  assert (select count(revision)=0 from public.quantlab_tutor);
  begin
    perform public.quantlab_tutor_save(snap,2);
    raise exception 'nonexistent update succeeded';
  exception when sqlstate 'PT409' then null; end;
  result := public.quantlab_tutor_save(blank,0);
  assert (select revision=1 and progress=blank from public.quantlab_tutor);
  perform set_config('request.jwt.claims',user_a::text,true);
  assert (select revision=2 and progress=snap from public.quantlab_tutor);
end;
$$;

select 'QuantLab tutor isolation checks passed' as result;
rollback;
