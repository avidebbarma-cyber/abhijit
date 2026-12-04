import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import SideNav from "@/components/SideNav";
import { getAdmin } from "@/lib/admin";
import { getSettings } from "@/lib/settings";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Instructor", robots: { index: false } };

export default async function AdminLayout({ children }) {
  const [{ user, isAdmin }, s] = await Promise.all([getAdmin(), getSettings()]);

  if (!isAdmin) {
    return (
      <>
        <AppHeader brand={s.brand} />
        <div className="page">
          <div className="wrap narrow">
            <h1 style={{ fontSize: "2.2rem" }}>Instructor area</h1>
            <p className="muted" style={{ margin: "12px 0 20px" }}>
              This area is only for the course owner and their team. You&apos;re signed in as <b>{user?.email}</b>, which isn&apos;t an
              instructor account.
            </p>
            <Link className="btn ghost" href="/">Back to the site</Link>
          </div>
        </div>
      </>
    );
  }

  const supabase = await createClient();
  const { count: pending } = await supabase.from("applications").select("id", { count: "exact", head: true }).eq("status", "Applied");

  const items = [
    ["/admin", "Overview"],
    ["/admin/leads", "Leads"],
    ["/admin/applications", `Applications${pending ? ` (${pending})` : ""}`],
    ["/admin/calls", "Calls"],
    ["/admin/settings", "Settings"],
  ];

  return (
    <>
      <AppHeader brand={s.brand} />
      <div className="shell">
        <SideNav items={items} who={<><b>Instructor</b><span className="small muted">{user.email}</span></>} />
        <div className="main">{children}</div>
      </div>
    </>
  );
}
