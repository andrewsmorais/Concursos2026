alter table public.study_checkouts add column asaas_environment text not null default 'sandbox' check (asaas_environment in ('sandbox', 'production'));
create unique index study_one_open_order_per_asaas_environment on public.study_checkouts(user_id, asaas_environment) where state in ('pending', 'active');
drop index public.study_one_open_order;
