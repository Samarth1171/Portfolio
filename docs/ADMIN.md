# Dashboard access

The dashboard lives at `/{ADMIN_SLUG}`. The slug and password are generated app secrets. Copy them from the Secrets card. Do not put either value in the repository.

The server reads:

- `ADMIN_SLUG`
- `ADMIN_PASSWORD`
- `SUPABASE_SECRET_KEY`

`SUPABASE_URL` defaults to `https://avjgiydszjpwgxjtulgb.supabase.co`.

## Rotate

1. Open Apps > App Secrets.
2. Replace `ADMIN_SLUG` with a new long random value.
3. Replace `ADMIN_PASSWORD` with a new strong password.
4. Existing dashboard sessions stop working after the password changes, because the session signature uses that secret.

If you prefer a hash instead of the password, set `ADMIN_PASSWORD_HASH` to `scrypt$<salt>$<hex>` and remove `ADMIN_PASSWORD`.

## How to use the dashboard

1. Open `/{ADMIN_SLUG}` and sign in.
2. Start on Overview. Each card says what that section controls and how many items it has.
3. Projects: drag a row to change the Works order. Open a project to edit the case study. Save draft keeps it hidden. Publish makes it public. Preview on site opens the page, including drafts.
4. Live projects: turn on Live in the project editor. Those projects appear on Home.
5. Key metric: set the number and label, for example `4,500+` and `users`. It shows on the MissOut cards and case study.
6. Photos: upload an image in the project or post editor. It is resized to 2400px WebP and stored in the private `portfolio-media` bucket.
7. Writing: create a post with a title, slug, excerpt, cover, and article body. Save draft keeps it private. Publish puts it on `/blog`.
8. Comments and enquiries: open a message to read it, then mark it resolved, archive it, or delete it.
9. Scroll cards, Experience, and Playground can be dragged into order the same way.
10. A draft project, including MissOut: Graphic Design, stays off the public site until you publish it.

## Database

Apply these migrations in order:

1. `supabase/migrations/20270101170000_portfolio_comments.sql`
2. `supabase/migrations/20270101180000_portfolio_enquiries.sql`
3. `supabase/migrations/20270101190000_portfolio_cms.sql`
4. `supabase/migrations/20270101194500_behance_projects_seed.sql`
5. `supabase/migrations/20270101196000_scroll_cards.sql`
6. `supabase/migrations/20270102053000_live_projects_case_study.sql`
7. `supabase/migrations/20270102060000_dashboard_project_fields.sql`
8. `supabase/migrations/20270102063000_missout_metric_and_graphic_draft.sql`
9. `supabase/migrations/20270102070000_dashboard_inbox_and_posts.sql`

The server talks to the `portfolio` schema with the secret key. Supabase Data API must expose the `portfolio` schema, otherwise PostgREST cannot see those tables. Do not grant `anon` or `authenticated` access. Until the migrations are applied, the public site keeps its placeholders and the dashboard uses sample storage.
