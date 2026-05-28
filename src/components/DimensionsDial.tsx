"use client";

import { useState } from "react";
import { useLang, T } from "./lang";
import { DIAL_LENSES } from "./content";

/* ═══════════════════════════════ DIMENSIONS DIAL ═══════════════════════════════
   Three lenses on dimension count.
     I  · count    — spacetime dimensions → which theory is consistent
     II · compact  — Calabi-Yau shape → particle generations
     III · scale   — log10(metres) → which physical regime
   Each is a slider with a live read-out and a small bespoke visual. */

/* ---------- I · COUNT ---------- */

type TheoryRow = { dim: number; name: string; nameZh: string; ok: boolean; note: { en: string; zh: string }; color: string };

const THEORIES: TheoryRow[] = [
  { dim: 4,  name: "Standard Model + GR",        nameZh: "标准模型 + 广义相对论", ok: false, note: { en: "Excellent at low energy. But gravity refuses to be quantised here — infinities appear that cannot be renormalised.", zh: "在低能下极佳。但引力在此处拒绝被量子化——出现无法重整化的无穷大。" }, color: "#86f1ff" },
  { dim: 5,  name: "Kaluza-Klein",                nameZh: "卡鲁扎-克莱因",         ok: false, note: { en: "Five-dimensional GR contains electromagnetism geometrically — but extends only one extra direction; gauge groups too small for the Standard Model.", zh: "五维广义相对论几何地包含电磁学——但只延展一个额外方向；规范群对标准模型而言过小。" }, color: "#86f1ff" },
  { dim: 10, name: "Superstring theory",          nameZh: "超弦论",                 ok: true,  note: { en: "Anomaly cancellation closes here. Five distinct 10D superstring theories: Type I, Type IIA, Type IIB, heterotic SO(32), heterotic E8×E8.", zh: "反常对消在此处闭合。五种截然不同的 10 维超弦论：I 型、IIA 型、IIB 型、杂化 SO(32)、杂化 E8×E8。" }, color: "#ff93b6" },
  { dim: 11, name: "M-theory",                    nameZh: "M 理论",                 ok: true,  note: { en: "Witten 1995: all five 10D superstring theories are limits of one 11D theory. Maximum dimension in which supergravity is self-consistent.", zh: "威滕 1995：五种 10 维超弦论都是同一 11 维理论的极限。超引力自洽的最高维度。" }, color: "#86ffd0" },
  { dim: 12, name: "F-theory (auxiliary)",        nameZh: "F 理论（辅助）",         ok: false, note: { en: "12-dimensional reformulation of Type IIB. Useful, but the extra two dimensions are mathematical bookkeeping, not physical directions.", zh: "Type IIB 的 12 维重述。有用，但额外两维是数学上的记账，非物理方向。" }, color: "#9b6cff" },
  { dim: 26, name: "Bosonic string theory",       nameZh: "玻色弦论",               ok: true,  note: { en: "Self-consistent only at 26 dimensions — but contains only bosons (no electrons, no quarks) and a tachyon. Historically first; superseded.", zh: "只在 26 维下自洽——但只含玻色子（没有电子、没有夸克）与一个快子。历史上最早；已被取代。" }, color: "#ffd277" },
];

