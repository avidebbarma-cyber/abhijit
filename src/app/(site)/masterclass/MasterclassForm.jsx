"use client";

import { useActionState } from "react";
import { ConsentField, ContactFields, FormError, HiddenFields, PersonaField, SubmitButton } from "@/components/FormBits";
import { registerMasterclass } from "../form-actions";

export default function MasterclassForm({ calendarUrl }) {
  const [state, action] = useActionState(registerMasterclass, null);

  if (state?.ok) {
    return (
      <div className="ok">
        <h3>You&apos;re registered.</h3>
        <p style={{ margin: "8px 0 14px" }}>
          We&apos;ll send the join link to {state.email} before the class. Add it to your calendar so you don&apos;t miss it.
        </p>
        <a className="btn primary sm" href={calendarUrl} target="_blank" rel="noopener noreferrer">Add to Google Calendar</a>
      </div>
    );
  }

  return (
    <>
      <h3 style={{ marginBottom: 16 }}>Save your seat</h3>
      <form className="form" action={action}>
        <ContactFields />
        <PersonaField />
        <ConsentField />
        <HiddenFields />
        <FormError state={state} />
        <SubmitButton pendingText="Registering…">Register for free</SubmitButton>
      </form>
    </>
  );
}
