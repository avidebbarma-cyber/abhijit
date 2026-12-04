# Decisions

Newest at the bottom. Add an entry whenever a real choice is made.

- **2026-12 Stack: Next.js + Supabase + Vercel, JavaScript.** One language, one deploy,
  free tiers, good for a first-time builder. No separate backend.
- **2026-12 Replaced the first MVP** (self-paced courses, AI tutor, mock interviews, Stripe)
  with the live-cohort product from the owner's design artifact. Old tables still exist
  until a cleanup migration.
- **2026-12 Payments: Razorpay** (Indian customers, ₹, UPI, GST). Stripe was dropped.
- **2026-12 Build in phases:** 1) site + admissions, 2) payment + portal, 3) assignments + certificate.
- **2026-12 Magic-link login only** (no passwords). Google login can be switched on later.
- **2026-12 Settings in the database** (`site_settings`, one JSON row) so the instructor can
  change dates/prices without code; defaults in `src/lib/settings.js`.
- **2026-12 Public forms go through server actions** using the secret key after validation;
  leads/applications are never readable by visitors (RLS admin-only).
- **2026-12 Plain CSS ported from the artifact**, not Tailwind, to keep the design exact.
- **2026-12 Fine-tuning platform** is a separate future project in its own repo.
