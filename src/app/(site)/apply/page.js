import ApplyForm from "./ApplyForm";
import { getSettings } from "@/lib/settings";

export const metadata = { title: "Apply" };

export default async function ApplyPage() {
  const s = await getSettings();
  return (
    <div className="page">
      <div className="wrap narrow">
        <h1 style={{ fontSize: "clamp(2rem,4.5vw,3rem)" }}>Apply for {s.cohortLabel}</h1>
        <p className="muted" style={{ fontSize: "1.1rem", margin: "14px 0 28px" }}>
          Takes about 3 minutes. You&apos;ll hear back within 48 hours, and if you&apos;re accepted your price is held for 72 hours.
        </p>
        <div className="card"><ApplyForm /></div>
      </div>
    </div>
  );
}
