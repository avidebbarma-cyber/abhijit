"use client";

import { useActionState } from "react";
import { ContactFields, FormError, HiddenFields, PersonaField, SubmitButton } from "@/components/FormBits";
import { calendarLink, fmtDay, fmtTime } from "@/lib/format";
import { bookCall } from "../form-actions";

export default function CallForm({ slots }) {
  const [state, action] = useActionState(bookCall, null);

  if (state?.ok) {
    return (
      <div className="ok">
        <h3>Call booked for {fmtDay(state.slot)} at {fmtTime(state.slot)} IST.</h3>
        <p style={{ margin: "8px 0 14px" }}>We&apos;ll confirm on {state.email} and WhatsApp.</p>
        <a className="btn primary sm" href={calendarLink("15-minute call: AI PM course", state.slot, 15, state.question)} target="_blank" rel="noopener noreferrer">
          Add to calendar
        </a>
      </div>
    );
  }

  return (
    <form className="form" action={action}>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 500, marginBottom: 10 }}>Pick a time (IST)</legend>
        <div className="slots choices">
          {slots.map((x, i) => (
            <label key={x} className="choice">
              <input type="radio" name="slot" value={x} required={i === 0} />
              <span>{fmtDay(x)}<br /><b>{fmtTime(x)}</b></span>
            </label>
          ))}
        </div>
      </fieldset>
      <ContactFields />
      <PersonaField />
      <label className="f">What&apos;s your main question?<textarea name="question" maxLength={1000} required /></label>
      <HiddenFields />
      <FormError state={state} />
      <SubmitButton pendingText="Booking…">Book this call</SubmitButton>
    </form>
  );
}
