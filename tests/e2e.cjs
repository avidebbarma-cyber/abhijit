// Browser tests for the whole site. Needs the local Supabase running and the app on
// http://localhost:3000 (npm run build && npm start). Run: npm run test:e2e
// Uses Playwright (`npm i -D playwright && npx playwright install chromium` on a laptop;
// preinstalled in Claude Code cloud sessions). Screenshots go to tests/output/.
const { chromium } = require("playwright");
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "output");
fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.BASE_URL || "http://localhost:3000";
const MAIL = "http://127.0.0.1:54324";
const envFile = path.join(__dirname, "..", ".env.local");
const env = fs.existsSync(envFile) ? fs.readFileSync(envFile, "utf8") : "";
const PUBLISHABLE_KEY = env.match(/NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=(\S+)/)?.[1];
const API = env.match(/NEXT_PUBLIC_SUPABASE_URL=(\S+)/)?.[1] || "http://127.0.0.1:54321";
const sql = (q) => execSync(`PGPASSWORD=postgres psql -h 127.0.0.1 -p 54322 -U postgres -tA -c "${q}"`).toString().trim();
const check = (cond, msg) => { if (!cond) throw new Error("FAILED: " + msg); console.log("ok -", msg); };
const T = Date.now();

async function magicLogin(page, email, next) {
  await page.goto(`${BASE}/login?next=${encodeURIComponent(next)}`);
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByRole("button", { name: /login link/ }).click();
  await page.getByText("Check your email").waitFor();
  let link;
  for (let i = 0; i < 20 && !link; i++) {
    await new Promise((r) => setTimeout(r, 500));
    const list = await (await fetch(`${MAIL}/api/v1/search?query=${encodeURIComponent("to:" + email)}`)).json();
    if (list.messages?.length) {
      const msg = await (await fetch(`${MAIL}/api/v1/message/${list.messages[0].ID}`)).json();
      link = msg.Text.match(/https?:\/\/\S+verify\S+/)?.[0];
    }
  }
  await page.goto(link.replace(/&amp;/g, "&"));
}
const navText = async (p) => (await p.locator("header.top nav").innerText()).replace(/\s+/g, " ");

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

  // Home
  await page.goto(BASE + "/?utm_source=linkedin&utm_campaign=launch");
  check(await page.getByRole("heading", { name: /Learn to build and ship AI products/ }).isVisible(), "home renders");
  check((await page.locator(".note").count()) === 8, "8 sticky notes");
  await page.locator(".note").first().click();
  check(await page.locator(".note.flipped").count() === 1, "note flips on click");
  await page.screenshot({ path: `${OUT}/1-home.png`, fullPage: true });

  // Persona page
  await page.goto(BASE + "/for/switch");
  check(await page.getByRole("heading", { name: /Move into product management/ }).isVisible(), "persona B landing");

  // Apply (persona pre-selected from /for/switch)
  await page.goto(BASE + "/apply");
  check(await page.locator('input[name=persona][value=B]').isChecked(), "persona pre-selected on apply");
  await page.getByLabel("Full name").fill("Priya Sharma");
  await page.getByLabel("Email", { exact: true }).fill(`priya${T}@example.com`);
  await page.getByLabel(/WhatsApp number/).fill("+91 98765 43210");
  await page.getByLabel("Current role").fill("Data Analyst");
  await page.getByLabel("Years of experience").fill("4");
  await page.getByLabel("LinkedIn profile").fill("https://linkedin.com/in/priya");
  await page.getByLabel(/What do you want to achieve/).fill("Move into an AI PM role at a product company.");
  await page.getByRole("button", { name: "Submit application" }).click();
  await page.getByText("Application received.").waitFor();
  check(true, "application submitted");
  await page.screenshot({ path: `${OUT}/2-apply-done.png` });

  // Server-side validation: bad LinkedIn URL via direct form (bypass browser validation)
  await page.goto(BASE + "/apply");
  await page.evaluate(() => document.querySelector("form").setAttribute("novalidate", ""));
  await page.getByText("Yes, I'm a PM").click();
  await page.getByLabel("Full name").fill("X");
  await page.getByLabel("Email", { exact: true }).fill("bad-email");
  await page.getByRole("button", { name: "Submit application" }).click();
  await page.getByText("Please enter a valid email address.").waitFor();
  check(true, "server rejects invalid email");

  // Masterclass
  await page.goto(BASE + "/masterclass");
  await page.getByLabel("Full name").fill("Rahul Verma");
  await page.getByLabel("Email", { exact: true }).fill(`rahul${T}@example.com`);
  await page.getByLabel(/WhatsApp number/).fill("+91 90000 11111");
  await page.getByText("Yes, I'm a PM").click();
  await page.getByRole("button", { name: "Register for free" }).click();
  await page.getByText("You're registered.").waitFor();
  check(true, "masterclass registration");

  // Call booking
  await page.goto(BASE + "/call");
  await page.locator('.slots .choice').nth(2).click();
  await page.getByLabel("Full name").fill("Rahul Verma");
  await page.getByLabel("Email", { exact: true }).fill(`rahul${T}@example.com`);
  await page.getByLabel(/WhatsApp number/).fill("+91 90000 11111");
  await page.getByText("Yes, I'm a PM").click();
  await page.getByLabel(/main question/).fill("Is this right for a PM with 3 years experience?");
  await page.getByRole("button", { name: "Book this call" }).click();
  await page.getByText(/Call booked for/).waitFor();
  check(true, "call booked");

  // DB checks
  check(sql(`select status from leads where email='rahul${T}@example.com'`) === "Call booked", "lead status advanced to Call booked");
  check(sql(`select jsonb_array_length(history) from leads where email='rahul${T}@example.com'`) === "2", "lead history has 2 steps");
  check(sql(`select utm->>'source' from leads where email='priya${T}@example.com'`) === "linkedin", "UTM source saved");

  // Anonymous cannot read leads through the API
  const anon = await (await fetch(`${API}/rest/v1/leads?select=*`, { headers: { apikey: PUBLISHABLE_KEY } })).json();
  check(Array.isArray(anon) && anon.length === 0, "anonymous API sees no leads");

  // Admin: non-admin gets refused
  const adminEmail = `owner${T}@example.com`;
  await magicLogin(page, adminEmail, "/admin");
  await page.waitForURL(/\/admin/);
  check(await page.getByText("isn't an instructor account").isVisible(), "non-admin refused");
  sql(`update profiles set role='admin' where id=(select id from auth.users where email='${adminEmail}')`);
  await page.reload();
  check(await page.getByRole("heading", { name: "Overview" }).isVisible(), "admin overview after granting role");
  await page.screenshot({ path: `${OUT}/3-admin-overview.png`, fullPage: true });

  await page.goto(BASE + "/admin/applications");
  await page.getByRole("button", { name: "Accept" }).first().click();
  await page.getByText(/held until/).waitFor();
  check(sql(`select status from leads where email='priya${T}@example.com'`) === "Accepted", "accepting updates application and lead");
  await page.screenshot({ path: `${OUT}/4-admin-apps.png`, fullPage: true });

  await page.goto(BASE + "/admin/leads");
  check((await page.locator("tbody tr").count()) >= 2, "leads table lists leads");
  await page.screenshot({ path: `${OUT}/5-admin-leads.png`, fullPage: true });

  await page.goto(BASE + "/admin/settings");
  await page.getByLabel("Instructor name").fill("Test Instructor");
  await page.getByLabel("Seat cap").fill("25");
  await page.getByRole("button", { name: "Save settings" }).click();
  await page.getByText("Settings saved.").waitFor();
  await page.goto(BASE + "/");
  check(await page.getByText("Test Instructor").first().isVisible(), "settings change shows on site");
  check(await page.getByText("25 of 25 seats left").isVisible(), "seat cap updated on site");

  // Dark mode toggle
  await page.locator(".theme-btn").first().click(); await page.locator(".theme-btn").first().click();
  check((await page.evaluate(() => document.documentElement.getAttribute("data-theme"))) === "dark", "dark mode toggles");
  await page.screenshot({ path: `${OUT}/6-home-dark.png` });

  // Phone widths
  const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
  for (const p of ["/", "/apply", "/call", "/masterclass", "/legal/refund"]) {
    await phone.goto(BASE + p);
    check(!(await phone.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)), `no horizontal scroll on phone: ${p}`);
  }
  await phone.goto(BASE + "/"); await phone.screenshot({ path: `${OUT}/7-phone.png`, fullPage: false });

  // Header buttons depend on who is signed in
  const mk = async (w = 1360) => { const c = await browser.newContext({ viewport: { width: w, height: 900 } }); const p = await c.newPage(); p.on("pageerror", (e) => errors.push(e.message)); return p; };
  let p = await mk();
  await p.goto(BASE + "/");
  let t = await navText(p);
  check(/Log in/.test(t) && /Apply now/.test(t) && !/Log out|My portal|Dashboard/.test(t), "logged out: Log in + Apply now");
  await p.getByRole("link", { name: "Log in", exact: true }).click();
  await p.getByRole("heading", { name: "Student login" }).waitFor();
  check(true, "Log in opens the login page");
  await magicLogin(p, `stud${T}@example.com`, "/app");
  await p.waitForURL(/\/app$/);
  t = await navText(p);
  check(/My portal/.test(t) && /Log out/.test(t) && !/Log in|Dashboard/.test(t), "student: My portal + Log out");
  check(!(await p.locator("footer").innerText()).includes("Instructor"), "student: no instructor link in footer");
  await p.getByRole("button", { name: "Log out" }).first().click();
  await p.waitForURL(BASE + "/");
  check(/Log in/.test(await navText(p)), "after Log out the header shows Log in");
  // `page` is still signed in as the admin from above
  await page.goto(BASE + "/");
  t = await navText(page);
  check(/Dashboard/.test(t) && /Log out/.test(t) && !/Log in|My portal/.test(t), "admin: Dashboard + Log out");
  check((await page.locator("footer").innerText()).includes("Instructor dashboard"), "admin: footer links to dashboard");

  check(errors.length === 0, "no browser errors " + errors.join(" | "));
  await browser.close();
  console.log("\nAll checks passed.");
})().catch((e) => { console.error(e.message); process.exit(1); });
