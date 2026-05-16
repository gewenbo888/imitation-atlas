"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/lib/LangContext";

const SENTENCE_EN = ["The", "cat", "sat", "on", "the", "mat", "because", "it", "was", "tired"];
const SENTENCE_ZH = ["这只", "猫", "坐在", "垫子", "上", "因为", "它", "很", "累"];

const EN_GROUPS: Record<string, number> = {
  The: 0, cat: 1, sat: 2, on: 3, the: 0, mat: 4, because: 5, it: 1, was: 2, tired: 6,
};
const ZH_GROUPS: Record<string, number> = {
  这只: 0, 猫: 1, 坐在: 2, 垫子: 3, 上: 3, 因为: 4, 它: 1, 很: 5, 累: 6,
};

function softmax(arr: number[]): number[] {
  const m = Math.max(...arr);
  const exps = arr.map(x => Math.exp(x - m));
  const s = exps.reduce((a, b) => a + b, 0);
  return exps.map(x => x / s);
}

export default function AttentionDemo() {
  const { lang } = useLang();
  const [head, setHead] = useState(0);
  const [pick, setPick] = useState<number | null>(7);

  const tokens = lang === "en" ? SENTENCE_EN : SENTENCE_ZH;
  const groups = lang === "en" ? EN_GROUPS : ZH_GROUPS;

  const attention = useMemo(() => {
    const n = tokens.length;
    // 3 hand-tuned heads: 0 = coreference-ish, 1 = positional, 2 = semantic-class
    const head0 = (i: number, j: number) => groups[tokens[i]] === groups[tokens[j]] ? 4 : -2;
    const head1 = (i: number, j: number) => -Math.abs(i - j) * 1.2;
    const head2 = (i: number, j: number) => {
      const same = groups[tokens[i]] === groups[tokens[j]] ? 1.5 : 0;
      const close = -Math.abs(i - j) * 0.4;
      const self = i === j ? -3 : 0;
      return same + close + self;
    };
    const fn = head === 0 ? head0 : head === 1 ? head1 : head2;
    const matrix: number[][] = [];
    for (let i = 0; i < n; i++) {
      const row: number[] = [];
      for (let j = 0; j < n; j++) row.push(fn(i, j));
      matrix.push(softmax(row));
    }
    return matrix;
  }, [tokens, head, groups]);

  return (
    <div className="demo-box">
      <div className="demo-header">
        <span className="label">{lang === "en" ? "Live · Attention heatmap" : "实时 · 注意力热图"}</span>
        <span>{lang === "en" ? "Click a token to see what it attends to" : "点击 token 查看它在关注哪里"}</span>
      </div>
      <div className="demo-body">
        <div style={{ display: "flex", gap: "0.4rem", marginBottom: "1rem", flexWrap: "wrap" }}>
          {tokens.map((tk, i) => {
            const att = pick !== null ? attention[pick][i] : 0;
            const intensity = Math.pow(att, 0.5);
            const bg = pick === i
              ? `rgba(212,165,116,0.9)`
              : `rgba(212,165,116,${intensity * 0.85})`;
            const fg = (intensity > 0.4 || pick === i) ? "var(--ink-0)" : "var(--ivory)";
            return (
              <button
                key={i}
                onClick={() => setPick(i)}
                style={{
                  background: bg,
                  color: fg,
                  border: pick === i ? "1px solid var(--gold)" : "1px solid var(--line-strong)",
                  padding: "0.6em 0.9em",
                  fontFamily: "var(--serif)",
                  fontSize: "1.1rem",
                  textTransform: "none",
                  letterSpacing: 0,
                  cursor: "pointer",
                  position: "relative",
                  minWidth: "2.4em",
                }}
              >
                {tk}
                {pick !== null && (
                  <span style={{ display: "block", fontFamily: "var(--mono)", fontSize: "0.65rem", marginTop: "0.2rem", opacity: 0.85 }}>
                    {att.toFixed(2)}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Full matrix view */}
        <div style={{ marginTop: "1.5rem", overflowX: "auto" }}>
          <table style={{ borderCollapse: "collapse", fontFamily: "var(--mono)", fontSize: "0.7rem" }}>
            <thead>
              <tr>
                <th style={{ padding: "0.3em" }}></th>
                {tokens.map((tk, i) => <th key={i} style={{ padding: "0.3em", color: "var(--gold)" }}>{tk}</th>)}
              </tr>
            </thead>
            <tbody>
              {tokens.map((tk, i) => (
                <tr key={i}>
                  <td style={{ padding: "0.3em 0.6em", color: "var(--gold)", textAlign: "right" }}>{tk}</td>
                  {attention[i].map((a, j) => (
                    <td key={j} style={{
                      padding: 0,
                      width: "44px",
                      height: "26px",
                      textAlign: "center",
                      background: `rgba(212,165,116,${Math.pow(a, 0.55) * 0.9})`,
                      color: a > 0.3 ? "var(--ink-0)" : "var(--ivory-faint)",
                      border: "1px solid rgba(11,11,20,0.7)",
                    }}>
                      {a > 0.05 ? a.toFixed(2) : ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="demo-controls">
          <div className="demo-control">
            <label>{lang === "en" ? "Attention head" : "注意力头"}</label>
            <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.4rem" }}>
              {[0, 1, 2].map(h => (
                <button key={h} onClick={() => setHead(h)} style={{ flex: 1, padding: "0.4em", fontSize: "0.7rem", borderColor: head === h ? "var(--gold)" : "var(--line-strong)", color: head === h ? "var(--gold)" : "var(--ivory-dim)" }}>
                  {h === 0 ? (lang === "en" ? "Coreference" : "指代") : h === 1 ? (lang === "en" ? "Positional" : "位置") : (lang === "en" ? "Semantic" : "语义")}
                </button>
              ))}
            </div>
          </div>
        </div>
        <p style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--ivory-faint)" }}>
          {lang === "en"
            ? `Each row shows where one token "looks" for context. The "coreference" head wires '${lang === "en" ? "it" : "它"}' back to '${lang === "en" ? "cat" : "猫"}' — the soul of analogical reasoning in modern LLMs.`
            : "每行展示一个 token 去哪里“看”上下文。“指代”头把“它”连回“猫”——这就是现代 LLM 中类比推理的灵魂。"}
        </p>
      </div>
    </div>
  );
}
