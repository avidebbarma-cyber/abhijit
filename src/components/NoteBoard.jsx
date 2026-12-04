"use client";

import { useState } from "react";

const ROTS = [-2.5, 1.8, -1.2, 2.4, 1.4, -2.2, 2, -1.6];

// The hero's "8-week board": sticky notes that flip to show each week's build.
export default function NoteBoard({ curriculum }) {
  const [flipped, setFlipped] = useState({});
  return (
    <div className="board">
      <div className="board-head">
        <b>Your 8-week board</b>
        <span>Tap a note to flip it</span>
      </div>
      <div className="notes enter">
        {curriculum.map((m, i) => {
          const on = !!flipped[m.w];
          return (
            <button
              key={m.w}
              type="button"
              className={`note ${m.w === 8 ? "cap" : ""} ${on ? "flipped" : ""}`}
              style={{ "--rot": `${ROTS[i]}deg`, "--i": i }}
              aria-pressed={on}
              aria-label={`Week ${m.w}: ${m.t}. Show what you'll build`}
              onClick={() => setFlipped({ ...flipped, [m.w]: !on })}
            >
              <span className="inner">
                <span className="face front">
                  <span className="wk">W{m.w}</span>
                  <span>{m.t}</span>
                </span>
                <span className="face back">
                  <b>You&apos;ll build</b>
                  <span>{m.build}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
