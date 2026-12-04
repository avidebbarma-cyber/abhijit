# Deploying abhijit

| Part | Host | Free tier | Deploys when |
|---|---|---|---|
| Database (PostgreSQL) | [Neon](https://neon.tech) | Yes | — |
| Backend (FastAPI) | [Render](https://render.com) | Yes (sleeps after ~15 min idle; first request then takes ~1 min) | You push to `main` |
| Frontend (Next.js) | [Vercel](https://vercel.com) | Yes | You push to `main` (production) or any other branch (preview URL) |

Sign in to all three **with your GitHub account**.

## 1. Database: Neon
1. Create a project (pick a region near your users, e.g. Singapore or Mumbai if available).
2. Copy the **connection string** (starts with `postgresql://...`). Keep it secret.

## 2. Backend: Render
1. **New → Blueprint**, choose the `abhijit` repo. Render reads `render.yaml`.
2. When asked for environment variables:
   - `DATABASE_URL`: the Neon connection string
   - `CORS_ORIGINS`: leave as `http://localhost:3000` for now (updated in step 4)
   - `CORS_ORIGIN_REGEX`: leave empty for now
3. Deploy. Once live, open `https://<your-service>.onrender.com/api/health`.
   It should show `{"status":"ok","database":"ok"}`. API docs are at `/docs`.

## 3. Frontend: Vercel
1. **Add New → Project**, import the `abhijit` repo.
2. Set **Root Directory** to `frontend` (framework: Next.js is detected).
3. Add environment variable `NEXT_PUBLIC_API_URL` = your Render URL
   (e.g. `https://abhijit-api.onrender.com`, no trailing slash).
4. Deploy. Note your site's URL, e.g. `https://abhijit.vercel.app`.

## 4. Connect them (CORS)
In Render → your service → Environment, set:
- `CORS_ORIGINS` = your Vercel production URL, e.g. `https://abhijit.vercel.app`
- `CORS_ORIGIN_REGEX` = `^https://abhijit-[a-z0-9-]+\.vercel\.app$`
  (lets Vercel's per-branch preview URLs reach the API; adjust `abhijit` to your Vercel project name)

Save; Render redeploys. Reload your Vercel site: Backend **ok**, Database **ok**.

## Day to day
- Push to `main` → Vercel and Render both redeploy production automatically.
- Push any other branch → Vercel builds a **preview URL** for it (shown on the pull request).
- Database tables change through Alembic migrations, which run automatically on each backend deploy.
