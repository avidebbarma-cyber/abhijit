import Link from "next/link";
import { Mock } from "@/components/Mock";
import NoteBoard from "@/components/NoteBoard";
import { RememberPersona } from "@/components/Tracking";
import { CURRICULUM, FAQ, PERSONA } from "@/lib/content";
import { fmtDate, initials, inr } from "@/lib/format";
import { cohortFacts, getSettings } from "@/lib/settings";

export default async function HomeView({ persona = null }) {
  const s = await getSettings();
  const c = cohortFacts(s);
  const P = persona ? PERSONA[persona] : null;
  const h1 = P ? P.h1 : "Learn to build and ship AI products, live, in 8 weeks.";
  const lead = P
    ? P.lead
    : "A hands-on cohort for PMs moving into AI and professionals moving into product. Taught by a PM who builds chatbots and agentic systems, with something real to show at the end of every week.";
  const pains = P ? P.pains : [...PERSONA.A.pains.slice(0, 2), ...PERSONA.B.pains.slice(0, 2)];
  const earlyEnd = fmtDate(s.earlyDeadline + "T12:00:00+05:30");

  return (
    <>
      {persona && <RememberPersona persona={persona} />}

      <section className="hero">
        <div className="wrap">
          <div>
            <h1>{h1}</h1>
            <p className="lead">{lead}</p>
            <div className="ctas">
              <Link className="btn primary" href="/apply">Apply for {c.shortLabel}</Link>
              <Link className="btn ghost" href="/masterclass">Join the free masterclass</Link>
            </div>
            <ul className="facts">
              <li><strong>Starts</strong> {fmtDate(c.start)}</li>
              <li><strong>Format</strong> Live online, 8 weeks</li>
              <li><strong>Time</strong> {s.weeklyHours}</li>
              <li><strong>Cohort size</strong> {s.seats} seats</li>
            </ul>
          </div>
          <NoteBoard curriculum={CURRICULUM} />
        </div>
      </section>

      <section className="block alt" id="paths">
        <div className="wrap">
          <div className="sec-head">
            <h2>Two ways in, one cohort</h2>
            <p>Pick where you&apos;re starting from. The core course is the same; your pre-work, assignment focus and career support adapt to you.</p>
          </div>
          <div className="grid2">
            {["A", "B"].map((k) => (
              <div key={k} className={`path ${persona === k ? "on" : ""}`}>
                <h3>{k === "A" ? "You're a PM and want to go deep on AI" : "You want to move into product management"}</h3>
                <ul>
                  {k === "A" ? (
                    <>
                      <li>Move into an AI PM role, or use AI to do your current PM job better</li>
                      <li>Assignments applied to your real product</li>
                      <li>Evals, RAG, agents and AI PRDs at working depth</li>
                    </>
                  ) : (
                    <>
                      <li>For engineers, analysts, designers, consultants and ops folks</li>
                      <li>PM foundations pre-work before day 1</li>
                      <li>Portfolio case study and PM interview prep</li>
                    </>
                  )}
                </ul>
                <Link className={`btn ${persona === k ? "primary" : "ghost"}`} href={`/for/${PERSONA[k].slug}`}>
                  {persona === k ? "You're on this path" : "This is me"}
                </Link>
              </div>
            ))}
          </div>
          <div className="fitrow fit">
            <div className="yes">
              <h3 style={{ marginBottom: 8 }}>Good fit if</h3>
              <ul>
                <li>You want AI depth, not AI buzzwords</li>
                <li>You learn by building and want feedback on your work</li>
                <li>You can commit {s.weeklyHours} for 8 weeks</li>
              </ul>
            </div>
            <div className="no">
              <h3 style={{ marginBottom: 8 }}>Not a fit if</h3>
              <ul>
                <li>You want to become an ML engineer or researcher</li>
                <li>You&apos;re looking for a job guarantee</li>
                <li>You want self-paced videos with no live sessions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="sec-head"><h2>Sound familiar?</h2></div>
          <ul className="pains">{pains.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>

      <section className="block alt" id="projects">
        <div className="wrap">
          <div className="sec-head">
            <h2>What you&apos;ll have built by week 8</h2>
            <p>Every week ends with a deliverable that gets reviewed. Together they make a portfolio you can walk an interviewer through.</p>
          </div>
          <div className="mocks">
            {CURRICULUM.map((m) => (
              <div key={m.w} className="mockcard">
                <Mock week={m.w} />
                <div className="wknum">Week {m.w}</div>
                <h3>{m.build}</h3>
                <p>{m.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block" id="curriculum">
        <div className="wrap">
          <div className="sec-head">
            <h2>Curriculum, week by week</h2>
            <p>Two live sessions every week: a concept class and a hands-on lab where you build.</p>
          </div>
          {CURRICULUM.map((m) => (
            <details key={m.w} className="week" id={`wk${m.w}`}>
              <summary>
                <span className="n">{String(m.w).padStart(2, "0")}</span>
                <span className="t">{m.t}</span>
                <span className="plus" aria-hidden="true">+</span>
              </summary>
              <div className="body">
                <span />
                <ul>{m.topics.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="deliv"><b>You&apos;ll build</b>{m.build}</div>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="block alt" id="instructor">
        <div className="wrap">
          <div className="instructor">
            <div className="portrait" aria-hidden="true">{initials(s.instructorName)}</div>
            <div>
              <h2>Taught by someone who builds</h2>
              <p style={{ marginTop: 14, fontSize: "1.1rem" }}>
                <b>{s.instructorName}</b>, {s.instructorRole}
              </p>
              <div className="creds">
                <div><b>5 years</b>as a product manager shipping products</div>
                <div><b>2 years</b>building in AI: chatbots, agentic systems, model training</div>
                <div><b>Hands-on</b>everything taught here has been built first</div>
              </div>
              <p className="muted">
                I&apos;m a PM who builds, not an ML researcher, which is exactly the vantage point this course teaches from: knowing
                enough of how AI works to make sharp product decisions, and being able to prototype it yourself.
              </p>
              <a className="btn ghost sm" href={s.instructorLinkedin} target="_blank" rel="noopener noreferrer">See my LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <h2>Judge it before you pay</h2>
            <p>This is the founding cohort, so there are no alumni reviews yet. Rather than fake any, here&apos;s how to check the course yourself.</p>
          </div>
          <ul className="prooflist">
            <li>
              <h3>Sit in for free</h3>
              <p>The masterclass is a real class, not a sales pitch.</p>
              <Link className="btn ghost sm" href="/masterclass">Register</Link>
            </li>
            <li>
              <h3>Check the builds</h3>
              <p>The chatbots and agentic systems behind this course are on LinkedIn.</p>
              <a className="btn ghost sm" href={s.instructorLinkedin} target="_blank" rel="noopener noreferrer">View LinkedIn</a>
            </li>
            <li>
              <h3>Ask anything</h3>
              <p>Book 15 minutes and ask the hard questions directly.</p>
              <Link className="btn ghost sm" href="/call">Book a call</Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="block alt" id="pricing">
        <div className="wrap">
          <div className="sec-head"><h2>Pricing and format</h2></div>
          <div className="price">
            <div>
              <div>
                <span className="amt">{inr(c.priceNow)}</span>
                {c.early && <span className="was">{inr(s.price)}</span>}
              </div>
              <p className="muted" style={{ marginTop: 10 }}>
                {c.early && `Early-bird price, ends in ${c.daysToEarlyEnd} days (${earlyEnd}). `}
                Plus {s.gstRate}% GST. Or {s.installments} monthly installments of {inr(Math.ceil(c.priceNow / s.installments))}.
              </p>
              <p style={{ margin: "18px 0 6px" }}>
                <b>{c.seatsLeft} of {s.seats} seats left</b> in {s.cohortLabel}
              </p>
              <div className="ctas" style={{ marginTop: 18 }}>
                <Link className="btn primary" href="/apply">Apply now</Link>
                <Link className="btn ghost" href="/checkout">Enroll directly</Link>
              </div>
              <p className="small muted" style={{ marginTop: 16 }}>
                Full refund within the first {s.refundDays} days of the cohort. UPI, cards, net banking and EMI accepted.
              </p>
            </div>
            <div>
              <h3 style={{ marginBottom: 10 }}>Included</h3>
              <ul>
                <li>16 live sessions with recordings</li>
                <li>Weekly office hours</li>
                <li>Feedback on 8 assignments and your capstone</li>
                <li>AI PRD, eval and metrics templates</li>
                <li>Mock interview and portfolio review</li>
                <li>Certificate and alumni community</li>
              </ul>
            </div>
          </div>
          <dl className="howgrid format">
            <div><dt>Live sessions</dt><dd>{s.schedule}</dd></div>
            <div><dt>Recordings</dt><dd>In your portal within 24 hours</dd></div>
            <div><dt>Office hours</dt><dd>{s.officeHours}</dd></div>
            <div><dt>Cohort size</dt><dd>Capped at {s.seats} so every assignment gets real feedback</dd></div>
            <div><dt>Community</dt><dd>Private {s.community} for your cohort</dd></div>
            <div><dt>Tools</dt><dd>Free tiers of Claude, ChatGPT and no-code builders</dd></div>
          </dl>
        </div>
      </section>

      <section className="block" id="faq">
        <div className="wrap narrow">
          <div className="sec-head"><h2>Questions people ask</h2></div>
          {FAQ.map(([q, a]) => (
            <details key={q} className="faq">
              <summary>{q}</summary>
              <p>{a.replace("{refundDays}", s.refundDays)}</p>
            </details>
          ))}
          <p style={{ marginTop: 24 }}>
            Still unsure? <Link className="btn ghost sm" href="/call">Book a 15-minute call</Link>
          </p>
        </div>
      </section>

      <section className="final block alt">
        <div className="wrap">
          <h2>{c.shortLabel} starts {fmtDate(c.start)}.</h2>
          <p className="muted">
            {c.seatsLeft} seats left{c.early ? `, early-bird price until ${earlyEnd}` : ""}.
          </p>
          <div className="ctas" style={{ justifyContent: "center", marginTop: 20 }}>
            <Link className="btn primary" href="/apply">Apply now</Link>
          </div>
        </div>
      </section>
    </>
  );
}
