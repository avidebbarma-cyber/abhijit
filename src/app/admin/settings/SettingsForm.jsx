"use client";

import { useActionState } from "react";
import { SubmitButton } from "@/components/FormBits";
import { saveSettings } from "../actions";

export default function SettingsForm({ s }) {
  const [state, action] = useActionState(saveSettings, null);
  const f = (k, label, type = "text", hint = "") => (
    <label className="f">
      {label}{hint && <> <span className="hint">{hint}</span></>}
      <input type={type} name={k} defaultValue={s[k]} required={type !== "text" || k === "brand"} />
    </label>
  );

  return (
    <form className="form" action={action} style={{ marginTop: 20 }}>
      <div className="panel"><h3>Brand and instructor</h3><div className="form">
        <div className="row">{f("brand", "Course name")}{f("instructorName", "Instructor name")}</div>
        <div className="row">{f("instructorRole", "Instructor title")}{f("instructorLinkedin", "LinkedIn URL", "url")}</div>
        <div className="row">{f("contactEmail", "Contact email", "email")}{f("whatsapp", "WhatsApp number", "text", "Digits only, with country code")}</div>
      </div></div>
      <div className="panel"><h3>Cohort</h3><div className="form">
        <div className="row">{f("cohortLabel", "Cohort name")}{f("startDate", "Start date (a Saturday)", "date")}</div>
        <div className="row">{f("schedule", "Live schedule")}{f("officeHours", "Office hours")}</div>
        <div className="row">{f("seats", "Seat cap", "number")}{f("weeklyHours", "Weekly time commitment")}</div>
        <div className="row">
          {f("community", "Community platform")}
          <label className="f">Unlock all modules at once
            <select name="unlockAll" defaultValue={s.unlockAll ? "1" : ""}>
              <option value="">No, weekly</option>
              <option value="1">Yes</option>
            </select>
          </label>
        </div>
      </div></div>
      <div className="panel"><h3>Pricing</h3><div className="form">
        <div className="row">{f("price", "Full price (₹, before GST)", "number")}{f("earlyPrice", "Early-bird price (₹)", "number")}</div>
        <div className="row">{f("earlyDeadline", "Early-bird deadline", "date")}{f("installments", "Number of installments", "number")}</div>
        <div className="row">{f("refundDays", "Refund window (days)", "number")}{f("gstRate", "GST rate (%)", "number")}</div>
        {f("coupons", "Coupons", "text", "CODE:percent, comma separated, e.g. FOUNDING10:10")}
      </div></div>
      <div className="panel"><h3>Masterclass and announcements</h3><div className="form">
        <div className="row">{f("masterclassTitle", "Masterclass title")}{f("masterclassDate", "Masterclass date and time (IST)", "datetime-local")}</div>
        {f("announcement", "Announcement bar", "text", "Leave empty to show the cohort date automatically")}
      </div></div>
      {state?.ok && <p className="ok" role="status">Settings saved.</p>}
      {state && !state.ok && <p className="err" role="alert">{state.error}</p>}
      <div><SubmitButton pendingText="Saving…">Save settings</SubmitButton></div>
    </form>
  );
}
