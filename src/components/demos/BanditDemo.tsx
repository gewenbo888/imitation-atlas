"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/LangContext";

const ARM_LABELS = ["A", "B", "C", "D", "E"];
const TRUE_REWARDS = [0.25, 0.42, 0.18, 0.66, 0.50];

type Strategy = "epsilon" | "ucb" | "thompson";

export default function BanditDemo() {
  const { lang } = useLang();
  const [pulls, setPulls] = useState<number[]>(new Array(5).fill(0));
  const [rewards, setRewards] = useState<number[]>(new Array(5).fill(0));
  const [strategy, setStrategy] = useState<Strategy>("ucb");
  const [epsilon, setEpsilon] = useState(0.1);
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const rafRef = useRef<number | null>(null);

  const reset = () => {
    setPulls(new Array(5).fill(0));
    setRewards(new Array(5).fill(0));
    setStep(0);
    setHistory([]);
  };

  const pull = () => {
    let arm = 0;
    const N = pulls.reduce((s, x) => s + x, 0) + 1;
    if (strategy === "epsilon") {
      if (Math.random() < epsilon) arm = Math.floor(Math.random() * 5);
      else {
        let best = -Infinity;
        for (let i = 0; i < 5; i++) {
          const q = pulls[i] === 0 ? 0 : rewards[i] / pulls[i];
          if (q > best) { best = q; arm = i; }
        }
      }
    } else if (strategy === "ucb") {
      let best = -Infinity;
      for (let i = 0; i < 5; i++) {
        const q = pulls[i] === 0 ? 0 : rewards[i] / pulls[i];
        const bonus = pulls[i] === 0 ? 1e9 : Math.sqrt((2 * Math.log(N)) / pulls[i]);
        const u = q + bonus;
        if (u > best) { best = u; arm = i; }
      }
    } else {
      // Thompson: sample Beta(rewards+1, pulls - rewards + 1)
      let best = -Infinity;
      for (let i = 0; i < 5; i++) {
        const a = rewards[i] + 1;
        const b = pulls[i] - rewards[i] + 1;
        const s = sampleBeta(a, b);
        if (s > best) { best = s; arm = i; }
      }
    }
    const r = Math.random() < TRUE_REWARDS[arm] ? 1 : 0;
    setPulls(p => { const n = [...p]; n[arm] += 1; return n; });
    setRewards(p => { const n = [...p]; n[arm] += r; return n; });
    setHistory(h => [...h.slice(-99), arm]);
    setStep(s => s + 1);
  };

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const tick = (t: number) => {
      if (t - last > 60) { pull(); last = t; }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [running, pulls, rewards, strategy, epsilon]);

  const total = pulls.reduce((s, x) => s + x, 0);
  const totalReward = rewards.reduce((s, x) => s + x, 0);
  const optimalRate = TRUE_REWARDS[3];
  const yourRate = total === 0 ? 0 : totalReward / total;
  const regret = (optimalRate * total - totalReward).toFixed(1);

  return (
    <div className="demo-box">
      <div className="demo-header">
        <span className="label">{lang === "en" ? "Live · Multi-armed bandit" : "实时 · 多臂老虎机"}</span>
        <span style={{ fontFamily: "var(--mono)", color: "var(--ivory-dim)" }}>
          {lang === "en" ? "pulls" : "总拉杆"} {total} · {lang === "en" ? "reward" : "奖励"} {totalReward} · {lang === "en" ? "regret" : "懊悔"} {regret}
        </span>
      </div>
      <div className="demo-body">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
          {ARM_LABELS.map((label, i) => {
            const q = pulls[i] === 0 ? 0 : rewards[i] / pulls[i];
            const trueR = TRUE_REWARDS[i];
            const isBest = i === 3;
            return (
              <div key={i} style={{ background: "var(--ink-3)", padding: "1rem 0.8rem", border: `1px solid ${isBest ? "var(--gold)" : "var(--line)"}` }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                  <span style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", color: isBest ? "var(--gold)" : "var(--ivory)" }}>{label}</span>
                  <button onClick={() => { setRunning(false); const r = Math.random() < trueR ? 1 : 0; setPulls(p => { const n = [...p]; n[i]++; return n; }); setRewards(p => { const n = [...p]; n[i] += r; return n; }); setStep(s => s + 1); setHistory(h => [...h.slice(-99), i]); }} style={{ padding: "0.3em 0.6em", fontSize: "0.65rem" }}>{lang === "en" ? "Pull" : "拉"}</button>
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--ivory-faint)", marginBottom: "0.3rem" }}>
                  {lang === "en" ? "true" : "真"} {trueR.toFixed(2)} · {lang === "en" ? "est" : "估"} {q.toFixed(2)}
                </div>
                <div style={{ height: 6, background: "var(--ink-1)", position: "relative", marginBottom: "0.3rem" }}>
                  <div style={{ height: "100%", width: `${q * 100}%`, background: "var(--gold)" }} />
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", color: "var(--ivory-faint)" }}>
                  {pulls[i]} {lang === "en" ? "pulls" : "次"}
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent history */}
        <div style={{ display: "flex", gap: "2px", marginBottom: "1rem", flexWrap: "wrap" }}>
          {history.slice(-100).map((arm, i) => (
            <div key={i} style={{
              width: 6, height: 14,
              background: arm === 3 ? "var(--gold)" : `hsl(${arm * 60}, 30%, 55%)`,
              opacity: 0.4 + (i / 100) * 0.6,
            }} />
          ))}
        </div>

        <div className="demo-controls">
          <div className="demo-control">
            <label>{lang === "en" ? "Strategy" : "策略"}</label>
            <div style={{ display: "flex", gap: "0.3rem", marginTop: "0.4rem" }}>
              {(["epsilon", "ucb", "thompson"] as Strategy[]).map(s => (
                <button key={s} onClick={() => setStrategy(s)} style={{ flex: 1, padding: "0.4em", fontSize: "0.66rem", borderColor: strategy === s ? "var(--gold)" : "var(--line-strong)", color: strategy === s ? "var(--gold)" : "var(--ivory-dim)" }}>
                  {s === "epsilon" ? "ε-greedy" : s === "ucb" ? "UCB" : "Thompson"}
                </button>
              ))}
            </div>
          </div>
          {strategy === "epsilon" && (
            <div className="demo-control">
              <label>{lang === "en" ? "ε (explore rate)" : "ε（探索率）"} <span className="value">{epsilon.toFixed(2)}</span></label>
              <input type="range" min={0} max={0.5} step={0.01} value={epsilon} onChange={e => setEpsilon(+e.target.value)} />
            </div>
          )}
          <div className="demo-control">
            <label>{lang === "en" ? "Auto" : "自动"}</label>
            <button onClick={() => setRunning(r => !r)} style={{ width: "100%", marginTop: "0.4rem" }}>
              {running ? (lang === "en" ? "Stop" : "停止") : (lang === "en" ? "Run 16/s" : "16 次/秒")}
            </button>
          </div>
          <div className="demo-control">
            <label>&nbsp;</label>
            <button onClick={reset} style={{ width: "100%", marginTop: "0.4rem" }}>{lang === "en" ? "Reset" : "重置"}</button>
          </div>
        </div>
        <p style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--ivory-faint)" }}>
          {lang === "en"
            ? "Arm D pays best (66 %). A good RL algorithm finds it without being told. ε-greedy explores randomly; UCB explores by uncertainty; Thompson samples from each arm's posterior. They all converge — at different speeds."
            : "D 摇杆收益最高（66%）。优秀的 RL 算法无需被告知就能找出它。ε-贪心随机探索；UCB 按不确定度探索；Thompson 从各臂后验中采样。它们都会收敛——只是速度不同。"}
        </p>
      </div>
    </div>
  );
}

// Beta sample via two gammas (Marsaglia-Tsang)
function sampleGamma(shape: number): number {
  if (shape < 1) {
    const u = Math.random();
    return sampleGamma(shape + 1) * Math.pow(u, 1 / shape);
  }
  const d = shape - 1 / 3;
  const c = 1 / Math.sqrt(9 * d);
  while (true) {
    let x: number, v: number;
    do {
      const u1 = Math.random(), u2 = Math.random();
      x = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      v = 1 + c * x;
    } while (v <= 0);
    v = v * v * v;
    const u = Math.random();
    if (u < 1 - 0.0331 * x * x * x * x) return d * v;
    if (Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v;
  }
}
function sampleBeta(a: number, b: number): number {
  const x = sampleGamma(a);
  const y = sampleGamma(b);
  return x / (x + y);
}
