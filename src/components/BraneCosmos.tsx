"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useLang, T } from "./lang";
import { BRANE_FACTS } from "./content";

/* ── constants ─────────────────────────────────────────────────────────── */
const W = 640;
const H = 480;
const BRANE_COUNT = 4;

// perspective vanishing point
const VP = { x: W * 0.5, y: H * 0.22 };

// colors
const C_OUR   = "#36e6ff";
const C_OTHER = "#9b6cff";
const C_BULK_A = "#04030d";
const C_BULK_B = "#160d30";

// particle species colors
const PARTICLE_COLORS = ["#ffd277", "#ff93b6", "#86ffd0", "#c4abff", "#86f1ff"];

// graviton trail color
const C_GRAV = "rgba(255,255,255,0.28)";

/* ── types ──────────────────────────────────────────────────────────────── */
interface Particle {
  braneIdx: number;
  tx: number;     // 0..1 across brane x
  tz: number;     // 0..1 across brane z (depth)
  vx: number;
  vz: number;
  colorIdx: number;
  phase: number;
}

interface Graviton {
  x: number;
  y: number;
  vy: number;       // drift direction
  alpha: number;
  life: number;     // 0..1, decreasing
  curvature: number;
}

interface CollisionState {
  active: boolean;
  t: number;        // 0..1 animation progress
  flash: number;    // 0..1 flash overlay
  shockwave: number; // 0..1 ring expand
}

/* ── brane geometry helpers ─────────────────────────────────────────────── */
// Each brane is a quad projected into the canvas.
// separation ∈ [0,1] controls vertical spread.
// braneIdx 0 = top, BRANE_COUNT-1 = bottom.
// Brane 1 is OUR universe (index 1 from top in a 4-brane stack).
const OUR_BRANE = 1;

function getBraneY(
  idx: number,
  separation: number,
  collision: CollisionState
): { center: number; spread: number } {
  const total = BRANE_COUNT;
  // base layout: branes spread vertically between 0.28..0.82 of canvas height
  const minY = H * 0.28;
  const maxY = H * 0.82;
  const baseSpread = (maxY - minY) / (total - 1);
  const spread = baseSpread * (0.3 + separation * 0.7);
  const stackTop = H * 0.55 - (spread * (total - 1)) / 2;
  let cy = stackTop + idx * spread;

  // during collision: brane 2 (idx=2) moves toward brane 1 (OUR_BRANE)
  if (collision.active && idx === OUR_BRANE + 1) {
    const ourY = stackTop + OUR_BRANE * spread;
    cy = cy + (ourY - cy) * collision.t;
  }

  return { center: cy, spread };
}

// Project a brane into a perspective quad
// tx,tz ∈ [0,1] → canvas x,y
function branePoint(
  tx: number,
  tz: number,
  cy: number
): { x: number; y: number } {
  // left-right width shrinks toward vanishing point
  const depth = 0.35 + tz * 0.65;
  const halfW = W * 0.38 * depth;
  const x = VP.x + (tx - 0.5) * 2 * halfW;
  // vertical parallax: front edge lower, back edge higher
  const yOffset = (tz - 0.5) * H * 0.18 * depth;
  const y = cy + yOffset;
  return { x, y };
}

/* ── particle init ──────────────────────────────────────────────────────── */
function makeParticles(count: number): Particle[] {
  const out: Particle[] = [];
  for (let i = 0; i < count; i++) {
    out.push({
      braneIdx: Math.floor(Math.random() * BRANE_COUNT),
      tx: Math.random(),
      tz: Math.random(),
      vx: (Math.random() - 0.5) * 0.0015,
      vz: (Math.random() - 0.5) * 0.0008,
      colorIdx: Math.floor(Math.random() * PARTICLE_COLORS.length),
      phase: Math.random() * Math.PI * 2,
    });
  }
  return out;
}

/* ── graviton init ──────────────────────────────────────────────────────── */
function makeGraviton(cx: number, cy: number): Graviton {
  return {
    x: cx + (Math.random() - 0.5) * 180,
    y: cy,
    vy: (Math.random() > 0.5 ? -1 : 1) * (0.4 + Math.random() * 0.6),
    alpha: 0.7 + Math.random() * 0.3,
    life: 1,
    curvature: (Math.random() - 0.5) * 2.5,
  };
}

