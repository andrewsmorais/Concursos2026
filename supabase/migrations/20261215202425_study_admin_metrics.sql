-- Server-only reporting. No profile, notes, essays or chat content in the result.
create table public.study_charges (
  payment_id text primary key,
  order_id uuid not null references public.study_checkouts(id) on delete cascade,
  plan_name text not null,
  status text not null,
  cents integer not null check (cents >= 0),
  paid_on date,
  cancelled_on date,
  refunds jsonb not null default '[]'::jsonb check (jsonb_typeof(refunds)='array')
);
create index study_charges_order on public.study_charges(order_id);
create index study_charges_day on public.study_charges(paid_on);
create table public.study_ai_usage (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  provider text not null,
  model text not null,
  agent text not null,
  input_tokens integer check(input_tokens>=0),
  output_tokens integer check(output_tokens>=0),
  brl numeric(16,8) check(brl>=0)
);
create index study_ai_time on public.study_ai_usage(created_at);
alter table public.study_charges enable row level security;
alter table public.study_ai_usage enable row level security;
revoke all on public.study_charges, public.study_ai_usage from public, anon, authenticated;
grant select, insert, update on public.study_charges to service_role;
grant select, insert on public.study_ai_usage to service_role;

create function public.study_dashboard(first_day date, last_day date)
returns jsonb language sql stable security invoker set search_path='' as $$
with params as (
  select (now() at time zone 'America/Sao_Paulo')::date today,
    first_day::timestamp at time zone 'America/Sao_Paulo' d1,
    (last_day+1)::timestamp at time zone 'America/Sao_Paulo' d2
), accounts as (
  select m.user_id, m.trial_started_at,
    exists(select from public.study_charges p join public.study_checkouts c on p.order_id=c.id
      where c.user_id=m.user_id and p.paid_on is not null) converted,
    exists(select from public.study_checkouts c where c.user_id=m.user_id and c.state='active' and c.paid_until>today) paid,
    exists(select from public.study_checkouts c where c.user_id=m.user_id and c.state='active' and (c.paid_until<=today or c.paid_until is null)) overdue
  from public.study_memberships m cross join params
), groups as (
  select case when paid then 'Ativa' when overdue then 'Sem cobertura'
    when trial_started_at + interval '168 hours' > now() then 'Em teste' else 'Outras' end label,
    count(*) n from accounts group by 1
), focus as (
  select case when data->>'track'='enem' then 'enem'
    when data->>'track'='concursos' then coalesce(left(data->>'contestId',50),'concursos') end label,
    count(*) n from public.study_state where data->>'track' in ('enem','concursos') group by 1
), ai as (
  select agent,provider,model,count(*) calls, sum(input_tokens) inputs,sum(output_tokens) outputs,
    sum(brl) cost, count(*) filter(where brl is null) missing
    from public.study_ai_usage cross join params where created_at>=d1 and created_at<d2 group by 1,2,3
), sales as (
  select paid_on as day, plan_name as plan, sum(cents) cents, count(*) n
  from public.study_charges where paid_on between first_day and last_day group by 1,2
), refunds as (
  select (r->>'day')::date as day,(r->>'cents')::int cents from public.study_charges p,
    lateral jsonb_array_elements(p.refunds) r where (r->>'day')::date between first_day and last_day
), orders as (
  select * from public.study_checkouts cross join params where created_at>=d1 and created_at<d2 and checkout_id is not null
), cohort as (
  select * from accounts cross join params where trial_started_at>=d1 and trial_started_at<d2
)
select jsonb_build_object(
  'members',(select count(*) from accounts),
  'started',(select count(*) from cohort),
  'converted',(select count(*) from cohort where converted),
  'neverPaid',(select count(*) from accounts where not converted),
  'paid',(select count(*) from accounts where paid),
  'groups',coalesce((select jsonb_agg(to_jsonb(g)) from groups g),'[]'),
  'focus',coalesce((select jsonb_agg(to_jsonb(f) order by n desc) from focus f),'[]'),
  'ai',coalesce((select jsonb_agg(to_jsonb(a) order by calls desc) from ai a),'[]'),
  'sales',coalesce((select jsonb_agg(to_jsonb(s) order by day) from sales s),'[]'),
  'refunds',coalesce((select jsonb_agg(to_jsonb(r)) from refunds r),'[]'),
  'cancelled',(select count(*) from public.study_charges where cancelled_on between first_day and last_day),
  'orders',(select count(distinct user_id) from orders),
  'abandoned',(select count(distinct user_id) from orders o where not exists
    (select from public.study_charges p join public.study_checkouts c on p.order_id=c.id
      where c.user_id=o.user_id and p.paid_on is not null)),
  'cancelledSubscriptions',(select count(*) from public.study_checkouts where state='cancelled'),
  'synced',(select count(*) from public.study_state cross join params where updated_at>=d1 and updated_at<d2)
)
$$;
revoke all on function public.study_dashboard(date,date) from public,anon,authenticated;
grant execute on function public.study_dashboard(date,date) to service_role;
