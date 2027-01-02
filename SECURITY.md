# DITTO security baseline

Required for every DITTO product before launch. All products share one Supabase project, the same public API key, and the same users. A user signed into one product is authenticated for all of them.

## 1. Per-product schema and RLS

- Create one schema per product. Do not put product tables in public.
- Apply all changes through reviewed migrations. Enable RLS on every table in the same migration that creates it, including unexposed schemas. The project's automatic RLS trigger only covers public.
- Every policy for private data must check ownership with auth.uid(). Never use to authenticated using (true), or any other unrestricted policy, for private data. Permissive policies are combined with OR, so one broad policy exposes the rows.
- If content is intentionally public to read, document that exception and still restrict writes to the owner. Server-only tables get RLS enabled, no client policies, and no client grants.
- Do not use user_metadata for authorization; users can edit it.

Replace product_a with the product's schema name:

```sql
begin;

create schema product_a;
revoke all on schema product_a from public, anon, authenticated;
grant usage on schema product_a to authenticated, service_role;

create table product_a.items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  created_at timestamptz not null default now()
);
create index items_user_id_idx on product_a.items (user_id);

alter table product_a.items enable row level security;

revoke all on table product_a.items from public, anon, authenticated;
grant select, delete on product_a.items to authenticated;
grant insert (user_id, title) on product_a.items to authenticated;
grant update (title) on product_a.items to authenticated;
grant select, insert, update, delete on product_a.items to service_role;

create policy items_select_own on product_a.items
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy items_insert_own on product_a.items
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy items_update_own on product_a.items
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy items_delete_own on product_a.items
  for delete to authenticated
  using ((select auth.uid()) = user_id);

commit;
```

Grant permissions to each table explicitly. Never grant anon or authenticated TRUNCATE, REFERENCES, or TRIGGER, and do not set default privileges that give client roles access to future tables. Create views only when needed, using with (security_invoker = true).

## 2. Exposed schemas

- In Supabase Data API settings, expose only schemas that a live product must query directly.
- Remove a schema when its product is retired. Never expose auth, storage, vault, extensions, or internal schemas such as rate-limit storage.
- Keep graphql_public exposed only if a product uses GraphQL.
- Hiding a schema is an extra layer. RLS and grants are still mandatory.

## 3. Cross-product privacy

A product must never reveal that a user has used any other DITTO product.

- No product code, query, RLS policy, view, function, trigger, or foreign key may read or reference another product's schema. The only cross-schema reference allowed is a user ID foreign key to auth.users(id). Each RLS policy lives on its own product's table and checks only that table or other tables in the same schema.
- Do not create a shared activity, profile, membership, or history table that every product can read. Keep profiles and settings inside each product's schema. Do not record product usage in shared user_metadata or app_metadata.
- Returning DITTO users must see the same sign-in and onboarding flow as new users.
- Use a separate private Storage bucket and separate Realtime channels per product, with owner-based policies. Do not share cookies, tokens, analytics identifiers, or cached server data between products.
- Logs, error messages, emails, and analytics from one product must not mention that user's activity in another product.
- Any cross-product feature is off by default. Ask separately with an unticked opt-in that says exactly what data moves between which products, and let the user withdraw consent.
- Do not store which product a notify-list subscriber signed up from. Product code must never read the central notify list. Deleting a whole DITTO account is a central admin operation.

**Limit to know:** auth.uid() separates users from each other, not products from each other. Every product shares the same database roles, so a signed-in user's token can directly read that same user's rows in every exposed product schema.

- At minimum, enforce the rules above in review and CI, and hard-code each product's client to its own schema.
- For products with sensitive data, enforce separation in the database: do not expose their schemas, and route data access through that product's server using a dedicated database role with grants only on its own schema. The server must verify the session and scope every query to the user. A project-wide service_role key does not provide this separation.

### Required isolation test

Every repo must have a required CI test named isolation, run against a local or disposable database.

1. Create user 1 with distinctive data in product A. Create user 2 with separate data in product A.
2. Sign in as user 1 in product B. Call every product B page, route handler, and server action that returns user data. Confirm B returns its normal empty result, and that no response, rendered page, header, or cookie contains A's data, A's identifiers, or any sign that user 1 used A.
3. Add data for user 1 in B and confirm B returns only that data. As user 2 and as an anonymous client, try to read, update, and delete user 1's B rows. All attempts must fail or return nothing.
4. Verify that user 1 can read their own B data, so a broken endpoint cannot pass by returning nothing.
5. Add a static check that fails if the repo's code, migrations, or policies reference another product's schema. Check the database catalog too: every table must have RLS enabled, and no policy may reference another product's schema.

## 4. Keys and server-side secrets

