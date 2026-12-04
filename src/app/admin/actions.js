"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";
import { DEFAULTS, NUMBER_KEYS, cohortFacts, getSettings } from "@/lib/settings";
import { upsertLead } from "@/lib/leads";
import { createAdminClient, createClient } from "@/lib/supabase/server";

const APP_STATUSES = ["Accepted", "Waitlisted", "Not a fit"];
const LEAD_STATUS_FOR = { Accepted: "Accepted", Waitlisted: "Applied", "Not a fit": "Lost" };

export async function setApplicationStatus(formData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const status = String(formData.get("status"));
  if (!APP_STATUSES.includes(status)) throw new Error("Unknown status");

  const supabase = await createClient();
  const patch = { status, reviewed_at: new Date().toISOString() };
  if (status === "Accepted") {
    patch.hold_until = new Date(Date.now() + 72 * 3600e3).toISOString();
    patch.held_price = cohortFacts(await getSettings()).priceNow;
  }
  const { data: app, error } = await supabase.from("applications").update(patch).eq("id", id).select("name, email").single();
  if (error) throw error;
  await upsertLead(createAdminClient(), { name: app.name, email: app.email }, LEAD_STATUS_FOR[status]);
  revalidatePath("/admin", "layout");
}

export async function saveSettings(_prev, formData) {
  try {
    await requireAdmin();
    const next = {};
    for (const key of Object.keys(DEFAULTS)) {
      if (key === "unlockAll") continue;
      const raw = String(formData.get(key) ?? "").trim();
      if (NUMBER_KEYS.includes(key)) {
        const n = Number(raw);
        if (raw === "" || !Number.isFinite(n) || n < 0) return { ok: false, error: `“${key}” must be a number of 0 or more.` };
        next[key] = n;
      } else {
        next[key] = raw.slice(0, 500);
      }
    }
    next.unlockAll = formData.get("unlockAll") === "1";
    if (next.installments < 1) return { ok: false, error: "Number of installments must be at least 1." };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(next.startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(next.earlyDeadline)) {
      return { ok: false, error: "Dates must look like 2026-11-07." };
    }
    const supabase = await createClient();
    const { error } = await supabase.from("site_settings").update({ data: next, updated_at: new Date().toISOString() }).eq("id", 1);
    if (error) throw error;
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (err) {
    console.error(err);
    return { ok: false, error: "Couldn't save settings. Please try again." };
  }
}
