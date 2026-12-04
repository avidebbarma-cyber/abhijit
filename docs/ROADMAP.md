# Roadmap

Update this file whenever work is finished or planned.

## Done
### Phase 1: public site + admissions (live)
- Home, two persona landing pages, curriculum, instructor, pricing, FAQ, legal pages
- Masterclass sign-up, application form, call booking; leads with UTM + history
- Admin: overview, leads, applications (accept holds seat/price 72h), calls, settings
- Magic-link login; admin by `profiles.role`
- Header shows Log in / My portal / Dashboard depending on who's signed in
- Browser tests: `tests/e2e.cjs`

## Next
### Phase 2: payment + student portal
- Razorpay checkout (full price or installments, coupons, GST + GSTIN invoice details)
- Razorpay webhook → mark paid, create enrollment, lead status Paid; refunds → Refunded
- Only accepted applicants within the 72h hold get the held price
- Student portal at `/app`: schedule, session links, recordings, modules per week
  (`unlockAll` setting decides whether weeks unlock over time)
- Seats left = cap minus paid enrollments
- Needs from the owner: Razorpay account + keys (saved in Vercel, never in chat)

### Phase 3: learning
- Weekly assignments, submissions, instructor reviews/feedback
- Capstone, completion tracking, certificate with verification link

## Open to-dos
- [ ] Owner: update Admin → Settings (real dates, name, contact email, WhatsApp; sample dates are in the past)
- [ ] Owner: set `NEXT_PUBLIC_SITE_URL` in Vercel and the Supabase Site URL / redirect URL to the production domain
- [ ] Migration to drop the unused old course tables (courses, lessons, lesson_content,
      enrollments, lesson_progress, ai_messages) and their functions from the first MVP
- [ ] Transactional emails (e.g. Resend): application received, accepted, call confirmation
- [ ] Custom domain
