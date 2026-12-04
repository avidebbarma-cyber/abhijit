-- Sample content for local development (runs on `supabase db reset`).
-- Fixed UUIDs keep links stable between resets.

insert into public.courses (id, slug, title, summary, description_md, level, price_cents, is_published) values
('11111111-1111-4111-8111-111111111111', 'ai-pm-fundamentals',
 'AI Product Management Fundamentals',
 'Learn how to find, spec, evaluate and launch LLM-powered products.',
 E'A practical course for product managers moving into AI.\n\nYou will learn how to pick problems that suit large language models, write an AI product requirements doc, define evals, reason about cost and latency, and run a safe launch.\n\n**Includes:** an AI tutor on every lesson and unlimited mock AI PM interviews.',
 'Beginner to intermediate', 4900, true),
('22222222-2222-4222-8222-222222222222', 'prompting-for-pms',
 'Prompting for Product Managers',
 'A free, 3-lesson crash course on writing prompts that behave like product specs.',
 E'A short, free course. Learn to write prompts that are clear, testable and easy to hand over to engineers.',
 'Beginner', 0, true);

insert into public.lessons (id, course_id, position, title, duration_min, is_preview) values
('a0000000-0000-4000-8000-000000000001', '11111111-1111-4111-8111-111111111111', 1, 'The AI PM role', 12, true),
('a0000000-0000-4000-8000-000000000002', '11111111-1111-4111-8111-111111111111', 2, 'Choosing problems for LLMs', 15, false),
('a0000000-0000-4000-8000-000000000003', '11111111-1111-4111-8111-111111111111', 3, 'Writing an AI PRD', 18, false),
('a0000000-0000-4000-8000-000000000004', '11111111-1111-4111-8111-111111111111', 4, 'Evals and quality metrics', 20, false),
('a0000000-0000-4000-8000-000000000005', '11111111-1111-4111-8111-111111111111', 5, 'Cost and latency trade-offs', 14, false),
('a0000000-0000-4000-8000-000000000006', '11111111-1111-4111-8111-111111111111', 6, 'Launch and iteration', 16, false),
('b0000000-0000-4000-8000-000000000001', '22222222-2222-4222-8222-222222222222', 1, 'Prompts are specs', 8, true),
('b0000000-0000-4000-8000-000000000002', '22222222-2222-4222-8222-222222222222', 2, 'Context, examples and constraints', 10, false),
('b0000000-0000-4000-8000-000000000003', '22222222-2222-4222-8222-222222222222', 3, 'Testing a prompt like a feature', 10, false);

