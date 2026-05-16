"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/LangContext";

export default function FractalDemo() {
  const { lang } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const [iters, setIters] = useState(80);
  const [zoom, setZoom] = useState(1);
  const [cx, setCx] = useState(-0.5);
  const [cy, setCy] = useState(0);
  const [scheme, setScheme] = useState<"gold" | "indigo" | "fire">("gold");

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    const img = ctx.createImageData(W, H);
    const data = img.data;
    const span = 3 / zoom;
    const xmin = cx - span / 2;
    const ymin = cy - (span * H) / W / 2;
    const dx = span / W;
    const dy = (span * H) / W / H;
    for (let py = 0; py < H; py++) {
      for (let px = 0; px < W; px++) {
        const x0 = xmin + px * dx;
        const y0 = ymin + py * dy;
        let x = 0, y = 0;
        let i = 0;
        while (x * x + y * y < 4 && i < iters) {
          const xt = x * x - y * y + x0;
          y = 2 * x * y + y0;
          x = xt;
          i++;
        }
        const idx = (py * W + px) * 4;
        if (i === iters) {
          data[idx] = data[idx + 1] = data[idx + 2] = 8;
        } else {
          const log_zn = Math.log(x * x + y * y) / 2;
          const nu = Math.log(log_zn / Math.log(2)) / Math.log(2);
          const it = i + 1 - nu;
          const t = it / iters;
          let r = 0, g = 0, b = 0;
          if (scheme === "gold") {
            r = Math.floor(255 * Math.pow(t, 0.4));
            g = Math.floor(180 * Math.pow(t, 0.7));
            b = Math.floor(90 * Math.pow(t, 1.2));
          } else if (scheme === "indigo") {
            r = Math.floor(80 * Math.pow(t, 1.4));
            g = Math.floor(120 * Math.pow(t, 0.9));
            b = Math.floor(240 * Math.pow(t, 0.5));
          } else {
            r = Math.floor(255 * Math.pow(t, 0.3));
            g = Math.floor(100 * Math.pow(t, 1.0));
            b = Math.floor(40 * Math.pow(t, 1.8));
          }
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
        }
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [iters, zoom, cx, cy, scheme]);

  const onClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = ref.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const py = ((e.clientY - rect.top) / rect.height) * canvas.height;
    const span = 3 / zoom;
    const xmin = cx - span / 2;
    const ymin = cy - (span * canvas.height) / canvas.width / 2;
    const nx = xmin + (px / canvas.width) * span;
    const ny = ymin + (py / canvas.height) * (span * canvas.height / canvas.width);
    setCx(nx);
    setCy(ny);
    setZoom(z => z * 2.4);
  };

  const reset = () => { setCx(-0.5); setCy(0); setZoom(1); };

  return (
    <div className="demo-box">
      <div className="demo-header">
        <span className="label">{lang === "en" ? "Live · Fractal generator" : "实时 · 分形生成器"}</span>
        <span>{lang === "en" ? "Click to zoom · forever" : "点击放大 · 永无止境"}</span>
      </div>
      <div className="demo-body">
        <canvas ref={ref} width={720} height={460} onClick={onClick} style={{ cursor: "crosshair", width: "100%", height: "auto", imageRendering: "auto" }} />
        <div className="demo-controls">
          <div className="demo-control">
            <label>{lang === "en" ? "Iterations" : "迭代次数"} <span className="value">{iters}</span></label>
            <input type="range" min={20} max={400} value={iters} onChange={e => setIters(+e.target.value)} />
          </div>
          <div className="demo-control">
            <label>{lang === "en" ? "Zoom" : "缩放"} <span className="value">{zoom.toFixed(1)}×</span></label>
            <input type="range" min={1} max={10000} step={0.1} value={zoom} onChange={e => setZoom(+e.target.value)} />
          </div>
          <div className="demo-control">
            <label>{lang === "en" ? "Palette" : "色板"}</label>
            <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.4rem" }}>
              {(["gold", "indigo", "fire"] as const).map(s => (
                <button key={s} onClick={() => setScheme(s)} style={{ flex: 1, padding: "0.4em", fontSize: "0.7rem", borderColor: scheme === s ? "var(--gold)" : "var(--line-strong)", color: scheme === s ? "var(--gold)" : "var(--ivory-dim)" }}>{s}</button>
              ))}
            </div>
          </div>
          <div className="demo-control">
            <label>{lang === "en" ? "View" : "视图"}</label>
            <button onClick={reset} style={{ width: "100%", marginTop: "0.4rem" }}>{lang === "en" ? "Reset" : "重置"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