function CountLens({ value, on }: { value: number; on: (n: number) => void }) {
  const active = [...THEORIES].sort((a, b) => Math.abs(a.dim - value) - Math.abs(b.dim - value))[0];
  return (
    <>
      <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-500">
        <span>3+1</span><span className="text-flux-400">{value}D</span><span>26</span>
      </div>
      <input
        type="range" min={4} max={26} step={1} value={value}
        onChange={(e) => on(Number(e.target.value))}
        className="mt-2 w-full accent-flux-400"
      />
      <div className="mt-6 space-y-1.5">
        {THEORIES.map((t) => {
          const isActive = t.dim === active.dim;
          return (
            <button
              key={t.dim}
              onClick={() => on(t.dim)}
              className={`flex w-full items-center gap-3 rounded border px-3 py-1.5 text-left font-mono text-[0.7rem] uppercase tracking-[0.1em] transition ${isActive ? "border-flux-500/60 bg-void-800" : "border-ink-100/10 hover:border-flux-500/30"}`}
            >
              <span className="w-8 text-flux-400">{t.dim}D</span>
              <span className="flex-1 text-ink-200">{t.name}<span className="zh ml-2 text-ink-500">{t.nameZh}</span></span>
              <span className={t.ok ? "text-emerald-400" : "text-rose-400/70"}>{t.ok ? "✓ closes" : "× pathological"}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-6 rounded-xl border border-flux-500/25 bg-void-900/60 p-4">
        <div className="display flex items-center gap-3 text-base" style={{ color: active.color }}>
          {active.dim}D · {active.name}
          <span className="zh text-sm text-ink-300">{active.nameZh}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-200"><T v={active.note} /></p>
      </div>
    </>
  );
}

/* ---------- II · COMPACTIFICATION ---------- */

type CalabiShape = { handles: number; name: { en: string; zh: string }; generations: number; note: { en: string; zh: string } };
const CALABIS: CalabiShape[] = [
  { handles: 0, name: { en: "Round 6-sphere", zh: "圆 6 维球" },     generations: 0, note: { en: "Maximally symmetric, no holes. No chiral fermions. Zero matter generations.", zh: "极端对称，没有洞。没有手征费米子。零代物质。" } },
  { handles: 1, name: { en: "T⁶ torus", zh: "T⁶ 环面" },             generations: 1, note: { en: "Flat torus. Preserves too much supersymmetry; only one anaemic generation.", zh: "平直环面。保留过多超对称；仅一代羸弱的物质。" } },
  { handles: 2, name: { en: "K3 × T²", zh: "K3 × T²" },              generations: 2, note: { en: "Hybrid: a 4D K3 surface times a 2-torus. Two chiral families appear.", zh: "混合：一个 4 维 K3 表面乘以一个 2 环面。两代手征家族出现。" } },
  { handles: 3, name: { en: "Quintic 3-fold", zh: "五次三维流形" },  generations: 3, note: { en: "The famous quintic Calabi-Yau in CP⁴. Yields exactly three generations of matter. Tantalising.", zh: "CP⁴ 中著名的五次卡拉比-丘。恰好给出三代物质。引人入胜。" } },
  { handles: 4, name: { en: "Generic CY₃", zh: "一般 CY₃" },         generations: 4, note: { en: "Higher-Euler-number Calabi-Yau. Predicts four generations — incompatible with observed three.", zh: "高欧拉数卡拉比-丘。预言四代——与观测到的三代不相容。" } },
  { handles: 5, name: { en: "G₂ holonomy", zh: "G₂ 全纯" },          generations: 3, note: { en: "Seven-dimensional G₂ manifold for M-theory compactification. Reproduces three generations through a different mechanism.", zh: "七维 G₂ 流形，用于 M 理论的紧致化。通过不同机制复现三代。" } },
];

function CompactLens({ value, on }: { value: number; on: (n: number) => void }) {
  const s = CALABIS[value];
  return (
    <>
      <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-500">
        <span><T v={{ en: "Uncurled", zh: "未蜷曲" }} /></span>
        <span className="text-flux-400">{s.handles} <T v={{ en: "handles", zh: "个把手" }} /></span>
        <span><T v={{ en: "Complex CY", zh: "复杂 CY" }} /></span>
      </div>
      <input
        type="range" min={0} max={5} step={1} value={value}
        onChange={(e) => on(Number(e.target.value))}
        className="mt-2 w-full accent-flux-400"
      />
      {/* compact visual */}
      <div className="mt-6 grid grid-cols-2 gap-6 items-center">
        <svg viewBox="-60 -60 120 120" className="mx-auto w-full max-w-[180px]">
          <defs>
            <radialGradient id="cy">
              <stop offset="0%" stopColor="#86ffd0" stopOpacity="0.95"/>
              <stop offset="60%" stopColor="#9b6cff" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#04030d" stopOpacity="0"/>
            </radialGradient>
          </defs>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const r = 36 + 6 * Math.sin(s.handles * a + 1.2);
            const x = Math.cos(a) * r;
            const y = Math.sin(a) * r * 0.6;
            return <circle key={i} cx={x} cy={y} r={3 + s.handles * 0.4} fill="url(#cy)" opacity={0.7} />;
          })}
          {Array.from({ length: s.handles + 1 }).map((_, i) => {
            const a = (i / Math.max(1, s.handles + 1)) * Math.PI * 2;
            return (
              <ellipse
                key={`h${i}`}
                cx={Math.cos(a) * 18}
                cy={Math.sin(a) * 12}
                rx={26}
                ry={10}
                fill="none"
                stroke="#36e6ff"
                strokeWidth={1.1}
                opacity={0.6}
                transform={`rotate(${(i * 360) / Math.max(1, s.handles + 1)})`}
              />
            );
          })}
          <circle cx={0} cy={0} r={3} fill="#ffd277" />
        </svg>
        <div>
          <div className="display text-base text-flux-400"><T v={s.name} /></div>
          <div className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.15em] text-ink-500">
            <T v={{ en: "Matter generations", zh: "物质代数" }} />
          </div>
          <div className="mt-1 display text-4xl" style={{ color: s.generations === 3 ? "#86ffd0" : "#ffd277" }}>
            {s.generations}
            <span className="ml-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-500">
              <T v={{ en: s.generations === 3 ? "matches our world" : "off from observed 3", zh: s.generations === 3 ? "与我们的世界相符" : "与观测到的 3 不符" }} />
            </span>
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-xl border border-flux-500/25 bg-void-900/60 p-4">
        <p className="text-sm leading-relaxed text-ink-200"><T v={s.note} /></p>
      </div>
    </>
  );
}

