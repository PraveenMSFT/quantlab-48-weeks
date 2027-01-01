-- Run once in a GitHub-only Supabase project. Keep quantlab_internal
-- outside the Data API's exposed schemas. No keys belong in this file.
begin;

create schema quantlab_internal;
revoke all on schema quantlab_internal from public, anon, authenticated, service_role;
grant usage on schema quantlab_internal to authenticated;

-- Use signed Supabase claims, never display names, email or user_metadata.
-- Both the read policy and the privileged writer call this same guard.
create function quantlab_internal.github_uid() returns uuid
language sql stable security invoker set search_path = ''
as $$
  select auth.uid()
  where auth.jwt()::jsonb @> '{
    "role":"authenticated", "is_anonymous":false,
    "app_metadata":{"provider":"github"}, "amr":[{"method":"oauth"}]
  }'::jsonb
  -- "provider" records the first signup, not the current OAuth issuer.
  -- Fail closed for accounts linked to an additional sign-in provider.
  and auth.jwt()::jsonb #> '{app_metadata,providers}' = '["github"]'::jsonb
$$;
revoke all on function quantlab_internal.github_uid() from public, anon, authenticated, service_role;
grant execute on function quantlab_internal.github_uid() to authenticated;

create table public.quantlab_progress (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null,
  revision integer not null check (revision > 0),
  updated_at timestamptz not null
);
alter table public.quantlab_progress enable row level security;
revoke all on table public.quantlab_progress from public, anon, authenticated, service_role;
grant select (progress, revision, updated_at) on public.quantlab_progress to authenticated;
create policy read_own_progress on public.quantlab_progress
  for select to authenticated
  using (owner_id = (select quantlab_internal.github_uid()));

-- The client cannot insert, update or delete rows directly. The definer
-- derives the owner from the session and accepts only a v1 tracker snapshot.
create function quantlab_internal.save_progress(payload jsonb, expected_revision integer)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  learner uuid := quantlab_internal.github_uid();
  item jsonb;
  saved_revision integer;
  saved_at timestamptz;
begin
  if learner is null then
    raise sqlstate 'PT403' using message = 'A GitHub session is required.';
  end if;
  if expected_revision is null or expected_revision < 0
     or jsonb_typeof(payload) is distinct from 'object'
     or octet_length(payload::text) > 3000000 then
    raise sqlstate 'PT400' using message = 'Invalid progress or revision.';
  end if;
  if payload - array['course','start','weeks'] <> '{}'::jsonb
     or payload->>'course' is distinct from 'quantlab-48-weeks:v1'
     or jsonb_typeof(payload->'start') is distinct from 'string'
     or payload->>'start' !~ '^[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}$'
     or jsonb_typeof(payload->'weeks') is distinct from 'array' then
    raise sqlstate 'PT400' using message = 'Invalid QuantLab snapshot.';
  end if;
  begin
    if extract(isodow from (payload->>'start')::date) <> 1 then
      raise sqlstate 'PT400' using message = 'Start date must be a Monday.';
    end if;
  exception when invalid_datetime_format or datetime_field_overflow then
    raise sqlstate 'PT400' using message = 'Invalid start date.';
  end;
  if jsonb_array_length(payload->'weeks') <> 48 then
    raise sqlstate 'PT400' using message = 'Expected 48 weeks.';
  end if;
  for item in select value from jsonb_array_elements(payload->'weeks') loop
    if jsonb_typeof(item->'checks') is distinct from 'array'
       or jsonb_typeof(item->'notes') is distinct from 'string' then
      raise sqlstate 'PT400' using message = 'Invalid week.';
    end if;
    if item - array['checks','notes'] <> '{}'::jsonb
       or jsonb_array_length(item->'checks') <> 6
       or exists (select 1 from jsonb_array_elements(item->'checks')
                  where jsonb_typeof(value) <> 'boolean')
       -- JavaScript counts each supplementary character as two UTF-16 units.
       or length(regexp_replace((item->>'notes') collate "C",
                 U&'[\+010000-\+10FFFF]', 'xx', 'g')) > 10000 then
      raise sqlstate 'PT400' using message = 'Invalid checks or notes.';
    end if;
  end loop;

  -- Atomic compare-and-swap. A stale update cannot recreate a missing row.
  if expected_revision = 0 then
    insert into public.quantlab_progress (owner_id, progress, revision, updated_at)
    values (learner, payload, 1, clock_timestamp())
    on conflict (owner_id) do nothing
    returning revision, updated_at into saved_revision, saved_at;
  else
    update public.quantlab_progress
       set progress = payload, revision = revision + 1, updated_at = clock_timestamp()
     where owner_id = learner and revision = expected_revision
     returning revision, updated_at into saved_revision, saved_at;
  end if;
  if not found then
    raise sqlstate 'PT409' using message = 'Progress changed. Fetch the current revision.';
  end if;
  return jsonb_build_object('revision', saved_revision, 'updated_at', saved_at);
end;
$$;
revoke all on function quantlab_internal.save_progress(jsonb, integer)
  from public, anon, authenticated, service_role;
grant execute on function quantlab_internal.save_progress(jsonb, integer) to authenticated;

-- Only the invoker wrapper is exposed as a PostgREST RPC.
create function public.quantlab_save(payload jsonb, expected_revision integer)
returns jsonb language sql security invoker set search_path = ''
as $$
  select quantlab_internal.save_progress(payload, expected_revision)
$$;
revoke all on function public.quantlab_save(jsonb, integer)
  from public, anon, authenticated, service_role;
grant execute on function public.quantlab_save(jsonb, integer) to authenticated;

commit;
