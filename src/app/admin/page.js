import Link from "next/link";
import { cohortFacts, getSettings } from "@/lib/settings";
import { fmtDate, inr } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";

export default async function AdminOverview() {
  const supabase = await createClient();
  const [s, { data: leads = [] }, { count: pendingApps }, { count: upcomingCalls }] = await Promise.all([
    getSettings(),
    supabase.from("leads").select("status, history, persona"),
    supabase.from("applications").select("id", { count: "exact", head: true }).eq("status", "Applied"),
    supabase.from("call_bookings").select("id", { count: "exact", head: true }).gte("slot", new Date().toISOString()),
  ]);
  const c = cohortFacts(s);
  const L = leads ?? [];
  const reached = (st) => L.filter((l) => l.status === st || (l.history || []).some((h) => h.status === st)).length;
  const steps = [
    ["All leads", L.length],
    ["Masterclass registered", reached("Masterclass registered")],
    ["Applied", reached("Applied")],
    ["Call booked", reached("Call booked")],
    ["Checkout started", reached("Checkout started")],
    ["Paid", reached("Paid")],
  ];
  const max = Math.max(1, L.length);

  return (
    <>
      <h1>Overview</h1>
      <p className="muted">{s.cohortLabel}, starts {fmtDate(c.start)}</p>
      <div className="tiles">
        <div className="tile"><b>{c.seatsSold}/{s.seats}</b><span>Seats sold</span></div>
        <div className="tile"><b>{inr(0)}</b><span>Collected (incl. GST)</span></div>
        <div className="tile"><b>{L.length}</b><span>Leads</span></div>
        <div className="tile"><b>{L.length ? Math.round((reached("Paid") / L.length) * 100) : 0}%</b><span>Lead to paid</span></div>
      </div>
      <div className="panel">
        <h3>Needs your attention</h3>
        <ul style={{ margin: 0, paddingLeft: "1.1em" }}>
          <li>
            {pendingApps ?? 0} application{pendingApps === 1 ? "" : "s"} to review{" "}
            {pendingApps ? <Link className="btn ghost sm" href="/admin/applications">Review</Link> : null}
          </li>
          <li>
            {upcomingCalls ?? 0} upcoming call{upcomingCalls === 1 ? "" : "s"}{" "}
            {upcomingCalls ? <Link className="btn ghost sm" href="/admin/calls">See calls</Link> : null}
          </li>
          <li>Reply to every new application within 48 hours, as the site promises</li>
        </ul>
      </div>
      <div className="panel">
        <h3>Funnel</h3>
        <div className="funnel">
          {steps.map(([l, n]) => (
            <div key={l} className="r">
              <span>{l}</span>
              <div className="track"><div className="fill" style={{ width: `${(n / max) * 100}%` }} /></div>
              <b>{n}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="panel">
        <h3>By path</h3>
        <p style={{ margin: 0 }}>
          PM going AI: <b>{L.filter((l) => l.persona === "A").length}</b> leads. New to PM: <b>{L.filter((l) => l.persona === "B").length}</b> leads.
        </p>
      </div>
    </>
  );
}
