-- Disposable owner. Existing users and their progress are never selected.
begin;
set local plpgsql.check_asserts = on;
do $test$
declare
  learner uuid := gen_random_uuid();
  old jsonb;
  extended jsonb;
begin
  insert into auth.users(id) values (learner);
  perform set_config('request.jwt.claim.sub','',true);
  perform set_config('request.jwt.claim','',true);
  perform set_config('request.jwt.claims',(jsonb_build_object('sub',learner) ||
    '{"role":"authenticated","is_anonymous":false,"app_metadata":{"provider":"github","providers":["github"]},"amr":[{"method":"oauth"}]}'::jsonb)::text,true);
  select jsonb_build_object('course','quantlab-48-weeks:v1','start','2027-01-04',
    'weeks',jsonb_agg(jsonb_build_object('checks','[false,true,false,true,true,true]'::jsonb,'notes','fixture '||n) order by n))
    into extended from generate_series(1,64) n;
  old := jsonb_set(extended,'{weeks}',(select jsonb_agg(v order by i) from jsonb_array_elements(extended->'weeks') with ordinality as r(v,i) where i<=48));
  assert public.quantlab_save(old,0)->>'revision'='1';
  assert public.quantlab_save(extended,1)->>'revision'='2';
  begin
    perform public.quantlab_save(old,2);
    raise exception 'A legacy client could erase added weeks';
  exception when sqlstate 'PT409' then null; end;
  begin
    perform public.quantlab_save(extended #- '{weeks,63}',2);
    raise exception 'Accepted invalid length';
  exception when sqlstate 'PT400' then null; end;
  assert (select progress=extended and revision=2 from public.quantlab_progress where owner_id=learner);
end;
$test$;
rollback;
select '48 to 64 passed. Fixture rolled back.' as verification;
