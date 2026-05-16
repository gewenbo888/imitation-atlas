"use client";

import { useLang } from "@/lib/LangContext";
import { STRINGS } from "@/lib/content";

export default function Nav() {
  const { lang, setLang } = useLang();
  return (
    <nav className="nav">
      <a href="#top" className="nav-brand">
        <span className="glyph" aria-hidden>
          <svg viewBox="0 0 32 32" width="22" height="22">
            <circle cx="16" cy="16" r="2.4" fill="currentColor" />
            <circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.6" />
            <line x1="16" y1="2" x2="16" y2="30" stroke="currentColor" strokeWidth="0.4" opacity="0.5" />
            <line x1="2" y1="16" x2="30" y2="16" stroke="currentColor" strokeWidth="0.4" opacity="0.5" />
          </svg>
        </span>
        {lang === "en" ? STRINGS.brand.en : STRINGS.brand.zh}
      </a>
      <div className="nav-links">
        <a href="#atlas">{lang === "en" ? "Atlas" : "图谱"}</a>
        <a href="#paradigm-fractals">{lang === "en" ? "Paradigms" : "范式"}</a>
        <a href="#missing">{lang === "en" ? "Missing" : "悬题"}</a>
        <a href="#timeline">{lang === "en" ? "Timeline" : "纪年"}</a>
        <a href="#future">{lang === "en" ? "Future" : "未来"}</a>
        <span className="sep">·</span>
        <div className="lang-toggle">
          <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
          <button className={lang === "zh" ? "active" : ""} onClick={() => setLang("zh")}>中</button>
        </div>
      </div>
    </nav>
  );
}
