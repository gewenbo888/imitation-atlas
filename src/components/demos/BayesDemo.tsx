"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/LangContext";

// Beta-Binomial coin example. Prior alpha,beta; flip biased coin; show posterior update.
function betaPdf(x: number, a: number, b: number): number {
  if (x <= 0 || x >= 1) return 0;
  const lnB = lgamma(a) + lgamma(b) - lgamma(a + b);
  return Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - lnB);
}
function lgamma(z: number): number {
  // Stirling-ish via Lanczos
  const g = 7;
  const c = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z);
  z -= 1;
  let x = c[0];
  for (let i = 1; i < g + 2; i++) x += c[i] / (z + i);
  const t = z + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}

export default function BayesDemo() {
  const { lang } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const [trueP, setTrueP] = useState(0.7);
  const [heads, setHeads] = useState(0);
  const [tails, setTails] = useState(0);
  const [priorA, setPriorA] = useState(2);
  const [priorB, setPriorB] = useState(2);

  const flip = (n: number) => {
    let h = 0, t = 0;
    for (let i = 0; i < n; i++) (Math.random() < trueP ? h++ : t++);
    setHeads(x => x + h);
    setTails(x => x + t);
  };
  const reset = () => { setHeads(0); setTails(0); };

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const W = c.width, H = c.height;
    ctx.fillStyle = "rgb(17,17,29)";
    ctx.fillRect(0, 0, W, H);

    const padL = 50, padR = 20, padT = 30, padB = 36;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xs: number[] = [];
    for (let i = 0; i <= 200; i++) xs.push(i / 200);
    const priorY = xs.map(x => betaPdf(x, priorA, priorB));
    const postA = priorA + heads;
    const postB = priorB + tails;
    const postY = xs.map(x => betaPdf(x, postA, postB));
    const peakPrior = Math.max(...priorY);
    const peakPost = Math.max(...postY);
    const yMax = Math.max(peakPrior, peakPost, 2) * 1.05;

    // axes
    ctx.strokeStyle = "rgba(236,232,223,0.18)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + plotH);
    ctx.lineTo(padL + plotW, padT + plotH);
    ctx.stroke();

    // grid
    ctx.strokeStyle = "rgba(236,232,223,0.06)";
    for (let k = 1; k <= 4; k++) {
      const y = padT + (k / 5) * plotH;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + plotW, y); ctx.stroke();
    }

    // truth line
    const xt = padL + trueP * plotW;
    ctx.strokeStyle = "rgba(110,131,214,0.8)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(xt, padT);
    ctx.lineTo(xt, padT + plotH);
    ctx.stroke();
    ctx.setLineDash([]);

    // prior curve
    ctx.strokeStyle = "rgba(212,165,116,0.45)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    xs.forEach((x, i) => {
      const px = padL + x * plotW;
      const py = padT + plotH - (priorY[i] / yMax) * plotH;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    // posterior curve filled
    ctx.fillStyle = "rgba(212,165,116,0.18)";
    ctx.strokeStyle = "rgba(236,200,154,1)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    xs.forEach((x, i) => {
      const px = padL + x * plotW;
      const py = padT + plotH - (postY[i] / yMax) * plotH;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.lineTo(padL + plotW, padT + plotH);
    ctx.lineTo(padL, padT + plotH);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    xs.forEach((x, i) => {
      const px = padL + x * plotW;
      const py = padT + plotH - (postY[i] / yMax) * plotH;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    // labels
    ctx.fillStyle = "rgba(236,232,223,0.7)";
    ctx.font = "11px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    [0, 0.25, 0.5, 0.75, 1].forEach(v => {
      ctx.fillText(v.toFixed(2), padL + v * plotW, padT + plotH + 18);
    });
    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(110,131,214,0.9)";
    ctx.fillText(`p* = ${trueP.toFixed(2)}`, xt + 50, padT + 14);

    ctx.fillStyle = "rgba(212,165,116,1)";
    ctx.textAlign = "left";
    ctx.fillText(`prior  Beta(${priorA.toFixed(1)}, ${priorB.toFixed(1)})`, padL + 4, padT + 14);
    ctx.fillText(`post   Beta(${postA.toFixed(1)}, ${postB.toFixed(1)})`, padL + 4, padT + 30);
  }, [trueP, heads, tails, priorA, priorB]);

  const total = heads + tails;
  return (
    <div className="demo-box">
      <div className="demo-header">
        <span className="label">{lang === "en" ? "Live · Bayesian update" : "实时 · 贝叶斯更新"}</span>
        <span style={{ fontFamily: "var(--mono)", color: "var(--ivory-dim)" }}>
          {heads} {lang === "en" ? "heads" : "正"} · {tails} {lang === "en" ? "tails" : "反"} · {total} {lang === "en" ? "total" : "次"}
        </span>
      </div>
      <div className="demo-body">
        <canvas ref={ref} width={780} height={340} style={{ width: "100%", height: "auto" }} />
        <div className="demo-controls">
          <div className="demo-control">
            <label>{lang === "en" ? "True bias" : "真实概率"} <span className="value">{trueP.toFixed(2)}</span></label>
            <input type="range" min={0.05} max={0.95} step={0.01} value={trueP} onChange={e => setTrueP(+e.target.value)} />
          </div>
          <div className="demo-control">
            <label>{lang === "en" ? "Prior α" : "先验 α"} <span className="value">{priorA.toFixed(1)}</span></label>
            <input type="range" min={0.5} max={20} step={0.5} value={priorA} onChange={e => setPriorA(+e.target.value)} />
          </div>
          <div className="demo-control">
            <label>{lang === "en" ? "Prior β" : "先验 β"} <span className="value">{priorB.toFixed(1)}</span></label>
            <input type="range" min={0.5} max={20} step={0.5} value={priorB} onChange={e => setPriorB(+e.target.value)} />
          </div>
          <div className="demo-control">
            <label>{lang === "en" ? "Sample" : "采样"}</label>
            <div style={{ display: "flex", gap: "0.3rem", marginTop: "0.4rem" }}>
              <button onClick={() => flip(1)} style={{ flex: 1, fontSize: "0.7rem" }}>+1</button>
              <button onClick={() => flip(10)} style={{ flex: 1, fontSize: "0.7rem" }}>+10</button>
              <button onClick={() => flip(100)} style={{ flex: 1, fontSize: "0.7rem" }}>+100</button>
            </div>
          </div>
          <div className="demo-control">
            <label>&nbsp;</label>
            <button onClick={reset} style={{ width: "100%", marginTop: "0.4rem" }}>{lang === "en" ? "Reset evidence" : "清空证据"}</button>
          </div>
        </div>
        <p style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--ivory-faint)" }}>
          {lang === "en"
            ? "Belief starts diffuse (the prior). Each coin flip sharpens it. After enough flips, the posterior collapses onto the true bias — the arithmetic of rational revision."
            : "信念起初弥散（先验）。每一次抛硬币让它收紧。足够多次后，后验坍缩到真实概率上——理性修正的算术。"}
        </p>
      </div>
    </div>
  );
}
