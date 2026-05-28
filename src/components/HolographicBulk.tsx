"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLang, T } from "./lang";
import { PANELS, REALITY_VIEWS } from "./content";

/* ═══════════════════════════════════════════════════════════════════════════
   HolographicBulk
   Visualises AdS/CFT: a d-dimensional bulk gravity theory is fully encoded
   on its (d-1)-dimensional boundary. Left = 3D bulk, Right = 2D boundary.
   Animated light-streams flow between them. Click either side to highlight
   the corresponding region / qubit cluster on the other side.
═══════════════════════════════════════════════════════════════════════════ */

type Side = "bulk" | "boundary" | null;

interface Stream {
  id: number;
  // 0..1 in the bridge zone; progress drives x from bridgeLeft to bridgeRight
  progress: number;
  speed: number;
  // y position as fraction of canvas height
  yFrac: number;
  // direction: 1 = bulk→boundary, -1 = boundary→bulk
  dir: 1 | -1;
  alpha: number;
  color: string;
}

const STREAM_COLORS = ["#36e6ff", "#9b6cff", "#ffd277", "#86ffd0", "#ff93b6"];

function randomStream(id: number): Stream {
  return {
    id,
    progress: Math.random(),
    speed: 0.0015 + Math.random() * 0.0025,
    yFrac: 0.12 + Math.random() * 0.76,
    dir: Math.random() < 0.5 ? 1 : -1,
    alpha: 0.35 + Math.random() * 0.55,
    color: STREAM_COLORS[Math.floor(Math.random() * STREAM_COLORS.length)],
  };
}

