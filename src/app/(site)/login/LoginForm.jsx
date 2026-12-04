"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm({ nextPath }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [message, setMessage] = useState("");

  async function sendLink(e) {
    e.preventDefault();
    setStatus("sending");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      // Built here (not during render) because `window` only exists in the browser.
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}` },
    });
    if (error) {
      setStatus("error");
      setMessage(error.message);
    } else {
      setStatus("sent");
    }
  }

  if (status === "sent") {
    return (
      <div className="ok">
        <h3>Check your email</h3>
        <p style={{ marginTop: 8 }}>We sent a login link to <b>{email}</b>. Open it on this device to continue.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={sendLink}>
      <label className="f">Email<input type="email" name="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <div className="err" aria-live="polite">{status === "error" ? message : ""}</div>
      <button className="btn primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Email me a login link"}
      </button>
    </form>
  );
}
