-- Seed published Behance works from the public user feed.
-- Apply after 20270101190000_portfolio_cms.sql.
-- The RSS feed replaces Devanagari with "?"; those three titles come from
-- the official embed pages for the same gallery IDs.

begin;

alter table portfolio.projects
  add column if not exists behance_embed_url text,
  add column if not exists behance_id text,
  add column if not exists cover_url text,
  add column if not exists published_at timestamptz;

alter table portfolio.projects
  drop constraint if exists projects_summary_check;

alter table portfolio.projects
  add constraint projects_summary_check check (char_length(summary) <= 2000);

insert into portfolio.projects (
  slug, title, summary, category, featured, sort_order, status,
  behance_url, behance_embed_url, behance_id, cover_path, cover_url, published_at
) values
(
  'missout',
  'MissOut',
  'Students find college fest events and register in Stage. Organisers run them in Backstage.',
  'Product',
  true,
  1,
  'published',
  null, null, null, null, null, null
),
(
  'paradym',
  'Paradym',
  'An AI research tool I contributed to.',
  'AI research',
  true,
  2,
  'published',
  null, null, null, null, null, null
),
(
  'postcards-from-places-unknown',
  'Postcards From Places Unknown | Postcard Exploration',
  'India has an almost uncountable number of handicrafts and cultural art forms. These practices are not something new and developing but rather have well-established centres and techniques. Most have master artisans who pass on the trade to new generations. But a lot of these art forms or types of handicrafts have started to be forgotten simply because there is no one to pass them on to. The new generations don''t have an interest, and because of that, these age-old practices have started to fade away.??This project aims to showcase 10 such art forms or handicrafts which were once known by all but now remain known only within their specific centres of manufacturing. Postcards are a way to send a quick message from a place you visited or to give a memory of that place to someone else. This is what this project aims to achieve, giving a memory of that forgotten craft through these postcards.',
  '',
  false,
  3,
  'published',
  'https://www.behance.net/gallery/239316067/Postcards-From-Places-Unknown-Postcard-Exploration',
  'https://www.behance.net/embed/project/239316067?ilo0=1',
  '239316067',
  '/assets/behance/postcards-from-places-unknown.png',
  'https://mir-s3-cdn-cf.behance.net/projects/404/065e63239316067.Y3JvcCwxMjEwLDk0NywzMjMsMjU0.png',
  '2025-11-30T18:33:08Z'
),
(
  'sheetan-matka-kulfi-packaging',
  'शीटन (SHEETAN) MATKA KULFI PACKAGING',
  '',
  '',
  false,
  4,
  'published',
  'https://www.behance.net/gallery/216930525/-%28SHEETAN%29-MATKA-KULFI-PACKAGING',
  'https://www.behance.net/embed/project/216930525?ilo0=1',
  '216930525',
  '/assets/behance/sheetan-matka-kulfi-packaging.png',
  'https://mir-s3-cdn-cf.behance.net/projects/404/33e9cc216930525.Y3JvcCwyNTgyLDIwMjAsMTA4LDA.png',
  '2025-01-17T11:01:46Z'
),
(
  'log-poster-exploration',
  'लोग | Poster Exploration',
  'While watching "THOR: Ragnarok," I came across a line that struck me as particularly meaningful: "Asgard is not a place; it''s a people." This line suggests that a place''s identity is not solely determined by its geographical features, but rather by the people and cultures that inhabit it. Through this lens, this project titled "???" or "People" delves into India''s most renowned cities, shedding light on the diverse cultures and communities that call them home. It emphasizes the profound impact of the people who shape their unique identities.',
  '',
  false,
  5,
  'published',
  'https://www.behance.net/gallery/193029281/-Poster-Exploration',
  'https://www.behance.net/embed/project/193029281?ilo0=1',
  '193029281',
  '/assets/behance/log-poster-exploration.png',
  'https://mir-s3-cdn-cf.behance.net/projects/404/2c7259193029281.Y3JvcCwyNDgwLDE5MzksMCwxMjI3.png',
  '2024-03-04T09:01:35Z'
),
(
  'nazar-cat-food-packaging',
  'नज़र (NAZAR) CAT FOOD PACKAGING',
  '',
  '',
  false,
  6,
  'published',
  'https://www.behance.net/gallery/227069159/-%28NAZAR%29-CAT-FOOD-PACKAGING',
  'https://www.behance.net/embed/project/227069159?ilo0=1',
  '227069159',
  '/assets/behance/nazar-cat-food-packaging.jpg',
  'https://mir-s3-cdn-cf.behance.net/projects/404/724c22227069159.6892ffb17fd4e.jpg',
  '2025-05-30T13:35:20Z'
),
(
  'trance-product-design',
  '(TRANCE) PRODUCT DESIGN',
  '',
  '',
  false,
  7,
  'published',
  'https://www.behance.net/gallery/188734029/%28TRANCE%29-PRODUCT-DESIGN',
  'https://www.behance.net/embed/project/188734029?ilo0=1',
  '188734029',
  '/assets/behance/trance-product-design.png',
  'https://mir-s3-cdn-cf.behance.net/projects/404/296b8a188734029.Y3JvcCwxNjYyLDEzMDAsMTI3LDA.png',
  '2024-01-12T07:36:09Z'
),
(
  'ethereal-3d-explorations',
  'Ethereal | 3D Explorations',
  'Prepare to be transported to other worlds through our collection of photo-realistic 3D renders. Each render is meticulously crafted to evoke a specific emotion or atmosphere, drawing you into visually stunning experiences.',
  '',
  false,
  8,
  'published',
  'https://www.behance.net/gallery/175057949/Ethereal-3D-Explorations',
  'https://www.behance.net/embed/project/175057949?ilo0=1',
  '175057949',
  '/assets/behance/ethereal-3d-explorations.png',
  'https://mir-s3-cdn-cf.behance.net/projects/404/f1b70c175057949.Y3JvcCwyNDI0LDE4OTYsMCww.png',
  '2023-07-12T10:31:56Z'
),
(
  'probe-spyware',
  'Probe | Spyware',
  '',
  '',
  false,
  9,
  'published',
  'https://www.behance.net/gallery/178690649/Probe-Spyware',
  'https://www.behance.net/embed/project/178690649?ilo0=1',
  '178690649',
  '/assets/behance/probe-spyware.png',
  'https://mir-s3-cdn-cf.behance.net/projects/404/1d0613178690649.Y3JvcCwyNDI0LDE4OTYsMCww.png',
  '2023-08-31T17:00:16Z'
),
(
  'surge-ui-ux',
  'SURGE | UI/UX',
  '',
  '',
  false,
  10,
  'published',
  'https://www.behance.net/gallery/200212293/SURGE-UIUX',
  'https://www.behance.net/embed/project/200212293?ilo0=1',
  '200212293',
  '/assets/behance/surge-ui-ux.png',
  'https://mir-s3-cdn-cf.behance.net/projects/404/014edc200212293.Y3JvcCwxOTIwLDE1MDEsMCwxNA.png',
  '2024-06-04T10:01:55Z'
),
(
  'oasis-esya-23',
  'Oasis | ESYA 23',
  '',
  '',
  false,
  11,
  'published',
  'https://www.behance.net/gallery/178518743/Oasis-ESYA-23',
  'https://www.behance.net/embed/project/178518743?ilo0=1',
  '178518743',
  '/assets/behance/oasis-esya-23.png',
  'https://mir-s3-cdn-cf.behance.net/projects/404/7b3943178518743.Y3JvcCwxMjMxLDk2MywzNDQsOTE.png',
  '2023-08-26T01:47:06Z'
)
on conflict (slug) do update set
  title = excluded.title,
  summary = excluded.summary,
  category = excluded.category,
  featured = excluded.featured,
  sort_order = excluded.sort_order,
  status = excluded.status,
  behance_url = excluded.behance_url,
  behance_embed_url = excluded.behance_embed_url,
  behance_id = excluded.behance_id,
  cover_path = excluded.cover_path,
  cover_url = excluded.cover_url,
  published_at = excluded.published_at,
  updated_at = now();

commit;
