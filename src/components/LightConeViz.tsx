"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { T } from "./lang";

// ─── constants ────────────────────────────────────────────────────────────────
const SVG_W = 360;
const SVG_H = 420;
const CX = SVG_W / 2;   // origin x
const CY = SVG_H / 2;   // origin y (now-plane)
const CONE_H = 160;      // half-height of each cone

// ─── helpers ─────────────────────────────────────────────────────────────────
function gamma(beta: number) {
  return 1 / Math.sqrt(1 - beta * beta);
}

function classifyEvent(dx: number, dt: number): "future" | "past" | "elsewhere" {
  // dt positive = above now (future side), negative = below (past side)
  // cone is 45°: |dt| > |dx| means inside the cone
  if (Math.abs(dt) > Math.abs(dx)) {
    return dt < 0 ? "future" : "past"; // SVG y grows downward; CY is "now"; above CY is negative dy
  }
  return "elsewhere";
}

// ─── Light Cone SVG ──────────────────────────────────────────────────────────
function LightConeSVG() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dotPos, setDotPos] = useState({ x: CX + 80, y: CY - 100 });
  const [dragging, setDragging] = useState(false);
  const dragOffset = useRef({ dx: 0, dy: 0 });

  // Convert SVG coords to spacetime offsets from origin
  const toSpacetime = (px: number, py: number) => ({
    dx: (px - CX) / CONE_H,  // in units where cone is 45°
    dt: (py - CY) / CONE_H,  // positive = below "now" = past in SVG convention
  });

  const region = (() => {
    const { dx, dt } = toSpacetime(dotPos.x, dotPos.y);
    return classifyEvent(dx, dt);
  })();

  const dotColor =
    region === "future" ? "#86ffd0" :
    region === "past"   ? "#c4abff" :
                          "#777a9e";

  // Drag handlers
  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    const scaleX = SVG_W / rect.width;
    const scaleY = SVG_H / rect.height;
    dragOffset.current = {
      dx: dotPos.x - (e.clientX - rect.left) * scaleX,
      dy: dotPos.y - (e.clientY - rect.top)  * scaleY,
    };
    setDragging(true);
  }, [dotPos]);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    const scaleX = SVG_W / rect.width;
    const scaleY = SVG_H / rect.height;
    const touch = e.touches[0];
    dragOffset.current = {
      dx: dotPos.x - (touch.clientX - rect.left) * scaleX,
      dy: dotPos.y - (touch.clientY - rect.top)  * scaleY,
    };
    setDragging(true);
  }, [dotPos]);

  useEffect(() => {
    if (!dragging) return;
    const svgEl = svgRef.current;

    const move = (e: MouseEvent) => {
      if (!svgEl) return;
      const rect = svgEl.getBoundingClientRect();
      const scaleX = SVG_W / rect.width;
      const scaleY = SVG_H / rect.height;
      const nx = Math.max(10, Math.min(SVG_W - 10, (e.clientX - rect.left) * scaleX + dragOffset.current.dx));
      const ny = Math.max(10, Math.min(SVG_H - 10, (e.clientY - rect.top)  * scaleY + dragOffset.current.dy));
      setDotPos({ x: nx, y: ny });
    };

    const touchMove = (e: TouchEvent) => {
      if (!svgEl) return;
      const rect = svgEl.getBoundingClientRect();
      const scaleX = SVG_W / rect.width;
      const scaleY = SVG_H / rect.height;
      const touch = e.touches[0];
      const nx = Math.max(10, Math.min(SVG_W - 10, (touch.clientX - rect.left) * scaleX + dragOffset.current.dx));
      const ny = Math.max(10, Math.min(SVG_H - 10, (touch.clientY - rect.top)  * scaleY + dragOffset.current.dy));
      setDotPos({ x: nx, y: ny });
    };

    const up = () => setDragging(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", touchMove);
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", touchMove);
      window.removeEventListener("touchend", up);
    };
  }, [dragging]);

  const coneW = CONE_H; // half-width at base (45° cone)

  // Polygon points for future cone (above CY = lower y values in SVG)
  const futurePoints = `${CX},${CY} ${CX - coneW},${CY - CONE_H} ${CX + coneW},${CY - CONE_H}`;
  // Polygon points for past cone (below CY = higher y values in SVG)
  const pastPoints = `${CX},${CY} ${CX - coneW},${CY + CONE_H} ${CX + coneW},${CY + CONE_H}`;

  const regionLabel =
    region === "future"    ? { en: "Future · 未来", zh: "未来 · Future" } :
    region === "past"      ? { en: "Past · 过去",   zh: "过去 · Past"  } :
    /* elsewhere */          { en: "Elsewhere · 他处", zh: "他处 · Elsewhere" };

  return (
    <div className="flex flex-col items-center gap-2">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        width={SVG_W}
        height={SVG_H}
        className="w-full max-w-[360px] select-none"
        style={{ cursor: dragging ? "grabbing" : "default" }}
      >
        {/* Grid lines */}
        {[-3,-2,-1,1,2,3].map(i => (
          <line key={`gv${i}`} x1={CX + i*40} y1={20} x2={CX + i*40} y2={SVG_H - 20}
            stroke="rgba(54,230,255,0.06)" strokeWidth="1" />
        ))}
        {[-3,-2,-1,1,2,3].map(i => (
          <line key={`gh${i}`} x1={20} y1={CY + i*40} x2={SVG_W - 20} y2={CY + i*40}
            stroke="rgba(54,230,255,0.06)" strokeWidth="1" />
        ))}

        {/* Elsewhere shading (two side wedges) */}
        <polygon
          points={`${CX},${CY} ${CX - coneW},${CY - CONE_H} ${10},${CY - CONE_H} ${10},${CY + CONE_H} ${CX - coneW},${CY + CONE_H}`}
          fill="rgba(119,122,158,0.09)" />
        <polygon
          points={`${CX},${CY} ${CX + coneW},${CY - CONE_H} ${SVG_W - 10},${CY - CONE_H} ${SVG_W - 10},${CY + CONE_H} ${CX + coneW},${CY + CONE_H}`}
          fill="rgba(119,122,158,0.09)" />

        {/* Future cone fill (upward in SVG = lower y) */}
        <polygon points={futurePoints} fill="rgba(134,255,208,0.10)" />
        {/* Past cone fill (downward in SVG = higher y) */}
        <polygon points={pastPoints} fill="rgba(196,171,255,0.12)" />

        {/* Light cone edges (45° lines) */}
        <line x1={CX} y1={CY} x2={CX - coneW} y2={CY - CONE_H}
          stroke="#86ffd0" strokeWidth="1.5" opacity="0.7" />
        <line x1={CX} y1={CY} x2={CX + coneW} y2={CY - CONE_H}
          stroke="#86ffd0" strokeWidth="1.5" opacity="0.7" />
        <line x1={CX} y1={CY} x2={CX - coneW} y2={CY + CONE_H}
          stroke="#c4abff" strokeWidth="1.5" opacity="0.7" />
        <line x1={CX} y1={CY} x2={CX + coneW} y2={CY + CONE_H}
          stroke="#c4abff" strokeWidth="1.5" opacity="0.7" />

        {/* Axes */}
        <line x1={CX} y1={SVG_H - 16} x2={CX} y2={16} stroke="#36e6ff" strokeWidth="1.2" opacity="0.5" />
        <line x1={16} y1={CY} x2={SVG_W - 16} y2={CY} stroke="#36e6ff" strokeWidth="1.2" opacity="0.5" />
        {/* Arrow heads */}
        <polygon points={`${CX},14 ${CX-5},22 ${CX+5},22`} fill="#36e6ff" opacity="0.6" />
        <polygon points={`${SVG_W-14},${CY} ${SVG_W-22},${CY-5} ${SVG_W-22},${CY+5}`} fill="#36e6ff" opacity="0.6" />

        {/* Axis labels */}
        <text x={CX + 8} y={18} fill="#36e6ff" fontSize="10" opacity="0.8" fontFamily="JetBrains Mono">t</text>
        <text x={SVG_W - 22} y={CY - 8} fill="#36e6ff" fontSize="10" opacity="0.8" fontFamily="JetBrains Mono">x</text>

        {/* Now plane */}
        <line x1={16} y1={CY} x2={SVG_W - 16} y2={CY} stroke="#ffd277" strokeWidth="1.5" opacity="0.4" strokeDasharray="4 4" />

        {/* Region labels */}
        <text x={CX} y={CY - CONE_H * 0.55} textAnchor="middle" fill="#86ffd0" fontSize="11" opacity="0.9" fontFamily="Space Grotesk">
          Future · 未来
        </text>
        <text x={CX} y={CY + CONE_H * 0.62} textAnchor="middle" fill="#c4abff" fontSize="11" opacity="0.9" fontFamily="Space Grotesk">
          Past · 过去
        </text>
        <text x={CX - coneW - 10} y={CY + 5} textAnchor="middle" fill="#777a9e" fontSize="10" opacity="0.85" fontFamily="Space Grotesk">
          Elsewhere
        </text>
        <text x={CX + coneW + 10} y={CY + 5} textAnchor="middle" fill="#777a9e" fontSize="10" opacity="0.85" fontFamily="Space Grotesk">
          他处
        </text>

        {/* Now label */}
        <text x={24} y={CY - 6} fill="#ffd277" fontSize="10" opacity="0.7" fontFamily="JetBrains Mono">now · 此刻</text>

        {/* Light speed annotation on cone edge */}
        <text x={CX + coneW * 0.55} y={CY - CONE_H * 0.52} fill="#86ffd0" fontSize="9" opacity="0.7"
          fontFamily="JetBrains Mono" transform={`rotate(-45 ${CX + coneW * 0.55} ${CY - CONE_H * 0.52})`}>c</text>

        {/* Draggable event dot */}
        <circle
          cx={dotPos.x} cy={dotPos.y} r={8}
          fill={dotColor} fillOpacity="0.85"
          stroke="white" strokeWidth="1.5" strokeOpacity="0.5"
          style={{ cursor: "grab" }}
          onMouseDown={onMouseDown}
          onTouchStart={onTouchStart}
        />
        {/* Dashed connector to origin */}
        <line x1={CX} y1={CY} x2={dotPos.x} y2={dotPos.y}
          stroke={dotColor} strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />

        {/* Event label */}
        <text x={dotPos.x + 11} y={dotPos.y - 4} fill={dotColor} fontSize="9.5"
          fontFamily="Space Grotesk" opacity="0.9">event</text>
      </svg>

      {/* Region readout */}
      <div className="label-mono text-[0.62rem] px-3 py-1 rounded-full border"
        style={{
          borderColor: dotColor + "55",
          color: dotColor,
          background: dotColor + "12",
        }}>
        <T v={regionLabel} />
      </div>
      <p className="text-[0.68rem] text-ink-500 text-center max-w-[320px] leading-relaxed">
        <T v={{ en: "Drag the event dot to explore causal structure.", zh: "拖动事件点，探索因果结构。" }} />
      </p>
    </div>
  );
}

