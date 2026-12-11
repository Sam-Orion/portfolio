"use client";

import { useEffect, useRef } from "react";
import { useSite } from "./SiteProvider";

type Node = {
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  f: number;
  k: number;
  lv: number;
  ok: boolean;
  p: number;
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** A network of points that the camera flies through as the page scrolls. */
export default function Backdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const { calmRef } = useSite();

  useEffect(() => {
    const cv = canvas.current;
    const cx = cv?.getContext("2d");
    if (!cv || !cx) return;

    const small = window.innerWidth < 760;
    const D = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    const L = 10;
    const N = small ? 22 : 34;
    const S = 8;
    const FT = Math.tan((60 * Math.PI) / 360);
    let W = 0;
    let H = 0;
    const size = () => {
      W = cv.width = Math.round(window.innerWidth * D);
      H = cv.height = Math.round(window.innerHeight * D);
    };
    size();
    window.addEventListener("resize", size);

    const nodes: Node[] = [];
    for (let l = 0; l < L; l++)
      for (let i = 0; i < N; i++)
        nodes.push({
          x: (Math.random() - 0.5) * 30,
          y: (Math.random() - 0.5) * 17,
          z: -l * S + (Math.random() - 0.5) * 2.4,
          sx: 0,
          sy: 0,
          f: 0,
          k: 0,
          lv: 0,
          ok: false,
          p: Math.random() * 100,
        });
    const edges: [number, number][] = [];
    for (let l = 0; l < L - 1; l++)
      for (let i = 0; i < N; i++)
        for (let k = 0; k < 2; k++)
          edges.push([
            l * N + i,
            (l + 1) * N + Math.floor(Math.random() * N),
          ]);

    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sg = sprite.getContext("2d");
    if (sg) {
      const gr = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, "rgba(255,255,255,1)");
      gr.addColorStop(0.3, "rgba(255,255,255,.55)");
      gr.addColorStop(1, "rgba(255,255,255,0)");
      sg.fillStyle = gr;
      sg.fillRect(0, 0, 64, 64);
    }

    let mx = 0;
    let my = 0;
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = -((e.clientY / window.innerHeight) * 2 - 1);
      const g = glow.current;
      if (g) {
        g.style.left = `${e.clientX}px`;
        g.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("pointermove", onMove);

    let camZ = 6;
    let tint = "255,255,255";
    let frameNo = 0;
    let raf = 0;

    const readTint = () => {
      const s = getComputedStyle(document.documentElement)
        .getPropertyValue("--o1")
        .trim();
      const m = s.match(/-?[\d.]+/g);
      if (!m || m.length < 3) return;
      let v = m.slice(0, 3).map(Number);
      if (s.startsWith("color(")) v = v.map((x) => x * 255);
      tint = v.map((x) => Math.round(115 + 0.55 * clamp(x, 0, 255))).join(",");
    };

    const frame = (ms: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      const t = ms / 1000;
      const calm = calmRef.current;
      if (frameNo++ % 12 === 0) readTint();
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const target = 6 - (window.scrollY / max) * (L - 1) * S * 0.94;
      camZ += (target - camZ) * (calm ? 1 : 0.07);
      const camx = calm ? 0 : mx * 0.9;
      const camy = calm ? 0 : my * 0.5;
      const ar = window.innerWidth / window.innerHeight;
      const pz = camZ - ((t * 7) % 52) - 1;
      cx.clearRect(0, 0, W, H);

      for (const n of nodes) {
        const dz = camZ - n.z;
        if (dz <= 0.8) {
          n.ok = false;
          continue;
        }
        let x = n.x;
        let y = n.y;
        if (!calm) {
          x += Math.sin(t * 0.5 + n.p) * 0.3;
          y += Math.cos(t * 0.45 + n.p * 1.3) * 0.3;
          if (dz < 24) {
            const xm = mx * FT * ar * dz + camx;
            const ym = my * FT * dz + camy;
            const dx = x - xm;
            const dy = y - ym;
            const r = Math.hypot(dx, dy);
            if (r < 3.4 && r > 0.001) {
              const f = Math.pow(1 - r / 3.4, 2) * 2.6;
              x += (dx / r) * f;
              y += (dy / r) * f;
            }
          }
        }
        const f = H / 2 / (FT * dz);
        n.f = f;
        n.sx = W / 2 + (x - camx) * f;
        n.sy = H / 2 - (y - camy) * f;
        const nf = clamp((dz - 2) / 7, 0, 1);
        const fog = clamp(1 - (dz - 8) / 38, 0, 1);
        const pu = calm ? 0 : Math.exp(-Math.pow((n.z - pz) / 2.4, 2));
        n.k = Math.min(1, calm ? 0.5 : 0.32 + pu * 0.8) * nf * fog;
        n.lv = nf * fog * (0.22 + pu * 0.7);
        n.ok = true;
      }

      cx.globalCompositeOperation = "lighter";
      cx.lineWidth = Math.max(1, D * 0.9);
      for (const [ia, ib] of edges) {
        const a = nodes[ia];
        const b = nodes[ib];
        if (!a.ok || !b.ok) continue;
        const al = (a.lv + b.lv) * 0.5 * 0.85;
        if (al < 0.02) continue;
        cx.strokeStyle = `rgba(${tint},${al.toFixed(3)})`;
        cx.beginPath();
        cx.moveTo(a.sx, a.sy);
        cx.lineTo(b.sx, b.sy);
        cx.stroke();
      }
      for (const n of nodes) {
        if (!n.ok || n.k < 0.02) continue;
        const d = Math.min(0.9 * n.f, 64 * D);
        cx.globalAlpha = n.k;
        cx.drawImage(sprite, n.sx - d / 2, n.sy - d / 2, d, d);
      }
      cx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", onMove);
    };
  }, [calmRef]);

  return (
    <>
      <canvas id="net" ref={canvas} aria-hidden="true" />
      <div id="glow" ref={glow} aria-hidden="true" />
    </>
  );
}
