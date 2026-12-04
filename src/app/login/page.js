import { redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import { safeNextPath } from "@/lib/format";
import LoginForm from "./LoginForm";

export const metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }) {
  const { next, error } = await searchParams;
  const nextPath = safeNextPath(next);
  if (await getUser()) redirect(nextPath);

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-bold">Sign in to AI PM Academy</h1>
      <p className="mt-2 text-slate-600">New here? Signing in creates your free account.</p>
      {error && (
        <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
          That sign-in link didn&apos;t work or has expired. Please try again.
        </p>
      )}
      <LoginForm nextPath={nextPath} />
    </div>
  );
}
