import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { enrollFree } from "@/app/actions";
import { getCourse, isEnrolled } from "@/lib/courses";
import { formatPrice, totalMinutes } from "@/lib/format";
import { getUser } from "@/lib/supabase/server";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = await getCourse(slug);
  return { title: course?.title ?? "Course not found", description: course?.summary };
}

export default async function CoursePage({ params, searchParams }) {
  const { slug } = await params;
  const { checkout } = await searchParams;
  const course = await getCourse(slug);
  if (!course) notFound();

  const user = await getUser();
  const enrolled = await isEnrolled(user?.id, course.id);
  const firstLesson = course.lessons[0];
  const isFree = !course.price_cents;

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_340px]">
      <div>
        <Link href="/courses" className="text-sm text-brand-700 hover:underline">
          ← All courses
        </Link>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-brand-600">{course.level}</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{course.title}</h1>
        <p className="mt-3 text-lg text-slate-600">{course.summary}</p>

        <div className="mt-8">
          <Markdown>{course.description_md}</Markdown>
        </div>

        <h2 className="mt-10 text-xl font-bold">Syllabus</h2>
        <ol className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {course.lessons.map((l) => {
            const open = enrolled || l.is_preview;
            return (
              <li key={l.id} className="flex items-center gap-4 px-5 py-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                  {l.position}
                </span>
                <div className="min-w-0 flex-1">
                  {open ? (
                    <Link href={`/learn/${course.slug}/${l.id}`} className="font-medium hover:text-brand-700">
                      {l.title}
                    </Link>
                  ) : (
                    <span className="font-medium text-slate-700">{l.title}</span>
                  )}
                  <p className="text-xs text-slate-500">{l.duration_min} min</p>
                </div>
                {l.is_preview && !enrolled && (
                  <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-700">Free preview</span>
                )}
                {!open && <span aria-label="Locked" title="Enroll to unlock">🔒</span>}
              </li>
            );
          })}
        </ol>
      </div>

      <aside className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-20">
        <p className="text-3xl font-bold">{formatPrice(course.price_cents, course.currency)}</p>
        <p className="mt-1 text-sm text-slate-500">
          {course.lessons.length} lessons · {totalMinutes(course.lessons)} min · AI tutor included
        </p>

        {checkout === "success" && !enrolled && (
          <p className="mt-4 rounded-md bg-green-50 p-3 text-sm text-green-800">
            Payment received. Your access is being set up — refresh in a few seconds.
          </p>
        )}
        {checkout === "cancelled" && (
          <p className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-800">Checkout cancelled. You have not been charged.</p>
        )}

        <div className="mt-6">
          {enrolled ? (
            <Link
              href={`/learn/${course.slug}/${firstLesson.id}`}
              className="block rounded-md bg-brand-600 px-4 py-3 text-center font-semibold text-white hover:bg-brand-700"
            >
              Continue learning
            </Link>
          ) : !user ? (
            <Link
              href={`/login?next=${encodeURIComponent(`/courses/${course.slug}`)}`}
              className="block rounded-md bg-brand-600 px-4 py-3 text-center font-semibold text-white hover:bg-brand-700"
            >
              Sign in to {isFree ? "enroll for free" : "buy this course"}
            </Link>
          ) : isFree ? (
            <form action={enrollFree}>
              <input type="hidden" name="courseId" value={course.id} />
              <input type="hidden" name="slug" value={course.slug} />
              <input type="hidden" name="firstLessonId" value={firstLesson.id} />
              <button className="w-full rounded-md bg-brand-600 px-4 py-3 font-semibold text-white hover:bg-brand-700">
                Enroll for free
              </button>
            </form>
          ) : (
            <form action="/api/checkout" method="post">
              <input type="hidden" name="courseId" value={course.id} />
              <button className="w-full rounded-md bg-brand-600 px-4 py-3 font-semibold text-white hover:bg-brand-700">
                Buy now
              </button>
            </form>
          )}
        </div>
        <ul className="mt-6 space-y-2 text-sm text-slate-600">
          <li>✓ Lifetime access</li>
          <li>✓ AI tutor on every lesson</li>
          <li>✓ Mock AI PM interviews with feedback</li>
        </ul>
      </aside>
    </div>
  );
}
