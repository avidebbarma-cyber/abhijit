"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ConsentField, ContactFields, FormError, HiddenFields, PersonaField, SubmitButton } from "@/components/FormBits";
import { submitApplication } from "../form-actions";

export default function ApplyForm() {
  const [state, action] = useActionState(submitApplication, null);

  if (state?.ok) {
    return (
      <div className="ok">
        <h3>Application received.</h3>
        <p style={{ marginTop: 8 }}>
          Thanks, {state.firstName}. You&apos;ll hear back within 48 hours on email and WhatsApp. Meanwhile, the free masterclass is a good
          preview of how the course is taught.
        </p>
        <Link className="btn ghost sm" href="/masterclass">See the masterclass</Link>
      </div>
    );
  }

  return (
    <form className="form" action={action}>
      <ContactFields />
      <PersonaField />
      <div className="row">
        <label className="f">Current role<input type="text" name="role" placeholder="e.g. Product Manager, Data Analyst" maxLength={120} required /></label>
        <label className="f">Years of experience<input type="number" name="years" min="0" max="60" required /></label>
      </div>
      <label className="f">LinkedIn profile<input type="url" name="linkedin" placeholder="https://linkedin.com/in/…" required /></label>
      <label className="f">
        What do you want to achieve in these 8 weeks? <span className="hint">500 characters max</span>
        <textarea name="goal" maxLength={500} required />
      </label>
      <div className="f">
        <span>How comfortable are you with technical topics?</span>
        <div className="choices">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="choice">
              <input type="radio" name="tech" value={n} defaultChecked={n === 3} />
              <span>{n}{n === 1 ? " Not at all" : n === 5 ? " Very" : ""}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="row">
        <label className="f">
          How did you hear about us?
          <select name="heard" defaultValue="">
            <option value="">Choose one</option>
            {["LinkedIn", "Friend or colleague", "Google", "YouTube", "Instagram", "Masterclass", "Other"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label className="f">
          Is your company paying?
          <select name="sponsored" defaultValue="no">
            <option value="no">No</option>
            <option value="yes">Yes</option>
            <option value="maybe">Maybe</option>
          </select>
        </label>
      </div>
      <ConsentField />
      <HiddenFields />
      <FormError state={state} />
      <SubmitButton pendingText="Submitting…">Submit application</SubmitButton>
    </form>
  );
}
