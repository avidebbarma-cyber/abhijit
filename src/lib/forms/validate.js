// Small validation helpers shared by the public forms (run on the server).

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function text(fd, name, { max = 200, required = true } = {}) {
  const v = String(fd.get(name) ?? "").trim();
  if (required && !v) throw new FormError(`Please fill in ${labelFor(name)}.`);
  if (v.length > max) throw new FormError(`${capitalize(labelFor(name))} is too long (max ${max} characters).`);
  return v;
}

export function email(fd, name = "email") {
  const v = text(fd, name, { max: 254 }).toLowerCase();
  if (!EMAIL.test(v)) throw new FormError("Please enter a valid email address.");
  return v;
}

export function phone(fd, name = "phone") {
  const v = text(fd, name, { max: 25 });
  const digits = v.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) throw new FormError("Please enter a valid WhatsApp number with country code.");
  return v;
}

export function persona(fd) {
  const v = String(fd.get("persona") ?? "");
  if (v !== "A" && v !== "B") throw new FormError("Choose whether you're currently a PM.");
  return v;
}

export function integer(fd, name, min, max) {
  const n = Number(fd.get(name));
  if (!Number.isInteger(n) || n < min || n > max) throw new FormError(`Please enter a valid ${labelFor(name)}.`);
  return n;
}

export function url(fd, name) {
  const v = text(fd, name, { max: 300 });
  try {
    const u = new URL(v);
    if (!/^https?:$/.test(u.protocol)) throw new Error();
  } catch {
    throw new FormError(`Please enter a full link for ${labelFor(name)}, starting with https://`);
  }
  return v;
}

export function oneOf(fd, name, options, fallback = null) {
  const v = String(fd.get(name) ?? "");
  return options.includes(v) ? v : fallback;
}

export function utm(fd) {
  try {
    const raw = JSON.parse(String(fd.get("utm") || "{}"));
    const clean = {};
    for (const k of ["source", "medium", "campaign", "referrer"]) {
      if (typeof raw[k] === "string") clean[k] = raw[k].slice(0, 300);
    }
    return clean;
  } catch {
    return {};
  }
}

// Hidden "website" field: people never fill it in, simple spam bots do.
export const isBot = (fd) => String(fd.get("website") ?? "") !== "";

export class FormError extends Error {}

const LABELS = { name: "your name", phone: "your WhatsApp number", role: "your current role", years: "number of years", linkedin: "your LinkedIn profile", goal: "what you want to achieve", question: "your question", slot: "a time" };
const labelFor = (n) => LABELS[n] || n;
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
