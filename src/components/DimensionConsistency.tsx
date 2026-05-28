"use client";

import { useState, useCallback } from "react";
import { useLang, T, t } from "./lang";

// ── data ─────────────────────────────────────────────────────────────────────

const THEORIES = [
  { id: "bosonic", name: { en: "Bosonic string", zh: "玻色弦" }, requiredD: 26, color: "#ffd277", accent: "gold" },
  { id: "type1",   name: { en: "Type I",          zh: "I 型"    }, requiredD: 10, color: "#ff93b6", accent: "plasm" },
  { id: "type2a",  name: { en: "Type IIA",        zh: "IIA 型"  }, requiredD: 10, color: "#ff93b6", accent: "plasm" },
  { id: "type2b",  name: { en: "Type IIB",        zh: "IIB 型"  }, requiredD: 10, color: "#ff93b6", accent: "plasm" },
  { id: "hetso",   name: { en: "Heterotic SO(32)", zh: "杂化 SO(32)" }, requiredD: 10, color: "#ff93b6", accent: "plasm" },
  { id: "hete8",   name: { en: "Heterotic E8×E8", zh: "杂化 E8×E8"  }, requiredD: 10, color: "#ff93b6", accent: "plasm" },
  { id: "mtheory", name: { en: "M-theory",        zh: "M 理论"   }, requiredD: 11, color: "#86ffd0", accent: "flux" },
] as const;

const CONSTRAINTS = [
  { en: "No negative-norm states",       zh: "无负范数态",          key: "ghost" },
  { en: "Lorentz invariance preserved",  zh: "保持洛伦兹不变性",    key: "lorentz" },
  { en: "Conformal anomaly cancels",     zh: "共形反常对消",        key: "conformal" },
  { en: "Modular invariance",            zh: "模不变性",            key: "modular" },
  { en: "Anomaly cancellation",          zh: "反常对消",            key: "anomaly" },
] as const;

type TheoryId = (typeof THEORIES)[number]["id"];
type ConstraintKey = (typeof CONSTRAINTS)[number]["key"];

/** Stylized pedagogical pass/fail — not a real calculation. */
function passes(D: number, theoryId: TheoryId, constraint: ConstraintKey): boolean {
  const exact = theoryId === "bosonic" ? 26 : theoryId === "mtheory" ? 11 : 10;
  if (D === exact) return true;

  // Near-miss grace: one tolerance step gives partial interest at D=25,27 (bosonic), D=9,12 (mtheory), D=9,10 (supers)
  const delta = Math.abs(D - exact);

  // Ghost constraint is very strict — only passes at exact D
  if (constraint === "ghost") return D === exact;

  // Lorentz is strict as well
  if (constraint === "lorentz") return D === exact;

  // Conformal anomaly cancellation: fails badly except at exact value
  if (constraint === "conformal") return D === exact;

  // Modular invariance: slightly wider tolerance (±1) for visual
  if (constraint === "modular") return delta <= 1;

  // Anomaly cancellation: only at exact
  if (constraint === "anomaly") return D === exact;

  return false;
}

/** Returns the "closest matching" theory for a given D, or null. */
function activeTheories(D: number): TheoryId[] {
  return THEORIES.filter((t) => t.requiredD === D).map((t) => t.id);
}

// ── sub-components ────────────────────────────────────────────────────────────

function ConstraintBar({
  constraint,
  theoryId,
  D,
}: {
  constraint: (typeof CONSTRAINTS)[number];
  theoryId: TheoryId;
  D: number;
}) {
  const { lang } = useLang();
  const ok = passes(D, theoryId, constraint.key);
  return (
    <div className="flex items-center gap-2">
      {/* icon */}
      <span
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-[0.65rem] font-mono font-bold transition-all duration-300"
        style={{
          background: ok ? "rgba(34,197,94,0.18)" : "rgba(244,63,94,0.18)",
          color: ok ? "#22c55e" : "#f43f5e",
          border: `1px solid ${ok ? "rgba(34,197,94,0.45)" : "rgba(244,63,94,0.45)"}`,
        }}
      >
        {ok ? "✓" : "×"}
      </span>
      {/* label */}
      <span
        className={`text-xs transition-colors duration-300 ${lang === "zh" ? "zh" : ""} ${
          ok ? "text-ink-100" : "text-ink-500 line-through"
        }`}
      >
        {constraint[lang]}
      </span>
      {/* trailing bar */}
      <div className="ml-auto h-1.5 w-16 overflow-hidden rounded-full bg-void-700">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: ok ? "100%" : "18%",
            background: ok
              ? "linear-gradient(90deg, #22c55e, #86ffd0)"
              : "linear-gradient(90deg, #f43f5e, #ff93b6)",
          }}
        />
      </div>
    </div>
  );
}

