"use client";

import { useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { readTracking } from "./Tracking";

export function ContactFields() {
  return (
    <>
      <div className="row">
        <label className="f">Full name<input type="text" name="name" autoComplete="name" maxLength={120} required /></label>
        <label className="f">Email<input type="email" name="email" autoComplete="email" required /></label>
      </div>
      <label className="f">
        WhatsApp number <span className="hint">With country code, for session reminders</span>
        <input type="tel" name="phone" autoComplete="tel" placeholder="+91 98765 43210" required />
      </label>
    </>
  );
}

// "Are you currently a PM?" — pre-selected from the path the visitor picked.
export function PersonaField() {
  const [value, setValue] = useState("");
  useEffect(() => {
    const p = readTracking().persona;
    if (p === "A" || p === "B") setValue(p);
  }, []);
  function pick(v) {
    setValue(v);
    try {
      sessionStorage.setItem("persona", v);
    } catch {}
  }
  return (
    <div className="f">
      <span style={{ fontWeight: 500, fontSize: ".95rem" }}>Are you currently a product manager?</span>
      <div className="choices" role="radiogroup">
        <label className="choice">
          <input type="radio" name="persona" value="A" checked={value === "A"} onChange={() => pick("A")} required />
          <span>Yes, I&apos;m a PM</span>
        </label>
        <label className="choice">
          <input type="radio" name="persona" value="B" checked={value === "B"} onChange={() => pick("B")} />
          <span>No, I&apos;m moving into PM</span>
        </label>
      </div>
    </div>
  );
}

export function ConsentField() {
  return (
    <label className="f" style={{ display: "flex", gap: 10, alignItems: "flex-start", fontWeight: 400 }}>
      <input type="checkbox" name="consent" style={{ marginTop: 5 }} />
      <span>Send me course updates on email and WhatsApp. You can opt out anytime.</span>
    </label>
  );
}

// Hidden extras every lead form sends: UTM source and a spam trap.
export function HiddenFields() {
  const [utm, setUtm] = useState("{}");
  useEffect(() => setUtm(JSON.stringify(readTracking().utm)), []);
  return (
    <>
      <input type="hidden" name="utm" value={utm} />
      <label className="hp" aria-hidden="true">
        Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </>
  );
}

export function SubmitButton({ children, pendingText = "Saving…" }) {
  const { pending } = useFormStatus();
  return (
    <button className="btn primary" type="submit" disabled={pending}>
      {pending ? pendingText : children}
    </button>
  );
}

export function FormError({ state }) {
  return (
    <div className="err" aria-live="polite">
      {state && !state.ok ? state.error : ""}
    </div>
  );
}
