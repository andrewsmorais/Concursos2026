create table public.note_pages (
  owner_id uuid not null references auth.users(id) on delete cascade,
  id uuid not null,
  revision integer not null check (revision > 0),
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  primary key (owner_id, id)
);
create table public.note_access (
  owner_id uuid not null,
  page_id uuid not null,
  email text not null check (char_length(email) <= 254 and email = lower(email)),
  permission text not null check (permission in ('view', 'comment')),
  primary key (owner_id, page_id, email),
  foreign key (owner_id, page_id) references public.note_pages(owner_id, id) on delete cascade
);
create index note_access_by_recipient on public.note_access(email);
create table public.note_comments (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null,
  page_id uuid not null,
  author_id uuid references auth.users(id) on delete set null,
  text text not null check (char_length(text) between 1 and 2000),
  quote text check (char_length(quote) <= 500),
  created_at timestamptz not null default now(),
  foreign key (owner_id, page_id) references public.note_pages(owner_id, id) on delete cascade
);
create index note_comments_by_page on public.note_comments(owner_id, page_id, created_at);

alter table public.note_pages enable row level security;
alter table public.note_access enable row level security;
alter table public.note_comments enable row level security;
revoke all on public.note_pages, public.note_access, public.note_comments from public, anon, authenticated;
grant select, insert, update on public.note_pages to service_role;
grant select, insert, update, delete on public.note_access to service_role;
grant select, insert on public.note_comments to service_role;

-- The API supplies the verified account and email. The predicate is checked
-- in the insert statement so old browser state cannot post after revocation.
create function public.add_study_note_comment(p_owner uuid, p_page uuid, p_author uuid, p_email text, p_text text, p_quote text)
returns boolean language sql security invoker set search_path = ''
as $$
  with inserted as (
    insert into public.note_comments (owner_id, page_id, author_id, text, quote)
    select p_owner, p_page, p_author, p_text, p_quote
    from public.note_pages page
    where page.owner_id = p_owner and page.id = p_page and page.data->>'trashed' is null
      and (p_author = p_owner or exists (
        select 1 from public.note_access access
        where access.owner_id = p_owner and access.page_id = p_page
          and access.email = p_email and access.permission = 'comment'
      ))
    returning id
  )
  select exists (select 1 from inserted);
$$;
revoke all on function public.add_study_note_comment(uuid, uuid, uuid, text, text, text) from public, anon, authenticated;
grant execute on function public.add_study_note_comment(uuid, uuid, uuid, text, text, text) to service_role;

alter table public.study_checkouts add column plan_code text
  check (plan_code in ('mensal', 'anual'));
