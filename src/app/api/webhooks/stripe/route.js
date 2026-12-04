import { createAdminClient } from "@/lib/supabase/server";
import { enrollFromCheckoutSession } from "@/lib/enrollments";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";

// Stripe calls this after a payment. The signature check proves the
// request really came from Stripe.
export async function POST(request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return new Response("Stripe is not configured", { status: 503 });

  const payload = await request.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(payload, request.headers.get("stripe-signature"), secret);
  } catch (err) {
    return new Response(`Invalid signature: ${err.message}`, { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    try {
      await enrollFromCheckoutSession(createAdminClient(), event.data.object);
    } catch (err) {
      console.error("Enrollment failed", err);
      return new Response("Enrollment failed", { status: 500 }); // Stripe will retry
    }
  }

  return Response.json({ received: true });
}
