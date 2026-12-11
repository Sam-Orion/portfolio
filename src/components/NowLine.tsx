"use client";

import { useEffect, useState } from "react";

/** A small status line that rotates through what I am working on. */
export default function NowLine({ lines }: { lines: string[] }) {
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    let swap: number | undefined;
    const t = window.setInterval(() => {
      setFade(true);
      swap = window.setTimeout(() => {
        setI((v) => (v + 1) % lines.length);
        setFade(false);
      }, 400);
    }, 3800);
    return () => {
      window.clearInterval(t);
      window.clearTimeout(swap);
    };
  }, [lines.length]);

  return (
    <div className="now mono">
      <i />
      <span>now:</span>
      <span id="nowtxt" style={{ opacity: fade ? 0 : 1 }}>
        {lines[i]}
      </span>
    </div>
  );
}