insert into public.lesson_content (lesson_id, body_md, video_url) values
('a0000000-0000-4000-8000-000000000001', $md$
## What changes when the product is powered by AI?

A traditional PM ships **deterministic** features: the same input gives the same output. An AI PM ships **probabilistic** features: the output is usually good, sometimes great and occasionally wrong.

That changes three parts of the job:

1. **Defining "good".** You can't write every acceptance case by hand. You define quality with *evals*: sets of example inputs plus a way to grade outputs.
2. **Managing uncertainty.** You design the product so that a wrong answer is cheap: show sources, let users edit, ask for confirmation before actions.
3. **New trade-offs.** Model choice, cost per request, latency and safety are product decisions, not only engineering ones.

## The AI PM's core loop

> Problem → prototype prompt → small eval set → measure → improve → ship to a few users → grow the eval set from real usage

## Key takeaways
- Your spec includes *what good looks like* as examples, not only requirements.
- Plan for failure modes up front: wrong, unsafe, slow, expensive.
- The fastest AI teams prototype in hours and measure everything.
$md$, null),
('a0000000-0000-4000-8000-000000000002', $md$
## Good fits for LLMs
- **Language in, language out:** summarizing, drafting, rewriting, classifying text.
- **Messy input to structure:** pull fields out of emails, PDFs or tickets.
- **Answering from your content:** support assistants grounded in your docs.
- **Tasks where a human reviews the result anyway:** first drafts save time even when imperfect.

## Poor fits (or need extra care)
- Exact math or strict rules that ordinary code already handles well.
- High-stakes decisions with no human review (medical, legal, financial approval).
- Tasks where there's no data to check quality against.

## A quick scoring grid
Score each idea 1–5 on: **value if it works**, **cost of a mistake** (reverse it), **how easy it is to check**, and **data available**. Start with ideas that score high on value and checkability and low on mistake cost.

## Exercise
List three features in a product you know. Score them with the grid and pick one to spec in the next lesson.
$md$, null),
('a0000000-0000-4000-8000-000000000003', $md$
## Sections of an AI product requirements doc (PRD)
1. **Problem and user** – who, what pain, how they solve it today.
2. **Job of the model** – one sentence: "Given X, the model produces Y for Z."
3. **Inputs and context** – what the model sees: user text, documents, account data.
4. **Output contract** – format (text, JSON), length, tone, and what it must never do.
5. **Quality bar** – 20–50 example inputs with what a good answer looks like, plus the pass rate needed to launch.
6. **Failure handling** – what the UI does when the model is unsure, refuses or is slow.
7. **Cost and latency budget** – target cost per request and time to first response.
8. **Launch plan and metrics** – rollout steps and the success metrics you'll watch.

## Tip
Write the example inputs first. They expose vague requirements faster than any paragraph.
$md$, null),
('a0000000-0000-4000-8000-000000000004', $md$
## What is an eval?
An eval is a **test set for an AI feature**: inputs, plus a way to grade each output.

## Three ways to grade
| Method | Good for | Watch out for |
|---|---|---|
| Exact / rule checks | JSON validity, required fields, banned words | Only covers format |
| Human rating | Nuanced quality, tone | Slow and costly |
| LLM-as-judge | Scaling a rubric to thousands of cases | Must be checked against human ratings |

## Metrics PMs track
- **Pass rate** on the eval set (offline, before launch).
- **Acceptance rate**: how often users keep or send the AI's output.
- **Edit distance**: how much users change the output.
- **Escalation / thumbs-down rate**.

## Rule of thumb
Never change a prompt or model without re-running the eval. Grow the eval set with every real failure you find.
$md$, null),
('a0000000-0000-4000-8000-000000000005', $md$
## The three dials
- **Quality** – a bigger model or more reasoning usually means better answers.
- **Cost** – priced per token (roughly, pieces of words) in and out.
- **Latency** – how long until the user sees something.

## Levers you control
- **Model choice and effort level** – use the smallest setting that passes your eval.
- **Prompt caching** – reuse a long, unchanged prompt prefix for a lower price and faster reply.
- **Streaming** – show words as they arrive so the wait feels shorter.
- **Shorter context** – send only the documents the task needs.
- **Batching** – run non-urgent jobs in bulk at a discount.

## Back-of-envelope math
Cost per request = (input tokens × input price + output tokens × output price) ÷ 1,000,000. Multiply by requests per user per month to get cost per user, and compare with what the user pays.
$md$, null),
('a0000000-0000-4000-8000-000000000006', $md$
## A safe launch sequence
1. **Internal dogfood** – the team uses it daily; log every bad output.
2. **Small beta (1–5% of users)** behind a feature flag, with a feedback button on every answer.
3. **Review real conversations** each week; add failures to the eval set.
4. **Expand** only when pass rate and user metrics hold steady.

## Guardrails to have on day one
- A clear way for users to report a bad answer.
- Rate limits per user to cap cost and abuse.
- Monitoring for refusals, errors and slow responses.

## After launch
AI products are never "done". Treat the prompt, the model and the eval set as a living system that you improve every sprint.
$md$, null),
('b0000000-0000-4000-8000-000000000001', $md$
## A prompt is a product spec
The model only knows what you tell it. A good prompt states **the role, the task, the audience, the format and the limits** — the same things a good spec states.

**Weak:** "Summarize this."
**Strong:** "Summarize this support ticket for an on-call engineer in 3 bullet points: the problem, what the customer tried, and the urgency (low/medium/high)."
$md$, null),
('b0000000-0000-4000-8000-000000000002', $md$
## Give context, examples and constraints
- **Context:** who the user is and why they're asking.
- **Examples:** 2–3 sample inputs with ideal outputs teach format faster than rules.
- **Constraints:** length, tone, what to do when information is missing ("say you don't know").
$md$, null),
('b0000000-0000-4000-8000-000000000003', $md$
## Test a prompt like a feature
Collect 10–20 real inputs, including awkward ones. Run the prompt on all of them and grade the results. Change one thing at a time and re-run. Keep the inputs — they're the start of your eval set.
$md$, null);