/* ---------- III · SCALE ---------- */

type ScaleRung = { max: number; obj: { en: string; zh: string }; rules: { en: string; zh: string }; color: string };
const SCALES: ScaleRung[] = [
  { max: -34, obj: { en: "Planck length 10⁻³⁵ m",       zh: "普朗克长度 10⁻³⁵ 米" },     rules: { en: "Quantum gravity · M-theory · extra dimensions", zh: "量子引力 · M 理论 · 额外维度" },       color: "#9b6cff" },
  { max: -19, obj: { en: "LHC reach 10⁻¹⁹ m",            zh: "LHC 极限 10⁻¹⁹ 米" },       rules: { en: "Standard Model · electroweak unification",     zh: "标准模型 · 电弱统一" },                 color: "#ff93b6" },
  { max: -15, obj: { en: "Proton 10⁻¹⁵ m",               zh: "质子 10⁻¹⁵ 米" },           rules: { en: "Quantum chromodynamics · nuclear physics",      zh: "量子色动力学 · 核物理" },               color: "#ff93b6" },
  { max: -10, obj: { en: "Atom 10⁻¹⁰ m",                 zh: "原子 10⁻¹⁰ 米" },           rules: { en: "Quantum mechanics · atomic physics",            zh: "量子力学 · 原子物理" },                 color: "#86f1ff" },
  { max: -3,  obj: { en: "Grain 10⁻³ m",                 zh: "颗粒 10⁻³ 米" },            rules: { en: "Classical mechanics · solid state",             zh: "经典力学 · 固体物理" },                 color: "#86f1ff" },
  { max: 1,   obj: { en: "Human 10⁰ m",                  zh: "人类 10⁰ 米" },             rules: { en: "Newtonian intuition · three spatial dimensions", zh: "牛顿直觉 · 三维空间" },                 color: "#86ffd0" },
  { max: 7,   obj: { en: "Earth 10⁷ m",                  zh: "地球 10⁷ 米" },             rules: { en: "Surface gravity · weather · biology",           zh: "表面引力 · 天气 · 生物学" },             color: "#86ffd0" },
  { max: 13,  obj: { en: "Solar system 10¹³ m",          zh: "太阳系 10¹³ 米" },          rules: { en: "Celestial mechanics · general relativity weak",  zh: "天体力学 · 弱场广义相对论" },           color: "#ffd277" },
  { max: 21,  obj: { en: "Galaxy 10²¹ m",                zh: "星系 10²¹ 米" },            rules: { en: "Galactic dynamics · dark matter halo",           zh: "星系动力学 · 暗物质晕" },               color: "#ffd277" },
  { max: 25,  obj: { en: "Observable universe 10²⁶ m",   zh: "可观测宇宙 10²⁶ 米" },      rules: { en: "Cosmology · expansion · dark energy",            zh: "宇宙学 · 膨胀 · 暗能量" },              color: "#9b6cff" },
];

