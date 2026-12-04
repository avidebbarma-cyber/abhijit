# AI PM Cohort

Website and back office for a live, 8-week **AI Product Management cohort**.

**Phase 1 (this version):**
- Public site, with landing pages for two audiences
- Free masterclass sign-up, application form, call booking
- Instructor admin: leads, funnel, applications, calls and settings

**Coming next:**
- Phase 2: Razorpay checkout and the student portal
- Phase 3: assignments, reviews and certificates

| Part | Tool |
|---|---|
| Website and server code | [Next.js](https://nextjs.org) 15 (JavaScript, App Router) |
| Database, login | [Supabase](https://supabase.com) (PostgreSQL + Auth) |
| Hosting | [Vercel](https://vercel.com) |

## Docs
- [docs/PRODUCT.md](docs/PRODUCT.md): what we're building (product spec)
- [docs/ROADMAP.md](docs/ROADMAP.md): done, next, open to-dos
- [docs/DECISIONS.md](docs/DECISIONS.md): choices made and why
- [CLAUDE.md](CLAUDE.md): working rules for anyone (or any Claude session) changing the code

Starting a new session? Clone the repo, read those four files, then share the PRD for what's next.

## Run it on your computer
You need **Node.js 20+** and **Docker Desktop** (Supabase runs locally in Docker).

```bash
npm install
npx supabase start        # starts local Postgres + Auth, prints your local keys
cp .env.example .env.local  # then paste the keys printed above
npm run dev               # http://localhost:3000
```

- Fill `.env.local` with the **Publishable key** and **Secret key** from `npx supabase start`.
- Local sign-in emails don't really get sent: open **http://127.0.0.1:54324** (Mailpit) to click the magic link.
- `npm run test:e2e` runs the browser tests (app must be running on :3000).
- `npx supabase db reset` rebuilds the database from `supabase/migrations` and reloads `supabase/seed.sql`.

## Folder map
```
src/app/(site)/        public pages: home, /for/pm, /for/switch, masterclass, apply, call, legal, login
src/app/(site)/form-actions.js   saves the public forms (validated on the server)
src/app/admin/         instructor area: overview, leads, applications, calls, settings
src/components/        shared UI (header, sticky-note board, form fields, ...)
src/lib/content.js     curriculum, audience copy, FAQ
src/lib/settings.js    default cohort settings (dates, prices, seats); overridden in Admin → Settings
supabase/migrations/   database tables and security rules
```

## Becoming an instructor (admin)
1. Log in once at `/login?next=/admin` with your email.
2. In Supabase → **SQL Editor**, run (with your email):
   ```sql
   update profiles set role = 'admin'
   where id = (select id from auth.users where email = 'you@example.com');
   ```
3. Open `/admin`. Edit cohort dates, prices and your name under **Settings**.

## Deploying
See [DEPLOY.md](DEPLOY.md).
