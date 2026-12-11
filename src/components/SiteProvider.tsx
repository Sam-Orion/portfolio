"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import { hueShift } from "@/lib/color";

type Site = {
  calm: boolean;
  calmRef: RefObject<boolean>;
  toggleCalm: () => void;
  nextTheme: () => void;
  say: (message: string) => void;
  toast: string;
  toastOn: boolean;
};

const Ctx = createContext<Site | null>(null);

export function useSite(): Site {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSite must be used inside <SiteProvider>");
  return v;
}

export default function SiteProvider({ children }: { children: ReactNode }) {
  const systemCalm = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  // null means "follow the visitor's device setting"; a boolean is their own choice.
  const [override, setOverride] = useState<boolean | null>(null);
  const calm = override ?? systemCalm;
  const calmRef = useRef(false);
  const themeRef = useRef(0);
  const lastSection = useRef<Element | null>(null);
  const [toast, setToast] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    calmRef.current = calm;
    document.documentElement.classList.toggle("calm", calm);
  }, [calm]);

  const toggleCalm = useCallback(() => {
    setOverride(!calmRef.current);
  }, []);

  const say = useCallback((message: string) => {
    setToast(message);
    setToastOn(true);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastOn(false), 1800);
  }, []);

  // Each section carries its own colours; the page blends between them.
  const paint = useCallback(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-c]");
    if (!sections.length) return;
    const mid = window.innerHeight * 0.5;
    let hit = sections[0];
    sections.forEach((el) => {
      if (el.getBoundingClientRect().top <= mid) hit = el;
    });
    if (hit === lastSection.current) return;
    lastSection.current = hit;
    const [bg, o1, o2] = (hit.dataset.c ?? "")
      .split(",")
      .map((c) => hueShift(c, themeRef.current * 75));
    const style = document.documentElement.style;
    style.setProperty("--bg", bg);
    style.setProperty("--o1", o1);
    style.setProperty("--o2", o2);
  }, []);

  useEffect(() => {
    paint();
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", paint);
    return () => {
      window.removeEventListener("scroll", paint);
      window.removeEventListener("resize", paint);
    };
  }, [paint]);

  const nextTheme = useCallback(() => {
    themeRef.current = (themeRef.current + 1) % 4;
    lastSection.current = null;
    paint();
    say(`Theme ${themeRef.current + 1} of 4`);
  }, [paint, say]);

  const value = useMemo(
    () => ({ calm, calmRef, toggleCalm, nextTheme, say, toast, toastOn }),
    [calm, toggleCalm, nextTheme, say, toast, toastOn],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
