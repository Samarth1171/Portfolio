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

## Database

Apply these migrations in order:

1. `supabase/migrations/20270101170000_portfolio_comments.sql`
2. `supabase/migrations/20270101180000_portfolio_enquiries.sql`
3. `supabase/migrations/20270101190000_portfolio_cms.sql`

The server talks to the `portfolio` schema with the secret key. Supabase Data API must expose the `portfolio` schema, otherwise PostgREST cannot see those tables. Do not grant `anon` or `authenticated` access. Until the migrations are applied, the public site keeps its placeholders and the dashboard uses sample storage.
