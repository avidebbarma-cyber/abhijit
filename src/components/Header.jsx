import Link from "next/link";
import { getUser } from "@/lib/supabase/server";

export default async function Header() {
  const user = await getUser();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="text-lg font-bold text-brand-700">
          AI PM Academy
        </Link>
        <div className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-slate-600">
          <Link href="/courses" className="hover:text-ink">Courses</Link>
          {user && <Link href="/dashboard" className="hover:text-ink">My learning</Link>}
          {user && <Link href="/interview" className="hover:text-ink">Mock interview</Link>}
        </div>
        {user ? (
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-slate-500 sm:inline">{user.email}</span>
            <form action="/auth/signout" method="post">
              <button className="rounded-md border border-slate-300 px-3 py-1.5 hover:bg-slate-100">
                Sign out
              </button>
            </form>
          </div>
        ) : (
          <Link
            href="/login"
            className="rounded-md bg-brand-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Sign in
          </Link>
        )}
      </nav>
    </header>
  );
}
