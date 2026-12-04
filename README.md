# AI PM Academy

An online school for **AI Product Managers**: courses and lessons, a student dashboard,
an AI tutor on every lesson, mock AI PM interviews, and paid courses through Stripe.

| Part | Tool |
|---|---|
| Website and server code | [Next.js](https://nextjs.org) 15 (JavaScript, App Router) + Tailwind CSS |
| Database, login | [Supabase](https://supabase.com) (PostgreSQL + Auth) |
| AI tutor and interviews | [Claude API](https://platform.claude.com) |
| Payments | [Stripe](https://stripe.com) Checkout |
| Hosting | [Vercel](https://vercel.com) |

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
- The AI tutor needs `ANTHROPIC_API_KEY`; paid checkout needs Stripe test keys. Everything else works without them.
- `npx supabase db reset` rebuilds the database from `supabase/migrations` and reloads `supabase/seed.sql`.

## Folder map
```
src/app/                    pages and API routes
  page.js                   landing page
  courses/                  catalog and course pages
  learn/[slug]/[lessonId]/  lesson viewer + AI tutor
  dashboard/                "My learning"
  interview/                mock AI PM interview
  login/, auth/             sign-in (magic link, Google)
  api/chat/                 streams Claude replies (tutor + interview)
  api/checkout/             creates a Stripe Checkout Session
  api/webhooks/stripe/      enrolls the buyer after payment
  actions.js                server actions: free enroll, mark lesson complete
src/components/             shared UI (ChatPanel, CourseCard, ...)
src/lib/                    Supabase clients, data helpers, AI prompts, Stripe
supabase/migrations/        database schema and security rules
supabase/seed.sql           sample courses
```

## Adding or editing courses
For now, courses live in the database. Edit them in the Supabase dashboard
(**Table Editor** → `courses`, `lessons`, `lesson_content`), or add them to `supabase/seed.sql`
for local development. Lesson text is Markdown; `video_url` can be a YouTube or Vimeo link.

## Deploying
See [DEPLOY.md](DEPLOY.md).
