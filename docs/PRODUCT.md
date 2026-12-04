# Product spec: AI PM Cohort

> The owner keeps a fuller PRD. When it changes, paste the relevant parts here so the repo
> stays the single source of truth for whoever works on it next.

## What it is
A **live, online, 8-week cohort** that teaches product managers to build and ship AI
products. Sold in India: prices in ₹, plus GST. One instructor (the owner), roughly 25–30
seats per cohort. The site sells the cohort and the back office runs admissions; later
phases add payment and a student portal.

## Who it's for (two audiences, "personas")
| Key | Name | URL | Pitch |
|---|---|---|---|
| A | PM going AI | `/for/pm` | Already a PM; become the PM the team trusts with AI |
| B | New to PM, AI-enabled | `/for/switch` | Switching into PM with AI in the toolkit; portfolio + interview prep |

The persona is remembered in the browser and pre-fills forms; every lead stores it.

## Course
- 8 weeks, each with topics and a hands-on build (see `CURRICULUM` in `src/lib/content.js`):
  1. How AI products work
  2. Finding AI use cases worth building
  3. Prompting and rapid prototyping
  4. RAG and working with data
  5. Evals and quality
  6. Agents and AI workflows
  7. Shipping and measuring AI features
  8. Launch and capstone (demo day)
- Weekend live sessions, weekly office hours, recordings within 24h, 6–8 hours a week.
- Certificate after core assignments + capstone. No job guarantee (stated openly).

## Pricing rules (all editable in Admin → Settings)
- Full price and an **early-bird price** until an early-bird deadline.
- Prices shown **plus GST** (`gstRate`, default 18%); company buyers can add GSTIN for an invoice.
- **Installments**: price split into N monthly payments.
- **Coupons**: `CODE:percent` list, e.g. `FOUNDING10:10`.
- **Refund**: full refund within the first `refundDays` days of the cohort.
- **Seat cap**: "X of Y seats left" shown on the site.

## Funnel
1. Visitor lands (UTM source/campaign saved with the lead).
2. Optional: **free masterclass** sign-up (`/masterclass`), or **book a 15-min call** (`/call`,
   evening IST slots, no Sundays).
3. **Apply** (`/apply`): role, years, LinkedIn, goal, comfort with tech (1–5), how they heard,
   whether the company sponsors.
4. Instructor reviews in Admin → Applications: **Accept / Waitlist / Not a fit**.
   Accepting **holds the seat and the current price for 72 hours**.
5. (Phase 2) Accepted applicant pays with Razorpay → enrolled → student portal.

Lead statuses, furthest step reached: Masterclass registered, Applied, Accepted,
Call booked, Checkout started, Paid, Refunded, Lost. Each lead keeps a history of steps.

## Back office (instructor/admin)
- Overview: totals, funnel, leads by persona, applications needing attention.
- Leads (filter by status), Applications (review), Calls (upcoming bookings).
- Settings: brand, instructor, cohort label and dates, schedule, prices, seats, GST,
  installments, refund days, coupons, masterclass, announcement bar, contact email, WhatsApp.

## Accounts
- Magic-link email login, no passwords. Header shows **Log in** to visitors,
  **My portal** + **Log out** to students, **Dashboard** + **Log out** to the instructor.
- Admin is granted by setting `profiles.role = 'admin'` in Supabase.

## Look and feel
Warm "sticky-note board" design from the original Claude artifact: Bricolage Grotesque +
Instrument Sans, light/dark/system theme, mobile sticky bar with price, WhatsApp and Apply.
