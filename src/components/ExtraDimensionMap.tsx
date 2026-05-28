"use client";

import { useState } from "react";
import { useLang, T } from "./lang";
import { EXTRA_DIMENSIONS, ExtraDimRead } from "./content";

/* ─────────────────────────────────────────────────────────────────────────────
   SVG icons — one per dimension, hand-coded
───────────────────────────────────────────────────────────────────────────── */

function IconD5() {
  // Branching tree: single trunk splits into a growing binary tree of glowing lines
  return (
    <svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true">
      <defs>
        <filter id="glow5">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter="url(#glow5)" stroke="#9b6cff" strokeLinecap="round" fill="none">
        {/* trunk */}
        <line x1="40" y1="72" x2="40" y2="52" strokeWidth="2.5" />
        {/* first split */}
        <line x1="40" y1="52" x2="24" y2="38" strokeWidth="2" opacity="0.9" />
        <line x1="40" y1="52" x2="56" y2="38" strokeWidth="2" opacity="0.9" />
        {/* second split — left branch */}
        <line x1="24" y1="38" x2="14" y2="24" strokeWidth="1.5" opacity="0.75" />
        <line x1="24" y1="38" x2="30" y2="24" strokeWidth="1.5" opacity="0.75" />
        {/* second split — right branch */}
        <line x1="56" y1="38" x2="50" y2="24" strokeWidth="1.5" opacity="0.75" />
        <line x1="56" y1="38" x2="66" y2="24" strokeWidth="1.5" opacity="0.75" />
        {/* leaf nodes — tiny circles */}
        <circle cx="14" cy="22" r="2.5" fill="#9b6cff" strokeWidth="0" opacity="0.9" />
        <circle cx="30" cy="22" r="2.5" fill="#9b6cff" strokeWidth="0" opacity="0.9" />
        <circle cx="50" cy="22" r="2.5" fill="#9b6cff" strokeWidth="0" opacity="0.9" />
        <circle cx="66" cy="22" r="2.5" fill="#9b6cff" strokeWidth="0" opacity="0.9" />
        {/* further leaf hints, very faint */}
        <circle cx="9"  cy="14" r="1.5" fill="#c4abff" strokeWidth="0" opacity="0.45" />
        <circle cx="19" cy="14" r="1.5" fill="#c4abff" strokeWidth="0" opacity="0.45" />
        <circle cx="26" cy="14" r="1.5" fill="#c4abff" strokeWidth="0" opacity="0.45" />
        <circle cx="34" cy="14" r="1.5" fill="#c4abff" strokeWidth="0" opacity="0.45" />
        <circle cx="46" cy="14" r="1.5" fill="#c4abff" strokeWidth="0" opacity="0.45" />
        <circle cx="54" cy="14" r="1.5" fill="#c4abff" strokeWidth="0" opacity="0.45" />
        <circle cx="61" cy="14" r="1.5" fill="#c4abff" strokeWidth="0" opacity="0.45" />
        <circle cx="71" cy="14" r="1.5" fill="#c4abff" strokeWidth="0" opacity="0.45" />
      </g>
    </svg>
  );
}

function IconD6() {
  // Parallel time ribbons: multiple arrow-tipped paths flowing rightward, each a separate history
  return (
    <svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true">
      <defs>
        <filter id="glow6">
          <feGaussianBlur stdDeviation="1.8" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <marker id="arr6a" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
          <path d="M0,0 L5,2.5 L0,5 Z" fill="#9b6cff" />
        </marker>
        <marker id="arr6b" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
          <path d="M0,0 L5,2.5 L0,5 Z" fill="#c4abff" opacity="0.7" />
        </marker>
        <marker id="arr6c" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
          <path d="M0,0 L5,2.5 L0,5 Z" fill="#c4abff" opacity="0.45" />
        </marker>
        <marker id="arr6d" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
          <path d="M0,0 L5,2.5 L0,5 Z" fill="#c4abff" opacity="0.25" />
        </marker>
      </defs>
      <g filter="url(#glow6)" fill="none" strokeLinecap="round">
        {/* ribbons — wavy paths, each a distinct history lane */}
        <path d="M8,40 Q24,32 40,40 Q56,48 68,40" stroke="#9b6cff" strokeWidth="2.4" markerEnd="url(#arr6a)" />
        <path d="M8,28 Q22,20 40,26 Q56,32 68,26" stroke="#c4abff" strokeWidth="1.8" opacity="0.7" markerEnd="url(#arr6b)" />
        <path d="M8,52 Q24,60 40,54 Q56,48 68,54" stroke="#c4abff" strokeWidth="1.8" opacity="0.7" markerEnd="url(#arr6b)" />
        <path d="M8,17 Q26,10 40,16 Q55,22 68,16" stroke="#c4abff" strokeWidth="1.2" opacity="0.4" markerEnd="url(#arr6c)" />
        <path d="M8,63 Q24,70 40,64 Q56,58 68,64" stroke="#c4abff" strokeWidth="1.2" opacity="0.4" markerEnd="url(#arr6c)" />
        <path d="M8,8 Q26,4 40,8 Q56,12 68,8" stroke="#c4abff" strokeWidth="0.8" opacity="0.2" markerEnd="url(#arr6d)" />
        <path d="M8,72 Q24,76 40,72 Q56,68 68,72" stroke="#c4abff" strokeWidth="0.8" opacity="0.2" markerEnd="url(#arr6d)" />
      </g>
    </svg>
  );
}

