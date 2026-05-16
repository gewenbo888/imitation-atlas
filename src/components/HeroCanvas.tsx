"use client";

import { useEffect, useRef } from "react";

// Animated constellation: 11 nodes (one per paradigm) drifting in orbital bands,
// connected to a central point.
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    function resize() {
      if (!c) return;
      const parent = c.parentElement;
      if (!parent) return;
      const w = parent.clientWidth, h = parent.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      c.style.width = w + "px"; c.style.height = h + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const N = 11;
    const nodes = Array.from({ length: N }, (_, i) => ({
      angle: (i / N) * Math.PI * 2 + Math.random() * 0.4,
      radius: 80 + (i % 3) * 80 + Math.random() * 40,
      speed: 0.0002 + Math.random() * 0.0005,
      phase: Math.random() * Math.PI * 2,
      size: 1.6 + Math.random() * 2,
      hue: Math.random(),
    }));

    let raf: number;
    let t0 = performance.now();
    function frame() {
      const w = c!.clientWidth, h = c!.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const t = performance.now() - t0;

      ctx!.fillStyle = "rgba(11,11,20,0.18)";
      ctx!.fillRect(0, 0, w, h);

      // central glyph
      const pulse = 0.5 + 0.5 * Math.sin(t * 0.0008);
      ctx!.beginPath();
      ctx!.arc(cx, cy, 5 + pulse * 1.5, 0, Math.PI * 2);
      ctx!.fillStyle = `rgba(212,165,116,${0.7 + 0.2 * pulse})`;
      ctx!.fill();
      ctx!.beginPath();
      ctx!.arc(cx, cy, 18 + pulse * 6, 0, Math.PI * 2);
      ctx!.strokeStyle = "rgba(212,165,116,0.15)";
      ctx!.lineWidth = 1;
      ctx!.stroke();

      // nodes + connections
      const pts: { x: number; y: number; n: any }[] = nodes.map(n => {
        const a = n.angle + t * n.speed;
        const r = n.radius + Math.sin(t * 0.0005 + n.phase) * 12;
        return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * 0.62, n };
      });

      // soft connections between near-neighbours
      ctx!.strokeStyle = "rgba(212,165,116,0.06)";
      ctx!.lineWidth = 0.7;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < 180) {
            ctx!.globalAlpha = (1 - d / 180) * 0.4;
            ctx!.beginPath();
            ctx!.moveTo(pts[i].x, pts[i].y);
            ctx!.lineTo(pts[j].x, pts[j].y);
            ctx!.stroke();
          }
        }
      }
      ctx!.globalAlpha = 1;

      // spokes to centre
      for (const p of pts) {
        ctx!.strokeStyle = "rgba(212,165,116,0.08)";
        ctx!.lineWidth = 0.6;
        ctx!.beginPath();
        ctx!.moveTo(cx, cy);
        ctx!.lineTo(p.x, p.y);
        ctx!.stroke();
      }

      // node dots
      for (const p of pts) {
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.n.size + pulse * 0.5, 0, Math.PI * 2);
        ctx!.fillStyle = "rgba(236,200,154,0.85)";
        ctx!.fill();
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.n.size + 6, 0, Math.PI * 2);
        ctx!.fillStyle = "rgba(236,200,154,0.05)";
        ctx!.fill();
      }

      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} className="hero-canvas" />;
}
