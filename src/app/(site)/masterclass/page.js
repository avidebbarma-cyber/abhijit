import MasterclassForm from "./MasterclassForm";
import { calendarLink, fmtDay, fmtTime } from "@/lib/format";
import { getSettings } from "@/lib/settings";

export async function generateMetadata() {
  const s = await getSettings();
  return { title: `Free masterclass: ${s.masterclassTitle}` };
}

export default async function MasterclassPage() {
  const s = await getSettings();
  const when = new Date(`${s.masterclassDate}:00+05:30`);
  const cal = calendarLink(s.masterclassTitle, when, 75, "Free live masterclass. The join link will be emailed to you.");

  return (
    <div className="page">
      <div className="wrap two">
        <div>
          <h1 style={{ fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>{s.masterclassTitle}</h1>
          <p className="muted" style={{ fontSize: "1.15rem", margin: "16px 0 24px" }}>
            A free live class on {fmtDay(when)} at {fmtTime(when)} IST, 75 minutes, with live Q&amp;A.
          </p>
          <h3 style={{ marginBottom: 8 }}>You&apos;ll learn</h3>
          <ul>
            <li>How AI features actually get scoped, built and evaluated</li>
            <li>A live build: a small AI prototype from scratch</li>
            <li>The skills hiring managers look for in AI PMs</li>
            <li>How the 8-week cohort works, if you want to go further</li>
          </ul>
        </div>
        <div className="card">
          <MasterclassForm calendarUrl={cal} />
        </div>
      </div>
    </div>
  );
}
