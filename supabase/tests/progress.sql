-- Run this entire file as postgres in the Supabase SQL Editor after the
-- QuantLab migration. All claims, role changes and fixture rows are temporary.
-- These checks simulate signed claims and exercise the database.
begin;
set local plpgsql.check_asserts = on;
do $$
begin
  perform set_config('quantlab.test_a',gen_random_uuid()::text,true);
  perform set_config('quantlab.test_b',gen_random_uuid()::text,true);
  perform set_config('request.jwt.claim.sub','',true);
  perform set_config('request.jwt.claim','',true);
  perform set_config('request.jwt.claims','{}',true);
  insert into auth.users (id) values
    (current_setting('quantlab.test_a')::uuid),
    (current_setting('quantlab.test_b')::uuid);
end;
$$;

set local role anon;
do $$
begin
  begin
    perform progress from public.quantlab_progress where false;
    raise exception 'anonymous read succeeded';
  exception when insufficient_privilege then null; end;
  begin
    perform public.quantlab_save('{}',0);
    raise exception 'anonymous write succeeded';
  exception when insufficient_privilege then null; end;
end;
$$;
set local role authenticated;
do $$
declare
  user_a jsonb := jsonb_build_object('sub',current_setting('quantlab.test_a')) || '{
    "role":"authenticated","is_anonymous":false,
    "app_metadata":{"provider":"github","providers":["github"]},
    "amr":[{"method":"oauth","timestamp":123}]}'::jsonb;
  user_b jsonb := user_a || jsonb_build_object('sub',current_setting('quantlab.test_b'));
  snap jsonb;
  bad jsonb;
  result jsonb;
begin
  select jsonb_build_object('course','quantlab-48-weeks:v1','start','2027-01-04',
    'weeks',jsonb_agg('{"checks":[true,false,false,true,false,true],"notes":"private"}'::jsonb))
    into snap from generate_series(1,48);
  perform set_config('request.jwt.claims',user_a::text,true);
  assert auth.uid() = current_setting('quantlab.test_a')::uuid, 'Unexpected session A';
  assert row_security_active('public.quantlab_progress'::regclass), 'RLS is inactive';
  assert not has_column_privilege('public.quantlab_progress','owner_id','SELECT'),
    'Owner column is readable';
  assert not has_any_column_privilege('public.quantlab_progress','INSERT, UPDATE'),
    'Direct writes are permitted';
  assert not has_table_privilege('public.quantlab_progress','DELETE, TRUNCATE'),
    'Destructive permissions are present';
  assert (select count(revision)=0 from public.quantlab_progress), 'Expected a new account';

  -- A creates its first snapshot, then a stale device tries to create another.
  result := public.quantlab_save(snap,0);
  assert result->'revision'='1'::jsonb and result->>'updated_at' is not null;
  assert (select progress=snap from public.quantlab_progress);
  begin
    perform public.quantlab_save(snap,0);
    raise exception 'duplicate create succeeded';
  exception when sqlstate 'PT409' then null; end;
  -- A valid 10,000-unit UTF-16 note and a conflicting update from revision 1.
  snap := jsonb_set(snap,'{weeks,2,notes}',to_jsonb(repeat(U&'\+01F44B',5000)));
  result := public.quantlab_save(snap,1);
  assert result->'revision'='2'::jsonb;
  begin
    perform public.quantlab_save(snap,1);
    raise exception 'stale update succeeded';
  exception when sqlstate 'PT409' then null; end;

  -- Reject malformed snapshots and writes that try to select an owner.
  foreach bad in array array[
    null::jsonb, 'null'::jsonb, snap - 'start', snap - 'course', snap - 'weeks',
    snap || '{"start":"2027-02-31"}'::jsonb, snap || '{"start":"2027-01-05"}'::jsonb,
    snap || '{"owner_id":"fake"}'::jsonb, snap #- '{weeks,1}',
    jsonb_set(snap,'{weeks,0}','null'), jsonb_set(snap,'{weeks,0,checks,0}','1'),
    jsonb_set(snap,'{weeks,0,notes}','false'), snap #- '{weeks,1,checks,0}',
    jsonb_set(snap,'{weeks,2,notes}',to_jsonb(repeat(U&'\+01F44B',5000) || 'x')),
    jsonb_set(snap,'{weeks,2,notes}',to_jsonb(repeat('a',10001)))
  ] loop
    begin
      perform public.quantlab_save(bad,2);
      raise exception 'accepted malformed snapshot';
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
    assert (select count(revision)=0 from public.quantlab_progress);
    begin
      perform public.quantlab_save(snap,2);
      raise exception 'non-GitHub write succeeded';
    exception when sqlstate 'PT403' then null; end;
  end loop;

  -- B cannot see or overwrite A, and creating B's snapshot leaves A unchanged.
  perform set_config('request.jwt.claims',user_b::text,true);
  assert auth.uid() = current_setting('quantlab.test_b')::uuid, 'Unexpected session B';
  assert (select count(revision)=0 from public.quantlab_progress);
  begin
    perform public.quantlab_save(snap,2);
    raise exception 'nonexistent update succeeded';
  exception when sqlstate 'PT409' then null; end;
  result := public.quantlab_save(jsonb_set(snap,'{weeks,0,notes}','"b"'),0);
  assert (select revision=1 and progress#>>'{weeks,0,notes}'='b' from public.quantlab_progress);
  perform set_config('request.jwt.claims',user_a::text,true);
  assert (select revision=2 and progress=snap from public.quantlab_progress);
end;
$$;

select 'QuantLab isolation checks passed' as result;
rollback;
