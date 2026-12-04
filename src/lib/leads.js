import "server-only";

// Creates or updates the lead for this email and records the step reached.
// `admin` is a Supabase client with the secret key (bypasses row level security).
export async function upsertLead(admin, fields, status) {
  const email = String(fields.email || "").trim().toLowerCase();
  const at = new Date().toISOString();
  const { data: existing, error: readErr } = await admin
    .from("leads")
    .select("id, history, utm")
    .eq("email", email)
    .maybeSingle();
  if (readErr) throw readErr;

  // Only overwrite fields that were actually given.
  const patch = Object.fromEntries(Object.entries({ ...fields, email }).filter(([, v]) => v !== undefined && v !== ""));

  if (existing) {
    const { error } = await admin
      .from("leads")
      .update({ ...patch, status, history: [...(existing.history || []), { status, at }], updated_at: at })
      .eq("id", existing.id);
    if (error) throw error;
    return existing.id;
  }
  const { data, error } = await admin
    .from("leads")
    .insert({ ...patch, status, history: [{ status, at }], created_at: at, updated_at: at })
    .select("id")
    .single();
  if (error) throw error;
  return data.id;
}
