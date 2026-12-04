import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { listCourses } from "@/lib/courses";

const FEATURES = [
  { title: "Practical lessons", body: "Short, focused lessons on the real work of an AI PM: problem selection, AI PRDs, evals, cost and launch." },
  { title: "AI tutor on every lesson", body: "Stuck on a concept? Ask the tutor. It knows the lesson you're reading and answers in plain language." },
  { title: "Mock AI PM interviews", body: "Practice product sense, metrics and AI trade-off questions with an interviewer that gives honest, scored feedback." },
];

export default async function HomePage() {
  const courses = await listCourses();

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">AI PM Academy</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Become the product manager who ships great AI products
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Hands-on courses, an AI tutor that knows every lesson, and mock interviews to help you land your AI PM role.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/courses" className="rounded-md bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700">
              Browse courses
            </Link>
            <Link href="/interview" className="rounded-md border border-slate-300 bg-white px-6 py-3 font-semibold hover:bg-slate-100">
              Try a mock interview
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-3">
        {FEATURES.map((f) => (
          <div key={f.title} className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold">{f.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{f.body}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="text-2xl font-bold">Courses</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>
    </>
  );
}
