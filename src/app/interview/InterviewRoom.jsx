"use client";

import { useState } from "react";
import ChatPanel from "@/components/ChatPanel";

export default function InterviewRoom({ topics }) {
  const [topic, setTopic] = useState(topics[0].key);
  const current = topics.find((t) => t.key === topic);

  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Interview focus">
        {topics.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={t.key === topic}
            onClick={() => setTopic(t.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              t.key === topic ? "bg-brand-600 text-white" : "border border-slate-300 bg-white hover:bg-slate-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-slate-500">Focus: {current.focus}.</p>

      {/* key resets the conversation when the topic changes */}
      <ChatPanel
        key={topic}
        mode="interview"
        topic={topic}
        title={`Interviewer · ${current.label}`}
        subtitle="Answer as you would in a real interview."
        placeholder="Type your answer…"
        starters={["I'm ready — start the interview"]}
        className="mt-4 h-[36rem]"
      />
    </div>
  );
}
