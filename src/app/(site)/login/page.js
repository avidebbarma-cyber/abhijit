import { redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import { safeNextPath } from "@/lib/format";
import LoginForm from "./LoginForm";

export const metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }) {
  const { next, error } = await searchParams;
  const nextPath = safeNextPath(next, "/app");
  if (await getUser()) redirect(nextPath);
  const forAdmin = nextPath.startsWith("/admin");

  return (
    <div className="page">
      <div className="wrap narrow" style={{ maxWidth: 480 }}>
        <h1 style={{ fontSize: "2.2rem" }}>{forAdmin ? "Instructor login" : "Student login"}</h1>
        <p className="muted" style={{ margin: "12px 0 24px" }}>
          {forAdmin ? "Enter your instructor email." : "Enter the email you enrolled with."} We&apos;ll email you a one-time login link.
        </p>
        {error && <p className="notice" style={{ marginBottom: 16 }}>That login link didn&apos;t work or has expired. Please try again.</p>}
        <div className="card"><LoginForm nextPath={nextPath} /></div>
      </div>
    </div>
  );
}
