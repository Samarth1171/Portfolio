-- Scroll-shuffle cards for the Home process section.
-- Public reads and admin writes go through server code with the service role.
-- Apply after the portfolio CMS migration.

begin;

create table if not exists portfolio.scroll_cards (
  id uuid primary key default gen_random_uuid(),
  word text not null check (char_length(word) between 1 and 40),
  caption text not null default '' check (char_length(caption) <= 180),
  image_path text,
  image_alt text not null default '' check (char_length(image_alt) <= 160),
  sort_order integer not null default 0,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists scroll_cards_status_order_idx
  on portfolio.scroll_cards (status, sort_order);

alter table portfolio.scroll_cards enable row level security;
alter table portfolio.scroll_cards force row level security;

revoke all on portfolio.scroll_cards from public, anon, authenticated;
grant select, insert, update, delete on portfolio.scroll_cards to service_role;

insert into portfolio.scroll_cards (word, caption, image_path, image_alt, sort_order, status)
select seed.word, seed.caption, seed.image_path, seed.image_alt, seed.sort_order, 'published'
from (
  values
    ('Make.', 'Start with something you can hold, see, or click.', '/assets/behance/surge-ui-ux.png', 'Surge interface study', 1),
    ('Test.', 'Put it in front of the problem and watch what happens.', '/assets/behance/trance-product-design.png', 'Trance product study', 2),
    ('Break.', 'Find the part that fails, then look at why.', '/assets/behance/sheetan-matka-kulfi-packaging.png', 'SHEETAN packaging study', 3),
    ('Repeat.', 'Make the next version from what the last one taught you.', '/assets/behance/oasis-esya-23.png', 'Oasis interface study', 4)
) as seed(word, caption, image_path, image_alt, sort_order)
where not exists (select 1 from portfolio.scroll_cards);

commit;
