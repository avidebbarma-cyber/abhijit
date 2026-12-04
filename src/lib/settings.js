import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

// Defaults for every setting. Admin → Settings saves overrides to the
// site_settings table; anything not saved falls back to these.
export const DEFAULTS = {
  brand: "AI PM Cohort",
  instructorName: "Your Name",
  instructorRole: "Product Manager and AI builder",
  instructorLinkedin: "https://www.linkedin.com/",
  cohortLabel: "Cohort 1 (founding cohort)",
  startDate: "2026-11-07",
  schedule: "Saturdays and Sundays, 10:00 to 12:30 IST",
  officeHours: "Wednesdays, 20:00 to 21:00 IST",
  weeklyHours: "6 to 8 hours a week",
  seats: 30,
  price: 39999,
  earlyPrice: 29999,
  earlyDeadline: "2026-10-25",
  installments: 3,
  refundDays: 7,
  gstRate: 18,
  masterclassTitle: "How PMs actually ship AI features",
  masterclassDate: "2026-10-18T11:00",
  announcement: "",
  contactEmail: "hello@example.com",
  whatsapp: "910000000000",
  community: "Discord",
  coupons: "FOUNDING10:10",
  unlockAll: false,
};

export const NUMBER_KEYS = Object.keys(DEFAULTS).filter((k) => typeof DEFAULTS[k] === "number");

export const getSettings = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase.from("site_settings").select("data").eq("id", 1).maybeSingle();
  return { ...DEFAULTS, ...(data?.data ?? {}) };
});

// IST date helpers: cohort dates are entered as plain dates in India time.
const IST = "+05:30";
export const istDate = (ymd, time = "00:00") => new Date(`${ymd}T${time}:00${IST}`);

// Facts derived from settings that many pages show.
export function cohortFacts(s, now = new Date(), seatsSold = 0) {
  const early = now <= istDate(s.earlyDeadline, "23:59");
  const priceNow = early ? Number(s.earlyPrice) : Number(s.price);
  const start = istDate(s.startDate);
  const daysToEarlyEnd = Math.max(0, Math.ceil((istDate(s.earlyDeadline, "23:59") - now) / 864e5));
  return {
    early,
    priceNow,
    start,
    daysToEarlyEnd,
    seatsSold,
    seatsLeft: Math.max(0, Number(s.seats) - seatsSold),
    shortLabel: String(s.cohortLabel).split(" (")[0],
  };
}

export function parseCoupons(str) {
  const map = {};
  String(str || "").split(",").forEach((p) => {
    const [k, v] = p.split(":");
    if (k && v && Number(v) > 0 && Number(v) <= 100) map[k.trim().toUpperCase()] = Number(v);
  });
  return map;
}
