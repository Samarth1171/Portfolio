-- Private visitor comments for the portfolio.
-- Inserts happen only through the server route with the service role.
-- Anonymous and authenticated clients have no table grants and no read policies.

begin;

create schema if not exists portfolio;

revoke all on schema portfolio from public, anon, authenticated;
grant usage on schema portfolio to service_role;

create table portfolio.comments (
  id uuid primary key default gen_random_uuid(),
  page_path text not null check (char_length(page_path) between 1 and 120),
  section_id text not null check (char_length(section_id) between 1 and 40),
  anchor_x real not null check (anchor_x >= 0 and anchor_x <= 1),
  anchor_y real not null check (anchor_y >= 0 and anchor_y <= 1),
  anchor_w real check (anchor_w is null or (anchor_w >= 0 and anchor_w <= 1)),
  anchor_h real check (anchor_h is null or (anchor_h >= 0 and anchor_h <= 1)),
  body text not null check (char_length(body) between 1 and 1000),
  display_name text check (display_name is null or char_length(display_name) <= 80),
  email text check (email is null or char_length(email) <= 120),
  created_at timestamptz not null default now()
);

create index comments_created_at_idx on portfolio.comments (created_at desc);
create index comments_section_id_idx on portfolio.comments (section_id);

alter table portfolio.comments enable row level security;
alter table portfolio.comments force row level security;

revoke all on table portfolio.comments from public, anon, authenticated;
grant select, insert on table portfolio.comments to service_role;

commit;
