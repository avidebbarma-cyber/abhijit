// Course content that rarely changes. Cohort details (dates, prices, seats)
// live in site settings and are edited from Admin → Settings.

export const CURRICULUM = [
  { w: 1, t: "How AI products work", topics: ["LLMs, tokens and context windows in plain language", "What models are good and bad at", "Classic ML vs generative AI: when each fits", "The AI product lifecycle"], build: "AI opportunity map for a product you know", why: "Shows you can see where AI fits in a real product, and where it doesn't." },
  { w: 2, t: "Finding AI use cases worth building", topics: ["Problems AI can actually solve", "Feasibility: data, accuracy, cost and risk", "Build, buy or fine-tune", "Writing the AI problem statement"], build: "Use-case scorecard and problem brief", why: "The prioritization judgment interviewers probe hardest." },
  { w: 3, t: "Prompting and rapid prototyping", topics: ["Prompt patterns PMs use every day", "System prompts, examples and structured output", "Prototyping without engineers", "AI tools in daily PM work: research, specs, analysis"], build: "Clickable AI prototype of your use case", why: "Proof you can test an idea in days, not quarters." },
  { w: 4, t: "RAG and working with data", topics: ["Retrieval-augmented generation explained", "Chunking, embeddings and search, conceptually", "Data quality, privacy and access", "When RAG beats fine-tuning"], build: "Knowledge chatbot over a real document set", why: "The most common AI feature companies ship today." },
  { w: 5, t: "Evals and quality", topics: ["Why AI features fail in production", "Building an eval set and rubric", "Hallucinations, guardrails and human review", "LLM-as-judge and when not to trust it"], build: "Eval plan with a 30-case test set", why: "The skill that separates AI PMs from PMs who use AI." },
  { w: 6, t: "Agents and AI workflows", topics: ["From chatbot to agent: tools, memory, planning", "Designing agentic workflows", "Failure modes and human-in-the-loop", "Cost and latency trade-offs"], build: "Agent workflow that completes a real task", why: "Where AI products are heading, built hands-on." },
  { w: 7, t: "Shipping and measuring AI features", topics: ["The AI PRD: what changes from a normal PRD", "Metrics: quality, adoption, cost per task", "Responsible AI, safety and compliance", "Working with ML engineers and data scientists"], build: "Complete AI PRD for your capstone", why: "The document you'd write in week one of an AI PM job." },
  { w: 8, t: "Launch and capstone", topics: ["Go-to-market for AI features", "Telling the story to stakeholders", "AI PM interviews: product sense and technical rounds", "Demo day"], build: "Capstone demo and portfolio case study", why: "One end-to-end story to tell in every interview." },
];

export const PERSONA = {
  A: {
    key: "A", name: "PM going AI", slug: "pm",
    h1: "Become the PM your team trusts with AI.",
    lead: "You already know product. In 8 live weeks you'll build AI prototypes, chatbots, evals and agents, and use AI tools to do your PM work faster.",
    pains: ["Your roadmap now has AI on it, but you can't judge what's feasible", "ML engineers talk about evals and RAG and you nod along", "You use ChatGPT for drafts, but not in a way that changes your output", "AI PM roles ask for shipped AI work you don't have yet"],
  },
  B: {
    key: "B", name: "New to PM, AI-enabled", slug: "switch",
    h1: "Move into product management with AI already in your toolkit.",
    lead: "Learn PM fundamentals the way teams work now: with AI built in. Leave with a portfolio of real product work and interview practice.",
    pains: ["You know your domain well but have never owned a product decision", "Every PM job post now asks for AI experience too", "Courses teach theory, but interviews ask what you've built", "You're not sure how your current skills translate into PM"],
  },
};

export const FAQ = [
  ["Do I need to know how to code?", "No. You'll build prototypes, chatbots and agents with no-code and low-code tools. You'll learn enough of the technical concepts to make good product calls and talk confidently with engineers."],
  ["I'm not a PM yet. Is this for me?", "Yes, if you're moving into product from engineering, analytics, design, consulting, operations or a similar role. You'll get a PM foundations pre-work module before day 1 so you start with the same basics as everyone else."],
  ["I'm already a PM. Will this be too basic?", "Week 1 moves fast through fundamentals, then the course goes deep on evals, RAG, agents and AI PRDs. You can apply most assignments directly to the product you work on."],
  ["What if I miss a live class?", "Every session is recorded and posted in your portal within 24 hours. You can bring questions to weekly office hours."],
  ["How much time does it take?", "Plan for 5 hours of live sessions plus 1 to 3 hours on the weekly assignment."],
  ["Do I get a certificate?", "Yes, a certificate of completion with a verification link, once you complete the core assignments and your capstone."],
  ["What career support do I get?", "Interview prep for product sense and AI technical rounds, a mock interview, and a review of your resume and portfolio. If you're moving into PM, this support is weighted toward landing your first role."],
  ["Do you guarantee a job?", "No, and be careful of anyone who does. What you'll have is real work to show and the practice to talk about it well."],
  ["How is this different from free content on YouTube?", "Live teaching, a structured path, feedback on your work from a practitioner, and a cohort of peers. Free content tells you about AI; here you build with it every week."],
  ["Can my company pay?", "Yes. Add your company name and GSTIN at checkout and you'll get a GST invoice for reimbursement."],
  ["What is the refund policy?", "Full refund if you ask within the first {refundDays} days of the cohort, no questions asked."],
];

export const LEAD_STATUSES = ["Masterclass registered", "Applied", "Accepted", "Call booked", "Checkout started", "Paid", "Refunded", "Lost"];
