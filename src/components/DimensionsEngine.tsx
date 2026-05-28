"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, PANELS } from "./content";
import DimensionsField from "./DimensionsField";
import DimensionsDial from "./DimensionsDial";
import HistoryTimeline from "./HistoryTimeline";
import DimensionLadder from "./DimensionLadder";
import LightConeViz from "./LightConeViz";
import StringVibrationLab from "./StringVibrationLab";
import DimensionConsistency from "./DimensionConsistency";
import ExtraDimensionMap from "./ExtraDimensionMap";
import CalabiYauExplorer from "./CalabiYauExplorer";
import BraneCosmos from "./BraneCosmos";
import HolographicBulk from "./HolographicBulk";
import RealityAnalyst from "./RealityAnalyst";
import DimensionsRadar from "./DimensionsRadar";
import RecursiveDimensionsEngine from "./RecursiveDimensionsEngine";

function ConceptPanels({ id }: { id: string }) {
  const { lang } = useLang();
  const set = PANELS[id];
  if (!set) return null;
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {set.map((c, i) => (
        <div key={i} className="panel rounded-xl p-5">
          <div key={lang} className={`display text-base text-flux-400 lang-fade ${lang === "zh" ? "zh" : ""}`}>{c.t[lang]}</div>
          <p key={`d-${lang}`} className={`mt-2 text-sm leading-relaxed text-ink-300 lang-fade ${lang === "zh" ? "zh" : ""}`}>{c.d[lang]}</p>
        </div>
      ))}
    </div>
  );
}

