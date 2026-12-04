import Link from "next/link";
import { formatPrice, totalMinutes } from "@/lib/format";

export default function CourseCard({ course }) {
  const lessons = course.lessons ?? [];
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="mb-4 flex h-28 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-indigo-800 text-3xl font-bold text-white/90">
        {course.title.split(" ").slice(0, 2).map((w) => w[0]).join("")}
      </div>
      <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">{course.level}</span>
      <h3 className="mt-1 text-lg font-semibold group-hover:text-brand-700">{course.title}</h3>
      <p className="mt-2 flex-1 text-sm text-slate-600">{course.summary}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-slate-500">
          {lessons.length} lessons · {totalMinutes(lessons)} min
        </span>
        <span className="font-semibold">{formatPrice(course.price_cents, course.currency)}</span>
      </div>
    </Link>
  );
}
