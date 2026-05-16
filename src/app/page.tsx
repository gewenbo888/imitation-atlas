"use client";

import { useLang, t } from "@/lib/LangContext";
import { PARADIGMS, STRINGS, TIMELINE, FUTURE_NOTES, APPLICATIONS } from "@/lib/content";
import Nav from "@/components/Nav";
import HeroCanvas from "@/components/HeroCanvas";
import FractalDemo from "@/components/demos/FractalDemo";
import DiffusionDemo from "@/components/demos/DiffusionDemo";
import EvolutionDemo from "@/components/demos/EvolutionDemo";
import NeuronDemo from "@/components/demos/NeuronDemo";
import AttentionDemo from "@/components/demos/AttentionDemo";
import BayesDemo from "@/components/demos/BayesDemo";
import BanditDemo from "@/components/demos/BanditDemo";

function Demo({ kind }: { kind?: string }) {
  if (kind === "fractal") return <FractalDemo />;
  if (kind === "diffusion") return <DiffusionDemo />;
  if (kind === "evolution") return <EvolutionDemo />;
  if (kind === "neuron") return <NeuronDemo />;
  if (kind === "attention") return <AttentionDemo />;
  if (kind === "bayes") return <BayesDemo />;
  if (kind === "bandit") return <BanditDemo />;
  return null;
}