// ─── Velocity Controls ───────────────────────────────────────────────────────
interface VelocityPanelProps {
  beta: number;
  setBeta: (v: number) => void;
}

function VelocityPanel({ beta, setBeta }: VelocityPanelProps) {
  const g = gamma(beta);
  const properTime = (1 / g).toFixed(4);
  const contractedLength = (1 / g).toFixed(4);

  return (
    <div className="panel rounded-xl p-5 flex flex-col gap-4">
      {/* Slider */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="label-mono">
            <T v={{ en: "Velocity v/c", zh: "速度 v/c" }} />
          </span>
          <span className="font-mono text-[0.82rem] text-flux-400">{beta.toFixed(3)} c</span>
        </div>
        <input
          type="range" min="0" max="0.99" step="0.005"
          value={beta}
          onChange={e => setBeta(parseFloat(e.target.value))}
          className="w-full accent-cyan-400 h-1 rounded-full"
          style={{ accentColor: "#36e6ff" }}
        />
        <div className="flex justify-between text-[0.62rem] text-ink-500 font-mono">
          <span>0</span><span>0.5c</span><span>0.99c</span>
        </div>
      </div>

      {/* Readouts */}
      <div className="grid grid-cols-1 gap-2">
        <ReadoutRow
          label={{ en: "Lorentz factor γ", zh: "洛伦兹因子 γ" }}
          value={g.toFixed(4)}
          color="#ffd277"
        />
        <ReadoutRow
          label={{ en: "Proper time (per coord s)", zh: "固有时（每坐标秒）" }}
          value={properTime + " s"}
          color="#86ffd0"
        />
        <ReadoutRow
          label={{ en: "Length contraction", zh: "长度收缩" }}
          value={contractedLength + " L₀"}
          color="#c4abff"
        />
      </div>

      {/* Meter bar for γ */}
      <div className="flex flex-col gap-1">
        <span className="label-mono text-gold-400" style={{ color: "#ffd277" }}>
          γ = {g.toFixed(3)}
        </span>
        <div className="h-2 rounded-full bg-void-700 overflow-hidden" style={{ background: "rgba(27,25,66,0.8)" }}>
          <div
            className="h-full rounded-full transition-all duration-100"
            style={{
              width: `${Math.min(100, ((g - 1) / 6) * 100)}%`,
              background: "linear-gradient(90deg, #36e6ff, #ffd277)",
            }}
          />
        </div>
        <div className="flex justify-between text-[0.6rem] text-ink-500 font-mono">
          <span>γ=1 (rest)</span><span>γ=7 (v→c)</span>
        </div>
      </div>
    </div>
  );
}

function ReadoutRow({ label, value, color }: { label: { en: string; zh: string }; value: string; color: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg px-3 py-2"
      style={{ background: color + "0d", border: `1px solid ${color}22` }}>
      <span className="text-[0.7rem] text-ink-300 leading-tight">
        <T v={label} />
      </span>
      <span className="font-mono text-[0.78rem] tabular-nums" style={{ color }}>
        {value}
      </span>
    </div>
  );
}

// ─── Light Clock ─────────────────────────────────────────────────────────────
const CLOCK_W = 70;
const CLOCK_H = 110;
const MIRROR_Y_TOP = 16;
const MIRROR_Y_BOT = CLOCK_H - 16;
const REST_PERIOD = 1800; // ms for one full rest-frame bounce

function LightClocks({ beta }: { beta: number }) {
  const g = gamma(beta);

  // Rest clock animation state
  const restRef = useRef<{ y: number; dir: number; t: number }>({ y: MIRROR_Y_TOP, dir: 1, t: 0 });
  // Moving clock state — tracks progress in its own dilated frame
  const movRef  = useRef<{ y: number; dir: number; t: number }>({ y: MIRROR_Y_TOP, dir: 1, t: 0 });

  const restDotRef = useRef<SVGCircleElement>(null);
  const movDotRef  = useRef<SVGCircleElement>(null);
  const restTickRef = useRef<SVGTextElement>(null);
  const movTickRef  = useRef<SVGTextElement>(null);

  const rafRef = useRef<number>(0);
  const lastRef = useRef<number>(0);

  const restTicks = useRef(0);
  const movTicks  = useRef(0);

  useEffect(() => {
    const animate = (now: number) => {
      const dt = lastRef.current ? now - lastRef.current : 16;
      lastRef.current = now;

      // Rest clock: bounce between MIRROR_Y_TOP and MIRROR_Y_BOT
      const restState = restRef.current;
      restState.t += dt;
      const restFrac = (restState.t % REST_PERIOD) / REST_PERIOD;
      // 0→0.5 = up, 0.5→1 = down
      const restY = restFrac < 0.5
        ? MIRROR_Y_TOP + (MIRROR_Y_BOT - MIRROR_Y_TOP) * (restFrac * 2)
        : MIRROR_Y_BOT - (MIRROR_Y_BOT - MIRROR_Y_TOP) * ((restFrac - 0.5) * 2);

      if (restDotRef.current) restDotRef.current.setAttribute("cy", String(restY));

      // Tick counter for rest clock
      const prevRestCycle = Math.floor((restState.t - dt) / REST_PERIOD);
      const currRestCycle = Math.floor(restState.t / REST_PERIOD);
      if (currRestCycle > prevRestCycle) {
        restTicks.current++;
        if (restTickRef.current) restTickRef.current.textContent = String(restTicks.current);
      }

      // Moving clock: same bounce but period scaled by γ
      const movState = movRef.current;
      movState.t += dt;
      const movPeriod = REST_PERIOD * g;
      const movFrac = (movState.t % movPeriod) / movPeriod;
      const movY = movFrac < 0.5
        ? MIRROR_Y_TOP + (MIRROR_Y_BOT - MIRROR_Y_TOP) * (movFrac * 2)
        : MIRROR_Y_BOT - (MIRROR_Y_BOT - MIRROR_Y_TOP) * ((movFrac - 0.5) * 2);

      // Horizontal drift: x = CLOCK_W/2 ± offset based on diagonal path
      const movDiagX = CLOCK_W / 2 + (movFrac < 0.5
        ? (movFrac * 2 - 0.5) * 14
        : (0.5 - (movFrac - 0.5) * 2) * 14);

      if (movDotRef.current) {
        movDotRef.current.setAttribute("cy", String(movY));
        movDotRef.current.setAttribute("cx", String(movDiagX));
      }

      // Tick counter for moving clock
      const prevMovCycle = Math.floor((movState.t - dt) / movPeriod);
      const currMovCycle = Math.floor(movState.t / movPeriod);
      if (currMovCycle > prevMovCycle) {
        movTicks.current++;
        if (movTickRef.current) movTickRef.current.textContent = String(movTicks.current);
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [g]);

  const mirrorStyle = { stroke: "#36e6ff", strokeWidth: 2, strokeOpacity: 0.7 } as const;

  const ClockSVG = ({ moving }: { moving: boolean }) => (
    <svg viewBox={`0 0 ${CLOCK_W} ${CLOCK_H}`} width={CLOCK_W} height={CLOCK_H}>
      {/* Mirror top */}
      <rect x={10} y={MIRROR_Y_TOP - 3} width={CLOCK_W - 20} height={5} rx={2}
        {...mirrorStyle} fill="rgba(54,230,255,0.18)" />
      {/* Mirror bottom */}
      <rect x={10} y={MIRROR_Y_BOT - 2} width={CLOCK_W - 20} height={5} rx={2}
        {...mirrorStyle} fill="rgba(54,230,255,0.18)" />

      {/* Photon path guide (faint dashed) */}
      {moving ? (
        <>
          <line x1={CLOCK_W / 2 - 7} y1={MIRROR_Y_TOP + 3} x2={CLOCK_W / 2 + 7} y2={MIRROR_Y_BOT - 2}
            stroke="#ffd277" strokeWidth="0.5" strokeOpacity="0.2" strokeDasharray="2 2" />
          <line x1={CLOCK_W / 2 + 7} y1={MIRROR_Y_BOT - 2} x2={CLOCK_W / 2 - 7} y2={MIRROR_Y_TOP + 3}
            stroke="#ffd277" strokeWidth="0.5" strokeOpacity="0.2" strokeDasharray="2 2" />
        </>
      ) : (
        <line x1={CLOCK_W / 2} y1={MIRROR_Y_TOP + 3} x2={CLOCK_W / 2} y2={MIRROR_Y_BOT - 2}
          stroke="#ffd277" strokeWidth="0.5" strokeOpacity="0.25" strokeDasharray="2 2" />
      )}

      {/* Photon dot */}
      <circle
        ref={moving ? movDotRef : restDotRef}
        cx={CLOCK_W / 2} cy={MIRROR_Y_TOP}
        r={3.5}
        fill="#ffd277"
        style={{ filter: "drop-shadow(0 0 4px #ffd277)" }}
      />

      {/* Tick count */}
      <text
        ref={moving ? movTickRef : restTickRef}
        x={CLOCK_W / 2} y={CLOCK_H - 4}
        textAnchor="middle" fontSize="9"
        fill={moving ? "#ff93b6" : "#86ffd0"}
        fontFamily="JetBrains Mono"
        opacity="0.8"
      >0</text>
    </svg>
  );

  return (
    <div className="panel rounded-xl p-4 flex flex-col gap-3">
      <span className="label-mono">
        <T v={{ en: "Light Clock Comparison", zh: "光钟对比" }} />
      </span>
      <div className="flex gap-4 justify-center">
        {/* Rest frame clock */}
        <div className="flex flex-col items-center gap-1">
          <div className="text-[0.65rem] text-ink-300 font-mono text-center leading-tight">
            <T v={{ en: "Rest clock", zh: "静止钟" }} />
          </div>
          <div className="rounded-lg p-1" style={{ background: "rgba(134,255,208,0.06)", border: "1px solid rgba(134,255,208,0.2)" }}>
            <ClockSVG moving={false} />
          </div>
          <div className="text-[0.62rem] text-ink-500 font-mono">T₀</div>
        </div>

        {/* Divider */}
        <div className="flex items-center">
          <div className="h-16 w-px" style={{ background: "rgba(54,230,255,0.12)" }} />
        </div>

        {/* Moving frame clock */}
        <div className="flex flex-col items-center gap-1">
          <div className="text-[0.65rem] text-ink-300 font-mono text-center leading-tight">
            <T v={{ en: "Moving clock", zh: "运动钟" }} />
          </div>
          <div className="rounded-lg p-1" style={{ background: "rgba(255,147,182,0.06)", border: "1px solid rgba(255,147,182,0.2)" }}>
            <ClockSVG moving={true} />
          </div>
          <div className="text-[0.62rem] font-mono" style={{ color: "#ff93b6" }}>γT₀</div>
        </div>
      </div>

      {/* Dilation readout */}
      <div className="rounded-lg px-3 py-2 text-center"
        style={{ background: "rgba(255,147,182,0.07)", border: "1px solid rgba(255,147,182,0.15)" }}>
        <span className="label-mono" style={{ color: "#ff93b6", fontSize: "0.6rem" }}>
          <T v={{ en: "Time dilation · 时间膨胀", zh: "时间膨胀 · Time Dilation" }} />
        </span>
        <div className="font-mono text-[0.9rem] mt-0.5" style={{ color: "#ffd277" }}>
          γ = {g.toFixed(3)} × slower
        </div>
      </div>
    </div>
  );
}

// ─── Commentary ───────────────────────────────────────────────────────────────
function Commentary() {
  return (
    <div className="mt-6 border-t pt-5" style={{ borderColor: "rgba(54,230,255,0.08)" }}>
      <div className="rule-flux h-px mb-5 w-32 mx-auto" />
      <p className="text-[0.82rem] text-ink-300 leading-7 max-w-2xl mx-auto text-center font-serif">
        <T v={{
          en: `Time is the fourth dimension — but with a crucial difference. In space, the Pythagorean distance is \
ds² = dx² + dy² + dz²; all signs positive. In spacetime, the metric is \
ds² = −c²dt² + dx² + dy² + dz². That minus sign is everything: \
it creates the light cone, enforces causality, and means no amount of speed can turn a spacelike \
separation into a timelike one. Time is not "just another axis" — it is the axis that cannot \
be traversed backward, the one geometry itself forbids you from escaping.`,
          zh: `时间是第四维度——但有一个关键的区别。在空间中，勾股距离为 \
ds² = dx² + dy² + dz²，所有符号均为正。而在时空中，度规变为 \
ds² = −c²dt² + dx² + dy² + dz²。那个负号意味着一切：\
它构造了光锥，强制执行因果律，并意味着无论多快的速度都无法将类空间隔转化为类时间隔。\
时间不只是"另一条轴"——它是那条无法向后穿越的轴，是几何本身禁止你逃离的那一维。`,
        }} />
      </p>
    </div>
  );
}

// ─── Root export ─────────────────────────────────────────────────────────────
export default function LightConeViz() {
  const [beta, setBeta] = useState(0.6);

  return (
    <section className="w-full py-10 px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="label-mono mb-2">
          <T v={{ en: "Spacetime · Causality · Relativity", zh: "时空 · 因果 · 相对论" }} />
        </div>
        <h2 className="display text-2xl md:text-3xl spark-text mb-2">
          <T v={{ en: "The Light Cone & Time Dilation", zh: "光锥与时间膨胀" }} />
        </h2>
        <p className="text-ink-500 text-sm max-w-lg mx-auto leading-relaxed">
          <T v={{
            en: "Why time is the 4th dimension — but not like the other three.",
            zh: "为什么时间是第四维度——但又与其他三维截然不同。",
          }} />
        </p>
      </div>

      {/* Main layout */}
      <div className="max-w-3xl mx-auto flex flex-col lg:flex-row gap-6 items-start">
        {/* Left: Light cone */}
        <div className="panel rounded-xl p-4 flex flex-col items-center gap-3 lg:w-[400px] w-full flex-shrink-0">
          <span className="label-mono self-start">
            <T v={{ en: "Spacetime Diagram · 时空图", zh: "时空图 · Spacetime Diagram" }} />
          </span>
          <LightConeSVG />
        </div>

        {/* Right: controls + clocks */}
        <div className="flex flex-col gap-4 flex-1 w-full">
          <VelocityPanel beta={beta} setBeta={setBeta} />
          <LightClocks beta={beta} />
        </div>
      </div>

      <Commentary />
    </section>
  );
}
