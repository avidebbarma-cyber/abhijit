"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient, getUser } from "@/lib/supabase/server";

// Enroll the signed-in user in a free course, then open the first lesson.
export async function enrollFree(formData) {
  const courseId = formData.get("courseId");
  const slug = formData.get("slug");
  const firstLessonId = formData.get("firstLessonId");

  const user = await getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/courses/${slug}`)}`);

  const supabase = await createClient();
  const { error } = await supabase.rpc("enroll_free", { p_course_id: courseId });
  if (error) throw new Error(error.message);

  revalidatePath("/dashboard");
  redirect(`/learn/${slug}/${firstLessonId}`);
}

// Mark a lesson complete (or not complete).
export async function setLessonComplete(formData) {
  const lessonId = formData.get("lessonId");
  const slug = formData.get("slug");
  const complete = formData.get("complete") === "true";
  const nextLessonId = formData.get("nextLessonId");

  const user = await getUser();
  if (!user) redirect("/login");

  const supabase = await createClient();
  if (complete) {
    const { error } = await supabase
      .from("lesson_progress")
      .upsert({ user_id: user.id, lesson_id: lessonId }, { onConflict: "user_id,lesson_id", ignoreDuplicates: true });
    if (error) throw new Error(error.message);
  } else {
    await supabase.from("lesson_progress").delete().eq("user_id", user.id).eq("lesson_id", lessonId);
  }

  revalidatePath(`/learn/${slug}`, "layout");
  revalidatePath("/dashboard");
  if (complete && nextLessonId) redirect(`/learn/${slug}/${nextLessonId}`);
}
