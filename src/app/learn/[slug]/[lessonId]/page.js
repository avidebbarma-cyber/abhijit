import Link from "next/link";
import { notFound } from "next/navigation";
import ChatPanel from "@/components/ChatPanel";
import Markdown from "@/components/Markdown";
import ProgressBar from "@/components/ProgressBar";
import VideoEmbed from "@/components/VideoEmbed";
import { setLessonComplete } from "@/app/actions";
import { getCompletedLessonIds, getCourse, getLessonContent, isEnrolled } from "@/lib/courses";
import { getUser } from "@/lib/supabase/server";

export async function generateMetadata({ params }) {
  const { slug, lessonId } = await params;
  const course = await getCourse(slug);
  const lesson = course?.lessons.find((l) => l.id === lessonId);
  return { title: lesson ? `${lesson.title} – ${course.title}` : "Lesson" };
}

export default async function LessonPage({ params }) {
  const { slug, lessonId } = await params;
  const course = await getCourse(slug);
  const index = course?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  if (index === -1) notFound();

  const lesson = course.lessons[index];
  const prev = course.lessons[index - 1];
  const next = course.lessons[index + 1];

  const user = await getUser();
  const [content, enrolled, completed] = await Promise.all([
    getLessonContent(lesson.id),
    isEnrolled(user.id, course.id),
    getCompletedLessonIds(user.id),
  ]);
  const isDone = completed.has(lesson.id);
  const doneCount = course.lessons.filter((l) => completed.has(l.id)).length;

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[260px_1fr_380px]">
      {/* Lesson list */}
      <aside className="h-fit rounded-xl border border-slate-200 bg-white p-4 lg:sticky lg:top-20">
        <Link href={`/courses/${course.slug}`} className="text-sm font-semibold hover:text-brand-700">
          {course.title}
        </Link>
        {enrolled && (
          <div className="mt-3">
            <ProgressBar done={doneCount} total={course.lessons.length} />
          </div>
        )}
        <ol className="mt-4 space-y-1 text-sm">
          {course.lessons.map((l) => {
            const open = enrolled || l.is_preview;
            const active = l.id === lesson.id;
            return (
              <li key={l.id}>
                {open ? (
                  <Link
                    href={`/learn/${course.slug}/${l.id}`}
                    className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${active ? "bg-brand-50 font-semibold text-brand-700" : "hover:bg-slate-100"}`}
                  >
                    <span className="w-4 text-center">{completed.has(l.id) ? "✓" : l.position}</span>
                    <span className="truncate">{l.title}</span>
                  </Link>
                ) : (
                  <span className="flex items-center gap-2 px-2 py-1.5 text-slate-400">
                    <span className="w-4 text-center">🔒</span>
                    <span className="truncate">{l.title}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </aside>

      {/* Lesson body */}
      <article className="min-w-0">
        <p className="text-sm text-slate-500">
          Lesson {lesson.position} of {course.lessons.length} · {lesson.duration_min} min
        </p>
        <h1 className="mt-1 text-3xl font-bold">{lesson.title}</h1>

        {content ? (
          <div className="mt-6">
            <VideoEmbed url={content.video_url} title={lesson.title} />
            <Markdown>{content.body_md}</Markdown>
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-lg font-semibold">🔒 This lesson is for enrolled students</p>
            <Link
              href={`/courses/${course.slug}`}
              className="mt-4 inline-block rounded-md bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700"
            >
              See enrollment options
            </Link>
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
          {prev && (enrolled || prev.is_preview) ? (
            <Link href={`/learn/${course.slug}/${prev.id}`} className="text-sm font-medium text-brand-700 hover:underline">
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {content && (
            <form action={setLessonComplete} className="flex items-center gap-3">
              <input type="hidden" name="lessonId" value={lesson.id} />
              <input type="hidden" name="slug" value={course.slug} />
              <input type="hidden" name="complete" value={String(!isDone)} />
              {next && (enrolled || next.is_preview) && <input type="hidden" name="nextLessonId" value={next.id} />}
              <button
                className={
                  isDone
                    ? "rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100"
                    : "rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                }
              >
                {isDone ? "✓ Completed (undo)" : next ? "Mark complete & continue →" : "Mark complete"}
              </button>
            </form>
          )}
        </div>
      </article>

      {/* AI tutor */}
      <div className="lg:sticky lg:top-20 lg:h-[calc(100vh-7rem)]">
        {content ? (
          <ChatPanel
            mode="tutor"
            lessonId={lesson.id}
            title="AI tutor"
            subtitle={`Ask anything about “${lesson.title}”`}
            placeholder="e.g. Can you give me an example?"
            starters={["Explain this lesson in 3 bullet points", "Give me a real-world example", "Quiz me on this lesson"]}
          />
        ) : null}
      </div>
    </div>
  );
}
