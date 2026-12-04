export function formatPrice(cents, currency = "usd") {
  if (!cents) return "Free";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(
    cents / 100,
  );
}

export function totalMinutes(lessons) {
  return lessons.reduce((sum, l) => sum + (l.duration_min || 0), 0);
}

// Only allow same-site relative paths as post-login redirects.
export function safeNextPath(next, fallback = "/dashboard") {
  if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//")) return fallback;
  return next;
}