- Only the Supabase URL and the publishable (or legacy anon) key may use the NEXT_PUBLIC_ prefix.
- Store the service_role / Supabase secret key, RESEND_API_KEY, and database passwords in Vercel environment variables, marked sensitive. Never prefix them with NEXT_PUBLIC_.
- Use service_role only in trusted server code for jobs that cannot run as the user. It bypasses RLS and can access every product. Import server-only in any module that reads it, and filter by user explicitly.
- Keep production and preview variables separate.

## 5. Shared next-drop notify list

The shared list accepts opt-in subscriptions. Anonymous visitors may only insert.

```sql
begin;

create schema ditto_notify;
revoke all on schema ditto_notify from public, anon, authenticated;
grant usage on schema ditto_notify to anon, service_role;

create table ditto_notify.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(email) between 3 and 254 and email like '%_@_%'),
  consent boolean not null check (consent = true),
  created_at timestamptz not null default now()
);
create unique index subscribers_email_key on ditto_notify.subscribers (lower(email));

alter table ditto_notify.subscribers enable row level security;

revoke all on table ditto_notify.subscribers from public, anon, authenticated;
grant insert (email, consent) on ditto_notify.subscribers to anon;
grant select, insert, update, delete on ditto_notify.subscribers to service_role;

create policy subscribers_insert_anon on ditto_notify.subscribers
  for insert to anon
  with check (consent = true);

commit;
```

- Expose ditto_notify only for this purpose. Insert without .select() or RETURNING; both need read permission. Do not use upsert from the client.
- The sign-up checkbox starts unticked. Only admins can read the list. Every email includes an unsubscribe link.
- Direct anonymous inserts bypass application rate limits, and unique-constraint errors reveal whether an email is already subscribed. Prefer sending all submissions through a rate-limited Next.js route. To make that route the only entry point, remove the anon grants and policy above and leave ditto_notify unexposed. The route inserts on the server, ignores duplicates, and returns the same response for new and existing emails.

## 6. Queries and database functions

- Use the Supabase client or parameterized queries ($1, $2). Never build SQL by concatenating or interpolating input. Restrict dynamic identifiers such as sort columns to a fixed allowlist.
- Validate all input on the server, including type and length.
- Avoid SECURITY DEFINER functions. Use SECURITY INVOKER, the default.
- If a SECURITY DEFINER function is unavoidable, put it in an unexposed schema, set search_path = '', fully qualify every object, check auth.uid() inside it, revoke execute from public, anon, and authenticated, and grant execute only to the roles that need it. Postgres grants function execution to PUBLIC by default.

## 7. Sign-in

- Use Supabase Auth with Google. Verify sessions on the server with getUser() or getClaims(); do not trust an unverified getSession() result for authorization.
- Allowlist exact production redirect URLs in Supabase Auth. Do not use wildcards such as https://*.vercel.app/**. Restrict local redirects to paths on the same site.
- Publish one DITTO privacy page covering what is stored and how to delete an account.

## 8. Secrets hygiene

- Commit .env.example with variable names and empty or fake values only. Add .env* and !.env.example to .gitignore. Never commit real .env files.
- Run Gitleaks in CI and make it a required check:

```yaml
name: secrets
on: [push, pull_request]
permissions:
  contents: read
jobs:
  gitleaks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - run: docker run --rm -v "$PWD:/repo" zricethezav/gitleaks:v8.28.0 git /repo --redact --verbose
```

- Enable GitHub secret scanning and push protection on every repo under Samarth1171.
- Before making any repo public, scan the full history of all branches and tags:

```sh
git fetch --all --tags
gitleaks git --redact --log-opts="--all" .
```

  Also check for personal data and internal URLs.
- If a secret leaks, rotate it immediately. Removing it from the latest commit is not enough.

## 9. Public forms and rate limiting

- Rate-limit every public form and expensive public endpoint on the server, including notify sign-ups and anything that sends email.
- Use a shared store or Vercel Firewall rate limiting; in-memory counters do not work reliably across serverless instances. Start with 5 requests per 10 minutes per IP for sign-ups, add a per-email limit for actions that send mail, and return HTTP 429 when exceeded.
- Validate input, cap request body size, and add a honeypot or CAPTCHA such as Cloudflare Turnstile where abuse is likely.
- Return generic errors. Do not reveal whether an email or account exists.

## 10. Launch check

- [ ] RLS is enabled on every table, and each policy checks ownership or is a documented exception.
- [ ] Grants are minimal, and only required schemas are exposed.
- [ ] The isolation test, Gitleaks, and any policy checks pass in CI.
- [ ] Supabase security and performance advisors have no unexplained warnings.
- [ ] Public forms are rate-limited, and redirect URLs are allowlisted.
