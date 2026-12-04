import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { UtmCapture } from "@/components/Tracking";
import { WaIcon } from "@/components/icons";
import { cohortFacts, getSettings } from "@/lib/settings";
import { getAdmin } from "@/lib/admin";
import { fmtDate, inr } from "@/lib/format";

export default async function SiteLayout({ children }) {
  const [s, { user, isAdmin }] = await Promise.all([getSettings(), getAdmin()]);
  const account = user ? { email: user.email, isAdmin } : null;
  const c = cohortFacts(s);
  const waText = encodeURIComponent("Hi, I have a question about the AI PM course");

  return (
    <div className="public">
      <UtmCapture />
      <div className="bar">
        {s.announcement ? (
          s.announcement
        ) : (
          <>
            <b>{s.cohortLabel}</b> starts {fmtDate(c.start)}
            {c.early && `, early-bird price until ${fmtDate(s.earlyDeadline + "T12:00:00+05:30")}`}
          </>
        )}
      </div>
      <SiteNav brand={s.brand} account={account} />
      <main>{children}</main>
      <footer>
        <div className="wrap">
          <div>
            <b style={{ color: "var(--ink)" }}>{s.brand}</b>
            <br />
            Questions? <a href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a> or{" "}
            <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            <Link className="flink" href="/legal/terms">Terms</Link>
            <Link className="flink" href="/legal/privacy">Privacy</Link>
            <Link className="flink" href="/legal/refund">Refund policy</Link>
            {!account && <Link className="flink" href="/login?next=/admin">Instructor login</Link>}
            {account?.isAdmin && <Link className="flink" href="/admin">Instructor dashboard</Link>}
          </div>
        </div>
      </footer>
      <div className="mbar">
        <div className="price-mini">
          <b>{inr(c.priceNow)}</b>
          <span>{c.seatsLeft} seats left{c.early ? ", early-bird" : ""}</span>
        </div>
        <a className="wa-ico" href={`https://wa.me/${s.whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer" aria-label="Ask a question on WhatsApp">
          <WaIcon />
        </a>
        <Link className="btn primary sm" href="/apply">Apply now</Link>
      </div>
    </div>
  );
}
