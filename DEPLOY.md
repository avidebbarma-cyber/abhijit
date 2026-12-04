# Deploying AI PM Academy

One **Vercel** project (the website and its server code), one **Supabase** project
(database and login), plus **Stripe** and the **Claude API**. Each has a free tier or
pay-as-you-go pricing.

Never paste keys into chats, code or issues. They go only in the dashboards below.

## 1. Supabase
1. [supabase.com](https://supabase.com) → **New project**. Save the database password.
2. Push the schema from your computer:
   ```bash
   npx supabase login
   npx supabase link --project-ref <your-project-ref>
   npx supabase db push
   ```
   To load the sample courses too, run `supabase/seed.sql` in the dashboard's **SQL Editor**.
3. **Authentication → URL Configuration**: set **Site URL** to your Vercel URL
   (e.g. `https://abhijit.vercel.app`) and add `https://abhijit.vercel.app/auth/callback`
   to **Redirect URLs**.
4. Optional, Google sign-in: **Authentication → Providers → Google**. Create an OAuth
   client in Google Cloud Console and paste its client ID and secret.
5. **Project Settings → API Keys**: copy the project URL, the **Publishable key** and the **Secret key**.

## 2. Claude API key
Create a key at [platform.claude.com](https://platform.claude.com) → **API Keys**.
Each user gets `AI_DAILY_MESSAGE_LIMIT` messages per day (default 50), which keeps costs predictable.

## 3. Vercel
1. Vercel → **Add New → Project** → import the `abhijit` repo. Leave Root Directory empty.
2. Add these **Environment Variables**:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `SUPABASE_SECRET_KEY` | Supabase secret key |
| `NEXT_PUBLIC_SITE_URL` | your site URL, e.g. `https://abhijit.vercel.app` |
| `ANTHROPIC_API_KEY` | Claude API key |
| `AI_DAILY_MESSAGE_LIMIT` | `50` (optional) |
| `STRIPE_SECRET_KEY` | from step 4 |
| `STRIPE_WEBHOOK_SECRET` | from step 4 |

3. **Deploy**.

## 4. Stripe (start in test mode)
1. [dashboard.stripe.com](https://dashboard.stripe.com) → **Developers → API keys**: copy the **Secret key** (`sk_test_...`).
2. **Developers → Webhooks → Add endpoint**:
   - URL: `https://<your-site>/api/webhooks/stripe`
   - Events: `checkout.session.completed` and `checkout.session.async_payment_succeeded`
   - Copy the **Signing secret** (`whsec_...`).
3. Put both into Vercel's environment variables and **Redeploy**.
4. Test a purchase with card `4242 4242 4242 4242`, any future date, any CVC.

Switch to live keys (and a live webhook) when you're ready to take real payments.

## Day to day
- Push to `main` → Vercel deploys the live site.
- Push any other branch → Vercel builds a **preview URL** (shown on the pull request).
- Database changes: add a new file in `supabase/migrations/`, test with `npx supabase db reset`,
  then run `npx supabase db push` to apply it to the live database.
