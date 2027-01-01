-- Run once, after 202701010001_quantlab.sql, as the project database owner.
-- The pilot has its own revision sequence per owner and no course table grants.
begin;

create table public.quantlab_tutor (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null,
  revision integer not null check (revision > 0),
  updated_at timestamptz not null
);
alter table public.quantlab_tutor enable row level security;
revoke all on table public.quantlab_tutor from public, anon, authenticated, service_role;
grant select (progress, revision, updated_at) on public.quantlab_tutor to authenticated;
create policy read_own_tutor on public.quantlab_tutor
  for select to authenticated
  using (owner_id = (select quantlab_internal.github_uid()));

-- Only the signed session selects an owner. The browser cannot target a user.
create function quantlab_internal.save_tutor(payload jsonb, expected_revision integer)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  learner uuid := quantlab_internal.github_uid();
  saved_revision integer;
  saved_at timestamptz;
  event_id text;
  item jsonb;
  stamp numeric;
begin
  if learner is null then
    raise sqlstate 'PT403' using message = 'A GitHub session is required.';
  end if;
  if expected_revision is null or expected_revision < 0
     or jsonb_typeof(payload) is distinct from 'object'
     or octet_length(payload::text) > 750000 then
    raise sqlstate 'PT400' using message = 'Invalid tutor data or revision.';
  end if;
  if payload - array['course','events'] <> '{}'::jsonb
     or payload->>'course' is distinct from 'quantlab-tutor:v1'
     or jsonb_typeof(payload->'events') is distinct from 'object' then
    raise sqlstate 'PT400' using message = 'Expected a tutor v1 snapshot.';
  end if;
  if (select count(*) from jsonb_object_keys(payload->'events')) > 4096 then
    raise sqlstate 'PT400' using message = 'Too many tutor events.';
  end if;

  for event_id, item in select key, value from jsonb_each(payload->'events') loop
    if event_id collate "C" !~ '^[0-9a-f]{32}$'
       or jsonb_typeof(item) is distinct from 'object' then
      raise sqlstate 'PT400' using message = 'Invalid tutor event.';
    end if;
    -- Allow only the numerical evidence. Keep learner answers out of the record.
    if not (item ?& array['w','s','q','score','at'])
       or item - array['w','s','q','score','at'] <> '{}'::jsonb
       or item->'w' not in ('3'::jsonb,'6','20','24','30')
       or item->'s' not in ('0'::jsonb,'1','2','3','4','5')
       or item->'q' not in ('0'::jsonb,'1','2','3','4','5')
       or (item->'s' = '5'::jsonb) <> (item->'q' = '5'::jsonb)
       or item->'score' not in ('0'::jsonb,'1','2')
       or jsonb_typeof(item->'at') is distinct from 'number' then
      raise sqlstate 'PT400' using message = 'Invalid tutor event fields.';
    end if;
    stamp := (item->>'at')::numeric;
    if stamp <> trunc(stamp) or stamp < 1000000000000 or stamp > 9999999999999 then
      raise sqlstate 'PT400' using message = 'Expected a timestamp in milliseconds.';
    end if;
  end loop;

  -- A stale device must reload before trying to save again.
  if expected_revision = 0 then
    insert into public.quantlab_tutor (owner_id, progress, revision, updated_at)
    values (learner, payload, 1, clock_timestamp())
    on conflict (owner_id) do nothing
    returning revision, updated_at into saved_revision, saved_at;
  else
    update public.quantlab_tutor
       set progress = payload, revision = revision + 1, updated_at = clock_timestamp()
     where owner_id = learner and revision = expected_revision
     returning revision, updated_at into saved_revision, saved_at;
  end if;
  if not found then
    raise sqlstate 'PT409' using message = 'Tutor data changed. Fetch the current revision.';
  end if;
  return jsonb_build_object('revision', saved_revision, 'updated_at', saved_at);
end;
$$;
revoke all on function quantlab_internal.save_tutor(jsonb, integer)
  from public, anon, authenticated, service_role;
grant execute on function quantlab_internal.save_tutor(jsonb, integer) to authenticated;

-- Expose the invoker wrapper only. Keep quantlab_internal off the Data API.
create function public.quantlab_tutor_save(payload jsonb, expected_revision integer)
returns jsonb language sql security invoker set search_path = ''
as $$
  select quantlab_internal.save_tutor(payload, expected_revision)
$$;
revoke all on function public.quantlab_tutor_save(jsonb, integer)
  from public, anon, authenticated, service_role;
grant execute on function public.quantlab_tutor_save(jsonb, integer) to authenticated;

commit;