function TheoryTile({
  theory,
  D,
  isActive,
}: {
  theory: (typeof THEORIES)[number];
  D: number;
  isActive: boolean;
}) {
  const { lang } = useLang();
  return (
    <div
      className="flex items-center gap-2.5 rounded-lg border px-3 py-2 transition-all duration-300"
      style={{
        borderColor: isActive ? theory.color : "rgba(54,230,255,0.08)",
        background: isActive
          ? `${theory.color}14`
          : "rgba(7,6,23,0.6)",
        boxShadow: isActive ? `0 0 22px -8px ${theory.color}66` : "none",
      }}
    >
      {/* D badge */}
      <span
        className="label-mono shrink-0 rounded px-1.5 py-0.5 text-[0.6rem] transition-all duration-300"
        style={{
          background: isActive ? `${theory.color}22` : "rgba(255,255,255,0.04)",
          color: isActive ? theory.color : "#777a9e",
          borderColor: isActive ? `${theory.color}55` : "transparent",
          border: "1px solid",
        }}
      >
        D={theory.requiredD}
      </span>
      {/* theory name */}
      <span
        className={`text-sm font-medium transition-colors duration-300 ${lang === "zh" ? "zh" : "display"}`}
        style={{ color: isActive ? theory.color : "#b2b4d6" }}
      >
        {theory.name[lang]}
      </span>
      {/* check if active */}
      {isActive && (
        <span className="ml-auto text-xs font-bold" style={{ color: theory.color }}>
          ✓
        </span>
      )}
    </div>
  );
}

// ── closure score ──────────────────────────────────────────────────────────────

function closureLabel(D: number): { en: string; zh: string; color: string } {
  if (D === 26) return { en: "Bosonic string closes here", zh: "玻色弦在此闭合", color: "#ffd277" };
  if (D === 11) return { en: "M-theory closes here", zh: "M 理论在此闭合", color: "#86ffd0" };
  if (D === 10) return { en: "Superstrings close here", zh: "超弦在此闭合", color: "#ff93b6" };
  if (D < 10)  return { en: "Too few — constraints unsatisfied", zh: "维数不足 — 约束不满足", color: "#f43f5e" };
  if (D > 10 && D < 26) return { en: "Overcount — anomalies remain", zh: "维数过多 — 仍有反常", color: "#f43f5e" };
  return { en: "No theory closes here", zh: "无理论在此闭合", color: "#f43f5e" };
}

// ── main component ─────────────────────────────────────────────────────────────

