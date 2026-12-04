# Deploying AI PM Cohort

One **Vercel** project (website and server code) and one **Supabase** project
(database and login). Never paste keys into chats, code or issues.

## Database changes
Each file in `supabase/migrations/` must be run **once**, in order, on the live database:
Supabase → **SQL Editor** → paste the file → **Run**.

| File | What it adds |
|---|---|
| `20261204000000_initial_schema.sql` | Profiles and login (plus the old course tables) |
| `20261205000000_cohort_phase1.sql` | Site settings, leads, applications, call bookings |

(Or from your computer: `npx supabase link --project-ref <ref>` then `npx supabase db push`.)

## Make yourself the instructor
Log in once at `https://<your-site>/login?next=/admin`, then run in the SQL Editor:
```sql
update profiles set role = 'admin'
where id = (select id from auth.users where email = 'you@example.com');
```
Then set your name, cohort dates, prices and contact details in **Admin → Settings**.

## Vercel environment variables
| Name | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://<project-ref>.supabase.co` (nothing after `.co`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `SUPABASE_SECRET_KEY` | Supabase secret key |
| `NEXT_PUBLIC_SITE_URL` | your site URL, e.g. `https://abhijit.vercel.app` |

Supabase → **Authentication → URL Configuration**: Site URL = your site, and add
`https://<your-site>/auth/callback` to Redirect URLs. For Vercel preview links, also add
`https://*-<your-vercel-team>.vercel.app/auth/callback` (wildcards are allowed there).

## Day to day
- Push to `main` → Vercel updates the live site.
- Push any other branch → Vercel builds a **preview URL** to check first.
