"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useLang, T } from "./lang";
import { CALABI_FACTS } from "./content";

/* ─── bilingual labels ─── */
const LABELS = {
  title: { en: "Calabi-Yau Explorer", zh: "卡拉比-丘探索器" },
  twist: { en: "Twist", zh: "扭曲" },
  holes: { en: "Holes", zh: "洞数" },
  reset: { en: "Reset", zh: "重置" },
  facts: { en: "Properties", zh: "性质" },
  caveat: {
    en: "Stylized projection — not a literal cross-section. Six dimensions, curled too small to see, with their shape setting physics.",
    zh: "风格化的投影——并非字面意义上的截面。六维，蜷曲得过小而不可见，其形状设定物理。",
  },
  prev: { en: "←", zh: "←" },
  next: { en: "→", zh: "→" },
};

/* ─── default param values ─── */
const DEFAULTS = { twist: 0.42, holes: 3 };

/* ─── canvas drawing helpers ─── */

function drawCY(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number,
  twist: number,
  holes: number
) {
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h / 2;
  const R = Math.min(w, h) * 0.38;
  const a = 0.32 + twist * 0.38; // warp amplitude
  const N = 64; // path resolution
  const LOOPS = 18 + holes * 3; // total loop count

  // slow rotation angle — one revolution ≈ 40 s at 60 fps
  const theta = frame * 0.0025;

  // helper: rotate a (x,y) point by angle around origin
  function rot(x: number, y: number, angle: number): [number, number] {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return [x * c - y * s, x * s + y * c];
  }

  // draw two interleaved "fibre bundle" families — cyan and violet
  const families: { color: string; phaseOffset: number }[] = [
    { color: "#36e6ff", phaseOffset: 0 },
    { color: "#9b6cff", phaseOffset: Math.PI / (holes + 1) },
  ];

  for (const { color, phaseOffset } of families) {
    for (let li = 0; li < LOOPS; li++) {
      const loopPhase = (li / LOOPS) * 2 * Math.PI + phaseOffset;
      // radial band: each loop sits at a slightly different radius
      const rBase = R * (0.28 + 0.72 * ((li + 0.5) / LOOPS));

      ctx.beginPath();
      let firstPt = true;

      for (let ni = 0; ni <= N; ni++) {
        const u = (ni / N) * 2 * Math.PI;

        // Calabi-Yau-inspired parametric:
        // x = r * cos(u) * (1 + a * sin(holes*u + twist*loopPhase + theta))
        // y = r * sin(u) * (1 + a * cos(holes*u - twist*loopPhase - theta*0.7))
        // secondary modulation creates the "web" texture
        const modX =
          1 +
          a * Math.sin(holes * u + twist * loopPhase + theta) +
          a * 0.3 * Math.sin(2 * holes * u - loopPhase * 0.5 + theta * 1.3);
        const modY =
          1 +
          a * Math.cos(holes * u - twist * loopPhase - theta * 0.7) +
          a * 0.25 * Math.cos(2 * holes * u + loopPhase * 0.7 - theta * 0.9);

        let px = rBase * Math.cos(u) * modX;
        let py = rBase * Math.sin(u) * modY;

        // global slow rotation
        [px, py] = rot(px, py, theta * 0.6 + loopPhase * 0.08);

        if (firstPt) {
          ctx.moveTo(cx + px, cy + py);
          firstPt = false;
        } else {
          ctx.lineTo(cx + px, cy + py);
        }
      }

      ctx.closePath();

      // stroke alpha: inner loops more transparent, outer slightly brighter
      const alphaFrac = 0.08 + 0.22 * (li / LOOPS);
      ctx.strokeStyle = color + Math.round(alphaFrac * 255).toString(16).padStart(2, "0");
      ctx.lineWidth = 0.8 + (li / LOOPS) * 0.8;
      ctx.stroke();
    }
  }

  // draw a subtle "equatorial" radial lattice to hint at the fibration structure
  const SPOKES = holes * 2 + 4;
  for (let si = 0; si < SPOKES; si++) {
    const angle = (si / SPOKES) * 2 * Math.PI + theta * 0.4;
    const r0 = R * 0.12;
    const r1 = R * 0.96;
    const col = si % 2 === 0 ? "#36e6ff" : "#9b6cff";
    ctx.beginPath();
    ctx.moveTo(cx + r0 * Math.cos(angle), cy + r0 * Math.sin(angle));
    ctx.lineTo(cx + r1 * Math.cos(angle), cy + r1 * Math.sin(angle));
    ctx.strokeStyle = col + "18";
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // central bright node — the "origin" of the fibration
  const nodeGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.09);
  nodeGrad.addColorStop(0, "rgba(134,240,255,0.85)");
  nodeGrad.addColorStop(0.5, "rgba(54,230,255,0.28)");
  nodeGrad.addColorStop(1, "rgba(54,230,255,0)");
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.09, 0, 2 * Math.PI);
  ctx.fillStyle = nodeGrad;
  ctx.fill();
}

/* ─── component ─── */

