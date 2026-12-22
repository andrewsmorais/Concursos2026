-- Only the authenticated owner can read the study snapshot. Writes use the
-- server-side account and an optimistic revision check. Billing is server only.
create table public.study_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision integer not null check (revision > 0),
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now()
);
create table public.study_memberships (
  user_id uuid primary key references auth.users(id) on delete cascade,
  trial_started_at timestamptz not null default now()
);
create table public.study_checkouts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  checkout_id text unique,
  subscription_id text unique,
  state text not null default 'pending' check (state in ('pending','expired','active','cancelled')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '65 minutes',
  paid_until date
);
create unique index study_one_open_order on public.study_checkouts(user_id)
  where state in ('pending','active');
create index study_checkouts_by_user on public.study_checkouts(user_id,created_at desc);
create table public.study_payment_events (
  event_id text primary key,
  order_id uuid not null references public.study_checkouts(id) on delete cascade,
  event_name text not null,
  processed_at timestamptz not null default now()
);
create index study_events_by_order on public.study_payment_events(order_id);

alter table public.study_state enable row level security;
alter table public.study_memberships enable row level security;
alter table public.study_checkouts enable row level security;
alter table public.study_payment_events enable row level security;
revoke all on public.study_state, public.study_memberships, public.study_checkouts,
  public.study_payment_events from public, anon, authenticated;
grant select on public.study_state to authenticated;
create policy read_own_study on public.study_state for select to authenticated
  using ((select auth.uid()) = user_id);
grant select, insert, update on public.study_state, public.study_memberships,
  public.study_checkouts, public.study_payment_events to service_role;
