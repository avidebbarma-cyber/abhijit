import "server-only";
import { createClient, getUser } from "@/lib/supabase/server";

// Returns { user, isAdmin }. Admin = profiles.role is 'admin'.
export async function getAdmin() {
  const user = await getUser();
  if (!user) return { user: null, isAdmin: false };
  const supabase = await createClient();
  const { data } = await supabase.rpc("is_admin");
  return { user, isAdmin: data === true };
}

export async function requireAdmin() {
  const a = await getAdmin();
  if (!a.isAdmin) throw new Error("Not allowed");
  return a;
}
