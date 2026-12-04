import CourseCard from "@/components/CourseCard";
import { listCourses } from "@/lib/courses";

export const metadata = { title: "Courses" };

export default async function CoursesPage() {
  const courses = await listCourses();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">All courses</h1>
      <p className="mt-2 text-slate-600">Every course includes the AI tutor and progress tracking.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </div>
  );
}
