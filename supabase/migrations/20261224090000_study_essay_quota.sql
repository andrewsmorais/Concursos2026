create table public.study_essay_daily (
  quota_day date not null,
  scope text not null,
  requests integer not null default 0 check (requests >= 0),
  primary key (quota_day, scope)
);

alter table public.study_essay_daily enable row level security;
revoke all on public.study_essay_daily from public, anon, authenticated;
grant select, insert, update on public.study_essay_daily to service_role;

create function public.reserve_study_essay(account uuid)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  quota_day_br date := (pg_catalog.now() at time zone 'America/Sao_Paulo')::date;
  global_count integer;
begin
  if account is null then return false; end if;
  insert into public.study_essay_daily (quota_day, scope)
    values (quota_day_br, 'global') on conflict do nothing;

  select requests into global_count
  from public.study_essay_daily
  where quota_day = quota_day_br and scope = 'global'
  for update;

  if global_count >= 100 then return false; end if;

  insert into public.study_essay_daily as usage (quota_day, scope, requests)
    values (quota_day_br, account::text, 1)
  on conflict (quota_day, scope) do update set requests = usage.requests + 1
    where usage.requests < 3;
  if not found then return false; end if;

  update public.study_essay_daily set requests = requests + 1
    where quota_day = quota_day_br and scope = 'global';
  return true;
end
$$;

revoke all on function public.reserve_study_essay(uuid) from public, anon, authenticated;
grant execute on function public.reserve_study_essay(uuid) to service_role;
