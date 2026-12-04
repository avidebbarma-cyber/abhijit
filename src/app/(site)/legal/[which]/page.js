import Link from "next/link";
import { notFound } from "next/navigation";
import { getSettings } from "@/lib/settings";

const TITLES = { terms: "Terms of service", privacy: "Privacy policy", refund: "Refund policy" };

export async function generateMetadata({ params }) {
  const { which } = await params;
  return { title: TITLES[which] ?? "Legal" };
}

export default async function LegalPage({ params }) {
  const { which } = await params;
  if (!TITLES[which]) notFound();
  const s = await getSettings();
  const mail = <a href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a>;

  const body = {
    refund: (
      <p>
        You can get a full refund if you ask within the first {s.refundDays} days after the cohort starts. Email {mail} from the address you
        enrolled with. Refunds reach your original payment method within 5 to 7 working days. After the refund window you can move to a later
        cohort once, at no cost.
      </p>
    ),
    privacy: (
      <p>
        We collect your name, email, phone number and the answers you give in forms so we can run the course and contact you about it. We
        don&apos;t sell your data. You can ask us to delete your data at any time by emailing {mail}. This draft should be reviewed against
        India&apos;s Digital Personal Data Protection Act, 2023 before launch.
      </p>
    ),
    terms: (
      <p>
        Enrollment gives you access to live sessions, recordings and course materials for your cohort. Course materials are for your
        personal use. Live sessions are recorded. Please be respectful in sessions and community spaces. This is a draft for legal review
        before launch.
      </p>
    ),
  }[which];

  return (
    <div className="page">
      <div className="wrap narrow legal">
        <h1 style={{ fontSize: "2.4rem" }}>{TITLES[which]}</h1>
        {body}
        <Link className="btn ghost sm" href="/">Back to the homepage</Link>
      </div>
    </div>
  );
}
