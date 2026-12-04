import InterviewRoom from "./InterviewRoom";
import { INTERVIEW_TOPICS } from "@/lib/ai/prompts";

export const metadata = { title: "Mock interview" };

export default function InterviewPage() {
  const topics = Object.entries(INTERVIEW_TOPICS).map(([key, t]) => ({ key, label: t.label, focus: t.focus }));
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">Mock AI PM interview</h1>
      <p className="mt-2 text-slate-600">
        Pick a focus area. The AI interviewer asks one question at a time and follows up like a real interviewer.
        Type <em>&ldquo;I&apos;m done, give me feedback&rdquo;</em> any time to get your scores.
      </p>
      <InterviewRoom topics={topics} />
    </div>
  );
}
