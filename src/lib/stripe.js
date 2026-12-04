import "server-only";
import Stripe from "stripe";

let stripe;

// Shared Stripe client, or null when STRIPE_SECRET_KEY is not set.
export function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) return null;
  stripe ??= new Stripe(process.env.STRIPE_SECRET_KEY);
  return stripe;
}
