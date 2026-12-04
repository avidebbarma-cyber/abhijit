const LEAD = { Paid: "good", Accepted: "acc", Applied: "acc", "Call booked": "acc", "Checkout started": "warn", Refunded: "bad", Lost: "bad", "Not a fit": "bad", Waitlisted: "warn", Enrolled: "good" };

export default function Pill({ status }) {
  return <span className={`pill ${LEAD[status] || ""}`}>{status}</span>;
}
