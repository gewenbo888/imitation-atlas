"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/LangContext";

type Bug = { x: number; y: number; r: number; g: number; b: number; size: number; speed: number; vx: number; vy: number; fit: number };

const POP = 60;
const TARGET = { r: 0.83, g: 0.65, b: 0.45 };

function randBug(): Bug {
  return {
    x: Math.random(), y: Math.random(),
    r: Math.random(), g: Math.random(), b: Math.random(),
    size: 4 + Math.random() * 10,
    speed: 0.001 + Math.random() * 0.004,
    vx: (Math.random() - 0.5) * 0.005,
    vy: (Math.random() - 0.5) * 0.005,
    fit: 0,
  };
}

function fitness(b: Bug): number {
  const dr = b.r - TARGET.r;
  const dg = b.g - TARGET.g;
  const db = b.b - TARGET.b;
  const colorScore = 1 - Math.sqrt(dr * dr + dg * dg + db * db) / Math.sqrt(3);
  const sizeScore = 1 - Math.abs(b.size - 8) / 10;
  return Math.max(0, colorScore * 0.7 + sizeScore * 0.3);
}

function breed(a: Bug, b: Bug, mutation: number): Bug {
  const m = mutation;
  const mix = (x: number, y: number, range: number) => {
    const v = Math.random() < 0.5 ? x : y;
    return v + (Math.random() - 0.5) * range * m;
  };
  const child: Bug = {
    x: Math.random(), y: Math.random(),
    r: Math.max(0, Math.min(1, mix(a.r, b.r, 0.4))),
    g: Math.max(0, Math.min(1, mix(a.g, b.g, 0.4))),
    b: Math.max(0, Math.min(1, mix(a.b, b.b, 0.4))),
    size: Math.max(2, Math.min(20, mix(a.size, b.size, 4))),
    speed: Math.max(0.0005, mix(a.speed, b.speed, 0.003)),
    vx: (Math.random() - 0.5) * 0.005,
    vy: (Math.random() - 0.5) * 0.005,
    fit: 0,
  };
  child.fit = fitness(child);
  return child;
}

export default function EvolutionDemo() {
  const { lang } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const popRef = useRef<Bug[]>([]);
  const [gen, setGen] = useState(0);
  const [running, setRunning] = useState(true);
  const [mutation, setMutation] = useState(0.5);
  const [avgFit, setAvgFit] = useState(0);
  const [bestFit, setBestFit] = useState(0);

  useEffect(() => {
    const p = Array.from({ length: POP }, randBug);
    p.forEach(b => (b.fit = fitness(b)));
    popRef.current = p;
  }, []);

  useEffect(() => {
    let raf: number;
    let frame = 0;
    const tick = () => {
      const c = ref.current;
      if (!c) { raf = requestAnimationFrame(tick); return; }
      const ctx = c.getContext("2d");
      if (!ctx) { raf = requestAnimationFrame(tick); return; }
      const W = c.width, H = c.height;
      // target gradient bg
      const grad = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, Math.max(W, H) / 1.2);
      grad.addColorStop(0, `rgba(${Math.floor(TARGET.r * 255)}, ${Math.floor(TARGET.g * 255)}, ${Math.floor(TARGET.b * 255)}, 0.18)`);
      grad.addColorStop(1, "rgba(11,11,20,0)");
      ctx.fillStyle = "rgb(11,11,20)";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const p = popRef.current;
      for (const b of p) {
        b.x += b.vx; b.y += b.vy;
        if (b.x < 0 || b.x > 1) b.vx *= -1;
        if (b.y < 0 || b.y > 1) b.vy *= -1;
        b.x = Math.max(0.01, Math.min(0.99, b.x));
        b.y = Math.max(0.01, Math.min(0.99, b.y));
        ctx.beginPath();
        ctx.arc(b.x * W, b.y * H, b.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${Math.floor(b.r * 255)},${Math.floor(b.g * 255)},${Math.floor(b.b * 255)},${0.6 + 0.4 * b.fit})`;
        ctx.fill();
        if (b.fit > 0.85) {
          ctx.strokeStyle = "rgba(212,165,116,0.8)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (running && frame % 90 === 0) {
        // selection: sort by fitness, keep top half, breed rest
        p.sort((a, b) => b.fit - a.fit);
        const elite = p.slice(0, POP / 4);
        const parents = p.slice(0, POP / 2);
        const next: Bug[] = [...elite];
        while (next.length < POP) {
          const a = parents[Math.floor(Math.random() * parents.length)];
          const b = parents[Math.floor(Math.random() * parents.length)];
          next.push(breed(a, b, mutation));
        }
        popRef.current = next;
        setGen(g => g + 1);
        const sum = next.reduce((s, x) => s + x.fit, 0);
        setAvgFit(sum / next.length);
        setBestFit(Math.max(...next.map(x => x.fit)));
      }
      frame++;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, mutation]);

  const reset = () => {
    const p = Array.from({ length: POP }, randBug);
    p.forEach(b => (b.fit = fitness(b)));
    popRef.current = p;
    setGen(0);
    setAvgFit(0);
    setBestFit(0);
  };

  return (
    <div className="demo-box">
      <div className="demo-header">
        <span className="label">{lang === "en" ? "Live · Genetic algorithm" : "实时 · 遗传算法"}</span>
        <span style={{ fontFamily: "var(--mono)", color: "var(--ivory-dim)" }}>
          {lang === "en" ? "Gen" : "代"} {gen} · fit̄ = {avgFit.toFixed(2)} · max = {bestFit.toFixed(2)}
        </span>
      </div>
      <div className="demo-body">
        <canvas ref={ref} width={720} height={400} style={{ width: "100%", height: "auto" }} />
        <div className="demo-controls">
          <div className="demo-control">
            <label>{lang === "en" ? "Mutation rate" : "变异率"} <span className="value">{mutation.toFixed(2)}</span></label>
            <input type="range" min={0} max={1} step={0.01} value={mutation} onChange={e => setMutation(+e.target.value)} />
          </div>
          <div className="demo-control">
            <button onClick={() => setRunning(r => !r)} style={{ width: "100%" }}>
              {running ? (lang === "en" ? "Pause" : "暂停") : (lang === "en" ? "Resume" : "继续")}
            </button>
          </div>
          <div className="demo-control">
            <button onClick={reset} style={{ width: "100%" }}>
              {lang === "en" ? "Reset" : "重置"}
            </button>
          </div>
        </div>
        <p style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--ivory-faint)" }}>
          {lang === "en"
            ? "Bugs whose colour matches the warm-amber target survive and breed. Mutation rate controls exploration vs exploitation."
            : "颜色越接近暖琥珀靶色的虫子越能存活并繁殖。变异率控制“探索”与“开发”的平衡。"}
        </p>
      </div>
    </div>
  );
}
