"use client";

import { useEffect, useRef } from "react";

/** A sentence whose words light up as you scroll through it. */
export default function ScrollWords({ text }: { text: string }) {
  const root = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const spans = Array.from(el.children) as HTMLElement[];
    const tick = () => {
      const r = el.getBoundingClientRect();
      const pr = Math.min(
        1,
        Math.max(
          0,
          (window.innerHeight * 0.8 - r.top) / (r.height + window.innerHeight * 0.3),
        ),
      );
      let last = -1;
      spans.forEach((w, i) => {
        const on = i / spans.length < pr * 1.15;
        w.classList.toggle("on", on);
        if (on) last = i;
      });
      spans.forEach((w, i) =>
        w.classList.toggle("cur", i === last && last < spans.length - 1),
      );
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    return () => {
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
    };
  }, []);

  return (
    <p ref={root}>
      {words.map((w, i) => (
        <span key={i}>{w} </span>
      ))}
    </p>
  );
}
