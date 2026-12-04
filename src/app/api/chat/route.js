import Anthropic from "@anthropic-ai/sdk";
import { INTERVIEW_TOPICS, interviewSystemPrompt, tutorSystemPrompt } from "@/lib/ai/prompts";
import { validateMessages } from "@/lib/ai/validate";
import { createClient, getUser } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const maxDuration = 60;

const MODEL = "claude-opus-5-5";
const DAILY_LIMIT = Number(process.env.AI_DAILY_MESSAGE_LIMIT || 50);

function jsonError(status, error) {
  return Response.json({ error }, { status });
}

export async function POST(request) {
  const user = await getUser();
  if (!user) return jsonError(401, "Please sign in to use the AI features.");

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid request.");
  }
  const { mode, lessonId, topic, messages } = body ?? {};
  if (!["tutor", "interview"].includes(mode)) return jsonError(400, "Unknown mode.");
  if (!validateMessages(messages)) return jsonError(400, "Invalid messages.");
  if (mode === "interview" && topic && !INTERVIEW_TOPICS[topic]) return jsonError(400, "Unknown topic.");

  const supabase = await createClient();

  // Build the system prompt. For the tutor, row level security only returns the
  // lesson if this user may see it (enrolled, or a free preview).
  let system;
  if (mode === "tutor") {
    if (typeof lessonId !== "string") return jsonError(400, "Missing lesson.");
    const { data: lesson } = await supabase
      .from("lessons")
      .select("title, course:courses(title), content:lesson_content(body_md)")
      .eq("id", lessonId)
      .maybeSingle();
    const lessonBody = lesson?.content?.body_md;
    if (!lessonBody) return jsonError(403, "Enroll in this course to use the tutor on this lesson.");
    system = tutorSystemPrompt({ courseTitle: lesson.course.title, lessonTitle: lesson.title, lessonBody });
  } else {
    system = interviewSystemPrompt(topic);
  }

  // Daily cap per user, to keep costs predictable.
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { count } = await supabase
    .from("ai_messages")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)
    .eq("role", "user")
    .gte("created_at", since);
  if ((count ?? 0) >= DAILY_LIMIT) {
    return jsonError(429, `You've reached today's limit of ${DAILY_LIMIT} AI messages. Please come back tomorrow.`);
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return jsonError(503, "The AI features are not configured yet (missing ANTHROPIC_API_KEY).");
  }

  const last = messages[messages.length - 1];
  const logRow = { user_id: user.id, mode, lesson_id: mode === "tutor" ? lessonId : null };
  await supabase.from("ai_messages").insert({ ...logRow, role: "user", content: last.content });

  const client = new Anthropic();
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 8000,
    thinking: { type: "adaptive" },
    output_config: { effort: "low" },
    // If the model declines for safety reasons, the API retries on a fallback model.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system,
    messages: messages.map(({ role, content }) => ({ role, content })),
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      let reply = "";
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            reply += event.delta.text;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          const note = "\n\nSorry — I can't help with that request. Let's get back to the course material.";
          reply += note;
          controller.enqueue(encoder.encode(note));
        } else if (final.stop_reason === "max_tokens") {
          const note = "\n\n(Answer cut short. Ask me to continue.)";
          reply += note;
          controller.enqueue(encoder.encode(note));
        }
      } catch (err) {
        console.error("Claude API error", err);
        const note =
          err instanceof Anthropic.RateLimitError
            ? "\n\nThe AI is busy right now. Please try again in a minute."
            : "\n\nSomething went wrong while answering. Please try again.";
        reply += note;
        controller.enqueue(encoder.encode(note));
      } finally {
        if (reply) {
          await supabase.from("ai_messages").insert({ ...logRow, role: "assistant", content: reply });
        }
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
