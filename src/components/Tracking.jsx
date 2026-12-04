"use client";

import { useEffect } from "react";

// Remembers where a visitor came from (UTM tags) and which path they picked,
// so the forms can save it with their details.
export function UtmCapture() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem("utm")) return;
      const q = new URLSearchParams(location.search);
      sessionStorage.setItem(
        "utm",
        JSON.stringify({
          source: q.get("utm_source") || "direct",
          medium: q.get("utm_medium") || "",
          campaign: q.get("utm_campaign") || "",
          referrer: document.referrer || "",
        }),
      );
    } catch {}
  }, []);
  return null;
}

export function RememberPersona({ persona }) {
  useEffect(() => {
    try {
      sessionStorage.setItem("persona", persona);
    } catch {}
  }, [persona]);
  return null;
}

export function readTracking() {
  try {
    return {
      utm: JSON.parse(sessionStorage.getItem("utm") || "{}"),
      persona: sessionStorage.getItem("persona") || "",
    };
  } catch {
    return { utm: {}, persona: "" };
  }
}
