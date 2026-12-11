"use client";

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

/** True once the element has scrolled into view. Safe to use during hydration. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

type Props = {
  as?: "div" | "h2" | "p";
  className?: string;
  id?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/** Fades its children in the first time they scroll into view. */
export default function Reveal({ as = "div", className = "", children, ...rest }: Props) {
  const { ref, seen } = useReveal<HTMLElement>();
  return createElement(
    as,
    { ref, className: `${className}${seen ? " in" : ""}`.trim(), ...rest },
    children,
  );
}
