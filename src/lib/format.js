const TZ = "Asia/Kolkata";

export const inr = (n) => "₹" + Math.round(Number(n) || 0).toLocaleString("en-IN");

export const fmtDate = (d) => {
  const x = new Date(d);
  return isNaN(x) ? "" : x.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: TZ });
};
export const fmtDay = (d) => new Date(d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: TZ });
export const fmtTime = (d) => new Date(d).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: TZ });

export const initials = (name) =>
  String(name || "").split(" ").filter(Boolean).map((x) => x[0]).join("").slice(0, 2).toUpperCase();

// Google Calendar "add event" link.
export function calendarLink(title, start, mins, details = "") {
  const st = new Date(start);
  const en = new Date(st.getTime() + mins * 60000);
  const f = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${f(st)}/${f(en)}&details=${encodeURIComponent(details)}`;
}

// Only allow same-site relative paths as post-login redirects.
export function safeNextPath(next, fallback = "/") {
  if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//")) return fallback;
  return next;
}
