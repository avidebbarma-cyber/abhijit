import Link from "next/link";
import { getSettings } from "@/lib/settings";

export const metadata = { title: "Enroll" };

// Phase 2 replaces this with Razorpay checkout.
export default async function CheckoutPage() {
  const s = await getSettings();
  return (
    <div className="page">
      <div className="wrap narrow">
        <h1 style={{ fontSize: "clamp(2rem,4.5vw,3rem)" }}>Enrollment opens soon</h1>
        <p className="muted" style={{ fontSize: "1.1rem", margin: "14px 0 24px" }}>
          Online payment for {s.cohortLabel} isn&apos;t open yet. Apply now and we&apos;ll hold your seat and today&apos;s price for 72
          hours once you&apos;re accepted.
        </p>
        <div className="ctas">
          <Link className="btn primary" href="/apply">Apply now</Link>
          <Link className="btn ghost" href="/call">Book a call</Link>
        </div>
      </div>
    </div>
  );
}
