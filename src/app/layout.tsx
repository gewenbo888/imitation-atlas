import type { Metadata } from "next";
import Script from "next/script";
import { LangProvider } from "@/lib/LangContext";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://imitation-atlas.psyverse.fun"),
  title: "The Imitation Atlas · 模仿图谱 | What does AI imitate?",
  description:
    "A bilingual deep map of how artificial intelligence imitates nature and the human mind — fractals, entropy, evolution, neurons, empiricism, reinforcement, symbolism, analogy, Bayes, imagination, emotion.",
  keywords: [
    "AI", "artificial intelligence", "neural networks", "diffusion models",
    "transformer", "attention", "fractal generative models", "genetic algorithms",
    "reinforcement learning", "Bayesian", "symbolic AI", "imagination", "emotion",
    "AI taxonomy", "AI paradigms", "AI origins", "cognitive science", "philosophy of AI",
    "人工智能", "神经网络", "扩散模型", "Transformer", "分形", "遗传算法", "强化学习",
    "贝叶斯", "符号主义", "类比", "想象", "情绪", "模仿图谱"
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "The Imitation Atlas 模仿图谱 · what AI imitates" }],
    title: "The Imitation Atlas · 模仿图谱",
    description: "Eleven paradigms. Two open questions. A bilingual map of how AI mimics nature and mind.",
    url: "https://imitation-atlas.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "The Imitation Atlas · 模仿图谱",
    description: "A bilingual map of how AI mimics nature and mind.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0b0b14" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&family=Noto+Serif+SC:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "The Imitation Atlas",
              alternateName: "模仿图谱",
              description: "A bilingual deep map of how AI imitates nature and the human mind.",
              url: "https://imitation-atlas.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
