-- Portfolio CMS schema. Public reads and admin writes go through server code
-- with the service role. anon and authenticated have no grants.
-- Apply after the comments and enquiries migrations.

begin;

create schema if not exists portfolio;

revoke all on schema portfolio from public, anon, authenticated;
grant usage on schema portfolio to service_role;

alter table portfolio.comments
  add column if not exists status text not null default 'new'
    check (status in ('new', 'resolved', 'archived'));

alter table portfolio.enquiries
  add column if not exists status text not null default 'unread'
    check (status in ('unread', 'read', 'replied', 'archived'));

create table if not exists portfolio.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null check (char_length(title) between 1 and 120),
  summary text not null default '' check (char_length(summary) <= 400),
  category text not null default '' check (char_length(category) <= 80),
  role text check (role is null or char_length(role) <= 80),
  overview text check (overview is null or char_length(overview) <= 2000),
  medium text check (medium is null or char_length(medium) <= 80),
  cover_path text,
  behance_url text,
  blocks jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  sort_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists portfolio.experiments (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null check (char_length(title) between 1 and 120),
  summary text not null default '' check (char_length(summary) <= 400),
  category text not null default '' check (char_length(category) <= 80),
  cover_path text,
  demo_url text,
  source_url text,
  blocks jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists portfolio.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null check (char_length(title) between 1 and 160),
  excerpt text not null default '' check (char_length(excerpt) <= 400),
  cover_path text,
  blocks jsonb not null default '[]'::jsonb,
  tags text[] not null default '{}',
  seo_title text,
  seo_description text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists portfolio.media (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  alt text not null default '',
  mime text not null,
  width integer,
  height integer,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists portfolio.canvas_photos (
  id uuid primary key default gen_random_uuid(),
  media_id uuid references portfolio.media (id) on delete set null,
  title text not null,
  caption text not null default '',
  alt text not null default '',
  x real not null default 0,
  y real not null default 0,
  width real not null default 240,
  height real not null default 160,
  sort_order integer not null default 0,
  visible boolean not null default true
);

create table if not exists portfolio.experiences (
  id uuid primary key default gen_random_uuid(),
  organization text not null,
  role text not null,
  logo_path text,
  start_label text,
  end_label text,
  description text not null default '',
  sort_order integer not null default 0
);

create table if not exists portfolio.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default '',
  sort_order integer not null default 0
);

create table if not exists portfolio.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null unique check (platform in ('behance', 'instagram', 'x', 'github')),
  label text not null,
  url text,
  latest_post_url text,
  latest_post_at timestamptz,
  enabled boolean not null default false
);

create table if not exists portfolio.site_settings (
  id text primary key default 'default',
  copy jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists projects_status_order_idx on portfolio.projects (status, sort_order);
create index if not exists experiments_status_order_idx on portfolio.experiments (status, sort_order);
create index if not exists posts_status_published_idx on portfolio.posts (status, published_at desc);
create index if not exists comments_status_idx on portfolio.comments (status, created_at desc);
create index if not exists enquiries_status_idx on portfolio.enquiries (status, created_at desc);

alter table portfolio.projects enable row level security;
alter table portfolio.experiments enable row level security;
alter table portfolio.posts enable row level security;
alter table portfolio.media enable row level security;
alter table portfolio.canvas_photos enable row level security;
alter table portfolio.experiences enable row level security;
alter table portfolio.skills enable row level security;
alter table portfolio.social_links enable row level security;
alter table portfolio.site_settings enable row level security;

alter table portfolio.projects force row level security;
alter table portfolio.experiments force row level security;
alter table portfolio.posts force row level security;
alter table portfolio.media force row level security;
alter table portfolio.canvas_photos force row level security;
alter table portfolio.experiences force row level security;
alter table portfolio.skills force row level security;
alter table portfolio.social_links force row level security;
alter table portfolio.site_settings force row level security;

revoke all on all tables in schema portfolio from public, anon, authenticated;
grant select, insert, update, delete on all tables in schema portfolio to service_role;

insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', false)
on conflict (id) do nothing;

commit;
