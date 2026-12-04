# Working on this repo

This is the website and back office for a live, 8-week **AI Product Management cohort**,
sold in India (prices in ₹ plus GST). Read these before changing anything:

- `docs/PRODUCT.md`: what we are building and why (the product spec)
- `docs/ROADMAP.md`: what is done, what is next, open to-dos
- `docs/DECISIONS.md`: choices already made, with reasons. Don't reopen them without a reason.
- `README.md` (run locally) and `DEPLOY.md` (Vercel + Supabase)

**Keep these docs current.** Any session that changes behaviour, adds a table, finishes a
roadmap item or makes a product decision updates the matching doc in the same commit.

## Stack
- Next.js 15, JavaScript, App Router. Server Components and Server Actions; no API layer
  unless a webhook needs one.
- Supabase: Postgres + Auth (email magic link). Row Level Security on every table.
- Vercel hosting. Pushing to `main` updates the live site.
- Plain CSS in `src/app/globals.css` (ported from the original design artifact). No Tailwind.

## Commands
```bash
npm install
npx supabase start -x vector,logflare,studio,imgproxy,edge-runtime,supavisor   # local DB + Auth (needs Docker)
npx supabase db reset      # rebuild local DB from supabase/migrations
npm run dev                # http://localhost:3000
npm run lint
npm run build
npm run build && npm start   # then, in another terminal:
npm run test:e2e           # browser tests against http://localhost:3000
```
- `.env.local` holds the local keys printed by `npx supabase status` (gitignored).
- Local login emails go to Mailpit: http://127.0.0.1:54324.
- In a cloud container, if Docker isn't running: start `dockerd` in the background first.

## Rules
- Work on a branch. Merge to `main` only when the owner says so (main = live site).
- Never commit secrets. Keys live in Vercel and Supabase dashboards only.
- Database changes: add a **new** file in `supabase/migrations/` (never edit an old one that
  has been run on the live DB), list it in `DEPLOY.md`, and remind the owner to run it in
  the Supabase SQL Editor before merging code that depends on it.
- Public forms write with the admin (secret-key) client after server-side validation in
  `src/lib/forms/validate.js`. Lead/application tables are readable by admins only.
- Admin = `profiles.role = 'admin'`, checked with the `is_admin()` SQL function
  (`src/lib/admin.js`). Every admin server action calls `requireAdmin()` first.
- Dates are India time: use `istDate()` from `src/lib/settings.js` and the `fmt*` helpers in
  `src/lib/format.js` (they format in Asia/Kolkata).
- Cohort facts (dates, prices, seats, contact) come from `getSettings()`, never hard-coded.
  New settings: add a default in `DEFAULTS` and a field in Admin → Settings.
- Run lint, build and `npm run test:e2e` before pushing; add test checks for new flows.

## Gotchas we already hit
- Server Actions with `useActionState`: a clicked button's `name`/`value` does not reach
  the action. Use one `<form>` per button with a hidden input (see admin applications).
- Middleware protects `/app` and `/admin`; match `p` or `p + "/"`, not `startsWith(p)`
  (that also caught `/apply`).
- `NEXT_PUBLIC_SUPABASE_URL` must be the bare project URL (no `/rest/v1/`).
- `NEXT_PUBLIC_*` env vars only change after a Vercel redeploy.
- Vercel branch URLs (`-git-...vercel.app`) need a Vercel login; the production domain is public.
- Don't read `window` during render (hydration errors); do it in event handlers.