function ScaleLens({ value, on }: { value: number; on: (n: number) => void }) {
  const rung = SCALES.find((r) => value <= r.max) || SCALES[SCALES.length - 1];
  return (
    <>
      <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-500">
        <span>10⁻³⁵ m</span><span className="text-flux-400">10<sup>{value}</sup> m</span><span>10²⁶ m</span>
      </div>
      <input
        type="range" min={-35} max={26} step={1} value={value}
        onChange={(e) => on(Number(e.target.value))}
        className="mt-2 w-full accent-flux-400"
      />
      {/* scale visual */}
      <div className="relative mt-6 h-2 w-full overflow-hidden rounded-full bg-void-900">
        {SCALES.map((r, i) => {
          const prev = i === 0 ? -35 : SCALES[i - 1].max;
          const left = ((prev + 35) / 61) * 100;
          const w = ((r.max - prev) / 61) * 100;
          return <span key={i} className="absolute h-full" style={{ left: `${left}%`, width: `${w}%`, background: r.color, opacity: 0.5 }} />;
        })}
        <span className="absolute -mt-1 h-4 w-0.5 -translate-x-1/2 bg-flux-300" style={{ left: `${((value + 35) / 61) * 100}%` }} />
      </div>
      <div className="mt-6 rounded-xl border border-flux-500/25 bg-void-900/60 p-4">
        <div className="display text-base" style={{ color: rung.color }}><T v={rung.obj} /></div>
        <div className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-500">
          <T v={rung.rules} />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-300">
          <T v={{
            en: "No single theory yet stretches across all 61 orders of magnitude. The gaps are the field's open frontier.",
            zh: "至今没有任何单一理论能贯穿全部 61 个数量级。那些缺口，正是这个领域开放的前沿。",
          }} />
        </p>
      </div>
    </>
  );
}

/* ---------- Composite ---------- */

export default function DimensionsDial() {
  const [active, setActive] = useState<string>("count");
  const [count, setCount] = useState(11);
  const [shape, setShape] = useState(3);
  const [scale, setScale] = useState(0);
  const lens = DIAL_LENSES.find((l) => l.id === active) ?? DIAL_LENSES[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      {/* Lens selector */}
      <div className="space-y-3">
        {DIAL_LENSES.map((l) => {
          const isActive = l.id === active;
          return (
            <button
              key={l.id}
              onClick={() => setActive(l.id)}
              className={`block w-full rounded-xl border p-4 text-left transition ${isActive ? "border-flux-500/60 bg-void-800/60" : "border-ink-100/10 bg-void-900/30 hover:border-flux-500/30"}`}
            >
              <div className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-flux-400">Lens {l.index}</div>
              <div className="display mt-1 text-base text-ink-50"><T v={l.name} /></div>
              <div className="mt-2 flex justify-between font-mono text-[0.6rem] uppercase tracking-[0.15em] text-ink-500">
                <span><T v={l.poleA} /></span><span>→</span><span><T v={l.poleB} /></span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active lens */}
      <div className="rounded-2xl border border-ink-100/10 bg-void-900/40 p-6 md:p-8">
        <div className="label-mono"><T v={lens.name} /></div>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-300"><T v={lens.intro} /></p>
        <div className="mt-6 h-px rule-flux opacity-50" />
        <div className="mt-6">
          {active === "count" && <CountLens value={count} on={setCount} />}
          {active === "compact" && <CompactLens value={shape} on={setShape} />}
          {active === "scale" && <ScaleLens value={scale} on={setScale} />}
        </div>
      </div>
    </div>
  );
}
