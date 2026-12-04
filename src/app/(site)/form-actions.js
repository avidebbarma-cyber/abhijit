"use server";

import { createAdminClient } from "@/lib/supabase/server";
import { upsertLead } from "@/lib/leads";
import { FormError, email, integer, isBot, oneOf, persona, phone, text, url, utm } from "@/lib/forms/validate";

// Each action returns { ok: true, ... } or { ok: false, error }.
async function run(fn) {
  try {
    return { ok: true, ...(await fn()) };
  } catch (err) {
    if (err instanceof FormError) return { ok: false, error: err.message };
    console.error(err);
    return { ok: false, error: "Something went wrong saving this. Check your connection and try again." };
  }
}

function contact(fd) {
  return {
    name: text(fd, "name", { max: 120 }),
    email: email(fd),
    phone: phone(fd),
    persona: persona(fd),
  };
}

export async function registerMasterclass(_prev, fd) {
  return run(async () => {
    const c = contact(fd);
    if (isBot(fd)) return { email: c.email };
    await upsertLead(createAdminClient(), { ...c, consent: fd.get("consent") === "on", utm: utm(fd) }, "Masterclass registered");
    return { email: c.email };
  });
}

export async function submitApplication(_prev, fd) {
  return run(async () => {
    const c = contact(fd);
    const app = {
      ...c,
      role: text(fd, "role", { max: 120 }),
      years: integer(fd, "years", 0, 60),
      linkedin: url(fd, "linkedin"),
      goal: text(fd, "goal", { max: 500 }),
      tech: integer(fd, "tech", 1, 5),
      heard: text(fd, "heard", { max: 60, required: false }) || null,
      sponsored: oneOf(fd, "sponsored", ["no", "yes", "maybe"], "no"),
    };
    if (isBot(fd)) return { firstName: c.name.split(" ")[0] };
    const admin = createAdminClient();
    const leadId = await upsertLead(admin, { ...c, role: app.role, consent: fd.get("consent") === "on", utm: utm(fd) }, "Applied");
    const { error } = await admin.from("applications").insert({ ...app, lead_id: leadId });
    if (error) throw error;
    return { firstName: c.name.split(" ")[0] };
  });
}

export async function bookCall(_prev, fd) {
  return run(async () => {
    const slot = text(fd, "slot", { max: 40 });
    const when = new Date(slot);
    if (isNaN(when) || when < new Date()) throw new FormError("Pick a time for the call.");
    const c = contact(fd);
    const question = text(fd, "question", { max: 1000 });
    if (isBot(fd)) return { slot: when.toISOString(), email: c.email };
    const admin = createAdminClient();
    const leadId = await upsertLead(admin, { ...c, utm: utm(fd) }, "Call booked");
    const { error } = await admin.from("call_bookings").insert({ ...c, slot: when.toISOString(), question, lead_id: leadId });
    if (error) throw error;
    return { slot: when.toISOString(), email: c.email, question };
  });
}
