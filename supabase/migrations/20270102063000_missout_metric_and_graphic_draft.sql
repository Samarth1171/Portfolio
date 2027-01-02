-- Key metric on projects, MissOut role/copy, and the draft graphic-design project.
-- Apply after 20270102053000 and 20270102060000.

alter table portfolio.projects
  add column if not exists metric_value text,
  add column if not exists metric_label text;

update portfolio.projects
set
  role = 'Co-founder, Product strategy & design',
  metric_value = '4,500+',
  metric_label = 'users',
  overview = 'I co-founded MissOut and work on product strategy and design. The first decision was what to build: Stage for attendees who need to discover events, register, and show up, and Backstage for organisers who need to run events, manage teams, and check in guests. MissOut now has 4,500+ users.',
  approach = 'The product decision was to separate Stage and Backstage, and keep events, registrations, and passes connected. Creation starts with the kind of event: a festival has multiple events, sponsors, and contingents, while a standalone workshop or competition does not need all of that. Team permissions keep each person’s work separate without taking away the organiser’s control. Those choices came from what attendees and organisers needed to do, and from organisers asking what else they could run on MissOut.',
  outcome = 'MissOut has 4,500+ users. Seeing registrations come in at college festivals was a turning point. Organisers started asking what else they could run on MissOut, and that feedback shaped what the product needed next.'
where slug = 'missout';

insert into portfolio.projects (
  slug, title, summary, category, role, overview, medium, problem, approach, outcome,
  cover_path, featured, live, sort_order, status
) values (
  'missout-graphic-design',
  'MissOut: Graphic Design',
  '[Placeholder] Graphic and brand design for MissOut.',
  'Graphic design',
  'Graphic design',
  '[Placeholder] Overview to be added.',
  'Graphic design',
  '[Placeholder] Context to be added.',
  '[Placeholder] Process to be added.',
  '[Placeholder] Outcome to be added.',
  '/assets/projects/missout/backstage-home.webp',
  false,
  false,
  2,
  'draft'
)
on conflict (slug) do update set
  title = excluded.title,
  status = 'draft',
  cover_path = excluded.cover_path,
  overview = excluded.overview,
  problem = excluded.problem,
  approach = excluded.approach,
  outcome = excluded.outcome;
