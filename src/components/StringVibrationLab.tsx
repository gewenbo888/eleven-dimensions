"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { STRING_MODES, StringMode } from "./content";
import { useLang, T } from "./lang";

/* ─── colour constants ─── */
const CYAN   = "#36e6ff";
const ROSE   = "#ff93b6";
const GOLD   = "#ffd277";
const VIOLET = "#9b6cff";
const MINT   = "#86ffd0";
const MUTED  = "rgba(134,255,208,0.18)";
const VOID   = "#0c0e1a";

/* ─── canvas dimensions ─── */
const CW = 640;
const CH = 260;

/* ─── draw helpers ─── */
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

// Draw a sinusoidal open string from (x0,y) to (x1,y) with `nodes` antinodes.
// `phase` advances over time to animate the wave.
function drawOpenString(
  ctx: CanvasRenderingContext2D,
  x0: number,
  x1: number,
  cy: number,
  n: number,        // harmonic number 1–6
  phase: number,    // animation phase 0..2π
  amp: number,
  color: string,
  alpha = 1,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 2.2;
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  const steps = 260;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = lerp(x0, x1, t);
    const y = cy + amp * Math.sin(n * Math.PI * t) * Math.cos(phase);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

// Draw a closed loop (ellipse + oscillating radial perturbation).
function drawClosedString(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  n: number,          // mode: number of oscillation lobes around loop
  phase: number,
  amp: number,
  color: string,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.beginPath();
  const steps = 300;
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * 2 * Math.PI;
    const perturb = amp * Math.sin(n * theta + phase);
    const r = 1 + perturb / Math.max(rx, ry);
    const x = cx + rx * r * Math.cos(theta);
    const y = cy + ry * r * Math.sin(theta);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

// Draw a small compact circle with a wound string (multiple wraps visible).
function drawTwistedString(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  circleR: number,
  winds: number,    // how many times the string wraps
  phase: number,
  color: string,
) {
  ctx.save();
  // Draw the compact dimension circle (dim guide)
  ctx.strokeStyle = "rgba(255,210,119,0.25)";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 5]);
  ctx.beginPath();
  ctx.arc(cx, cy, circleR, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.setLineDash([]);

  // The wound string: parametric curve around the torus (simplified as 2D helix on circle)
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  const steps = 600;
  const totalAngle = winds * 2 * Math.PI;
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * totalAngle + phase * 0.3;
    // radius oscillates to fake depth
    const depth = 0.15 * Math.sin(theta * 1.7 + phase);
    const r = circleR * (1 + depth);
    const x = cx + r * Math.cos(theta);
    const y = cy + r * Math.sin(theta);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

// Draw two superimposed strings (bosonic + fermionic) with π/2 phase offset.
function drawSupersymmetricStrings(
  ctx: CanvasRenderingContext2D,
  x0: number,
  x1: number,
  cy: number,
  n: number,
  phase: number,
  amp: number,
) {
  // bosonic partner
  drawOpenString(ctx, x0, x1, cy - 14, n, phase, amp * 0.85, CYAN, 0.9);
  // fermionic partner — phase-shifted by π/2, mirrored slightly
  drawOpenString(ctx, x0, x1, cy + 14, n, phase + Math.PI / 2, amp * 0.85, ROSE, 0.9);

  // coupling glow between them
  ctx.save();
  ctx.strokeStyle = VIOLET;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.18;
  ctx.setLineDash([3, 7]);
  const steps = 12;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = lerp(x0, x1, t);
    const y1 = cy - 14 + amp * 0.85 * Math.sin(n * Math.PI * t) * Math.cos(phase);
    const y2 = cy + 14 + amp * 0.85 * Math.sin(n * Math.PI * t) * Math.cos(phase + Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(x, y1);
    ctx.lineTo(x, y2);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.restore();
}

/* ─── per-mode draw dispatcher ─── */
function drawFrame(
  ctx: CanvasRenderingContext2D,
  id: string,
  n: number,
  phase: number,
) {
  ctx.clearRect(0, 0, CW, CH);

  // background
  ctx.fillStyle = VOID;
  ctx.fillRect(0, 0, CW, CH);

  // subtle grid lines
  ctx.save();
  ctx.strokeStyle = "rgba(54,230,255,0.06)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= CW; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, CH); ctx.stroke();
  }
  for (let y = 0; y <= CH; y += 40) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CW, y); ctx.stroke();
  }
  ctx.restore();

  const cx = CW / 2;
  const cy = CH / 2;
  const amp = 52;
  const x0 = 90;
  const x1 = CW - 90;

  switch (id) {
    case "open-fundamental": {
      // fixed endpoints, n=1 fundamental (always 1 antinode at centre)
      // dot endpoints
      ctx.save();
      ctx.fillStyle = MINT;
      ctx.shadowColor = MINT;
      ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(x0, cy, 5, 0, 2 * Math.PI); ctx.fill();
      ctx.beginPath(); ctx.arc(x1, cy, 5, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
      drawOpenString(ctx, x0, x1, cy, 1, phase, amp, CYAN);
      // antinode glow at centre
      const peakY = cy + amp * Math.cos(phase);
      ctx.save();
      ctx.fillStyle = CYAN;
      ctx.globalAlpha = 0.25 + 0.25 * Math.abs(Math.cos(phase));
      ctx.shadowColor = CYAN;
      ctx.shadowBlur = 30;
      ctx.beginPath(); ctx.arc(cx, peakY, 10, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
      break;
    }

    case "open-higher": {
      // open string with n harmonics
      ctx.save();
      ctx.fillStyle = GOLD;
      ctx.shadowColor = GOLD;
      ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(x0, cy, 5, 0, 2 * Math.PI); ctx.fill();
      ctx.beginPath(); ctx.arc(x1, cy, 5, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
      // faint ghost of n-1 mode behind
      if (n > 1) {
        drawOpenString(ctx, x0, x1, cy, n - 1, phase * 0.7, amp * 0.3, VIOLET, 0.25);
      }
      drawOpenString(ctx, x0, x1, cy, n, phase, amp * (1 / Math.sqrt(n)), GOLD);
      // node dots
      ctx.save();
      ctx.fillStyle = GOLD;
      ctx.shadowColor = GOLD;
      ctx.shadowBlur = 6;
      for (let k = 0; k <= n; k++) {
        const nodeX = lerp(x0, x1, k / n);
        ctx.globalAlpha = 0.7;
        ctx.beginPath(); ctx.arc(nodeX, cy, 3.5, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.restore();
      break;
    }

    case "closed": {
      // closed loop — 2 units angular momentum → n=2 lobe perturbation
      const lobeN = Math.max(2, n);
      const rx = 140;
      const ry = 56;
      // slow spin transform
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(phase * 0.12);
      ctx.translate(-cx, -cy);
      drawClosedString(ctx, cx, cy, rx, ry, lobeN, phase, amp * 0.5, MINT);
      ctx.restore();
      // centre glyph — graviton spin=2 icon (two arrows)
      ctx.save();
      ctx.globalAlpha = 0.45 + 0.15 * Math.sin(phase * 1.3);
      ctx.strokeStyle = MINT;
      ctx.lineWidth = 1.5;
      ctx.shadowColor = MINT;
      ctx.shadowBlur = 8;
      const ar = 16;
      // two rotating arrows
      for (let a = 0; a < 2; a++) {
        const angle = phase * 0.4 + a * Math.PI;
        const ax = cx + ar * Math.cos(angle);
        const ay = cy + ar * Math.sin(angle);
        ctx.beginPath(); ctx.arc(ax, ay, 3, 0, 2 * Math.PI); ctx.stroke();
      }
      ctx.restore();
      break;
    }

    case "twisted": {
      // string wound around compact circle; the circle represents the hidden dimension
      const circleR = 72 + 8 * Math.sin(phase * 0.5);
      const winds = Math.max(1, n);

      // label the compact circle
      ctx.save();
      ctx.font = "11px 'JetBrains Mono', monospace";
      ctx.fillStyle = GOLD;
      ctx.globalAlpha = 0.6;
      ctx.textAlign = "center";
      ctx.fillText("compact dim S¹", cx, cy - circleR - 16);
      ctx.restore();

      drawTwistedString(ctx, cx, cy, circleR, winds, phase, ROSE);

      // winding number label
      ctx.save();
      ctx.font = "bold 13px 'JetBrains Mono', monospace";
      ctx.fillStyle = ROSE;
      ctx.globalAlpha = 0.85;
      ctx.textAlign = "center";
      ctx.fillText(`w = ${winds}`, cx, cy + circleR + 26);
      ctx.restore();
      break;
    }

    case "supersymmetric": {
      ctx.save();
      ctx.fillStyle = CYAN;
      ctx.shadowColor = CYAN;
      ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(x0, cy - 14, 5, 0, 2 * Math.PI); ctx.fill();
      ctx.beginPath(); ctx.arc(x1, cy - 14, 5, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.fillStyle = ROSE;
      ctx.shadowColor = ROSE;
      ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(x0, cy + 14, 5, 0, 2 * Math.PI); ctx.fill();
      ctx.beginPath(); ctx.arc(x1, cy + 14, 5, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
      drawSupersymmetricStrings(ctx, x0, x1, cy, n, phase, amp * 0.8);

      // SUSY label brackets
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = VIOLET;
      ctx.lineWidth = 1;
      const bracketX = x0 - 22;
      const top = cy - 28;
      const bot = cy + 28;
      ctx.beginPath();
      ctx.moveTo(bracketX + 8, top);
      ctx.lineTo(bracketX, top);
      ctx.lineTo(bracketX, bot);
      ctx.lineTo(bracketX + 8, bot);
      ctx.stroke();
      ctx.restore();
      break;
    }
  }
}

/* ─── legend colours per mode ─── */
const MODE_COLOR: Record<string, string> = {
  "open-fundamental": CYAN,
  "open-higher":      GOLD,
  "closed":           MINT,
  "twisted":          ROSE,
  "supersymmetric":   VIOLET,
};

/* ─── KK mass chip label ─── */
function massLabel(mode: StringMode, n: number, lang: "en" | "zh"): string {
  switch (mode.id) {
    case "open-fundamental":
      return lang === "en" ? "Massless gauge boson · n = 1" : "无质量规范玻色子 · n = 1";
    case "open-higher":
      return lang === "en"
        ? `Massive excited state · n = ${n}`
        : `质量激发态 · n = ${n}`;
    case "closed":
      return lang === "en"
        ? `Graviton (spin 2) · mode ${n}`
        : `引力子（自旋 2）· 模 ${n}`;
    case "twisted":
      return lang === "en"
        ? `KK tower · winding ${n}`
        : `卡鲁扎-克莱因塔 · 缠绕 ${n}`;
    case "supersymmetric":
      return lang === "en"
        ? `SUSY pair · n = ${n}`
        : `超对称伙伴对 · n = ${n}`;
    default:
      return "";
  }
}

/* ════════════════════════════════════════════════════════════════
   Main component
═══════════════════════════════════════════════════════════════════ */
export default function StringVibrationLab() {
  const { lang } = useLang();
  const [activeId, setActiveId] = useState<string>(STRING_MODES[0].id);
  const [harmonic, setHarmonic] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number | null>(null);
  const startRef  = useRef<number>(0);

  const activeMode = STRING_MODES.find((m) => m.id === activeId) ?? STRING_MODES[0];

  // Animate
  const animate = useCallback((ts: number) => {
    if (!startRef.current) startRef.current = ts;
    const elapsed = (ts - startRef.current) / 1000; // seconds
    const phase = elapsed * 2.4; // radians per second
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawFrame(ctx, activeId, harmonic, phase);
    rafRef.current = requestAnimationFrame(animate);
  }, [activeId, harmonic]);

  useEffect(() => {
    startRef.current = 0;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  const accentColor = MODE_COLOR[activeId] ?? CYAN;

  return (
    <div className="panel rounded-2xl overflow-hidden">
      {/* ── Top bar ── */}
      <div className="px-5 pt-5 pb-3 border-b border-ink-100/10">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="label-mono text-flux-400">
            {lang === "en" ? "Mode · 模式" : "模式 · Mode"}
          </span>
        </div>

        {/* Mode tabs */}
        <div className="flex flex-wrap gap-2 mt-2">
          {STRING_MODES.map((m) => {
            const color = MODE_COLOR[m.id];
            const active = m.id === activeId;
            return (
              <button
                key={m.id}
                onClick={() => { setActiveId(m.id); setHarmonic(1); }}
                style={active ? {
                  borderColor: color,
                  color: color,
                  background: color + "18",
                } : {}}
                className={[
                  "px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200",
                  active
                    ? "shadow-[0_0_12px_0_rgba(0,0,0,0.5)]"
                    : "border-ink-100/20 text-ink-400 hover:border-ink-100/40 hover:text-ink-200",
                ].join(" ")}
              >
                <T v={m.name} />
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Canvas viewport ── */}
      <div
        className="relative overflow-hidden"
        style={{ background: VOID }}
      >
        <canvas
          ref={canvasRef}
          width={CW}
          height={CH}
          className="w-full block"
          style={{ maxHeight: 260 }}
        />

        {/* Mode name overlay */}
        <div
          className="absolute top-3 left-4 label-mono text-[11px]"
          style={{ color: accentColor, opacity: 0.8 }}
        >
          <T v={activeMode.name} />
        </div>

        {/* SUSY legend */}
        {activeId === "supersymmetric" && (
          <div className="absolute bottom-3 right-4 flex items-center gap-3 text-[10px] font-mono">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-5 h-0.5 rounded" style={{ background: CYAN }} />
              <span style={{ color: CYAN }}>{lang === "en" ? "Bosonic" : "玻色子"}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-5 h-0.5 rounded" style={{ background: ROSE }} />
              <span style={{ color: ROSE }}>{lang === "en" ? "Fermionic" : "费米子"}</span>
            </span>
          </div>
        )}
      </div>

      {/* ── Harmonic slider + mass chip ── */}
      <div className="px-5 py-4 border-t border-ink-100/10 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <label className="label-mono text-ink-400 text-xs mb-2 block">
            {lang === "en" ? "Harmonic n · 谐波 n" : "谐波 n · Harmonic n"}
            <span className="ml-2 font-bold" style={{ color: accentColor }}>n = {harmonic}</span>
          </label>
          <input
            type="range"
            min={1}
            max={6}
            step={1}
            value={harmonic}
            onChange={(e) => setHarmonic(Number(e.target.value))}
            className="w-full accent-current h-1.5 rounded-full appearance-none cursor-pointer"
            style={{ accentColor }}
          />
          <div className="flex justify-between text-[10px] font-mono text-ink-500 mt-1">
            {[1, 2, 3, 4, 5, 6].map((v) => (
              <span key={v} style={v === harmonic ? { color: accentColor } : {}}>{v}</span>
            ))}
          </div>
        </div>

        {/* Particle chip */}
        <div
          className="shrink-0 px-3.5 py-2 rounded-lg border text-xs font-mono leading-snug"
          style={{ borderColor: accentColor + "50", color: accentColor, background: accentColor + "12" }}
        >
          <div className="text-[10px] opacity-60 mb-0.5">
            {lang === "en" ? "Vibration → particle · 振动 → 粒子" : "振动 → 粒子 · Vibration → particle"}
          </div>
          <div>{massLabel(activeMode, harmonic, lang)}</div>
        </div>
      </div>

      {/* ── Two-up text panel ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px border-t border-ink-100/10">
        <div className="px-5 py-4 bg-void-900/40">
          <div className="label-mono text-ink-500 text-[10px] mb-2 uppercase tracking-widest">
            {lang === "en" ? "Pattern · 模式特征" : "模式特征 · Pattern"}
          </div>
          <p className="text-sm text-ink-300 leading-relaxed">
            <T v={activeMode.pattern} />
          </p>
        </div>
        <div className="px-5 py-4 bg-void-800/30" style={{ borderLeft: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="label-mono text-ink-500 text-[10px] mb-2 uppercase tracking-widest">
            {lang === "en" ? "Interpretation · 诠释" : "诠释 · Interpretation"}
          </div>
          <p className="text-sm leading-relaxed" style={{ color: accentColor }}>
            <T v={activeMode.product} />
          </p>
        </div>
      </div>
    </div>
  );
}
