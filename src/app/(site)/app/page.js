import Link from "next/link";
import { getAdmin } from "@/lib/admin";
import { getSettings } from "@/lib/settings";
import { fmtDate } from "@/lib/format";
import { cohortFacts } from "@/lib/settings";

export const metadata = { title: "Student portal" };

// Phase 2 replaces this with the full student portal.
export default async function PortalPage() {
  const [{ user, isAdmin }, s] = await Promise.all([getAdmin(), getSettings()]);
  const c = cohortFacts(s);
  return (
    <div className="page">
      <div className="wrap narrow">
        <h1 style={{ fontSize: "2.2rem" }}>Student portal</h1>
        <p className="muted" style={{ margin: "12px 0 24px" }}>
          You&apos;re signed in as {user.email}. Your portal (schedule, modules, assignments and certificate) opens once you&apos;ve
          enrolled in {s.cohortLabel}, which starts {fmtDate(c.start)}.
        </p>
        <div className="ctas">
          {isAdmin ? (
            <Link className="btn primary" href="/admin">Go to instructor dashboard</Link>
          ) : (
            <Link className="btn primary" href="/apply">Apply now</Link>
          )}
          <form action="/auth/signout" method="post"><button className="btn ghost" type="submit">Log out</button></form>
        </div>
      </div>
    </div>
  );
}
