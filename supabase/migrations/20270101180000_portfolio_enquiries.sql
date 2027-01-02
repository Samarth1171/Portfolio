-- Private contact enquiries. Inserts happen only through the server route.

begin;

create schema if not exists portfolio;

revoke all on schema portfolio from public, anon, authenticated;
grant usage on schema portfolio to service_role;

create table portfolio.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  email text not null check (char_length(email) between 3 and 120),
  topic text not null check (char_length(topic) between 1 and 40),
  message text not null check (char_length(message) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index enquiries_created_at_idx on portfolio.enquiries (created_at desc);

alter table portfolio.enquiries enable row level security;
alter table portfolio.enquiries force row level security;

revoke all on table portfolio.enquiries from public, anon, authenticated;
grant select, insert on table portfolio.enquiries to service_role;

commit;