function IconD7() {
  // Starburst of seeds: lines radiating from a common origin point with seed-dot tips
  return (
    <svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true">
      <defs>
        <filter id="glow7">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter="url(#glow7)" stroke="#ffd277" strokeLinecap="round" fill="none">
        {/* origin dot */}
        <circle cx="40" cy="40" r="3.5" fill="#ffd277" strokeWidth="0" />
        {/* 12 radiating spokes at 30° intervals, alternating lengths */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const inner = 5;
          const outer = i % 2 === 0 ? 28 : 20;
          const x1 = 40 + inner * Math.cos(rad);
          const y1 = 40 + inner * Math.sin(rad);
          const x2 = 40 + outer * Math.cos(rad);
          const y2 = 40 + outer * Math.sin(rad);
          const opacity = i % 2 === 0 ? 0.9 : 0.55;
          const r = i % 2 === 0 ? 2.8 : 1.8;
          return (
            <g key={deg}>
              <line x1={x1} y1={y1} x2={x2} y2={y2}
                strokeWidth={i % 2 === 0 ? 1.8 : 1.2} opacity={opacity} />
              <circle cx={x2} cy={y2} r={r} fill="#ffd277" strokeWidth="0" opacity={opacity} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function IconD8() {
  // Constellation: 8 dots connected into a polygon with extra cross-chords suggesting many configurations
  return (
    <svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true">
      <defs>
        <filter id="glow8">
          <feGaussianBlur stdDeviation="1.8" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* compute 8 points on a circle of r=28 */}
      {(() => {
        const pts = Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI * 2) / 8 - Math.PI / 2;
          return { x: 40 + 28 * Math.cos(a), y: 40 + 28 * Math.sin(a) };
        });
        const edges: Array<[number, number]> = [
          [0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0], // outer ring
          [0,3],[1,5],[2,6],[3,7],[0,4],                   // cross chords
        ];
        return (
          <g filter="url(#glow8)" fill="none">
            {edges.map(([a, b], i) => {
              const isRing = i < 8;
              return (
                <line
                  key={i}
                  x1={pts[a].x} y1={pts[a].y}
                  x2={pts[b].x} y2={pts[b].y}
                  stroke="#86ffd0"
                  strokeWidth={isRing ? 1.6 : 1}
                  opacity={isRing ? 0.7 : 0.35}
                />
              );
            })}
            {pts.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="3" fill="#86ffd0" opacity={0.85} />
            ))}
            <circle cx="40" cy="40" r="2" fill="#86ffd0" opacity="0.5" />
          </g>
        );
      })()}
    </svg>
  );
}

function IconD9() {
  // Ring of law symbols: an outer ring with 7 small glyphs orbiting slowly
  return (
    <svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true">
      <defs>
        <filter id="glow9">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter="url(#glow9)">
        {/* outer ring track */}
        <circle cx="40" cy="40" r="28" fill="none" stroke="#ff93b6" strokeWidth="1" opacity="0.3" strokeDasharray="3 4" />
        {/* inner ring */}
        <circle cx="40" cy="40" r="14" fill="none" stroke="#ff93b6" strokeWidth="0.7" opacity="0.2" />
        {/* center — law core */}
        <circle cx="40" cy="40" r="4" fill="#ff93b6" opacity="0.7" />
        {/* 7 orbiting glyphs — rendered as styled letters at orbit positions */}
        {/* We use tiny text symbols at 7 positions on the orbit ring */}
        {/* Using a group with spin-slow via className */}
        <g className="spin-slow" style={{ transformOrigin: "40px 40px" }}>
          {["α", "ℏ", "G", "c", "e", "λ", "Λ"].map((sym, i) => {
            const a = (i * Math.PI * 2) / 7 - Math.PI / 2;
            const x = 40 + 28 * Math.cos(a);
            const y = 40 + 28 * Math.sin(a);
            return (
              <text
                key={sym}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                fill="#ff93b6"
                opacity="0.85"
              >
                {sym}
              </text>
            );
          })}
        </g>
      </g>
    </svg>
  );
}

