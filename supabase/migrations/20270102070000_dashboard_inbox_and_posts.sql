-- Dashboard inbox and writing fields.
-- Apply after 20270102063000_missout_metric_and_graphic_draft.sql.
-- Public clients still have no grants. The server uses the service role.

begin;

alter table portfolio.comments
  add column if not exists status text not null default 'new';

alter table portfolio.enquiries
  add column if not exists status text not null default 'unread';

do $$
begin
  if exists (
    select 1 from pg_constraint
    where conname = 'comments_status_check'
      and conrelid = 'portfolio.comments'::regclass
  ) then
    alter table portfolio.comments drop constraint comments_status_check;
  end if;
  alter table portfolio.comments
    add constraint comments_status_check
    check (status in ('new', 'read', 'resolved', 'archived'));
end $$;

do $$
begin
  if exists (
    select 1 from pg_constraint
    where conname = 'enquiries_status_check'
      and conrelid = 'portfolio.enquiries'::regclass
  ) then
    alter table portfolio.enquiries drop constraint enquiries_status_check;
  end if;
  alter table portfolio.enquiries
    add constraint enquiries_status_check
    check (status in ('unread', 'read', 'replied', 'archived'));
end $$;

alter table portfolio.posts
  add column if not exists body text not null default '',
  add column if not exists category text not null default 'Writing',
  add column if not exists sort_order integer not null default 0;

alter table portfolio.experiments
  add column if not exists format text not null default 'Mini case study',
  add column if not exists body text not null default '';

create index if not exists posts_sort_order_idx
  on portfolio.posts (sort_order, updated_at desc);

grant select, insert, update, delete on all tables in schema portfolio to service_role;

commit;
