-- Keep the original 48 slots in place and append the 16 practice slots.
-- Extend only the existing validator. Preserve ownership, grants and RLS.
begin;
do $upgrade$
declare
  before_sql text := pg_get_functiondef('quantlab_internal.save_progress(jsonb,integer)'::regprocedure);
  after_sql text;
begin
  if position('not in (48,64)' in before_sql)>0
    and position('jsonb_array_length(progress->''weeks'') <= jsonb_array_length(payload->''weeks'')' in before_sql)>0 then
    return;
  end if;
  if position('jsonb_array_length(payload->''weeks'') <> 48' in before_sql)=0
    or position('where owner_id = learner and revision = expected_revision' in before_sql)=0 then
    raise exception 'Unexpected validator. Review the installed function before proceeding.';
  end if;
  after_sql := replace(before_sql,'jsonb_array_length(payload->''weeks'') <> 48',
    'jsonb_array_length(payload->''weeks'') not in (48,64)');
  after_sql := replace(after_sql,'Expected 48 weeks.','Expected 48 or 64 weeks.');
  after_sql := replace(after_sql,'where owner_id = learner and revision = expected_revision',
    'where owner_id = learner and revision = expected_revision
       and jsonb_array_length(progress->''weeks'') <= jsonb_array_length(payload->''weeks'')');
  execute after_sql;
end;
$upgrade$;
commit;
