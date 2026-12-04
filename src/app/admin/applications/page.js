import Pill from "@/components/Pill";
import { fmtDate, inr } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";
import { setApplicationStatus } from "../actions";

export default async function ApplicationsPage() {
  const supabase = await createClient();
  const { data: apps = [] } = await supabase.from("applications").select("*").order("created_at", { ascending: false });

  if (!apps?.length) {
    return (
      <>
        <h1>Applications</h1>
        <div className="empty" style={{ marginTop: 20 }}>No applications yet. They&apos;ll appear here as soon as someone applies.</div>
      </>
    );
  }

  return (
    <>
      <h1>Applications</h1>
      <p className="muted">Accepting holds today&apos;s price for 72 hours. Online checkout links arrive in phase 2; until then, follow up on WhatsApp.</p>
      {apps.map((a) => (
        <div key={a.id} className="panel">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div>
              <h3>{a.name}</h3>
              <span className="muted small">
                {a.role}, {a.years} yrs · {a.persona === "A" ? "PM going AI" : "New to PM"} · tech comfort {a.tech}/5
                {a.sponsored === "yes" ? " · company paying" : ""}
              </span>
            </div>
            <Pill status={a.status} />
          </div>
          <p style={{ margin: "12px 0 6px", whiteSpace: "pre-wrap" }}>{a.goal}</p>
          <p className="small">
            <a href={a.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · {a.email} ·{" "}
            <a href={`https://wa.me/${String(a.phone).replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">{a.phone}</a> · applied{" "}
            {fmtDate(a.created_at)}{a.heard ? ` · heard via ${a.heard}` : ""}
          </p>
          {a.status === "Accepted" && a.hold_until && (
            <div className="notice">Price of {inr(a.held_price)} held until {fmtDate(a.hold_until)}.</div>
          )}
          <div className="ctas" style={{ marginTop: 12 }}>
            {["Accepted", "Waitlisted", "Not a fit"]
              .filter((st) => st !== a.status)
              .map((st) => (
                <form key={st} action={setApplicationStatus}>
                  <input type="hidden" name="id" value={a.id} />
                  <input type="hidden" name="status" value={st} />
                  <button className={`btn ${st === "Accepted" ? "primary" : "ghost"} sm`} type="submit">
                    {{ Accepted: "Accept", Waitlisted: "Waitlist", "Not a fit": "Not a fit" }[st]}
                  </button>
                </form>
              ))}
          </div>
        </div>
      ))}
    </>
  );
}
