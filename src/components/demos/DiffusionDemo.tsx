"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/LangContext";

const W = 80;
const H = 80;
const TOTAL_STEPS = 60;

function targetField(): number[] {
  const arr = new Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const cx = W / 2, cy = H / 2;
      const r = Math.hypot(x - cx, y - cy);
      const ang = Math.atan2(y - cy, x - cx);
      const petal = 0.5 + 0.5 * Math.cos(4 * ang);
      const radial = Math.exp(-Math.pow((r - 22) / 12, 2));
      const center = Math.exp(-Math.pow(r / 7, 2));
      const v = 0.85 * radial * petal + 0.4 * center;
      arr[y * W + x] = Math.max(0, Math.min(1, v));
    }
  }
  return arr;
}

export default function DiffusionDemo() {
  const { lang } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(TOTAL_STEPS);
  const [playing, setPlaying] = useState(false);
  const targetRef = useRef<number[]>(targetField());
  const noiseRef = useRef<number[]>([]);

  useEffect(() => {
    const arr = new Array(W * H);
    for (let i = 0; i < arr.length; i++) arr[i] = Math.random() * 2 - 1;
    noiseRef.current = arr;
  }, []);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const img = ctx.createImageData(W, H);
    const a = step / TOTAL_STEPS;
    const target = targetRef.current;
    const noise = noiseRef.current;
    for (let i = 0; i < W * H; i++) {
      const v = (1 - a) * target[i] + a * (0.5 + 0.5 * noise[i]);
      const c01 = Math.max(0, Math.min(1, v));
      const r = Math.floor(20 + 235 * Math.pow(c01, 0.55));
      const g = Math.floor(14 + 180 * Math.pow(c01, 0.75));
      const b = Math.floor(28 + 100 * Math.pow(c01, 1.2));
      const idx = i * 4;
      img.data[idx] = r;
      img.data[idx + 1] = g;
      img.data[idx + 2] = b;
      img.data[idx + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    const out = ref.current;
    if (out) {
      const oc = out.getContext("2d");
      if (oc) {
        oc.imageSmoothingEnabled = false;
      }
    }
  }, [step]);

  useEffect(() => {
    if (!playing) return;
    let raf: number;
    let direction = -1;
    const tick = () => {
      setStep(s => {
        let ns = s + direction;
        if (ns <= 0) { direction = 1; ns = 0; }
        if (ns >= TOTAL_STEPS) { direction = -1; ns = TOTAL_STEPS; }
        return ns;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const resample = () => {
    const arr = new Array(W * H);
    for (let i = 0; i < arr.length; i++) arr[i] = Math.random() * 2 - 1;
    noiseRef.current = arr;
    setStep(s => s);
  };

  return (
    <div className="demo-box">
      <div className="demo-header">
        <span className="label">{lang === "en" ? "Live · Diffusion schedule" : "实时 · 扩散进程"}</span>
        <span style={{ fontFamily: "var(--mono)", color: "var(--ivory-dim)" }}>
          t = {step} / {TOTAL_STEPS} · σ = {(step / TOTAL_STEPS).toFixed(2)}
        </span>
      </div>
      <div className="demo-body">
        <canvas ref={ref} width={W} height={H} style={{ width: "100%", height: "auto", imageRendering: "pixelated", aspectRatio: "1/1" }} />
        <div className="demo-controls">
          <div className="demo-control" style={{ gridColumn: "1 / -1" }}>
            <label>{lang === "en" ? "Noise level (1 = pure noise, 0 = denoised)" : "噪声等级（1 = 纯噪声，0 = 完全去噪）"} <span className="value">{(step / TOTAL_STEPS).toFixed(2)}</span></label>
            <input type="range" min={0} max={TOTAL_STEPS} value={step} onChange={e => { setPlaying(false); setStep(+e.target.value); }} />
          </div>
          <div className="demo-control">
            <button onClick={() => setPlaying(p => !p)} style={{ width: "100%" }}>
              {playing ? (lang === "en" ? "Pause" : "暂停") : (lang === "en" ? "Play" : "播放")}
            </button>
          </div>
          <div className="demo-control">
            <button onClick={resample} style={{ width: "100%" }}>
              {lang === "en" ? "Resample noise" : "重采样噪声"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
