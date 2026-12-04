import { NextResponse } from "next/server";
import { createClient, getUser } from "@/lib/supabase/server";
import { getStripe } from "@/lib/stripe";

// The "Buy now" form posts here. Creates a Stripe Checkout Session and
// redirects the browser to Stripe's hosted payment page.
export async function POST(request) {
  const formData = await request.formData();
  const courseId = formData.get("courseId");
  const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;

  const supabase = await createClient();
  const { data: course } = await supabase
    .from("courses")
    .select("id, slug, title, summary, price_cents, currency")
    .eq("id", courseId)
    .maybeSingle();
  if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

  const user = await getUser();
  if (!user) {
    return NextResponse.redirect(`${origin}/login?next=${encodeURIComponent(`/courses/${course.slug}`)}`, 303);
  }
  if (!course.price_cents) return NextResponse.redirect(`${origin}/courses/${course.slug}`, 303);

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Payments are not configured yet (missing STRIPE_SECRET_KEY)." }, { status: 503 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: user.email,
    client_reference_id: user.id,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: course.currency,
          unit_amount: course.price_cents,
          product_data: { name: course.title, description: course.summary || undefined },
        },
      },
    ],
    metadata: { user_id: user.id, course_id: course.id },
    success_url: `${origin}/courses/${course.slug}?checkout=success`,
    cancel_url: `${origin}/courses/${course.slug}?checkout=cancelled`,
  });

  return NextResponse.redirect(session.url, 303);
}
