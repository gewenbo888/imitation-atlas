"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "./content";

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangCtx = createContext<Ctx>({ lang: "en", setLang: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem("ia.lang") as Lang)) || null;
    if (saved === "en" || saved === "zh") {
      setLangState(saved);
      document.documentElement.classList.toggle("zh", saved === "zh");
      document.documentElement.lang = saved === "zh" ? "zh-CN" : "en";
    } else {
      const browser = (typeof navigator !== "undefined" && navigator.language) || "en";
      const initial = browser.toLowerCase().startsWith("zh") ? "zh" : "en";
      setLangState(initial);
      document.documentElement.classList.toggle("zh", initial === "zh");
      document.documentElement.lang = initial === "zh" ? "zh-CN" : "en";
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      localStorage.setItem("ia.lang", l);
      document.documentElement.classList.toggle("zh", l === "zh");
      document.documentElement.lang = l === "zh" ? "zh-CN" : "en";
    }
  };

  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
export const t = <T extends { en: string; zh: string }>(o: T, lang: Lang) => o[lang];
