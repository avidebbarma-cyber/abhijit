import Link from "next/link";
import ProgressBar from "@/components/ProgressBar";
import { getMyCourses } from "@/lib/courses";
import { getUser } from "@/lib/supabase/server";

export const metadata = { title: "My learning" };

export default async function DashboardPage() {
  const user = await getUser();
  const courses = await getMyCourses(user.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">My learning</h1>
      <p className="mt-1 text-slate-600">Welcome back{user.user_metadata?.full_name ? `, ${user.user_metadata.full_name}` : ""}.</p>

      {courses.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="font-semibold">You haven&apos;t enrolled in a course yet.</p>
          <Link href="/courses" className="mt-4 inline-block rounded-md bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700">
            Browse courses
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {courses.map((c) => {
            const finished = c.done === c.total && c.total > 0;
            return (
              <div key={c.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <Link href={`/courses/${c.slug}`} className="text-lg font-semibold hover:text-brand-700">
                  {c.title}
                </Link>
                <div className="mt-4">
                  <ProgressBar done={c.done} total={c.total} />
                </div>
                <div className="mt-5 flex flex-1 items-end justify-between gap-3">
                  <p className="text-sm text-slate-600">
                    {finished ? "🎉 Course complete!" : <>Next: <span className="font-medium">{c.nextLesson?.title}</span></>}
                  </p>
                  {c.nextLesson && (
                    <Link
                      href={`/learn/${c.slug}/${c.nextLesson.id}`}
                      className="shrink-0 rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                    >
                      {finished ? "Review" : c.done ? "Continue" : "Start"}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-10 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-700 p-6 text-white">
        <h2 className="text-lg font-semibold">Practice for your AI PM interview</h2>
        <p className="mt-1 text-sm text-white/80">An AI interviewer asks real AI PM questions and gives you scored feedback.</p>
        <Link href="/interview" className="mt-4 inline-block rounded-md bg-white px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50">
          Start a mock interview
        </Link>
      </div>
    </div>
  );
}