/* ── draw helpers ───────────────────────────────────────────────────────── */
function drawBulkBackground(ctx: CanvasRenderingContext2D) {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, C_BULK_A);
  grad.addColorStop(0.5, C_BULK_B);
  grad.addColorStop(1, C_BULK_A);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // distant star field
  ctx.save();
  for (let i = 0; i < 70; i++) {
    const sx = (i * 137.508) % W;
    const sy = (i * 97.3 + i * i * 0.01) % H;
    const r = 0.6 + (i % 3) * 0.4;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(180,200,255,${0.15 + (i % 5) * 0.06})`;
    ctx.fill();
  }
  ctx.restore();
}

function drawBraneFill(
  ctx: CanvasRenderingContext2D,
  cy: number,
  isOurs: boolean,
  warpPhase: number
) {
  const color = isOurs ? C_OUR : C_OTHER;

  // slight warp: 4 corner points + 2 midpoint warps
  const corners = [
    branePoint(0, 0, cy),
    branePoint(1, 0, cy),
    branePoint(1, 1, cy),
    branePoint(0, 1, cy),
  ];

  // warp the two far corners slightly
  const warp = Math.sin(warpPhase) * 3;
  corners[2].y += warp;
  corners[3].y -= warp * 0.6;

  // fill
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(corners[0].x, corners[0].y);
  ctx.lineTo(corners[1].x, corners[1].y);
  ctx.lineTo(corners[2].x, corners[2].y);
  ctx.lineTo(corners[3].x, corners[3].y);
  ctx.closePath();
  const alpha = isOurs ? 0.09 : 0.04;
  ctx.fillStyle = isOurs
    ? `rgba(54,230,255,${alpha})`
    : `rgba(155,108,255,${alpha})`;
  ctx.fill();

  // edge glow
  const edgeAlpha = isOurs ? 0.65 : 0.3;
  ctx.strokeStyle = isOurs
    ? `rgba(54,230,255,${edgeAlpha})`
    : `rgba(155,108,255,${edgeAlpha})`;
  ctx.lineWidth = isOurs ? 1.8 : 1.1;
  ctx.stroke();
  ctx.restore();

  // inner grid lines for depth cue
  ctx.save();
  ctx.strokeStyle = isOurs
    ? `rgba(54,230,255,0.06)`
    : `rgba(155,108,255,0.04)`;
  ctx.lineWidth = 0.7;
  for (let g = 0.25; g <= 0.76; g += 0.25) {
    const a = branePoint(g, 0, cy);
    const b = branePoint(g, 1, cy);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();

    const c2 = branePoint(0, g, cy);
    const d2 = branePoint(1, g, cy);
    ctx.beginPath();
    ctx.moveTo(c2.x, c2.y);
    ctx.lineTo(d2.x, d2.y);
    ctx.stroke();
  }
  ctx.restore();

  return corners;
}

function drawLabel(
  ctx: CanvasRenderingContext2D,
  cy: number,
  isOurs: boolean,
  lang: "en" | "zh"
) {
  const pt = branePoint(0.08, 0.08, cy);
  const color = isOurs ? C_OUR : C_OTHER;
  const alpha = isOurs ? 1 : 0.45;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = isOurs
    ? 'bold 10px "Space Grotesk", sans-serif'
    : '9px "Space Grotesk", sans-serif';
  ctx.fillStyle = color;
  ctx.letterSpacing = "0.15em";
  if (isOurs) {
    ctx.fillText(lang === "zh" ? "我们的宇宙" : "OUR UNIVERSE", pt.x - 8, pt.y - 3);
  } else {
    ctx.fillText(lang === "zh" ? "其他膜" : "Other brane", pt.x - 8, pt.y - 2);
  }
  ctx.restore();
}

function drawParticle(
  ctx: CanvasRenderingContext2D,
  p: Particle,
  cy: number,
  t: number
) {
  const pt = branePoint(p.tx, p.tz, cy);
  const pulse = 0.55 + 0.45 * Math.sin(p.phase + t * 2.8);
  const r = 2.4 * pulse;
  const col = PARTICLE_COLORS[p.colorIdx];
  ctx.save();
  ctx.globalAlpha = 0.8 * pulse;
  ctx.beginPath();
  ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
  ctx.fillStyle = col;
  ctx.shadowColor = col;
  ctx.shadowBlur = 5;
  ctx.fill();
  ctx.restore();
}

function drawGraviton(ctx: CanvasRenderingContext2D, g: Graviton) {
  ctx.save();
  ctx.globalAlpha = g.alpha * g.life;
  ctx.strokeStyle = C_GRAV;
  ctx.lineWidth = 1.2;

  // curved arrow path using a quadratic
  const cx2 = g.x + g.curvature * 18;
  const cy2 = g.y + g.vy * 22;
  ctx.beginPath();
  ctx.moveTo(g.x, g.y);
  ctx.quadraticCurveTo(cx2, cy2, g.x + g.curvature * 12, g.y + g.vy * 44);

  ctx.stroke();

  // arrowhead
  const ex = g.x + g.curvature * 12;
  const ey = g.y + g.vy * 44;
  const angle = Math.atan2(ey - cy2, ex - cx2);
  const al = 6;
  ctx.beginPath();
  ctx.moveTo(ex, ey);
  ctx.lineTo(
    ex - al * Math.cos(angle - 0.4),
    ey - al * Math.sin(angle - 0.4)
  );
  ctx.moveTo(ex, ey);
  ctx.lineTo(
    ex - al * Math.cos(angle + 0.4),
    ey - al * Math.sin(angle + 0.4)
  );
  ctx.stroke();
  ctx.restore();
}

function drawCollisionFlash(
  ctx: CanvasRenderingContext2D,
  cy: number,
  collision: CollisionState
) {
  if (collision.flash <= 0) return;
  // white-gold burst centered on collision brane
  const grad = ctx.createRadialGradient(VP.x, cy, 0, VP.x, cy, W * 0.55);
  grad.addColorStop(0, `rgba(255,255,220,${collision.flash * 0.9})`);
  grad.addColorStop(0.35, `rgba(255,210,119,${collision.flash * 0.5})`);
  grad.addColorStop(1, `rgba(54,230,255,0)`);
  ctx.save();
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

function drawShockwave(
  ctx: CanvasRenderingContext2D,
  cy: number,
  collision: CollisionState
) {
  if (collision.shockwave <= 0) return;
  const r = collision.shockwave * W * 0.6;
  ctx.save();
  ctx.globalAlpha = (1 - collision.shockwave) * 0.7;
  ctx.beginPath();
  ctx.ellipse(VP.x, cy, r, r * 0.28, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffd277";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // second ring slightly behind
  const r2 = r * 0.6;
  ctx.globalAlpha = (1 - collision.shockwave) * 0.4;
  ctx.beginPath();
  ctx.ellipse(VP.x, cy, r2, r2 * 0.28, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "#36e6ff";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

/* ── main component ─────────────────────────────────────────────────────── */
export default function BraneCosmos() {
  const { lang } = useLang();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const timeRef = useRef<number>(0);

  // Controls state
  const [separation, setSeparation] = useState(0.65);
  const [showGravitons, setShowGravitons] = useState(true);
  const [factIdx, setFactIdx] = useState(0);
  const [isColliding, setIsColliding] = useState(false);

  // Mutable refs so rAF loop sees current values without re-registering
  const separationRef = useRef(separation);
  const showGravRef = useRef(showGravitons);
  const collisionRef = useRef<CollisionState>({
    active: false, t: 0, flash: 0, shockwave: 0,
  });

  useEffect(() => { separationRef.current = separation; }, [separation]);
  useEffect(() => { showGravRef.current = showGravitons; }, [showGravitons]);

  // Trigger collision
  const triggerCollision = useCallback(() => {
    if (collisionRef.current.active) return;
    setIsColliding(true);
    collisionRef.current = { active: true, t: 0, flash: 0, shockwave: 0 };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // particles — 28 total spread across branes
    const particles = makeParticles(28);

    // graviton pool
    const gravitons: Graviton[] = [];
    let gravSpawnTimer = 0;

    let lastTs = 0;

    function frame(ts: number) {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      timeRef.current += dt;
      const T = timeRef.current;

      const sep = separationRef.current;
      const col = collisionRef.current;

      // advance collision state
      if (col.active) {
        if (col.t < 1) {
          col.t = Math.min(col.t + dt / 1.8, 1);
        }
        if (col.t >= 1 && col.flash < 1) {
          col.flash = Math.min(col.flash + dt * 3.5, 1);
        }
        if (col.flash >= 1) {
          col.flash = Math.max(col.flash - dt * 2.2, 0);
          col.shockwave = Math.min(col.shockwave + dt * 0.7, 1);
        }
        if (col.flash <= 0 && col.shockwave >= 1) {
          // reset
          collisionRef.current = { active: false, t: 0, flash: 0, shockwave: 0 };
          setIsColliding(false);
        }
      }

      // — draw —
      ctx!.clearRect(0, 0, W, H);
      drawBulkBackground(ctx!);

      // draw branes back-to-front (0 = far, BRANE_COUNT-1 = near)
      for (let i = BRANE_COUNT - 1; i >= 0; i--) {
        const { center } = getBraneY(i, sep, col);
        const isOurs = i === OUR_BRANE;
        drawBraneFill(ctx!, center, isOurs, T * 0.4 + i * 1.2);
        drawLabel(ctx!, center, isOurs, lang as "en" | "zh");
      }

      // particles on branes
      for (const p of particles) {
        p.tx = ((p.tx + p.vx + 1) % 1);
        p.tz = ((p.tz + p.vz + 1) % 1);
        const { center } = getBraneY(p.braneIdx, sep, col);
        drawParticle(ctx!, p, center, T);
      }

      // gravitons
      if (showGravRef.current) {
        gravSpawnTimer += dt;
        if (gravSpawnTimer > 0.32) {
          gravSpawnTimer = 0;
          // spawn from a random brane
          const bi = Math.floor(Math.random() * BRANE_COUNT);
          const { center } = getBraneY(bi, sep, col);
          gravitons.push(makeGraviton(VP.x, center));
        }
        for (let gi = gravitons.length - 1; gi >= 0; gi--) {
          const g = gravitons[gi];
          g.y += g.vy * dt * 38;
          g.life -= dt * 0.42;
          if (g.life <= 0) { gravitons.splice(gi, 1); continue; }
          drawGraviton(ctx!, g);
        }
      }

      // collision effects
      const ourY = getBraneY(OUR_BRANE, sep, col).center;
      drawCollisionFlash(ctx!, ourY, col);
      drawShockwave(ctx!, ourY, col);

      rafRef.current = requestAnimationFrame(frame);
    }

    rafRef.current = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const fact = BRANE_FACTS[factIdx];

  return (
    <div className="w-full">
      {/* Title */}
      <div className="mb-5">
        <p className="label-mono mb-1">
          <T v={{ en: "M-Theory Visualization", zh: "M 理论可视化" }} />
        </p>
        <h3 className="display text-2xl text-flux-400 leading-tight">
          <T v={{ en: "Brane Cosmology", zh: "膜宇宙学" }} />
        </h3>
        <div className="rule-flux mt-2" />
      </div>

      {/* Main layout */}
      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-5 items-start">

        {/* ── Bulk Scene ── */}
        <div className="relative rounded-xl overflow-hidden border border-flux-500/20 bg-void-950"
             style={{ boxShadow: "0 0 60px -20px rgba(155,108,255,0.25)" }}>
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            className="block w-full"
            style={{ aspectRatio: `${W}/${H}` }}
          />
          {/* Overlay corner label */}
          <div className="absolute top-3 left-3 label-mono text-iris-500/60">
            <T v={{ en: "11D BULK", zh: "11 维体空间" }} />
          </div>
          {/* Gravity leaks badge */}
          <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-full border border-iris-500/20 text-[0.62rem] font-mono text-iris-400/60 bg-void-950/70">
            <T v={{ en: "gravity leaks · 引力泄漏", zh: "引力泄漏" }} />
          </div>
        </div>

        {/* ── Right column ── */}
        <div className="flex flex-col gap-4">

          {/* Controls */}
          <div className="panel rounded-xl p-5 flex flex-col gap-5">
            <p className="label-mono text-flux-400">
              <T v={{ en: "Controls", zh: "控制" }} />
            </p>

            {/* Brane separation slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-ink-300">
                  <T v={{ en: "Brane separation", zh: "膜间距" }} />
                </span>
                <span className="text-xs font-mono text-flux-400">
                  {Math.round(separation * 100)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={separation}
                onChange={(e) => setSeparation(parseFloat(e.target.value))}
                className="w-full accent-flux-500 h-1 rounded"
              />
            </div>

            {/* Show gravitons toggle */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-ink-300">
                <T v={{ en: "Show gravitons", zh: "显示引力子" }} />
              </span>
              <button
                onClick={() => setShowGravitons((v) => !v)}
                className={`relative w-10 h-5 rounded-full transition-colors ${
                  showGravitons ? "bg-iris-500/50" : "bg-void-600"
                } border border-iris-500/30`}
                aria-pressed={showGravitons}
              >
                <span
                  className={`absolute top-0.5 w-4 h-4 rounded-full transition-all ${
                    showGravitons
                      ? "left-5 bg-iris-400"
                      : "left-0.5 bg-ink-500"
                  }`}
                />
              </button>
            </div>

            {/* Collide button */}
            <button
              onClick={triggerCollision}
              disabled={isColliding}
              className={`w-full py-2.5 rounded-lg text-sm font-mono font-bold tracking-widest transition-all
                ${isColliding
                  ? "bg-void-700 text-ink-500 cursor-not-allowed border border-ink-500/20"
                  : "bg-plasm-600/20 text-plasm-400 border border-plasm-500/40 hover:bg-plasm-600/35 hover:border-plasm-400/60 active:scale-95"
                }`}
            >
              {isColliding
                ? <T v={{ en: "⟡ COLLIDING…", zh: "⟡ 碰撞中…" }} />
                : <T v={{ en: "COLLIDE BRANES", zh: "触发膜碰撞" }} />
              }
            </button>

            {/* Caveat */}
            <p className="text-[0.62rem] font-mono text-ink-500/60 leading-relaxed">
              <T v={{
                en: "Stylized cosmological cartoon. Brane scenarios are mathematically explicit but currently lack direct observational evidence.",
                zh: "风格化的宇宙学卡通。膜情境在数学上明确，但当下尚缺乏直接的观测证据。",
              }} />
            </p>
          </div>

          {/* Facts panel */}
          <div className="panel panel-iris rounded-xl p-5 flex flex-col gap-3">
            <p className="label-mono text-iris-500/80">
              <T v={{ en: "Brane Facts", zh: "膜的知识" }} />
            </p>

            <div
              className="text-sm leading-relaxed min-h-[80px]"
              style={{ color: fact.color }}
            >
              <p className="font-bold mb-1 text-base lang-fade" key={`name-${factIdx}-${lang}`}>
                {fact.name[lang as "en" | "zh"]}
              </p>
              <p className="text-ink-300 text-[0.82rem] leading-relaxed lang-fade"
                 key={`line-${factIdx}-${lang}`}>
                {fact.line[lang as "en" | "zh"]}
              </p>
            </div>

            {/* navigation */}
            <div className="flex items-center justify-between pt-1">
              <button
                onClick={() => setFactIdx((i) => (i - 1 + BRANE_FACTS.length) % BRANE_FACTS.length)}
                className="w-7 h-7 flex items-center justify-center rounded-full border border-iris-500/30 text-iris-400 hover:bg-iris-500/15 transition text-xs"
                aria-label="Previous fact"
              >
                ‹
              </button>
              <div className="flex gap-1.5">
                {BRANE_FACTS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setFactIdx(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      i === factIdx ? "bg-iris-400 scale-125" : "bg-iris-500/30 hover:bg-iris-400/60"
                    }`}
                    aria-label={`Fact ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setFactIdx((i) => (i + 1) % BRANE_FACTS.length)}
                className="w-7 h-7 flex items-center justify-center rounded-full border border-iris-500/30 text-iris-400 hover:bg-iris-500/15 transition text-xs"
                aria-label="Next fact"
              >
                ›
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