export default function DimensionConsistency() {
  const { lang } = useLang();
  const [D, setD] = useState(10);

  const handleSlider = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setD(Number(e.target.value));
  }, []);

  const active = new Set(activeTheories(D));
  const label = closureLabel(D);

  // How many total constraints pass (across all theories)
  const totalConstraints = THEORIES.length * CONSTRAINTS.length;
  const passedConstraints = THEORIES.reduce((acc, theory) => {
    return acc + CONSTRAINTS.filter((c) => passes(D, theory.id, c.key)).length;
  }, 0);
  const scorePercent = Math.round((passedConstraints / totalConstraints) * 100);

  // "Grand" check: is this D a perfect close for any theory?
  const isPerfect = D === 10 || D === 11 || D === 26;

  return (
    <section className="w-full">
      {/* section heading */}
      <div className="mb-8 flex flex-col gap-1">
        <div className="label-mono">
          <T v={{ en: "Consistency Constraint Checker", zh: "一致性约束检验器" }} />
        </div>
        <h2 className="display text-2xl text-ink-50 sm:text-3xl">
          <T
            v={{
              en: "Why the Math Forces 10 or 11 Dimensions",
              zh: "为何数学强制要求 10 或 11 维",
            }}
          />
        </h2>
        <div className="mt-1 h-px rule-flux w-full opacity-60" />
      </div>

      {/* main grid */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">

        {/* ── LEFT: anomaly checker ────────────────────────────────────── */}
        <div className="panel rounded-2xl p-6">

          {/* slider */}
          <div className="mb-6">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="label-mono">
                <T v={{ en: "Spacetime Dimension D", zh: "时空维数 D" }} />
              </span>
              <div className="flex items-center gap-2">
                <span
                  className="display text-4xl font-black transition-all duration-200"
                  style={{ color: label.color }}
                >
                  {D}
                </span>
                <span className="text-xs text-ink-500">D</span>
              </div>
            </div>

            <input
              type="range"
              min={4}
              max={30}
              value={D}
              onChange={handleSlider}
              className="w-full cursor-pointer accent-iris-500"
              style={{ height: "4px" }}
            />
            <div className="mt-1 flex justify-between text-[0.6rem] font-mono text-ink-500">
              <span>4</span>
              <span>10</span>
              <span>11</span>
              <span>26</span>
              <span>30</span>
            </div>

            {/* closure pill */}
            <div
              className="mt-4 rounded-lg border px-4 py-2 text-center text-sm font-medium transition-all duration-300"
              style={{
                borderColor: `${label.color}44`,
                background: `${label.color}10`,
                color: label.color,
              }}
            >
              <span className={lang === "zh" ? "zh" : "display"}>
                {isPerfect ? "▶ " : ""}
                {label[lang]}
              </span>
            </div>
          </div>

          {/* consistency score bar */}
          <div className="mb-5">
            <div className="mb-1 flex justify-between text-xs text-ink-500">
              <span className={lang === "zh" ? "zh" : ""}>
                <T v={{ en: "Global consistency score", zh: "全局一致性得分" }} />
              </span>
              <span className="font-mono" style={{ color: isPerfect ? "#22c55e" : "#f43f5e" }}>
                {scorePercent}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-void-700">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${scorePercent}%`,
                  background: isPerfect
                    ? "linear-gradient(90deg,#22c55e,#86ffd0)"
                    : scorePercent > 50
                    ? "linear-gradient(90deg,#ffd277,#ff93b6)"
                    : "linear-gradient(90deg,#f43f5e,#ff5d8f)",
                }}
              />
            </div>
          </div>

          {/* constraint rows — one block per theory family */}
          <div className="space-y-4">
            {/* Superstring family */}
            <div className="rounded-xl border border-plasm-500/15 bg-void-900/60 p-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="label-mono" style={{ color: "#ff93b6" }}>
                  <T v={{ en: "Superstring (10D)", zh: "超弦 (10维)" }} />
                </span>
                <span
                  className="ml-auto rounded-full px-2 py-0.5 text-[0.6rem] font-mono"
                  style={{
                    background: D === 10 ? "rgba(34,197,94,0.15)" : "rgba(244,63,94,0.12)",
                    color: D === 10 ? "#22c55e" : "#f43f5e",
                    border: `1px solid ${D === 10 ? "rgba(34,197,94,0.3)" : "rgba(244,63,94,0.25)"}`,
                  }}
                >
                  {D === 10 ? "✓ CLOSED" : "✗ OPEN"}
                </span>
              </div>
              <div className="space-y-1.5">
                {CONSTRAINTS.map((c) => (
                  <ConstraintBar key={c.key} constraint={c} theoryId="type1" D={D} />
                ))}
              </div>
            </div>

            {/* M-theory */}
            <div className="rounded-xl border border-flux-500/15 bg-void-900/60 p-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="label-mono" style={{ color: "#86ffd0" }}>
                  <T v={{ en: "M-theory (11D)", zh: "M 理论 (11维)" }} />
                </span>
                <span
                  className="ml-auto rounded-full px-2 py-0.5 text-[0.6rem] font-mono"
                  style={{
                    background: D === 11 ? "rgba(34,197,94,0.15)" : "rgba(244,63,94,0.12)",
                    color: D === 11 ? "#22c55e" : "#f43f5e",
                    border: `1px solid ${D === 11 ? "rgba(34,197,94,0.3)" : "rgba(244,63,94,0.25)"}`,
                  }}
                >
                  {D === 11 ? "✓ CLOSED" : "✗ OPEN"}
                </span>
              </div>
              <div className="space-y-1.5">
                {CONSTRAINTS.map((c) => (
                  <ConstraintBar key={c.key} constraint={c} theoryId="mtheory" D={D} />
                ))}
              </div>
            </div>

            {/* Bosonic */}
            <div className="rounded-xl border border-gold-400/15 bg-void-900/60 p-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="label-mono" style={{ color: "#ffd277" }}>
                  <T v={{ en: "Bosonic string (26D)", zh: "玻色弦 (26维)" }} />
                </span>
                <span
                  className="ml-auto rounded-full px-2 py-0.5 text-[0.6rem] font-mono"
                  style={{
                    background: D === 26 ? "rgba(34,197,94,0.15)" : "rgba(244,63,94,0.12)",
                    color: D === 26 ? "#22c55e" : "#f43f5e",
                    border: `1px solid ${D === 26 ? "rgba(34,197,94,0.3)" : "rgba(244,63,94,0.25)"}`,
                  }}
                >
                  {D === 26 ? "✓ CLOSED" : "✗ OPEN"}
                </span>
              </div>
              <div className="space-y-1.5">
                {CONSTRAINTS.map((c) => (
                  <ConstraintBar key={c.key} constraint={c} theoryId="bosonic" D={D} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: theory map + caption ─────────────────────────────── */}
        <div className="flex flex-col gap-5">

          {/* theory map */}
          <div className="panel rounded-2xl p-5">
            <div className="label-mono mb-4">
              <T v={{ en: "Theory Map", zh: "理论图谱" }} />
            </div>
            <div className="space-y-2">
              {THEORIES.map((theory) => (
                <TheoryTile
                  key={theory.id}
                  theory={theory}
                  D={D}
                  isActive={active.has(theory.id)}
                />
              ))}
            </div>

            {/* quick guide under map */}
            <div className="mt-4 rounded-lg bg-void-900/60 px-3 py-2.5 text-xs text-ink-500">
              <T
                v={{
                  en: "Tiles highlight when D matches a theory's required dimension.",
                  zh: "当 D 匹配某理论要求的维数时，该理论高亮显示。",
                }}
              />
            </div>
          </div>

          {/* caption panel */}
          <div className="panel rounded-2xl p-5">
            <div className="label-mono mb-3">
              <T v={{ en: "The Punchline", zh: "关键结论" }} />
            </div>
            <p
              className={`text-sm leading-relaxed text-ink-100 ${lang === "zh" ? "zh" : ""}`}
            >
              <T
                v={{
                  en: "This is not a creative choice. The equations of string theory and M-theory only close — remain self-consistent — at specific values of D. At any other dimension, quantum anomalies accumulate and the theory becomes physically meaningless.",
                  zh: "这不是一个创意选择。弦论与 M 理论的方程只在特定维数 D 下「闭合」——保持自洽。在其他任何维数下，量子反常不断积累，理论在物理上失去意义。",
                }}
              />
            </p>
            <p
              className={`mt-3 text-sm leading-relaxed text-ink-300 ${lang === "zh" ? "zh" : ""}`}
            >
              <T
                v={{
                  en: "Superstrings: D = 10. M-theory (the 11D unification of all five superstring theories): D = 11. Bosonic string (no fermions): D = 26.",
                  zh: "超弦：D = 10。M 理论（五种超弦理论的 11 维统一）：D = 11。玻色弦（无费米子）：D = 26。",
                }}
              />
            </p>

            {/* divider */}
            <div className="my-4 h-px rule-flux opacity-40" />

            {/* disclaimer */}
            <p className={`text-xs leading-relaxed text-ink-500 ${lang === "zh" ? "zh" : ""}`}>
              <T
                v={{
                  en: "Note: the constraint bars above are a stylized educational representation of real anomaly-cancellation results (Virasoro central charge, Green–Schwarz mechanism, modular invariance). They are not literal calculations.",
                  zh: "注：上方约束指示条是对真实反常对消结果（Virasoro 中心荷、Green–Schwarz 机制、模不变性）的风格化教学呈现，而非精确计算。",
                }}
              />
            </p>

            {/* key D values */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {([
                { d: 10, label: { en: "Superstring", zh: "超弦" }, color: "#ff93b6" },
                { d: 11, label: { en: "M-theory", zh: "M 理论" }, color: "#86ffd0" },
                { d: 26, label: { en: "Bosonic", zh: "玻色弦" }, color: "#ffd277" },
              ] as const).map(({ d, label: lbl, color }) => (
                <button
                  key={d}
                  onClick={() => setD(d)}
                  className="rounded-lg border py-2 text-center transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{
                    borderColor: D === d ? `${color}55` : "rgba(255,255,255,0.07)",
                    background: D === d ? `${color}15` : "rgba(7,6,23,0.5)",
                    color: D === d ? color : "#777a9e",
                  }}
                >
                  <div className="label-mono text-[0.55rem]" style={{ color: D === d ? color : "#777a9e" }}>
                    D={d}
                  </div>
                  <div className={`mt-0.5 text-[0.65rem] font-medium ${lang === "zh" ? "zh" : "display"}`}>
                    {lbl[lang]}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