export default function Page() {
  const { lang } = useLang();
  const T = (o: { en: string; zh: string }) => t(o, lang);

  return (
    <>
      <Nav />

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <HeroCanvas />
          <div className="col">
            <div className="eyebrow rise">{T(STRINGS.hero.eyebrow)}</div>
            <h1 className="hero-title rise d1">
              {T(STRINGS.hero.title_a)} <span className="accent">{T(STRINGS.hero.title_b)}</span>{T(STRINGS.hero.title_c)}
            </h1>
            <p className="hero-sub rise d2">{T(STRINGS.hero.sub)}</p>
            <div className="hero-meta rise d3">
              <span><strong>11</strong> {T(STRINGS.hero.paradigms).replace(/^[\d]+\s*/, "")}</span>
              <span><strong>5</strong> {T(STRINGS.hero.domains).replace(/^[\d]+\s*/, "")}</span>
              <span><strong>3C</strong> {T(STRINGS.hero.centuries)}</span>
              <span><strong>2</strong> {T(STRINGS.hero.open_questions).replace(/^[\d]+\s*/, "")}</span>
            </div>
            <div style={{ marginTop: "3.5rem", display: "flex", gap: "1rem" }} className="rise d4">
              <a href="#atlas"><button className="primary">{T(STRINGS.cta.explore)}</button></a>
              <a href="#paradigm-fractals"><button>{T(STRINGS.cta.skip_intro)} →</button></a>
            </div>
          </div>
        </section>

        {/* THESIS */}
        <section style={{ padding: "5rem 0" }}>
          <div className="col-narrow">
            <div className="eyebrow">{T(STRINGS.intro.eyebrow)}</div>
            <h2 style={{ marginBottom: "2.5rem" }}>{T(STRINGS.intro.h2)}</h2>
            <p className="lead" style={{ marginBottom: "1.6em" }}>{T(STRINGS.intro.p1)}</p>
            <p style={{ marginBottom: "1.6em" }}>{T(STRINGS.intro.p2)}</p>
            <p>{T(STRINGS.intro.p3)}</p>

            <div className="quote">
              {lang === "en"
                ? "Talent hits a target no one else can hit. Genius hits a target no one else can see."
                : "天才命中无人能见的靶。"}
              <span className="attr">— Arthur Schopenhauer</span>
            </div>
          </div>
        </section>

        {/* ATLAS GRID */}
        <section id="atlas">
          <div className="col">
            <div className="eyebrow">{T(STRINGS.atlas.eyebrow)}</div>
            <h2>{T(STRINGS.atlas.h2)}</h2>
            <p className="lead" style={{ marginTop: "1.5rem", maxWidth: "55ch" }}>{T(STRINGS.atlas.p)}</p>

            <div className="atlas-grid">
              {PARADIGMS.map((p) => (
                <a key={p.id} className="atlas-cell" href={`#paradigm-${p.id}`}>
                  <span className="num">§ {p.num} · {T(p.domain)}</span>
                  <h4>{T(p.mimics)}</h4>
                  <span className="meta">{T(p.method)}</span>
                  <p className="summary">{T(p.oneline)}</p>
                  <span className="meta" style={{ marginTop: "auto", color: "var(--gold)", paddingTop: "0.6rem" }}>
                    {T(STRINGS.status[p.status])} · {p.era}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* PARADIGMS */}
        {PARADIGMS.map((p) => (
          <section key={p.id} id={`paradigm-${p.id}`} className="paradigm">
            <div className="col">
              <div className="paradigm-head">
                <div>
                  <div className="id">§ {p.num} — {p.era}</div>
                  <h2>{T(p.mimics)}</h2>
                  <p className="sub">{T(p.oneline)}</p>

                  <ul className="kv-list">
                    <li><span className="k">{T(STRINGS.sec.domain)}</span><span className="v">{T(p.domain)}</span></li>
                    <li><span className="k">{T(STRINGS.sec.mimics)}</span><span className="v">{T(p.mimics)}</span></li>
                    <li><span className="k">{T(STRINGS.sec.method)}</span><span className="v">{T(p.method)}</span></li>
                    <li><span className="k">{T(STRINGS.sec.status)}</span><span className="v" style={{ color: p.status === "open" ? "var(--crimson)" : p.status === "frontier" ? "var(--gold)" : "var(--jade)" }}>{T(STRINGS.status[p.status])}</span></li>
                  </ul>
                </div>

                <div>
                  <div className="paradigm-grid">
                    <div>
                      <h3>{T(STRINGS.sec.history)}</h3>
                      <p>{T(p.longform.history)}</p>
                      <h3>{T(STRINGS.sec.mechanism)}</h3>
                      <p>{T(p.longform.mechanism)}</p>
                    </div>
                    <div>
                      <h3>{T(STRINGS.sec.applications)}</h3>
                      <p>{T(p.longform.applications)}</p>
                      <h3>{T(STRINGS.sec.future)}</h3>
                      <p>{T(p.longform.future)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {p.demo && <Demo kind={p.demo} />}

              {p.status === "open" && (
                <div className="gap-block">
                  <div className="label">{lang === "en" ? "Open question · not yet implemented" : "悬题 · 尚未实现"}</div>
                  <p style={{ margin: 0, color: "var(--ivory-dim)" }}>
                    {lang === "en"
                      ? "No working artificial analogue exists. The honest atlas marks the gap rather than papering over it."
                      : "尚无可工作的人工对应物。诚实的图谱标出这道鸿沟，而非用言辞糊住它。"}
                  </p>
                </div>
              )}
            </div>
          </section>
        ))}

        {/* MISSING SECTION */}
        <section id="missing" style={{ background: "linear-gradient(180deg, var(--ink-1), var(--ink-2))" }}>
          <div className="col-narrow">
            <div className="eyebrow">{T(STRINGS.missing.eyebrow)}</div>
            <h2 style={{ marginBottom: "2.5rem" }}>{T(STRINGS.missing.h2)}</h2>
            <p className="lead">{T(STRINGS.missing.p)}</p>

            <div className="quote">
              {lang === "en"
                ? "I am enough of an artist to draw freely upon my imagination. Imagination is more important than knowledge."
                : "我是个艺术家，我自由地从想象中汲取。想象比知识更重要。"}
              <span className="attr">— Albert Einstein, 1929</span>
            </div>

            <p>
              {lang === "en"
                ? "The two missing paradigms in the table — bold imagination and felt emotion — are not technical oversights. They are the deepest open questions in AI, and possibly in philosophy. Without imagination, AI can interpolate but not invent. Without emotion, AI can compute but not care. Closing these gaps is what will distinguish the 21st century's late AI from its early AI."
                : "表中两项缺失的范式——大胆的想象与被感受的情绪——并非技术疏漏。它们是 AI 中最深的悬题，也或许是哲学中最深的悬题。没有想象，AI 能插值但不能发明；没有情绪，AI 能计算但不能在乎。弥合这两道鸿沟，是 21 世纪晚期 AI 与早期 AI 的真正分水岭。"}
            </p>
          </div>
        </section>

        {/* TIMELINE */}
        <section id="timeline">
          <div className="col">
            <div className="eyebrow">{T(STRINGS.timeline.eyebrow)}</div>
            <h2>{T(STRINGS.timeline.h2)}</h2>

            <div className="timeline" style={{ marginTop: "4rem" }}>
              {TIMELINE.map((tm, i) => (
                <div className="timeline-item" key={i}>
                  <div className="timeline-year">{tm.year}</div>
                  <div className="timeline-title">{T(tm.title)}</div>
                  <p className="timeline-desc">{T(tm.desc)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FUTURE */}
        <section id="future">
          <div className="col">
            <div className="eyebrow">{T(STRINGS.future.eyebrow)}</div>
            <h2>{T(STRINGS.future.h2)}</h2>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1px", marginTop: "3rem", background: "var(--line)" }}>
              {FUTURE_NOTES.map((f, i) => (
                <div key={i} style={{ background: "var(--ink-1)", padding: "2rem 1.6rem" }}>
                  <h4 style={{ color: "var(--gold-bright)", marginBottom: "0.8rem" }}>{T(f.title)}</h4>
                  <p style={{ fontSize: "0.96rem", color: "var(--ivory-dim)", margin: 0 }}>{T(f.body)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* APPLICATIONS */}
        <section id="applications">
          <div className="col">
            <div className="eyebrow">{T(STRINGS.applications.eyebrow)}</div>
            <h2>{T(STRINGS.applications.h2)}</h2>

            <div style={{ marginTop: "3rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>
              {APPLICATIONS.map((a, i) => (
                <div key={i} className="card">
                  <h3 style={{ color: "var(--gold-bright)", marginBottom: "1.2rem" }}>{T(a.sector)}</h3>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {a.items.map((it, j) => (
                      <li key={j} style={{ padding: "0.7rem 0", borderBottom: "1px solid var(--line)", fontSize: "0.94rem", color: "var(--ivory-dim)" }}>
                        {T(it)}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSE */}
        <section style={{ padding: "8rem 0", textAlign: "center" }}>
          <div className="col-narrow">
            <h2 style={{ marginBottom: "2rem" }}>
              {lang === "en" ? "The map is not the territory." : "地图不是疆域。"}
            </h2>
            <p className="lead" style={{ margin: "0 auto" }}>
              {lang === "en"
                ? "But for a generation building artificial minds, a map is the difference between an exploration and a wander. This is yours. Use it. Share it. Add to it."
                : "但对于一代正在构造人工心智的人而言，地图区分了\"探索\"与\"游荡\"。这张图谱是你的。请使用它、分享它、向它添加。"}
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="col">
            <div className="footer-grid">
              <div>
                <h5>{lang === "en" ? STRINGS.brand.en : STRINGS.brand.zh}</h5>
                <p style={{ color: "var(--ivory-dim)", marginBottom: "1rem", maxWidth: "40ch" }}>{T(STRINGS.footer.tagline)}</p>
                <p>{T(STRINGS.footer.by)} · <a href="https://psyverse.fun">psyverse.fun</a></p>
              </div>
              <div>
                <h5>{T(STRINGS.footer.explore)}</h5>
                <ul>
                  <li><a href="https://psyverse.fun">{T(STRINGS.footer.portfolio)}</a></li>
                  <li><a href="https://psyverse.fun/atlas.html">{T(STRINGS.footer.atlas_grid)}</a></li>
                </ul>
              </div>
              <div>
                <h5>{T(STRINGS.footer.other)}</h5>
                <ul>
                  <li><a href="https://brain-atlas.psyverse.fun">Brain Atlas</a></li>
                  <li><a href="https://thinking-styles-atlas.psyverse.fun">Thinking Styles</a></li>
                  <li><a href="https://chip-war-atlas.psyverse.fun">Chip War Atlas</a></li>
                </ul>
              </div>
            </div>
            <div style={{ paddingTop: "2rem", borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
              <span>{T(STRINGS.footer.rights)}</span>
              <span>v1.0 · {new Date().toISOString().slice(0, 10)}</span>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
