import { calendarLink, fmtDay, fmtTime } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";

export default async function CallsPage() {
  const supabase = await createClient();
  const { data: calls = [] } = await supabase.from("call_bookings").select("*").order("slot", { ascending: true });
  const now = new Date();
  const upcoming = (calls ?? []).filter((c) => new Date(c.slot) >= now);
  const past = (calls ?? []).filter((c) => new Date(c.slot) < now).reverse();

  const table = (rows, showAdd) => (
    <div className="tbl-wrap" style={{ marginTop: 12 }}>
      <table>
        <thead><tr><th>When (IST)</th><th>Who</th><th>Question</th><th /></tr></thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.id}>
              <td>{fmtDay(c.slot)}<br /><span className="small muted">{fmtTime(c.slot)}</span></td>
              <td>
                <b>{c.name}</b> <span className="small muted">{c.persona === "A" ? "PM" : c.persona === "B" ? "New to PM" : ""}</span><br />
                <span className="small">{c.email} · <a href={`https://wa.me/${String(c.phone).replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">{c.phone}</a></span>
              </td>
              <td style={{ whiteSpace: "pre-wrap" }}>{c.question}</td>
              <td>
                {showAdd && (
                  <a className="btn ghost sm" href={calendarLink(`Call with ${c.name}`, c.slot, 15, `${c.email} ${c.phone}\n\n${c.question}`)} target="_blank" rel="noopener noreferrer">Add</a>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      <h1>Calls</h1>
      <p className="muted">15-minute calls booked from the site.</p>
      <h3 style={{ marginTop: 24 }}>Upcoming</h3>
      {upcoming.length ? table(upcoming, true) : <div className="empty" style={{ marginTop: 12 }}>No upcoming calls.</div>}
      {past.length > 0 && (<><h3 style={{ marginTop: 28 }}>Past</h3>{table(past, false)}</>)}
    </>
  );
}
