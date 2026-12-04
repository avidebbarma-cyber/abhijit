import "server-only";
import { createClient } from "@/lib/supabase/server";

const COURSE_FIELDS = "id, slug, title, summary, description_md, level, cover_url, price_cents, currency";

export async function listCourses() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("courses")
    .select(`${COURSE_FIELDS}, lessons(id, duration_min)`)
    .order("created_at");
  if (error) throw error;
  return data;
}

// A course with its lesson list (titles only), or null.
export async function getCourse(slug) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("courses")
    .select(`${COURSE_FIELDS}, lessons(id, position, title, duration_min, is_preview)`)
    .eq("slug", slug)
    .order("position", { referencedTable: "lessons" })
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function isEnrolled(userId, courseId) {
  if (!userId) return false;
  const supabase = await createClient();
  const { data } = await supabase
    .from("enrollments")
    .select("id")
    .eq("user_id", userId)
    .eq("course_id", courseId)
    .maybeSingle();
  return Boolean(data);
}

// Lesson ids the user has completed (as a Set).
export async function getCompletedLessonIds(userId) {
  if (!userId) return new Set();
  const supabase = await createClient();
  const { data } = await supabase.from("lesson_progress").select("lesson_id").eq("user_id", userId);
  return new Set((data ?? []).map((r) => r.lesson_id));
}

// Lesson body and video. Returns null when row level security hides it
// (not enrolled and not a preview lesson).
export async function getLessonContent(lessonId) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("lesson_content")
    .select("body_md, video_url")
    .eq("lesson_id", lessonId)
    .maybeSingle();
  return data;
}

// Courses the user is enrolled in, with lessons and progress counts.
export async function getMyCourses(userId) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("enrollments")
    .select(`created_at, course:courses(${COURSE_FIELDS}, lessons(id, position, title))`)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  const completed = await getCompletedLessonIds(userId);
  return data
    .filter((e) => e.course)
    .map(({ course }) => {
      const lessons = [...course.lessons].sort((a, b) => a.position - b.position);
      const done = lessons.filter((l) => completed.has(l.id)).length;
      const next = lessons.find((l) => !completed.has(l.id)) ?? lessons[0];
      return { ...course, lessons, done, total: lessons.length, nextLesson: next };
    });
}
