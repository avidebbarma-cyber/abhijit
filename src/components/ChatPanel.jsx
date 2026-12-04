"use client";

import { useEffect, useRef, useState } from "react";
import Markdown from "@/components/Markdown";

// Chat UI shared by the lesson tutor and the mock interview.
// Streams the reply from /api/chat as plain text.
export default function ChatPanel({ mode, lessonId, topic, title, subtitle, placeholder, starters = [], className = "" }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages]);

  async function send(text) {
    const content = text.trim();
    if (!content || busy) return;
    setError("");
    setInput("");
    const history = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, lessonId, topic, messages: history }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: reply }]);
      }
      if (!reply.trim()) throw new Error("No answer came back. Please try again.");
    } catch (err) {
      setError(err.message);
      setMessages(messages); // drop the unanswered turn so the history stays valid
      setInput(content);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={`flex h-full min-h-[28rem] flex-col rounded-xl border border-slate-200 bg-white shadow-sm ${className}`}>
      <header className="border-b border-slate-200 px-4 py-3">
        <h2 className="font-semibold">{title}</h2>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.length === 0 && (
          <div className="space-y-2">
            {starters.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="block w-full rounded-lg border border-brand-100 bg-brand-50 px-3 py-2 text-left text-sm text-brand-700 hover:bg-brand-100"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="ml-8 rounded-lg bg-brand-600 px-3 py-2 text-sm text-white whitespace-pre-wrap">
              {m.content}
            </div>
          ) : (
            <div key={i} className="mr-4 rounded-lg bg-slate-100 px-3 py-2 text-sm [&_.prose]:text-sm">
              {m.content ? <Markdown>{m.content}</Markdown> : <span className="animate-pulse text-slate-500">Thinking…</span>}
            </div>
          ),
        )}
        <div ref={bottomRef} />
      </div>

      {error && <p className="mx-4 mb-2 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex gap-2 border-t border-slate-200 p-3"
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
          rows={2}
          maxLength={4000}
          placeholder={placeholder}
          className="flex-1 resize-none rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="self-end rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </section>
  );
}