export default function CalabiYauExplorer() {
  const { lang } = useLang();

  /* canvas */
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const frameRef = useRef<number>(0);

  /* controls */
  const [twist, setTwist] = useState(DEFAULTS.twist);
  const [holes, setHoles] = useState(DEFAULTS.holes);

  /* live refs so the rAF closure sees current values without re-registering */
  const twistRef = useRef(twist);
  const holesRef = useRef(holes);
  useEffect(() => { twistRef.current = twist; }, [twist]);
  useEffect(() => { holesRef.current = holes; }, [holes]);

  /* animation loop */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const loop = () => {
      frameRef.current += 1;
      const { width: w, height: h } = canvas;
      drawCY(ctx, w, h, frameRef.current, twistRef.current, holesRef.current);
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  /* resize canvas to display size */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.scale(dpr, dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  const handleReset = useCallback(() => {
    setTwist(DEFAULTS.twist);
    setHoles(DEFAULTS.holes);
  }, []);

  /* facts cycling */
  const [factIdx, setFactIdx] = useState(0);
  const prevFact = () => setFactIdx((i) => (i - 1 + CALABI_FACTS.length) % CALABI_FACTS.length);
  const nextFact = () => setFactIdx((i) => (i + 1) % CALABI_FACTS.length);
  const fact = CALABI_FACTS[factIdx];

  return (
    <div className="w-full grid lg:grid-cols-[minmax(0,1fr)_320px] gap-6">
      {/* ── Left: canvas ── */}
      <div className="relative aspect-square w-full min-h-[280px] max-h-[520px] rounded-2xl overflow-hidden bg-void-950 border border-flux-500/10">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          aria-label={lang === "zh" ? "卡拉比-丘流形的风格化投影" : "Stylized Calabi-Yau manifold projection"}
        />
        {/* corner label */}
        <div className="absolute top-3 left-4 label-mono opacity-60 text-flux-400">
          CY₃ &nbsp;/&nbsp; h¹¹ = {holes + 1}
        </div>
        {/* caveat overlay bottom */}
        <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-void-950/90 to-transparent">
          <p className={`text-[0.62rem] leading-snug text-ink-500/70 ${lang === "zh" ? "zh" : ""}`}>
            {LABELS.caveat[lang]}
          </p>
        </div>
      </div>

      {/* ── Right: controls + facts ── */}
      <div className="flex flex-col gap-4">
        {/* title */}
        <div>
          <div className="label-mono mb-1 text-iris-400/70">
            <T v={{ en: "Interactive", zh: "交互式" }} />
          </div>
          <h3 className="display text-xl text-ink-50">
            <T v={LABELS.title} />
          </h3>
        </div>

        {/* controls panel */}
        <div className="panel rounded-xl p-4 flex flex-col gap-5">
          {/* Twist slider */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <span className="label-mono text-flux-400">
                <T v={LABELS.twist} />
              </span>
              <span className="font-mono text-[0.72rem] text-ink-300">
                {twist.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={twist}
              onChange={(e) => setTwist(parseFloat(e.target.value))}
              className="w-full accent-flux-500 cursor-pointer"
              aria-label="Twist parameter"
            />
            <div className="flex justify-between text-[0.6rem] text-ink-500/50 mt-1 font-mono">
              <span>0</span>
              <span>1</span>
            </div>
          </div>

          {/* Holes slider */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <span className="label-mono text-iris-400">
                <T v={LABELS.holes} />
              </span>
              <span className="font-mono text-[0.72rem] text-ink-300">
                {holes}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={8}
              step={1}
              value={holes}
              onChange={(e) => setHoles(parseInt(e.target.value, 10))}
              className="w-full accent-iris-500 cursor-pointer"
              aria-label="Holes (homological complexity)"
            />
            <div className="flex justify-between text-[0.6rem] text-ink-500/50 mt-1 font-mono">
              <span>0</span>
              <span>8</span>
            </div>
          </div>

          {/* Reset */}
          <button
            onClick={handleReset}
            className="self-start px-4 py-1.5 rounded-full border border-flux-500/30 text-flux-400 text-[0.72rem] font-mono uppercase tracking-widest hover:bg-flux-500/10 transition"
          >
            <T v={LABELS.reset} />
          </button>
        </div>

        {/* facts panel */}
        <div className="panel panel-iris rounded-xl p-4 flex-1 flex flex-col gap-3">
          {/* header */}
          <div className="flex items-center justify-between">
            <span className="label-mono text-iris-400">
              <T v={LABELS.facts} />
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[0.62rem] text-ink-500">
                {factIdx + 1} / {CALABI_FACTS.length}
              </span>
              <button
                onClick={prevFact}
                className="w-6 h-6 rounded-full border border-iris-500/30 flex items-center justify-center text-iris-400 hover:bg-iris-500/10 transition text-sm leading-none"
                aria-label="Previous fact"
              >
                ‹
              </button>
              <button
                onClick={nextFact}
                className="w-6 h-6 rounded-full border border-iris-500/30 flex items-center justify-center text-iris-400 hover:bg-iris-500/10 transition text-sm leading-none"
                aria-label="Next fact"
              >
                ›
              </button>
            </div>
          </div>

          {/* progress dots */}
          <div className="flex gap-1.5">
            {CALABI_FACTS.map((_, i) => (
              <button
                key={i}
                onClick={() => setFactIdx(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  i === factIdx ? "bg-iris-400 scale-125" : "bg-ink-500/30 hover:bg-iris-400/50"
                }`}
                aria-label={`Fact ${i + 1}`}
              />
            ))}
          </div>

          {/* fact body */}
          <div key={`${factIdx}-${lang}`} className="lang-fade flex-1">
            <div className="label-mono text-gold-400 mb-2">
              {fact.name[lang]}
            </div>
            <p className={`text-[0.82rem] leading-relaxed text-ink-100/85 ${lang === "zh" ? "zh" : ""}`}>
              {fact.line[lang]}
            </p>
          </div>

          {/* rule */}
          <div className="rule-flux opacity-50" />

          {/* bottom note */}
          <p className="text-[0.62rem] text-ink-500/50 font-mono leading-snug">
            {lang === "zh"
              ? "每种形状对应一个不同的宇宙物理规律"
              : "Each shape corresponds to a different set of physical laws"}
          </p>
        </div>
      </div>
    </div>
  );
}