function IconD10() {
  // Calabi-Yau hint: concentric warped loops suggesting torus-within-torus topology
  return (
    <svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true">
      <defs>
        <filter id="glow10">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter="url(#glow10)" fill="none">
        {/* outer warped loop */}
        <ellipse cx="40" cy="40" rx="30" ry="14" stroke="#36e6ff" strokeWidth="1.6" opacity="0.7" />
        {/* rotated 60° */}
        <ellipse cx="40" cy="40" rx="30" ry="14" stroke="#36e6ff" strokeWidth="1.4" opacity="0.55"
          transform="rotate(60 40 40)" />
        {/* rotated 120° */}
        <ellipse cx="40" cy="40" rx="30" ry="14" stroke="#36e6ff" strokeWidth="1.4" opacity="0.55"
          transform="rotate(120 40 40)" />
        {/* inner tighter loop */}
        <ellipse cx="40" cy="40" rx="16" ry="7" stroke="#86f1ff" strokeWidth="1.2" opacity="0.5" />
        <ellipse cx="40" cy="40" rx="16" ry="7" stroke="#86f1ff" strokeWidth="1" opacity="0.4"
          transform="rotate(60 40 40)" />
        <ellipse cx="40" cy="40" rx="16" ry="7" stroke="#86f1ff" strokeWidth="1" opacity="0.4"
          transform="rotate(120 40 40)" />
        {/* innermost core */}
        <circle cx="40" cy="40" r="4" stroke="#86f1ff" strokeWidth="1.2" opacity="0.6" />
        <circle cx="40" cy="40" r="1.8" fill="#86f1ff" opacity="0.8" />
      </g>
    </svg>
  );
}

