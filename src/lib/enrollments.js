import "server-only";

// Turns a paid Stripe Checkout Session into an enrollment.
// `admin` is a Supabase client that bypasses row level security.
// Safe to call twice for the same session (Stripe can resend events).
export async function enrollFromCheckoutSession(admin, session) {
  const userId = session.metadata?.user_id;
  const courseId = session.metadata?.course_id;
  if (session.payment_status !== "paid" || !userId || !courseId) {
    return { enrolled: false, reason: "not paid or missing metadata" };
  }
  const { error } = await admin
    .from("enrollments")
    .upsert(
      { user_id: userId, course_id: courseId, source: "stripe", stripe_session_id: session.id },
      { onConflict: "user_id,course_id", ignoreDuplicates: true },
    );
  if (error) throw error;
  return { enrolled: true };
}
