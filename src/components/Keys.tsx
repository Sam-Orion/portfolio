"use client";

import { useEffect, useRef } from "react";

/** Skills as keycaps. Click or tap one, or type its first letter. */
export default function Keys({ tools }: { tools: string[] }) {
  const board = useRef<HTMLDivElement>(null);

  const press = (el: HTMLElement) => {
    el.classList.add("down");
    window.setTimeout(() => el.classList.remove("down"), 140);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const a = document.activeElement;
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.key.length !== 1 ||
        a instanceof HTMLInputElement ||
        a instanceof HTMLTextAreaElement ||
        document.getElementById("pal")?.classList.contains("open")
      )
        return;
      board.current
        ?.querySelectorAll<HTMLElement>(".key")
        .forEach((k) => {
          if (k.dataset.k?.toLowerCase() === e.key.toLowerCase()) press(k);
        });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="board" ref={board} role="group" aria-label="Tools I use">
      {tools.map((t, i) => (
        <button
          key={t}
          type="button"
          className="key"
          data-k={t[0]}
          style={{ ["--h" as string]: (i * 31 + 200) % 360 }}
          onClick={(e) => press(e.currentTarget)}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