export default function HolographicBulk() {
  const { lang } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const streamsRef = useRef<Stream[]>([]);
  const tRef = useRef<number>(0);
  const [activeSide, setActiveSide] = useState<Side>(null);
  const activeSideRef = useRef<Side>(null);
  const [expandedView, setExpandedView] = useState<number | null>(null);

  const infoPanels = PANELS.info ?? [];

  // keep ref in sync so rAF closure reads latest value without re-binding
  const handleActiveSide = useCallback((side: Side) => {
    activeSideRef.current = side;
    setActiveSide(side);
  }, []);

  // ── canvas hit-testing: determine which side was clicked ──────────────────
  function getSideFromClick(e: React.MouseEvent<HTMLCanvasElement>): Side {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const w = rect.width;
    if (cx < w * 0.43) return "bulk";
    if (cx > w * 0.57) return "boundary";
    return null;
  }

  function handleCanvasClick(e: React.MouseEvent<HTMLCanvasElement>) {
    const side = getSideFromClick(e);
    if (side === null) return;
    handleActiveSide(activeSideRef.current === side ? null : side);
  }

  // ── main animation ────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0;

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // initialise streams
    const STREAM_COUNT = 22;
    streamsRef.current = Array.from({ length: STREAM_COUNT }, (_, i) =>
      randomStream(i)
    );

    resize();

    // layout constants (fraction of width)
    const BULK_CX = 0.24;
    const BOUND_X0 = 0.62;
    const BOUND_X1 = 0.95;
    const BRIDGE_L = 0.43;
    const BRIDGE_R = 0.60;

    // bulk sphere "particles" (gravity wells, matter dots)
    const PARTICLES = Array.from({ length: 9 }, (_, i) => ({
      angle: (i / 9) * Math.PI * 2,
      radius: 0.32 + (i % 3) * 0.18,
      angularSpeed: (0.003 + (i % 4) * 0.001) * (i % 2 === 0 ? 1 : -1),
      color: STREAM_COLORS[i % STREAM_COLORS.length],
      size: 3 + (i % 3),
    }));

    // boundary qubits (stable grid)
    const QUBITS: { x: number; y: number; phase: number; baseColor: string }[] = [];
    const QCols = 18, QRows = 12;

    function buildQubits() {
      QUBITS.length = 0;
      const bx0 = BOUND_X0 * w + 8;
      const bx1 = BOUND_X1 * w - 8;
      const by0 = h * 0.08;
      const by1 = h * 0.92;
      for (let r = 0; r < QRows; r++) {
        for (let c = 0; c < QCols; c++) {
          QUBITS.push({
            x: bx0 + (c / (QCols - 1)) * (bx1 - bx0),
            y: by0 + (r / (QRows - 1)) * (by1 - by0),
            phase: Math.random() * Math.PI * 2,
            baseColor: STREAM_COLORS[(r * QCols + c) % STREAM_COLORS.length],
          });
        }
      }
    }

    buildQubits();

    function frame() {
      tRef.current += 1;
      const t = tRef.current;
      const active = activeSideRef.current;

      ctx!.clearRect(0, 0, w, h);

      // ── LEFT: bulk sphere ─────────────────────────────────────────────
      const bx = BULK_CX * w;
      const by = h * 0.5;
      const sphereR = Math.min(w * 0.165, h * 0.38);

      const bulkAlpha = active === "boundary" ? 0.45 : 1;
      ctx!.globalAlpha = bulkAlpha;

      // outer glow
      const outerGlow = ctx!.createRadialGradient(bx, by, sphereR * 0.3, bx, by, sphereR * 1.35);
      outerGlow.addColorStop(0, "rgba(54,230,255,0.0)");
      outerGlow.addColorStop(0.65, "rgba(54,230,255,0.05)");
      outerGlow.addColorStop(1, "rgba(54,230,255,0.0)");
      ctx!.fillStyle = outerGlow;
      ctx!.beginPath();
      ctx!.arc(bx, by, sphereR * 1.35, 0, Math.PI * 2);
      ctx!.fill();

      // sphere body
      const sphereGrad = ctx!.createRadialGradient(
        bx - sphereR * 0.28, by - sphereR * 0.22, 0,
        bx, by, sphereR
      );
      sphereGrad.addColorStop(0, "rgba(155,108,255,0.30)");
      sphereGrad.addColorStop(0.4, "rgba(54,230,255,0.12)");
      sphereGrad.addColorStop(0.75, "rgba(54,230,255,0.06)");
      sphereGrad.addColorStop(1, "rgba(54,230,255,0.0)");
      ctx!.fillStyle = sphereGrad;
      ctx!.beginPath();
      ctx!.arc(bx, by, sphereR, 0, Math.PI * 2);
      ctx!.fill();

      // sphere edge ring
      ctx!.strokeStyle = "rgba(54,230,255,0.38)";
      ctx!.lineWidth = 1.5;
      ctx!.beginPath();
      ctx!.arc(bx, by, sphereR, 0, Math.PI * 2);
      ctx!.stroke();

      // inner latitude rings (suggest 3D)
      ctx!.strokeStyle = "rgba(155,108,255,0.18)";
      ctx!.lineWidth = 1;
      for (let ring = 1; ring <= 3; ring++) {
        const ry = (ring / 4) - 0.5; // -0.375..0.375
        const rx = Math.sqrt(Math.max(0, 1 - ry * ry * 4));
        const ellipseA = sphereR * rx;
        const ellipseB = sphereR * Math.abs(ry) * 0.6;
        if (ellipseA < 2) continue;
        ctx!.beginPath();
        ctx!.ellipse(bx, by + sphereR * ry * 2, ellipseA, ellipseB + 2, 0, 0, Math.PI * 2);
        ctx!.stroke();
      }

      // orbit arcs (gravity)
      const orbitAngle = t * 0.005;
      ctx!.save();
      ctx!.translate(bx, by);
      ctx!.rotate(orbitAngle);
      for (let arc = 0; arc < 3; arc++) {
        const ar = sphereR * (0.42 + arc * 0.17);
        ctx!.strokeStyle = `rgba(255,210,119,${0.12 + arc * 0.04})`;
        ctx!.lineWidth = 1;
        ctx!.setLineDash([4, 6]);
        ctx!.beginPath();
        ctx!.arc(0, 0, ar, 0, Math.PI * 1.6);
        ctx!.stroke();
        ctx!.setLineDash([]);
      }
      ctx!.restore();

      // orbiting particles
      for (const p of PARTICLES) {
        p.angle += p.angularSpeed;
        const px = bx + Math.cos(p.angle) * sphereR * p.radius;
        const py = by + Math.sin(p.angle) * sphereR * p.radius * 0.55;
        // clip to sphere
        const dist = Math.sqrt((px - bx) ** 2 + ((py - by) / 0.55) ** 2);
        if (dist > sphereR * 0.88) continue;
        ctx!.fillStyle = p.color + "cc";
        ctx!.beginPath();
        ctx!.arc(px, py, p.size, 0, Math.PI * 2);
        ctx!.fill();
        // tiny glow
        const pg = ctx!.createRadialGradient(px, py, 0, px, py, p.size * 3.5);
        pg.addColorStop(0, p.color + "44");
        pg.addColorStop(1, p.color + "00");
        ctx!.fillStyle = pg;
        ctx!.beginPath();
        ctx!.arc(px, py, p.size * 3.5, 0, Math.PI * 2);
        ctx!.fill();
      }

      ctx!.globalAlpha = 1;

      // ── BRIDGE zone ───────────────────────────────────────────────────
      const bl = BRIDGE_L * w;
      const br = BRIDGE_R * w;

      // bridge guide lines
      ctx!.strokeStyle = "rgba(54,230,255,0.06)";
      ctx!.lineWidth = 1;
      ctx!.setLineDash([2, 8]);
      for (let g = 0; g < 5; g++) {
        const gy = h * (0.18 + g * 0.16);
        ctx!.beginPath();
        ctx!.moveTo(bl, gy);
        ctx!.lineTo(br, gy);
        ctx!.stroke();
      }
      ctx!.setLineDash([]);

      // streams
      const streams = streamsRef.current;
      for (const s of streams) {
        s.progress += s.speed * s.dir;
        if (s.progress > 1.1) { s.progress = -0.1; s.yFrac = 0.12 + Math.random() * 0.76; }
        if (s.progress < -0.1) { s.progress = 1.1; s.yFrac = 0.12 + Math.random() * 0.76; }

        const sx = bl + s.progress * (br - bl);
        const sy = h * s.yFrac;

        const emphasised =
          (active === "bulk" && s.dir === 1) ||
          (active === "boundary" && s.dir === -1);
        const dimmed =
          (active === "bulk" && s.dir === -1) ||
          (active === "boundary" && s.dir === 1);
        const alpha = active ? (emphasised ? s.alpha * 1.4 : dimmed ? s.alpha * 0.25 : s.alpha) : s.alpha;

        ctx!.globalAlpha = Math.min(alpha, 1);
        ctx!.fillStyle = s.color;
        const dotR = emphasised ? 3.5 : 2.2;
        ctx!.beginPath();
        ctx!.arc(sx, sy, dotR, 0, Math.PI * 2);
        ctx!.fill();

        // tiny tail
        if (!dimmed) {
          const tailLen = 12;
          const tx0 = sx - s.dir * tailLen * 0.25;
          const tx1 = sx - s.dir * tailLen;
          const tailGrad = ctx!.createLinearGradient(tx0, sy, tx1, sy);
          tailGrad.addColorStop(0, s.color + "88");
          tailGrad.addColorStop(1, s.color + "00");
          ctx!.strokeStyle = tailGrad;
          ctx!.lineWidth = dotR * 0.9;
          ctx!.beginPath();
          ctx!.moveTo(tx0, sy);
          ctx!.lineTo(tx1, sy);
          ctx!.stroke();
        }
      }
      ctx!.globalAlpha = 1;

      // ── RIGHT: boundary surface ───────────────────────────────────────
      const bndAlpha = active === "bulk" ? 0.45 : 1;
      ctx!.globalAlpha = bndAlpha;

      const bndX0 = BOUND_X0 * w;
      const bndX1 = BOUND_X1 * w;
      const bndY0 = h * 0.06;
      const bndY1 = h * 0.94;

      // boundary rect
      const bndGrad = ctx!.createLinearGradient(bndX0, bndY0, bndX1, bndY1);
      bndGrad.addColorStop(0, "rgba(134,255,208,0.05)");
      bndGrad.addColorStop(0.5, "rgba(54,230,255,0.04)");
      bndGrad.addColorStop(1, "rgba(155,108,255,0.06)");
      ctx!.fillStyle = bndGrad;
      ctx!.fillRect(bndX0, bndY0, bndX1 - bndX0, bndY1 - bndY0);
      ctx!.strokeStyle = "rgba(134,255,208,0.45)";
      ctx!.lineWidth = 1.5;
      ctx!.strokeRect(bndX0, bndY0, bndX1 - bndX0, bndY1 - bndY0);

      // inner grid lines on boundary
      const gCols = 8, gRows = 5;
      ctx!.strokeStyle = "rgba(54,230,255,0.07)";
      ctx!.lineWidth = 0.8;
      for (let c = 1; c < gCols; c++) {
        const gx = bndX0 + (c / gCols) * (bndX1 - bndX0);
        ctx!.beginPath(); ctx!.moveTo(gx, bndY0); ctx!.lineTo(gx, bndY1); ctx!.stroke();
      }
      for (let r = 1; r < gRows; r++) {
        const gy = bndY0 + (r / gRows) * (bndY1 - bndY0);
        ctx!.beginPath(); ctx!.moveTo(bndX0, gy); ctx!.lineTo(bndX1, gy); ctx!.stroke();
      }

      // qubits
      for (const q of QUBITS) {
        const brightness = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.018 + q.phase));
        // if bulk is highlighted, make nearby qubits brighter (entanglement)
        const boost = active === "bulk" ? 1.55 : active === "boundary" ? 1.3 : 1.0;
        const finalA = Math.min(brightness * boost, 1);
        ctx!.fillStyle = q.baseColor + Math.round(finalA * 255).toString(16).padStart(2, "0");
        ctx!.beginPath();
        ctx!.arc(q.x, q.y, 1.8, 0, Math.PI * 2);
        ctx!.fill();
      }

      ctx!.globalAlpha = 1;

      if (!reduce) rafRef.current = requestAnimationFrame(frame);
    }

    frame();
    if (reduce) for (let i = 0; i < 50; i++) frame();

    const onResize = () => {
      resize();
      buildQubits();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, []); // no deps — reads activeSideRef via closure ref

  return (
    <section className="w-full space-y-10 py-2">
      {/* ── header ─────────────────────────────────────────────────────── */}
      <div className="space-y-2">
        <p className="label-mono">
          <T v={{ en: "System VIII · the bit", zh: "系统八 · 比特" }} />
        </p>
        <h2 className="display text-2xl md:text-3xl spark-text">
          <T v={{ en: "Holographic Principle & AdS/CFT", zh: "全息原理与 AdS/CFT" }} />
        </h2>
        <p className="text-ink-400 text-sm max-w-2xl">
          <T
            v={{
              en: "A universe with gravity in d dimensions is fully encoded on its (d−1)-dimensional boundary. Maldacena 1997 made this precise.",
              zh: "一个 d 维含引力的宇宙，可被其 (d−1) 维边界完整编码。马尔达西那 1997 年将此落到实处。",
            }}
          />
        </p>
      </div>

      {/* ── holography visual ──────────────────────────────────────────── */}
      <div className="relative w-full rounded-xl overflow-hidden panel" style={{ height: "360px" }}>
        {/* canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full cursor-pointer"
          onClick={handleCanvasClick}
          aria-label={lang === "en" ? "Holographic bulk and boundary visualisation" : "全息体空间与边界可视化"}
        />

        {/* overlay labels */}
        <div className="pointer-events-none absolute inset-0 flex select-none">
          {/* bulk label */}
          <div className="flex flex-col justify-end pb-4 pl-4 w-[42%]">
            <span className="label-mono text-flux-400">
              <T v={{ en: "Bulk · 体空间", zh: "体空间 · Bulk" }} />
            </span>
            <span className="text-ink-500 text-[0.65rem] mt-0.5">
              <T v={{ en: "d-dim. gravity", zh: "d 维引力" }} />
            </span>
          </div>

          {/* bridge label */}
          <div className="flex flex-col items-center justify-end pb-4 w-[16%]">
            <span className="label-mono" style={{ color: "#86ffd0", fontSize: "0.55rem" }}>
              <T v={{ en: "Information flows", zh: "信息流" }} />
            </span>
          </div>

          {/* boundary label */}
          <div className="flex flex-col justify-end pb-4 pr-4 items-end w-[42%]">
            <span className="label-mono" style={{ color: "#86ffd0" }}>
              <T v={{ en: "Boundary · 边界", zh: "边界 · Boundary" }} />
            </span>
            <span className="text-ink-500 text-[0.65rem] mt-0.5">
              <T v={{ en: "(d−1)-dim. qubits", zh: "(d−1) 维量子比特" }} />
            </span>
          </div>
        </div>

        {/* top badge */}
        <div className="pointer-events-none absolute top-3 left-0 right-0 flex justify-center">
          <span
            className="label-mono px-3 py-1 rounded-full"
            style={{ background: "rgba(7,6,23,0.75)", color: "#ffd277", fontSize: "0.6rem" }}
          >
            AdS/CFT correspondence · Maldacena 1997
          </span>
        </div>

        {/* interaction hint */}
        <div className="pointer-events-none absolute top-3 right-3">
          <span className="label-mono text-ink-500/50 text-[0.55rem]">
            <T v={{ en: "click to highlight", zh: "点击高亮" }} />
          </span>
        </div>

        {/* active-side indicator */}
        {activeSide && (
          <div className="pointer-events-none absolute bottom-3 left-0 right-0 flex justify-center">
            <span
              className="label-mono px-3 py-1 rounded-full"
              style={{ background: "rgba(7,6,23,0.82)", color: "#36e6ff", fontSize: "0.6rem" }}
            >
              {activeSide === "bulk" ? (
                <T
                  v={{
                    en: "Bulk selected — boundary encodes this region",
                    zh: "已选择体空间 — 边界编码此区域",
                  }}
                />
              ) : (
                <T
                  v={{
                    en: "Boundary selected — streams show encoded bulk data",
                    zh: "已选择边界 — 信息流显示被编码的体数据",
                  }}
                />
              )}
            </span>
          </div>
        )}
      </div>

      {/* correspondence equation */}
      <div className="w-full h-px rule-flux rounded" />
      <p className="text-center label-mono" style={{ color: "#ffd277", letterSpacing: "0.14em" }}>
        <T
          v={{
            en: "d-dimensional gravity  ↔  (d−1)-dimensional quantum theory",
            zh: "d 维引力  ↔  (d−1) 维量子理论",
          }}
        />
      </p>
      <div className="w-full h-px rule-flux rounded" />

      {/* ── concept panels ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {infoPanels.map((p, i) => (
          <div
            key={i}
            className={`panel rounded-xl p-5 space-y-2 ${i % 3 === 1 ? "panel-iris" : i % 3 === 2 ? "panel-gold" : ""}`}
          >
            <h3 className="display text-[0.92rem] leading-snug" style={{ color: "#86f1ff" }}>
              {p.t[lang]}
            </h3>
            <p className={`text-ink-400 text-[0.82rem] leading-relaxed ${lang === "zh" ? "zh" : ""}`}>
              {p.d[lang]}
            </p>
          </div>
        ))}
      </div>

      {/* ── reality views ──────────────────────────────────────────────── */}
      <div className="space-y-3">
        <p className="label-mono text-ink-500">
          <T v={{ en: "Reality views", zh: "现实视角" }} />
        </p>
        <div className="flex flex-wrap gap-3">
          {REALITY_VIEWS.map((rv, i) => {
            const isOpen = expandedView === i;
            return (
              <div key={i} className="flex flex-col gap-2">
                <button
                  onClick={() => setExpandedView(isOpen ? null : i)}
                  className="panel rounded-full px-4 py-2 text-left transition-all hover:scale-105 active:scale-100"
                  style={{
                    borderColor: rv.color + "55",
                    boxShadow: isOpen ? `0 0 18px -6px ${rv.color}88` : undefined,
                  }}
                >
                  <span
                    className={`text-[0.78rem] font-semibold ${lang === "zh" ? "zh" : ""}`}
                    style={{ color: rv.color }}
                  >
                    {rv.name[lang]}
                  </span>
                </button>
                {isOpen && (
                  <div
                    className="panel rounded-xl p-4 max-w-xs rise-in"
                    style={{ borderColor: rv.color + "44" }}
                  >
                    <p className={`text-ink-400 text-[0.8rem] leading-relaxed ${lang === "zh" ? "zh" : ""}`}>
                      {rv.desc[lang]}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
