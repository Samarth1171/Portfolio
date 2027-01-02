-- Extra project fields used by the dashboard editor.
-- Ordering already uses sort_order on projects, experiments, experiences, and scroll cards.

alter table portfolio.projects
  add column if not exists tagline text,
  add column if not exists team text,
  add column if not exists tools text[] not null default '{}';

update portfolio.projects
set
  cover_path = '/assets/projects/missout/backstage-home.webp',
  live = true,
  live_url = coalesce(live_url, 'https://missout.in/'),
  team = coalesce(team, 'Samarth Saluja, Shantanu Borkar, Aryan Puri')
where slug = 'missout';
