-- Live project flag, case-study fields, and a photo gallery.
-- Apply this after the earlier portfolio migrations.

alter table portfolio.projects
  add column if not exists live boolean not null default false,
  add column if not exists live_url text,
  add column if not exists timeline text,
  add column if not exists problem text,
  add column if not exists approach text,
  add column if not exists outcome text,
  add column if not exists facts jsonb not null default '[]'::jsonb,
  add column if not exists gallery jsonb not null default '[]'::jsonb,
  add column if not exists decisions jsonb not null default '[]'::jsonb;

update portfolio.projects
set live = true
where slug in ('missout', 'paradym');

update portfolio.projects
set
  role = 'Co-founder · Product lead',
  timeline = 'Nov 2025 – present',
  summary = 'An event platform for organisers and attendees.',
  overview = 'MissOut is an event platform I co-founded. Stage is for attendees: discover events, register, and show up. Backstage is for organisers: run events, manage teams, and check in guests.',
  problem = 'Attendees need an easy way to discover and register for events, while organisers need to manage their events, registrations, and teams.',
  approach = 'Separate the two experiences into Stage for attendees and Backstage for organisers, and keep the events, registrations, and passes connected.',
  outcome = 'Seeing registrations come in at college festivals was a turning point. Organisers started asking what else they could run on MissOut, and that feedback shaped what the product needed next.',
  facts = '[
    {"label":"Users","value":"4,500+"},
    {"label":"Events hosted","value":"100+"},
    {"label":"Daily active users","value":"100–200"}
  ]'::jsonb,
  gallery = '[
    {"src":"/assets/projects/missout/backstage-home.webp","alt":"MissOut Backstage home","caption":"Backstage: run events, manage teams, and check in guests."},
    {"src":"/assets/projects/missout/stage-discover.webp","alt":"MissOut Stage discover","caption":"Stage: discover events, register, and show up."},
    {"src":"/assets/projects/missout/create-event-picker.webp","alt":"MissOut event type picker","caption":"The creation flow starts with the kind of event."},
    {"src":"/assets/projects/missout/access-control.webp","alt":"MissOut team access","caption":"Permissions keep each team member’s work separate."},
    {"src":"/assets/projects/missout/missout-tshirt.webp","alt":"MissOut tee","caption":"MissOut tee."},
    {"src":"/assets/projects/missout/missout-bus-stand.webp","alt":"MissOut poster at a bus stand","caption":"Spotted at a bus stand."},
    {"src":"/assets/projects/missout/missout-on-stage.webp","alt":"MissOut on stage","caption":"MissOut at a live event."},
    {"src":"/assets/projects/missout/missout-samarth-standee.webp","alt":"Samarth with a MissOut standee","caption":"MissOut standee."}
  ]'::jsonb,
  decisions = '[
    {"title":"Start with the kind of event.","body":"A festival has multiple events, sponsors, and contingents. A standalone workshop or competition does not need all of that. The creation flow starts with that choice, instead of a long form.","imageSrc":"/assets/projects/missout/create-event-picker.webp","imageAlt":"Choosing the kind of event in MissOut"},
    {"title":"Give teams the right access.","body":"Different people manage different parts of an event. Permissions keep their work separate without taking away the organiser’s control.","imageSrc":"/assets/projects/missout/access-control.webp","imageAlt":"MissOut access control"},
    {"title":"Check in a guest.","body":"The same pass used to register is the pass at the door. Organisers can check a guest in from Backstage.","imageSrc":"/assets/projects/missout/backstage-home.webp","imageAlt":"MissOut Backstage check-in"}
  ]'::jsonb,
  cover_path = '/assets/projects/missout/backstage-home.webp',
  live_url = 'https://missout.in/'
where slug = 'missout';