function IconD11() {
  // Stacked parallel brane-sheets: horizontal translucent slabs floating with misty gap between them
  return (
    <svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true">
      <defs>
        <filter id="glow11">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="brane" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffd277" stopOpacity="0" />
          <stop offset="20%" stopColor="#ffd277" stopOpacity="0.6" />
          <stop offset="80%" stopColor="#ffd277" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffd277" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="brane-faint" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffe3a6" stopOpacity="0" />
          <stop offset="20%" stopColor="#ffe3a6" stopOpacity="0.3" />
          <stop offset="80%" stopColor="#ffe3a6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ffe3a6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g filter="url(#glow11)">
        {/* 5 brane sheets at different vertical positions, perspective-tapered */}
        {/* Main brane — our universe, brightest, center */}
        <rect x="8" y="37" width="64" height="6" rx="1"
          fill="url(#brane)" opacity="1" />
        {/* brane 2 */}
        <rect x="12" y="24" width="56" height="4" rx="1"
          fill="url(#brane-faint)" opacity="0.8" />
        {/* brane 3 */}
        <rect x="16" y="52" width="48" height="4" rx="1"
          fill="url(#brane-faint)" opacity="0.8" />
        {/* brane 4 — far */}
        <rect x="20" y="14" width="40" height="2.5" rx="1"
          fill="url(#brane-faint)" opacity="0.45" />
        {/* brane 5 — far */}
        <rect x="20" y="63" width="40" height="2.5" rx="1"
          fill="url(#brane-faint)" opacity="0.45" />
        {/* ghost brane — extreme distance */}
        <rect x="26" y="7" width="28" height="1.5" rx="0.5"
          fill="url(#brane-faint)" opacity="0.2" />
        {/* vertical bulk axis — faint dashed line */}
        <line x1="40" y1="6" x2="40" y2="74"
          stroke="#ffd277" strokeWidth="0.7" strokeDasharray="2 5" opacity="0.2" />
      </g>
    </svg>
  );
}

const ICONS: Record<string, () => React.JSX.Element> = {
  D5: IconD5,
  D6: IconD6,
  D7: IconD7,
  D8: IconD8,
  D9: IconD9,
  D10: IconD10,
  D11: IconD11,
};

/* ─────────────────────────────────────────────────────────────────────────────
   Accent colours: poetic = violet, physics = mint
───────────────────────────────────────────────────────────────────────────── */
const DIM_LABEL_COLOR: Record<string, string> = {
  D5:  "#9b6cff",
  D6:  "#9b6cff",
  D7:  "#ffd277",
  D8:  "#86ffd0",
  D9:  "#ff93b6",
  D10: "#36e6ff",
  D11: "#ffd277",
};

/* ─────────────────────────────────────────────────────────────────────────────
   Stepper button
───────────────────────────────────────────────────────────────────────────── */
function StepButton({
  dim,
  active,
  onClick,
}: {
  dim: ExtraDimRead;
  active: boolean;
  onClick: () => void;
}) {
  const { lang } = useLang();
  const accent = DIM_LABEL_COLOR[dim.d] ?? "#9b6cff";

  return (
    <button
      onClick={onClick}
      className={`group w-full text-left rounded-lg px-4 py-3.5 transition-all duration-300 border ${
        active
          ? "border-iris-500/50 bg-void-700/80"
          : "border-transparent hover:border-iris-500/20 hover:bg-void-800/50"
      }`}
      style={active ? { boxShadow: `0 0 28px -12px ${accent}88` } : {}}
    >
      <div className="flex items-center gap-3">
        {/* step bullet */}
        <span
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-300"
          style={{
            borderColor: active ? accent : `${accent}44`,
            backgroundColor: active ? `${accent}22` : "transparent",
            color: active ? accent : `${accent}88`,
          }}
        >
          <span className="font-mono text-[0.6rem] font-bold tracking-widest">
            {dim.d}
          </span>
        </span>

        {/* name */}
        <span
          className={`text-sm leading-snug transition-colors duration-300 ${
            active ? "text-ink-50" : "text-ink-300 group-hover:text-ink-100"
          } ${lang === "zh" ? "zh" : ""}`}
        >
          {dim.name[lang]}
        </span>
      </div>
    </button>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Detail panel — the main canvas for a selected dimension
───────────────────────────────────────────────────────────────────────────── */
function DetailPanel({ dim }: { dim: ExtraDimRead }) {
  const { lang } = useLang();
  const accent = DIM_LABEL_COLOR[dim.d] ?? "#9b6cff";
  const IconComponent = ICONS[dim.d];

  return (
    <div className="rise-in flex flex-col gap-8">

      {/* ── header ── */}
      <div className="flex flex-col gap-5">

        {/* dimension badge + icon row */}
        <div className="flex items-start gap-5">
          <div
            className="flex-shrink-0 w-20 h-20 rounded-2xl flex items-center justify-center panel"
            style={{ borderColor: `${accent}40` }}
          >
            {IconComponent ? <IconComponent /> : null}
          </div>

          <div className="flex flex-col gap-1.5 pt-1">
            <div className="label-mono" style={{ color: accent }}>
              {dim.d} · System V · Centerpiece
            </div>
            <h3
              className="display text-3xl md:text-4xl leading-none"
              style={{ color: accent }}
            >
              <T v={dim.name} />
            </h3>
          </div>
        </div>

        {/* prominent disclaimer chip */}
        <div
          className="flex flex-wrap items-center gap-2 rounded-lg border px-4 py-3"
          style={{
            borderColor: "rgba(255,210,119,0.25)",
            background: "rgba(255,210,119,0.06)",
          }}
        >
          {/* warning triangle glyph */}
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" className="flex-shrink-0">
            <path d="M8 2L14.7 14H1.3L8 2Z" stroke="#ffd277" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="8" y1="6.5" x2="8" y2="10" stroke="#ffd277" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="8" cy="12" r="0.8" fill="#ffd277" />
          </svg>
          <span className="text-xs leading-snug text-gold-400 font-mono">
            <T
              v={{
                en: "Interpretive map — mathematical structure is real; the poetic labels are partially metaphorical readings of it.",
                zh: "诠释性地图——数学结构是真实的；那些诗性标签是对它的、部分隐喻性的读法。",
              }}
            />
          </span>
        </div>
      </div>

      {/* horizontal rule */}
      <div className="h-px rule-flux opacity-40 rounded-full" />

      {/* ── two reading cards side by side ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* POETIC card — violet */}
        <div className="panel panel-iris flex flex-col gap-4 rounded-2xl p-6">
          {/* card header */}
          <div className="flex flex-col gap-1">
            {/* caveat label */}
            <div
              className="label-mono mb-1"
              style={{ color: "#9b6cff", letterSpacing: "0.2em" }}
            >
              <T v={{ en: "≈ metaphor · interpretive", zh: "≈ 隐喻 · 诠释性" }} />
            </div>
            <div className="flex items-center gap-2">
              {/* violet circle marker */}
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: "#9b6cff" }}
              />
              <h4 className="display text-base text-iris-400 leading-none">
                <T
                  v={{
                    en: "Philosophical reading",
                    zh: "哲学读法",
                  }}
                />
              </h4>
            </div>
          </div>

          {/* divider */}
          <div className="h-px bg-iris-500/20 rounded-full" />

          {/* body text */}
          <p
            className={`text-sm leading-relaxed text-ink-100 ${
              lang === "zh" ? "zh leading-loose" : ""
            }`}
            style={{ fontFamily: lang === "zh" ? undefined : '"Spectral", serif' }}
          >
            {dim.poetic[lang]}
          </p>

          {/* bottom stamp */}
          <div className="mt-auto pt-2 flex items-center gap-2 opacity-50">
            <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
              <circle cx="6" cy="6" r="5" stroke="#9b6cff" strokeWidth="1.2" />
              <line x1="6" y1="3" x2="6" y2="6.5" stroke="#9b6cff" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="6" y1="6.5" x2="8" y2="8" stroke="#9b6cff" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <span className="font-mono text-[0.6rem] text-iris-400 tracking-widest">
              <T v={{ en: "NOT EXPERIMENTALLY CONFIRMED", zh: "未经实验证实" }} />
            </span>
          </div>
        </div>

        {/* PHYSICS card — mint */}
        <div className="panel flex flex-col gap-4 rounded-2xl p-6"
          style={{ borderColor: "rgba(134,255,208,0.18)" }}
        >
          {/* card header */}
          <div className="flex flex-col gap-1">
            {/* discipline label */}
            <div
              className="label-mono mb-1"
              style={{ color: "#86ffd0", letterSpacing: "0.2em" }}
            >
              <T v={{ en: "∈ disciplined physics", zh: "∈ 规范物理" }} />
            </div>
            <div className="flex items-center gap-2">
              {/* mint circle marker */}
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: "#86ffd0" }}
              />
              <h4 className="display text-base leading-none"
                style={{ color: "#86ffd0" }}>
                <T
                  v={{
                    en: "Physics reading",
                    zh: "物理读法",
                  }}
                />
              </h4>
            </div>
          </div>

          {/* divider */}
          <div className="h-px rounded-full" style={{ backgroundColor: "rgba(134,255,208,0.15)" }} />

          {/* body text */}
          <p
            className={`text-sm leading-relaxed text-ink-100 ${
              lang === "zh" ? "zh leading-loose" : ""
            }`}
            style={{ fontFamily: lang === "zh" ? undefined : '"Spectral", serif' }}
          >
            {dim.physics[lang]}
          </p>

          {/* bottom stamp */}
          <div className="mt-auto pt-2 flex items-center gap-2 opacity-50">
            <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
              <path d="M2,6 L5,9 L10,3" stroke="#86ffd0" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-mono text-[0.6rem] tracking-widest" style={{ color: "#86ffd0" }}>
              <T v={{ en: "MATHEMATICAL STRUCTURE CONFIRMED", zh: "数学结构已确立" }} />
            </span>
          </div>
        </div>
      </div>

      {/* bottom note — restates the editorial principle */}
      <div
        className="rounded-xl border px-5 py-4 text-xs leading-relaxed opacity-70"
        style={{
          borderColor: "rgba(54,230,255,0.1)",
          background: "rgba(54,230,255,0.03)",
          fontFamily: '"Spectral", serif',
          color: "#b2b4d6",
        }}
      >
        <T
          v={{
            en: "The mathematics demands this dimension exist. What we should call it, what it feels like from the inside, and whether the poetic names above capture anything real — these remain open questions at the frontier of physics and philosophy.",
            zh: "数学要求这一维度存在。我们该如何称呼它、从内部感受它是什么，以及上面那些诗性的名字是否捕捉到了任何真实之物——这些都仍是物理与哲学前沿的开放问题。",
          }}
        />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Main component — Option A: left stepper + right detail panel
───────────────────────────────────────────────────────────────────────────── */
export default function ExtraDimensionMap() {
  const [active, setActive] = useState(0);
  const dim = EXTRA_DIMENSIONS[active];

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-16 flex flex-col gap-12">

      {/* ── section header ── */}
      <div className="flex flex-col gap-4 max-w-3xl">
        <div className="label-mono text-flux-400">
          <T v={{ en: "Section 05 · The Interpretive Map", zh: "第五节 · 诠释性地图" }} />
        </div>
        <h2 className="display text-4xl md:text-5xl spark-text leading-none">
          <T v={{ en: "The Extra Seven Dimensions", zh: "那额外的七维" }} />
        </h2>
        <p
          className="text-base text-ink-300 leading-relaxed max-w-2xl"
          style={{ fontFamily: '"Spectral", serif' }}
        >
          <T
            v={{
              en: "Below is an honest, openly speculative interpretive map of D5 → D11. The mathematics that forces these dimensions to exist is established; the names and readings we give them are disciplined metaphors, not confirmed facts. The violet card is philosophy; the mint card is physics.",
              zh: "以下是一张诚实的、公开声明为推测性的诠释图，涵盖 D5 → D11。迫使这些维度存在的数学已经确立；我们赋予它们的名字与读法，是受纪律约束的隐喻，而非已确认的事实。紫色卡片是哲学；薄荷色卡片是物理。",
            }}
          />
        </p>

        {/* colour legend chips */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <div className="flex items-center gap-2 rounded-full border border-iris-500/30 bg-iris-500/10 px-3 py-1">
            <span className="w-2 h-2 rounded-full bg-iris-500" />
            <span className="font-mono text-[0.65rem] tracking-widest text-iris-400 uppercase">
              <T v={{ en: "Philosophical · metaphor", zh: "哲学 · 隐喻" }} />
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-full border px-3 py-1"
            style={{ borderColor: "rgba(134,255,208,0.3)", background: "rgba(134,255,208,0.07)" }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#86ffd0" }} />
            <span className="font-mono text-[0.65rem] tracking-widest uppercase"
              style={{ color: "#86ffd0" }}>
              <T v={{ en: "Physics · structure", zh: "物理 · 结构" }} />
            </span>
          </div>
        </div>
      </div>

      {/* ── main layout: stepper left + detail right ── */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-start">

        {/* LEFT — vertical stepper */}
        <nav
          aria-label="Dimension stepper"
          className="w-full lg:w-56 xl:w-60 flex-shrink-0 flex flex-col gap-1"
        >
          {/* step connector track */}
          <div className="hidden lg:block">
            {EXTRA_DIMENSIONS.map((d, i) => (
              <div key={d.d} className="relative">
                {/* connector line between steps */}
                {i < EXTRA_DIMENSIONS.length - 1 && (
                  <div
                    className="absolute left-[21px] top-[46px] w-px h-3"
                    style={{
                      background:
                        i < active
                          ? `${DIM_LABEL_COLOR[d.d]}66`
                          : "rgba(119,122,158,0.15)",
                    }}
                  />
                )}
                <StepButton dim={d} active={i === active} onClick={() => setActive(i)} />
              </div>
            ))}
          </div>

          {/* mobile: horizontal scroll row */}
          <div className="lg:hidden flex flex-row gap-2 overflow-x-auto pb-1">
            {EXTRA_DIMENSIONS.map((d, i) => {
              const accent = DIM_LABEL_COLOR[d.d] ?? "#9b6cff";
              return (
                <button
                  key={d.d}
                  onClick={() => setActive(i)}
                  className="flex-shrink-0 rounded-lg border px-3.5 py-2 text-[0.72rem] font-mono tracking-widest uppercase transition-all duration-200"
                  style={{
                    borderColor: i === active ? accent : `${accent}33`,
                    background: i === active ? `${accent}18` : "transparent",
                    color: i === active ? accent : `${accent}77`,
                    boxShadow: i === active ? `0 0 20px -8px ${accent}` : "none",
                  }}
                >
                  {d.d}
                </button>
              );
            })}
          </div>
        </nav>

        {/* RIGHT — detail panel */}
        <div className="flex-1 min-w-0">
          <DetailPanel key={dim.d} dim={dim} />
        </div>
      </div>
    </section>
  );
}
