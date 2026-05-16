"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLang } from "@/lib/LangContext";

// A toy 4-3-2 MLP. Click input neurons to toggle activations; watch forward pass.
const SHAPE = [4, 6, 4, 2];

function randMatrix(rows: number, cols: number): number[][] {
  const m: number[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: number[] = [];
    for (let c = 0; c < cols; c++) row.push((Math.random() - 0.5) * 2);
    m.push(row);
  }
  return m;
}
function relu(x: number) { return Math.max(0, x); }
function tanh(x: number) { return Math.tanh(x); }

export default function NeuronDemo() {
  const { lang } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const [input, setInput] = useState<number[]>([0.5, -0.3, 0.7, -0.6]);
  const [seed, setSeed] = useState(1);

  const weights = useMemo(() => {
    Math.random = (() => {
      let s = seed * 1234.5;
      return () => { s = Math.sin(s) * 10000; return s - Math.floor(s); };
    })();
    const ws: number[][][] = [];
    for (let i = 0; i < SHAPE.length - 1; i++) ws.push(randMatrix(SHAPE[i + 1], SHAPE[i]));
    return ws;
  }, [seed]);

  const activations = useMemo(() => {
    const acts: number[][] = [input];
    let cur = input;
    for (let l = 0; l < weights.length; l++) {
      const W = weights[l];
      const next: number[] = [];
      for (let r = 0; r < W.length; r++) {
        let s = 0;
        for (let c = 0; c < W[r].length; c++) s += W[r][c] * cur[c];
        next.push(l === weights.length - 1 ? tanh(s) : relu(s));
      }
      acts.push(next);
      cur = next;
    }
    return acts;
  }, [input, weights]);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "rgb(17,17,29)";
    ctx.fillRect(0, 0, W, H);

    const layerX = SHAPE.map((_, i) => 60 + (i / (SHAPE.length - 1)) * (W - 120));
    const positions: { x: number; y: number }[][] = SHAPE.map((n, i) => {
      const arr: { x: number; y: number }[] = [];
      const step = H / (n + 1);
      for (let j = 0; j < n; j++) arr.push({ x: layerX[i], y: (j + 1) * step });
      return arr;
    });

    // edges
    for (let l = 0; l < weights.length; l++) {
      const Wm = weights[l];
      for (let r = 0; r < Wm.length; r++) {
        for (let c = 0; c < Wm[r].length; c++) {
          const w = Wm[r][c];
          const from = positions[l][c];
          const to = positions[l + 1][r];
          const flow = Math.abs(activations[l][c] * w);
          const alpha = Math.min(0.7, 0.05 + flow * 0.3);
          ctx.strokeStyle = w >= 0
            ? `rgba(212,165,116,${alpha})`
            : `rgba(110,131,214,${alpha})`;
          ctx.lineWidth = Math.min(2.5, 0.3 + flow * 1.6);
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(to.x, to.y);
          ctx.stroke();
        }
      }
    }

    // neurons
    for (let l = 0; l < SHAPE.length; l++) {
      for (let j = 0; j < SHAPE[l]; j++) {
        const p = positions[l][j];
        const a = activations[l][j];
        const v = Math.tanh(a);
        const radius = 12 + Math.abs(v) * 6;
        const r = v >= 0 ? Math.floor(180 + 75 * v) : 90;
        const g = v >= 0 ? Math.floor(120 + 60 * v) : 90;
        const b = v >= 0 ? 90 : Math.floor(150 + 105 * (1 + v));
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.strokeStyle = "rgba(236,232,223,0.2)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "rgba(11,11,20,0.85)";
        ctx.font = "11px JetBrains Mono, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(a.toFixed(2), p.x, p.y);
      }
    }

    // labels
    ctx.fillStyle = "rgba(212,165,116,0.65)";
    ctx.font = "10px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    const labels = ["INPUT", "HIDDEN 1", "HIDDEN 2", "OUTPUT"];
    for (let i = 0; i < SHAPE.length; i++) ctx.fillText(labels[i] || `L${i}`, layerX[i], H - 12);

    // store positions for click
    (c as any)._positions = positions;
  }, [input, weights, activations]);

  const onClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const c = ref.current;
    if (!c) return;
    const positions = (c as any)._positions as { x: number; y: number }[][];
    if (!positions) return;
    const rect = c.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * c.width;
    const py = ((e.clientY - rect.top) / rect.height) * c.height;
    // only let inputs be clicked
    for (let j = 0; j < positions[0].length; j++) {
      const p = positions[0][j];
      if (Math.hypot(p.x - px, p.y - py) < 22) {
        const next = [...input];
        next[j] = Math.max(-1, Math.min(1, next[j] + 0.4));
        if (next[j] > 0.99) next[j] = -1;
        setInput(next);
        return;
      }
    }
  };

  return (
    <div className="demo-box">
      <div className="demo-header">
        <span className="label">{lang === "en" ? "Live · Neural forward pass" : "实时 · 神经网络前传"}</span>
        <span>{lang === "en" ? "Click input neurons" : "点击输入层神经元"}</span>
      </div>
      <div className="demo-body">
        <canvas ref={ref} width={780} height={420} onClick={onClick} style={{ width: "100%", height: "auto", cursor: "pointer" }} />
        <div className="demo-controls">
          <div className="demo-control">
            <label>{lang === "en" ? "Random weights" : "随机权重"}</label>
            <button onClick={() => setSeed(s => s + 1)} style={{ width: "100%", marginTop: "0.4rem" }}>{lang === "en" ? "Reseed" : "重新初始化"}</button>
          </div>
          <div className="demo-control">
            <label>{lang === "en" ? "Inputs" : "输入"}</label>
            <button onClick={() => setInput([Math.random()*2-1, Math.random()*2-1, Math.random()*2-1, Math.random()*2-1])} style={{ width: "100%", marginTop: "0.4rem" }}>{lang === "en" ? "Random input" : "随机输入"}</button>
          </div>
        </div>
        <p style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--ivory-faint)" }}>
          {lang === "en"
            ? "Gold edges = positive weights, indigo = negative. Edge thickness ∝ activation × weight. The same forward pass scaled 10⁹× gives you GPT-5."
            : "金色边 = 正权重，靛蓝边 = 负权重。边粗细 ∝ 激活值 × 权重。同样的前传放大 10⁹ 倍，就是 GPT-5。"}
        </p>
      </div>
    </div>
  );
}