const VIS: Record<string, ReactNode> = {
  dim: <DimensionLadder />,
  time: <LightConeViz />,
  string: <StringVibrationLab />,
  needeleven: <DimensionConsistency />,
  seven: <ExtraDimensionMap />,
  calabi: <CalabiYauExplorer />,
  brane: <BraneCosmos />,
  info: <HolographicBulk />,
  mind: <ConceptPanels id="mind" />,
};

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-ink-100/10 bg-void-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <div className="grid h-8 w-8 place-items-center rounded-md border border-flux-500/30 bg-void-800">
          <svg viewBox="0 0 32 32" className="h-5 w-5">
            {/* 11D mark: four nested rotated rings + central qubit */}
            <ellipse cx="16" cy="16" rx="11.5" ry="3.6" fill="none" stroke="#36e6ff" strokeWidth="1.2" opacity="0.85" />
            <ellipse cx="16" cy="16" rx="11.5" ry="3.6" fill="none" stroke="#9b6cff" strokeWidth="1.2" opacity="0.85" transform="rotate(45 16 16)" />
            <ellipse cx="16" cy="16" rx="11.5" ry="3.6" fill="none" stroke="#ffd277" strokeWidth="1.2" opacity="0.85" transform="rotate(90 16 16)" />
            <ellipse cx="16" cy="16" rx="11.5" ry="3.6" fill="none" stroke="#ff93b6" strokeWidth="1.2" opacity="0.85" transform="rotate(135 16 16)" />
            <circle cx="16" cy="16" r="2.4" fill="#86ffd0" />
          </svg>
        </div>
        <div className="leading-tight">
          <div className="display text-base text-ink-50">Eleven-Dimensions Engine</div>
          <div className="zh text-[0.6rem] text-ink-500">十一维引擎</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink-500 lg:flex">
        <a href="#dial" className="hover:text-flux-400">Dial</a>
        <a href="#seven" className="hover:text-flux-400">The 7</a>
        <a href="#calabi" className="hover:text-flux-400">Calabi-Yau</a>
        <a href="#brane" className="hover:text-flux-400">Branes</a>
        <a href="#analyst" className="hover:text-flux-400">Analyst</a>
        <a href="#future" className="hover:text-flux-400">Future</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.6rem] uppercase tracking-[0.18em] text-flux-500 hover:text-flux-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0">
        <DimensionsField />
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-void-950/30 via-transparent to-void-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · the eleven-dimensions engine</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ink-500">
          EN · 中文 · dimensions × strings × branes × holography × consciousness
        </div>
        <h1 className="display mt-6 text-5xl leading-[0.94] text-ink-50 md:text-8xl">
          Eleven-<span className="spark-text">Dimensions</span> Engine
        </h1>
        <h2 className="zh mt-3 text-3xl text-ink-200 md:text-5xl">十一维宇宙引擎</h2>

        <p className="mt-9 max-w-2xl font-serif text-lg leading-relaxed text-ink-100 md:text-xl">
          <T v={{
            en: "We walk through three directions and feel one of time. Yet when string theory's equations are made consistent with quantum mechanics, six more directions appear; eleven, if M-theory is read whole. This is an atlas of what those extra dimensions might be — geometric, vibrational, informational, philosophical — and a careful one about what is mathematics, what is metaphor, and what remains open.",
            zh: "我们行走于三个方向，感觉着一道时间。然而当弦论的方程被要求与量子力学自洽，便另有六道方向现身；若把 M 理论完整读出，便是十一。这是一张图志：关于那些额外维度可能是什么——几何的、振动的、信息的、哲学的——也审慎地标明，哪一处是数学，哪一处是隐喻，哪一处仍旧开放。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl panel rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 font-serif text-xl leading-relaxed text-ink-50 md:text-2xl">
            <T v={{
              en: "What we call reality may be a low-dimensional projection of a vastly richer multidimensional system.",
              zh: "我们所称的现实，或许是一个远为丰盈的多维系统的低维投影。",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-500">
          <span>10 systems · 十大系统</span>
          <span>3 + 1 → 10 → 11 → ∞</span>
          <span>geometry · information · vibration · topology · probability · observer</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ s, vis }: { s: (typeof SECTIONS)[number]; vis?: ReactNode }) {
  return (
    <section id={s.id} className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="label-mono"><T v={s.kicker} /></div>
        <div className="mt-3 flex items-baseline gap-4">
          <span className="display text-5xl text-flux-500/30">{s.num}</span>
          <div>
            <h2 className="display text-3xl text-ink-50 md:text-5xl"><T v={s.title} /></h2>
            <h3 className="mt-1 text-base text-flux-400 md:text-lg"><T v={s.sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-flux opacity-60" />
        <p className="mt-8 max-w-3xl font-serif text-lg leading-relaxed text-ink-200"><T v={s.body} /></p>
        <div className="mt-5 flex items-start gap-3 max-w-3xl">
          <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-gold-400" />
          <p className="font-serif text-base italic leading-relaxed text-gold-300/90"><T v={s.ask} /></p>
        </div>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function Body() {
  const { lang } = useLang();
  const future = SECTIONS.find((s) => s.id === "future")!;
  const rest = SECTIONS.filter((s) => s.id !== "future");

  return (
    <main className="relative bg-void-950 text-ink-100">
      <Header />
      <Hero />

      {/* historical climb */}
      <section className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">The long climb · 漫长的攀升</div>
          <h2 className="display mt-3 text-4xl text-ink-50 md:text-5xl">
            <T v={{ en: "From three flat dimensions to eleven", zh: "从三维平直空间，到十一维" }} />
          </h2>
          <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-ink-200">
            <T v={{
              en: "It took two and a half millennia to climb from Euclid's three flat directions to M-theory's eleven. Each rung above the third was forced not by intuition but by the math — and each time, what 'dimension' meant grew stranger.",
              zh: "从欧几里得的三维平直空间，攀升到 M 理论的十一维，用了两千五百年。第三维以上的每一阶，都不是由直觉、而是由数学所迫——并且每一次，『维度』的含义都变得更加陌生。",
            }} />
          </p>
          <div className="mt-12"><HistoryTimeline /></div>
        </div>
      </section>

      {/* ticker */}
      <div className="border-y border-ink-100/10 bg-void-900 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-flux-400/80">
          {(lang === "zh"
            ? "0维 · 1维 · 2维 · 3维 · 4维时空 · 5维 · 6维 · 7维 · 8维 · 9维 · 10维超弦 · 11维 M 理论 · 卡拉比-丘 · 膜 · 体空间 · 全息 · 涌现几何 · 现实或许是低维的投影 · "
            : "0D · 1D · 2D · 3D · 4D SPACETIME · 5D · 6D · 7D · 8D · 9D · 10D SUPERSTRINGS · 11D M-THEORY · CALABI-YAU · BRANES · BULK · HOLOGRAPHY · EMERGENT GEOMETRY · REALITY MAY BE A LOW-DIMENSIONAL PROJECTION · ").repeat(2)}
        </div>
      </div>

      {/* Feature — the dimensions dial */}
      <section id="dial" className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">The dimensions dial · 维度旋钮</div>
          <h2 className="display mt-3 text-4xl text-ink-50 md:text-5xl">
            <T v={{ en: "Turn the dial, count the directions", zh: "转动旋钮，清点方向" }} />
          </h2>
          <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-ink-200">
            <T v={{
              en: "Three lenses, three ways the dimension count shapes physics. Slide the spacetime count and watch which theories the math will tolerate. Curl six dimensions into a Calabi-Yau manifold and see how particle masses respond. Zoom across sixty orders of magnitude and meet the regime each scale belongs to.",
              zh: "三道透镜，三种『维数如何塑造物理』的方式。滑动时空维数，看数学能容忍哪一种理论。把六维蜷曲为一个卡拉比-丘流形，看粒子的质量如何响应。横跨六十个数量级缩放，遇见每一个尺度所属的物理区域。",
            }} />
          </p>
          <div className="mt-10"><DimensionsDial /></div>
        </div>
      </section>

      {/* Sections 01–09 */}
      {rest.map((s) => (
        <SectionBlock key={s.id} s={s} vis={VIS[s.id]} />
      ))}

      {/* The Reality Analyst — AI layer */}
      <section id="analyst" className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">The reality analyst · 现实分析者</div>
          <h2 className="display mt-3 text-4xl text-ink-50 md:text-5xl">
            <T v={{ en: "Ask the open questions", zh: "追问那些开放的问题" }} />
          </h2>
          <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-ink-200">
            <T v={{
              en: "The hardest questions about dimensions don't have one answer — they have several, depending on which expert you ask. Pose a question, then hear it from a physicist, a cosmologist, a mathematician, a philosopher, an information theorist and a consciousness researcher in turn. Where they agree is solid ground; where they diverge is the live frontier.",
              zh: "关于维度最困难的问题，并没有单一的答案——而是有数个，取决于你问的是哪位专家。提出一个问题，再依次听物理学家、宇宙学家、数学家、哲学家、信息论者与意识研究者作答。他们一致之处，是坚实的地面；他们分歧之处，便是活跃的前沿。",
            }} />
          </p>
          <div className="mt-10"><RealityAnalyst /></div>
        </div>
      </section>

      {/* Meta-model — the reality architecture radar */}
      <section id="model" className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Meta-model · 元模型</div>
          <h2 className="display mt-3 text-4xl text-ink-50 md:text-5xl">
            <T v={{ en: "The architecture of reality", zh: "现实的建构" }} />
          </h2>
          <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-ink-200">
            <T v={{
              en: "If reality has an anatomy, it has ingredients. Score each major regime of physics across eight of them — geometry, information, vibration, topology, probability, observer, higher-D, computation — and a distinctive shape appears. Newtonian, relativistic, quantum, string and holographic physics each trace a very different polygon.",
              zh: "如果现实有一套解剖结构，它便有其成分。把每一个主要的物理区域，在八者上打分——几何、信息、振动、拓扑、概率、观察者、高维、计算——一个独特的形状便会显现。牛顿式、相对论、量子、弦论与全息物理，各自描出截然不同的多边形。",
            }} />
          </p>
          <div className="mt-6 max-w-3xl rounded-lg border border-flux-500/20 bg-void-900/50 p-4 font-mono text-[0.7rem] leading-relaxed text-flux-400/90">
            {lang === "zh"
              ? "现实 = 几何 + 信息 + 振动 + 拓扑 + 概率 + 观察者 + 高维 + 计算"
              : "Reality = Geometry + Information + Vibration + Topology + Probability + Observer + Higher-D + Computation"}
          </div>
          <div className="mt-12"><DimensionsRadar /></div>
        </div>
      </section>

      {/* Section 10 — the unified reality model */}
      <section id={future.id} className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono"><T v={future.kicker} /></div>
          <div className="mt-3 flex items-baseline gap-4">
            <span className="display text-5xl text-flux-500/30">{future.num}</span>
            <div>
              <h2 className="display text-3xl text-ink-50 md:text-5xl"><T v={future.title} /></h2>
              <h3 className="mt-1 text-base text-flux-400 md:text-lg"><T v={future.sub} /></h3>
            </div>
          </div>
          <div className="mt-5 h-px rule-flux opacity-60" />
          <p className="mt-8 max-w-3xl font-serif text-lg leading-relaxed text-ink-200"><T v={future.body} /></p>
          <div className="mt-5 flex items-start gap-3 max-w-3xl">
            <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-gold-400" />
            <p className="font-serif text-base italic leading-relaxed text-gold-300/90"><T v={future.ask} /></p>
          </div>
          <div className="mt-12"><RecursiveDimensionsEngine /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-ink-100/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-ink-50 md:text-6xl">
            <T v={{ en: "What we call reality may be the projection that survives onto the three directions our eyes happened to be built for.", zh: "我们所称的现实，或许只是在我们眼睛碰巧被造就来识别的那三个方向上，所幸存的投影。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl font-serif text-lg leading-relaxed text-ink-300">
            <T v={{
              en: "From Euclid's three flat directions to Riemann's n, from Minkowski's four to M-theory's eleven, the count has climbed. With each climb, 'dimension' grew stranger: a spatial direction, then a temporal one, then a curled-up topology, then a configuration in possibility space, then a feature of how quantum bits are correlated. Whether the world is fundamentally eleven-dimensional, or whether dimension itself is an emergent quantity in a deeper informational substrate, remains open. That openness is not embarrassment — it is the live edge of physics.",
              zh: "从欧几里得的三维平直空间，到黎曼的 n 维；从闵可夫斯基的四维，到 M 理论的十一维——数字一直在攀升。每一次攀升，『维度』都变得更加陌生：先是一道空间方向，再是一道时间方向，再是一种被蜷曲的拓扑，再是可能性空间中的一种配置，再是量子比特如何相关联的一种特征。世界是否归根结底是十一维的，抑或维度本身只是某个更深的信息基底中涌现的量，仍属开放。这份开放并非令人难堪——它正是物理学活生生的边缘。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-flux-500/25 bg-void-900 p-5">
            <p className="text-xs leading-relaxed text-ink-500">
              <T v={{
                en: "A conceptual, educational resource synthesising relativity, quantum theory, string and M-theory, holography and quantum information. Interpretive, not the last word — every frontier here remains an open scientific and philosophical question, and speculation is marked as such.",
                zh: "一份概念性、教育性的资料，综合了相对论、量子理论、弦论与 M 理论、全息原理与量子信息。它是诠释，而非定论——此处的每一道前沿，都仍是开放的科学与哲学问题，推测之处亦已如实标明。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-flux" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-flux-500/70">
            Eleven-Dimensions Engine · 十一维引擎 · Psyverse · 2026
          </p>
        </div>
      </section>

      <footer className="border-t border-ink-100/10 bg-void-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-ink-50">Eleven-Dimensions Engine</div>
            <div className="zh mt-1 text-sm text-ink-300">十一维引擎</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-500">
              <T v={{ en: "Dimensions, string theory, M-theory, Calabi-Yau geometry, branes, holography, information and consciousness — and the question of whether reality is, at bottom, an eleven-dimensional thing seen through a three-dimensional aperture.", zh: "维度、弦论、M 理论、卡拉比-丘几何、膜、全息原理、信息与意识——以及那个问题：现实归根结底，是否是一件十一维的事物，从一道三维的孔径中被看见。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink-500">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-flux-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ink-300">
              <li><a href="https://spacetime-engine.psyverse.fun" className="hover:text-flux-300">Spacetime Engine · 时空引擎</a></li>
              <li><a href="https://dimension.psyverse.fun" className="hover:text-flux-300">Dimension · 维度</a></li>
              <li><a href="https://gravity-engine.psyverse.fun" className="hover:text-flux-300">Gravity Engine · 引力引擎</a></li>
              <li><a href="https://quantum-reality.psyverse.fun" className="hover:text-flux-300">Quantum Reality · 量子现实</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-flux-500 hover:text-flux-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-flux" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ink-500">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function DimensionsEngine() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
