import Link from "next/link";
import Pill from "@/components/Pill";
import { LEAD_STATUSES } from "@/lib/content";
import { fmtDate } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";

export default async function LeadsPage({ searchParams }) {
  const { status } = await searchParams;
  const filter = LEAD_STATUSES.includes(status) ? status : "All";
  const supabase = await createClient();
  let q = supabase.from("leads").select("*").order("updated_at", { ascending: false }).limit(500);
  if (filter !== "All") q = q.eq("status", filter);
  const { data: leads = [] } = await q;

  return (
    <>
      <h1>Leads</h1>
      <div className="choices" style={{ margin: "18px 0" }}>
        {["All", ...LEAD_STATUSES].map((st) => (
          <Link key={st} className={`choice ${st === filter ? "on" : ""}`} href={st === "All" ? "/admin/leads" : `/admin/leads?status=${encodeURIComponent(st)}`}>
            <span>{st}</span>
          </Link>
        ))}
      </div>
      {leads?.length ? (
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr><th>Name</th><th>Contact</th><th>Path</th><th>Source</th><th>Status</th><th>Updated</th></tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id}>
                  <td><b>{l.name}</b>{l.role && <><br /><span className="small muted">{l.role}</span></>}</td>
                  <td>
                    {l.email}<br />
                    {l.phone && <a className="small" href={`https://wa.me/${String(l.phone).replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">{l.phone}</a>}
                  </td>
                  <td>{l.persona === "A" ? "PM" : l.persona === "B" ? "New to PM" : "—"}</td>
                  <td className="small">{l.utm?.source || "direct"}{l.utm?.campaign ? ` / ${l.utm.campaign}` : ""}</td>
                  <td><Pill status={l.status} /></td>
                  <td className="small">{fmtDate(l.updated_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty">No leads here yet. Share your masterclass page to start collecting them.</div>
      )}
    </>
  );
}
