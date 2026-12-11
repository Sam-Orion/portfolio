"use client";

import { useEffect, useRef } from "react";

const NS = "http://www.w3.org/2000/svg";
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

type Branch = { path: SVGPathElement; len: number; a: number; b: number };
type Dot = { el: SVGCircleElement; y: number };

/** The line down the left edge: each experiment branches off it and merges back. */
export default function Spine() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    let main: SVGLineElement | null = null;
    let branches: Branch[] = [];
    let dots: Dot[] = [];
    let height = 0;

    const tick = () => {
      const f = window.scrollY + window.innerHeight * 0.62;
      main?.setAttribute("y2", String(clamp(f, 0, height)));
      for (const b of branches) {
        const p = clamp((f - b.a) / (b.b - b.a), 0, 1);
        b.path.style.strokeDashoffset = String(b.len * (1 - p));
      }
      for (const d of dots) d.el.classList.toggle("on", f > d.y);
    };

    const build = () => {
      svg.replaceChildren();
      height = document.documentElement.scrollHeight;
      svg.setAttribute("width", String(window.innerWidth));
      svg.setAttribute("height", String(height));
      svg.style.height = `${height}px`;
      const X = window.innerWidth * 0.04 + 22;
      const BX = window.innerWidth < 760 ? 30 : 64;

      const ghost = document.createElementNS(NS, "line");
      ghost.setAttribute("class", "ghost");
      ghost.setAttribute("x1", String(X));
      ghost.setAttribute("x2", String(X));
      ghost.setAttribute("y1", "0");
      ghost.setAttribute("y2", String(height));
      svg.appendChild(ghost);

      main = document.createElementNS(NS, "line");
      main.setAttribute("x1", String(X));
      main.setAttribute("x2", String(X));
      main.setAttribute("y1", "0");
      main.setAttribute("y2", "0");
      svg.appendChild(main);

      branches = [];
      dots = [];
      document.querySelectorAll<HTMLElement>(".proj").forEach((p) => {
        const r = p.getBoundingClientRect();
        const top = r.top + window.scrollY;
        const h = r.height;
        const y0 = top + h * 0.18;
        const y1 = top + h * 0.82;
        const c = top + h * 0.38;
        const k = 60;
        const d = `M${X} ${y0 - k} C${X} ${y0} ${X + BX} ${y0 - k} ${X + BX} ${y0 + k} L${X + BX} ${y1 - k} C${X + BX} ${y1 + k} ${X} ${y1} ${X} ${y1 + k}`;
        const path = document.createElementNS(NS, "path");
        path.setAttribute("d", d);
        svg.appendChild(path);
        const len = path.getTotalLength();
        path.style.strokeDasharray = String(len);
        path.style.strokeDashoffset = String(len);
        const dot = document.createElementNS(NS, "circle");
        dot.setAttribute("cx", String(X + BX));
        dot.setAttribute("cy", String(c));
        dot.setAttribute("r", "7");
        svg.appendChild(dot);
        branches.push({ path, len, a: y0 - k, b: y1 + k });
        dots.push({ el: dot, y: c });
      });

      const m = document.getElementById("contact");
      if (m) {
        const r = m.getBoundingClientRect();
        const y = r.top + window.scrollY + r.height * 0.5;
        const dot = document.createElementNS(NS, "circle");
        dot.setAttribute("cx", String(X));
        dot.setAttribute("cy", String(y));
        dot.setAttribute("r", "9");
        svg.appendChild(dot);
        dots.push({ el: dot, y });
      }
      tick();
    };

    build();
    // Rebuild when layout changes (fonts load, window resizes, content grows).
    let t: number | undefined;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(build, 120);
    });
    ro.observe(document.body);
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", build);
    void document.fonts?.ready.then(build);
    return () => {
      ro.disconnect();
      window.clearTimeout(t);
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", build);
    };
  }, []);

  return <svg id="spine" ref={svgRef} aria-hidden="true" />;
}
