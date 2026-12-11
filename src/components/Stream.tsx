"use client";

import { useEffect, useState } from "react";
import { useSite } from "./SiteProvider";

/** Types the intro out word by word, like a model streaming a reply. */
export default function Stream({ text }: { text: string }) {
  const words = text.split(" ");
  const { calm } = useSite();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (calm) return;
    let i = 0;
    let t: number;
    const step = () => {
      i += 1;
      setN(i);
      if (i < words.length) t = window.setTimeout(step, 60 + Math.random() * 90);
    };
    t = window.setTimeout(step, 1100);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calm, text]);

  const shown = calm ? words.length : n;
  return (
    <p id="stream" className={shown < words.length ? "cur" : undefined}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{words.slice(0, shown).join(" ")}</span>
    </p>
  );
}
