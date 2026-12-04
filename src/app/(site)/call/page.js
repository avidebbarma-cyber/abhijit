import CallForm from "./CallForm";

export const metadata = { title: "Book a call" };
export const dynamic = "force-dynamic";

// The next 12 evening slots (19:00, 19:30, 20:00 IST), skipping Sundays.
function upcomingSlots(now = new Date()) {
  const slots = [];
  const ist = new Date(now.getTime() + 5.5 * 3600e3); // shift so UTC getters read IST
  for (let day = 1; slots.length < 12 && day < 30; day++) {
    const d = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + day));
    if (d.getUTCDay() === 0) continue;
    for (const [h, m] of [[19, 0], [19, 30], [20, 0]]) {
      if (slots.length < 12) slots.push(new Date(d.getTime() + (h * 60 + m - 330) * 60e3).toISOString());
    }
  }
  return slots;
}

export default function CallPage() {
  return (
    <div className="page">
      <div className="wrap narrow">
        <h1 style={{ fontSize: "clamp(2rem,4.5vw,3rem)" }}>Book a 15-minute call</h1>
        <p className="muted" style={{ fontSize: "1.1rem", margin: "14px 0 28px" }}>
          Ask anything about the course, your background, or whether it&apos;s the right fit.
        </p>
        <div className="card"><CallForm slots={upcomingSlots()} /></div>
      </div>
    </div>
  );
}
