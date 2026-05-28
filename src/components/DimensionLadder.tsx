"use client";

import { useState, useEffect, useRef } from "react";
import { DIMENSIONS, DimRung } from "./content";
import { T, useLang } from "./lang";

/* ─── per-rung accent colours ─────────────────────────────────────── */
const RUNG_COLORS: Record<string, string> = {
  "0D": "#86f1ff",
  "1D": "#86f1ff",
  "2D": "#36e6ff",
  "3D": "#ffd277",
  "4D": "#ffd277",
  "5D": "#9b6cff",
  "6D": "#9b6cff",
  "7D": "#ff93b6",
  "8D": "#ff93b6",
  "9D": "#86ffd0",
  "10D": "#86ffd0",
  "11D": "#c4abff",
};

/* ─── bespoke SVG visualisations ────────────────────────────────────── */

function Viz0D() {
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      <circle cx="120" cy="120" r="6" fill="#86f1ff" />
      <circle cx="120" cy="120" r="12" fill="none" stroke="#86f1ff" strokeWidth="1" opacity="0.35" />
      <circle cx="120" cy="120" r="22" fill="none" stroke="#86f1ff" strokeWidth="0.6" opacity="0.18" />
      <circle cx="120" cy="120" r="4" fill="white" opacity="0.7" />
    </svg>
  );
}

function Viz1D() {
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      <defs>
        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#36e6ff" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#86f1ff" stopOpacity="1" />
          <stop offset="100%" stopColor="#36e6ff" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <line x1="30" y1="120" x2="210" y2="120" stroke="url(#lineGrad)" strokeWidth="2" />
      <circle cx="30" cy="120" r="4" fill="#86f1ff" opacity="0.8" />
      <circle cx="210" cy="120" r="4" fill="#86f1ff" opacity="0.8" />
      {/* tick marks */}
      {[60, 90, 120, 150, 180].map((x) => (
        <line key={x} x1={x} y1="115" x2={x} y2="125" stroke="#36e6ff" strokeWidth="1" opacity="0.5" />
      ))}
      <text x="120" y="145" textAnchor="middle" fill="#86f1ff" fontSize="11" opacity="0.5" fontFamily="monospace">x</text>
    </svg>
  );
}

function Viz2D() {
  const step = 30;
  const lines = [];
  for (let i = 0; i <= 6; i++) {
    const v = 30 + i * step;
    lines.push(<line key={`h${i}`} x1="30" y1={v} x2="210" y2={v} stroke="#36e6ff" strokeWidth="0.6" opacity="0.25" />);
    lines.push(<line key={`v${i}`} x1={v} y1="30" x2={v} y2="210" stroke="#36e6ff" strokeWidth="0.6" opacity="0.25" />);
  }
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      {lines}
      {/* axis arrows */}
      <line x1="120" y1="210" x2="120" y2="25" stroke="#ffd277" strokeWidth="1.5" opacity="0.8" />
      <polygon points="120,18 115,30 125,30" fill="#ffd277" opacity="0.8" />
      <line x1="25" y1="120" x2="215" y2="120" stroke="#86f1ff" strokeWidth="1.5" opacity="0.8" />
      <polygon points="222,120 210,115 210,125" fill="#86f1ff" opacity="0.8" />
      <text x="218" y="124" fill="#86f1ff" fontSize="11" opacity="0.7" fontFamily="monospace">x</text>
      <text x="123" y="17" fill="#ffd277" fontSize="11" opacity="0.7" fontFamily="monospace">y</text>
    </svg>
  );
}

function Viz3D() {
  // Isometric wireframe cube
  const s = 60;
  const cx = 120, cy = 120;
  // iso projection: x → (1,0.5), y → (-1,0.5), z → (0,-1)  scaled by s
  function iso(x: number, y: number, z: number): [number, number] {
    return [cx + (x - y) * s * 0.6, cy + (x + y) * s * 0.3 - z * s * 0.6];
  }
  const corners: [number, number, number][] = [
    [0,0,0],[1,0,0],[1,1,0],[0,1,0],
    [0,0,1],[1,0,1],[1,1,1],[0,1,1],
  ];
  const edges: [number,number][] = [
    [0,1],[1,2],[2,3],[3,0], // bottom
    [4,5],[5,6],[6,7],[7,4], // top
    [0,4],[1,5],[2,6],[3,7], // verticals
  ];
  const pts = corners.map(([x,y,z]) => iso(x-0.5,y-0.5,z-0.5));
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      {edges.map(([a,b], i) => (
        <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]}
          stroke="#ffd277" strokeWidth="1.5" opacity="0.75" />
      ))}
      {pts.map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#ffd277" opacity="0.8" />
      ))}
    </svg>
  );
}

function Viz4D() {
  // Tesseract: 16 vertices of the 4-cube projected to 2D with a simple rotation
  const rotRef = useRef(0);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    let raf: number;
    const tick = () => {
      rotRef.current += 0.008;
      setAngle(rotRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const a = angle;
  const b = angle * 0.7;

  function project4to2(v: [number,number,number,number]): [number,number] {
    // rotate in XW plane by a, in YZ plane by b
    const [x0,y0,z0,w0] = v;
    const x1 = x0 * Math.cos(a) - w0 * Math.sin(a);
    const w1 = x0 * Math.sin(a) + w0 * Math.cos(a);
    const y1 = y0 * Math.cos(b) - z0 * Math.sin(b);
    const z1 = y0 * Math.sin(b) + z0 * Math.cos(b);
    // perspective project to 3D
    const d = 2.5;
    const w2 = d / (d - w1 * 0.6);
    const px = x1 * w2;
    const py = y1 * w2;
    return [120 + px * 72, 120 + py * 72];
  }

  // 16 vertices of the 4-cube
  const verts: [number,number,number,number][] = [];
  for (let x = -1; x <= 1; x += 2)
    for (let y = -1; y <= 1; y += 2)
      for (let z = -1; z <= 1; z += 2)
        for (let w = -1; w <= 1; w += 2)
          verts.push([x,y,z,w]);

  // 32 edges: vertices that differ in exactly 1 coordinate
  const edges: [number,number][] = [];
  for (let i = 0; i < 16; i++)
    for (let j = i+1; j < 16; j++) {
      let diff = 0;
      for (let k = 0; k < 4; k++) if (verts[i][k] !== verts[j][k]) diff++;
      if (diff === 1) edges.push([i,j]);
    }

  const pts = verts.map(v => project4to2(v));
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      {edges.map(([a,b], i) => (
        <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]}
          stroke="#ffd277" strokeWidth="0.9" opacity="0.55" />
      ))}
      {pts.map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r="2.2" fill="#86f1ff" opacity="0.75" />
      ))}
    </svg>
  );
}

function VizPenteract({ d }: { d: string }) {
  // Branching path tree for D5 / state-path reading, and a penteract for D5 strictly
  const rotRef = useRef(0);
  const [angle, setAngle] = useState(0);
  useEffect(() => {
    let raf: number;
    const tick = () => { rotRef.current += 0.006; setAngle(rotRef.current); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, []);

  // Branching tree: a root → 3 branches → 2 sub-branches each
  const col = d === "5D" ? "#9b6cff" : "#ff93b6";
  if (d === "5D") {
    const a = angle;
    // Project 5-cube (32 vertices) to 2D via 2 rotations
    const verts5: number[][] = [];
    for (let i = 0; i < 32; i++) {
      verts5.push([(i>>4)&1?1:-1,(i>>3)&1?1:-1,(i>>2)&1?1:-1,(i>>1)&1?1:-1,i&1?1:-1]);
    }
    function proj5(v: number[]): [number,number] {
      const [x0,y0,z0,w0,u0] = v;
      const x1 = x0*Math.cos(a) - w0*Math.sin(a);
      const w1 = x0*Math.sin(a) + w0*Math.cos(a);
      const y1 = y0*Math.cos(a*0.7) - u0*Math.sin(a*0.7);
      const u1 = y0*Math.sin(a*0.7) + u0*Math.cos(a*0.7);
      const d5 = 3 / (3 - w1*0.5 - u1*0.3);
      return [120 + x1*d5*55, 120 + y1*d5*55];
    }
    const edges5: [number,number][] = [];
    for (let i = 0; i < 32; i++)
      for (let j = i+1; j < 32; j++) {
        let diff = 0;
        for (let k = 0; k < 5; k++) if (verts5[i][k] !== verts5[j][k]) diff++;
        if (diff === 1) edges5.push([i,j]);
      }
    const pts5 = verts5.map(v => proj5(v));
    return (
      <svg viewBox="0 0 240 240" className="w-full h-full">
        {edges5.map(([a,b],i) => (
          <line key={i} x1={pts5[a][0]} y1={pts5[a][1]} x2={pts5[b][0]} y2={pts5[b][1]}
            stroke={col} strokeWidth="0.8" opacity="0.45" />
        ))}
        {pts5.map(([x,y],i) => <circle key={i} cx={x} cy={y} r="1.8" fill={col} opacity="0.7" />)}
      </svg>
    );
  }
  // D6: multi-timeline ribbons
  const ribbons = [
    { y: 80, pts: [20,75,85,90,140,80,220,78] },
    { y: 120, pts: [20,120,60,110,120,125,180,115,220,122] },
    { y: 160, pts: [20,162,70,158,130,165,200,155,220,160] },
  ];
  const ribColors = ["#9b6cff","#ff93b6","#86ffd0"];
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      {ribbons.map((r, ri) => {
        const points = r.pts;
        let d5 = `M ${points[0]} ${points[1]}`;
        for (let i = 2; i < points.length; i += 2) {
          d5 += ` L ${points[i]} ${points[i+1]}`;
        }
        return <path key={ri} d={d5} stroke={ribColors[ri]} strokeWidth="2" fill="none" opacity="0.7" />;
      })}
      {/* vertical connectors */}
      {[60,120,180].map(x => (
        <line key={x} x1={x} y1="75" x2={x} y2="165" stroke="white" strokeWidth="0.5" opacity="0.15" strokeDasharray="3,4" />
      ))}
      <text x="120" y="210" textAnchor="middle" fill={col} fontSize="10" opacity="0.5" fontFamily="monospace">possible histories</text>
    </svg>
  );
}

function Viz7D() {
  // Initial conditions: concentric rings with variation
  const rings = [18, 34, 50, 66, 82];
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      {rings.map((r, i) => (
        <circle key={i} cx="120" cy="120" r={r} fill="none"
          stroke="#ff93b6" strokeWidth={1.2 - i*0.1} opacity={0.7 - i*0.1}
          strokeDasharray={i % 2 === 0 ? "none" : "4 3"} />
      ))}
      {/* scattered possibility dots */}
      {Array.from({length: 24}).map((_, i) => {
        const theta = (i / 24) * Math.PI * 2;
        const r2 = 38 + (i % 5) * 10;
        return <circle key={i} cx={120 + Math.cos(theta)*r2} cy={120 + Math.sin(theta)*r2}
          r="1.5" fill="#ff93b6" opacity="0.5" />;
      })}
      <circle cx="120" cy="120" r="5" fill="#ff93b6" opacity="0.9" />
    </svg>
  );
}

function Viz8D() {
  // Configuration lattice: grid of nodes with connecting lines
  const nodes: [number,number][] = [];
  const cols = 7, rows = 7;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      nodes.push([30 + c*30, 30 + r*30]);
  const links: [number,number][] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const i = r*cols+c;
      if (c < cols-1) links.push([i, i+1]);
      if (r < rows-1) links.push([i, i+cols]);
      if (c < cols-1 && r < rows-1 && (r+c)%3===0) links.push([i, i+cols+1]);
    }
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      {links.map(([a,b],i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="#ff93b6" strokeWidth="0.7" opacity="0.25" />
      ))}
      {nodes.map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="2.5" fill="#ff93b6"
          opacity={0.35 + (i%7)*0.09} />
      ))}
    </svg>
  );
}

function Viz9D() {
  // Law-space: concentric ellipses with radial spokes for different constants
  const spokes = 12;
  const radii = [25, 45, 65, 85];
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      {radii.map((r, i) => (
        <ellipse key={i} cx="120" cy="120" rx={r} ry={r*0.55}
          fill="none" stroke="#86ffd0" strokeWidth="0.9" opacity={0.6 - i*0.1} />
      ))}
      {Array.from({length: spokes}).map((_, i) => {
        const theta = (i/spokes)*Math.PI*2;
        const rr = radii[radii.length-1];
        return <line key={i} x1="120" y1="120"
          x2={120 + Math.cos(theta)*rr} y2={120 + Math.sin(theta)*rr*0.55}
          stroke="#86ffd0" strokeWidth="0.6" opacity="0.3" />;
      })}
      <circle cx="120" cy="120" r="6" fill="#86ffd0" opacity="0.85" />
    </svg>
  );
}

function Viz10D() {
  // Calabi-Yau hint: nested concentric coloured loops with slight offsets
  const loops = [
    { rx: 78, ry: 40, rotate: 0,   color: "#86ffd0", sw: 1.5 },
    { rx: 62, ry: 32, rotate: 30,  color: "#9b6cff", sw: 1.2 },
    { rx: 48, ry: 24, rotate: 60,  color: "#ffd277", sw: 1.0 },
    { rx: 36, ry: 18, rotate: 90,  color: "#86f1ff", sw: 0.9 },
    { rx: 25, ry: 13, rotate: 120, color: "#ff93b6", sw: 0.8 },
    { rx: 16, ry:  8, rotate: 150, color: "#86ffd0", sw: 0.7 },
  ];
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      {loops.map((l, i) => (
        <ellipse key={i} cx="120" cy="120" rx={l.rx} ry={l.ry}
          fill="none" stroke={l.color} strokeWidth={l.sw} opacity={0.55 + i*0.06}
          transform={`rotate(${l.rotate} 120 120)`} />
      ))}
      {/* inner glow dot */}
      <circle cx="120" cy="120" r="4" fill="#86ffd0" opacity="0.9" />
      <circle cx="120" cy="120" r="10" fill="none" stroke="#86ffd0" strokeWidth="0.6" opacity="0.3" />
    </svg>
  );
}

function Viz11D() {
  // M-theory: 3 stacked translucent brane-sheets floating in cosmic mist
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      <defs>
        <linearGradient id="braneA" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9b6cff" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#9b6cff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#9b6cff" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="braneB" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#36e6ff" stopOpacity="0.06" />
          <stop offset="50%" stopColor="#36e6ff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#36e6ff" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="braneC" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffd277" stopOpacity="0.07" />
          <stop offset="50%" stopColor="#ffd277" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#ffd277" stopOpacity="0.07" />
        </linearGradient>
      </defs>
      {/* mist particles */}
      {Array.from({length: 30}).map((_,i) => {
        const x = 20 + (i*73%200);
        const y = 20 + (i*47%200);
        return <circle key={i} cx={x} cy={y} r="1" fill="#c4abff" opacity={0.08 + (i%5)*0.04} />;
      })}
      {/* brane sheets (parallelograms via polygon) */}
      <polygon points="15,175 225,165 225,175 15,185" fill="url(#braneC)" stroke="#ffd277" strokeWidth="0.8" opacity="0.6" />
      <polygon points="15,120 225,108 225,118 15,130" fill="url(#braneB)" stroke="#36e6ff" strokeWidth="0.8" opacity="0.7" />
      <polygon points="15,65 225,53 225,63 15,75" fill="url(#braneA)" stroke="#9b6cff" strokeWidth="0.8" opacity="0.75" />
      {/* bulk direction arrow */}
      <line x1="30" y1="175" x2="30" y2="60" stroke="white" strokeWidth="0.7" opacity="0.2" strokeDasharray="4,4" />
      <polygon points="30,54 26,64 34,64" fill="white" opacity="0.2" />
      <text x="35" y="112" fill="white" fontSize="9" opacity="0.25" fontFamily="monospace">bulk</text>
      {/* our universe label */}
      <text x="120" y="104" textAnchor="middle" fill="#36e6ff" fontSize="9" opacity="0.55" fontFamily="monospace">our universe?</text>
    </svg>
  );
}

function RungViz({ d }: { d: string }) {
  switch (d) {
    case "0D":  return <Viz0D />;
    case "1D":  return <Viz1D />;
    case "2D":  return <Viz2D />;
    case "3D":  return <Viz3D />;
    case "4D":  return <Viz4D />;
    case "5D":  return <VizPenteract d="5D" />;
    case "6D":  return <VizPenteract d="6D" />;
    case "7D":  return <Viz7D />;
    case "8D":  return <Viz8D />;
    case "9D":  return <Viz9D />;
    case "10D": return <Viz10D />;
    case "11D": return <Viz11D />;
    default:    return null;
  }
}

/* ─── main component ────────────────────────────────────────────────── */

export default function DimensionLadder() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const { lang } = useLang();
  const s: DimRung = DIMENSIONS[active];
  const color = RUNG_COLORS[s.d] ?? "#86f1ff";

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setActive(prev => (prev + 1) % DIMENSIONS.length);
    }, 2800);
    return () => clearInterval(id);
  }, [autoPlay]);

  return (
    <div className="w-full">
      {/* auto-play toggle */}
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setAutoPlay(p => !p)}
          className="label-mono text-xs px-3 py-1 rounded-full border transition"
          style={{
            borderColor: autoPlay ? color : "rgba(54,230,255,0.2)",
            color: autoPlay ? color : "#777a9e",
          }}
        >
          {autoPlay ? "■ stop" : "▶ auto"}
        </button>
      </div>

      {/* two-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 items-start">

        {/* LEFT: rung list */}
        <nav className="flex md:flex-col flex-wrap gap-1 md:gap-0">
          {DIMENSIONS.map((rung, i) => {
            const isActive = i === active;
            const c = RUNG_COLORS[rung.d] ?? "#86f1ff";
            return (
              <button
                key={rung.d}
                onClick={() => { setActive(i); setAutoPlay(false); }}
                className="text-left px-3 py-2 rounded transition-all text-sm font-mono flex items-center gap-2 group md:border-l-2"
                style={{
                  borderColor: isActive ? c : "transparent",
                  background: isActive ? `${c}12` : "transparent",
                  color: isActive ? c : "#777a9e",
                }}
              >
                <span
                  className="inline-block w-2 h-2 rounded-full flex-shrink-0 transition-all"
                  style={{ background: isActive ? c : "#2a2845", boxShadow: isActive ? `0 0 6px ${c}` : "none" }}
                />
                <span className="font-bold" style={{ color: isActive ? c : "#777a9e" }}>{rung.d}</span>
                <span
                  className={`text-xs truncate max-w-[110px] md:max-w-none ${lang === "zh" ? "zh" : ""}`}
                  style={{ color: isActive ? "rgba(255,255,255,0.7)" : "#444060", fontSize: "0.7rem" }}
                >
                  {rung.name[lang]}
                </span>
              </button>
            );
          })}
        </nav>

        {/* RIGHT: active rung display */}
        <div className="panel rounded-xl p-4 flex flex-col gap-4 min-h-0">
          {/* header */}
          <div className="flex items-baseline gap-3">
            <span
              className="display text-5xl font-bold leading-none"
              style={{ color }}
            >
              {s.d}
            </span>
            <span className="text-lg text-ink-100 font-medium">
              <T v={s.name} />
            </span>
          </div>

          <div className="rule-flux" />

          {/* visualization */}
          <div
            className="rounded-lg overflow-hidden flex items-center justify-center"
            style={{
              width: "100%",
              aspectRatio: "1 / 1",
              maxHeight: 420,
              background: "rgba(4,3,13,0.7)",
              boxShadow: `inset 0 0 60px -20px ${color}22`,
            }}
          >
            <div className="w-full h-full p-4">
              <RungViz d={s.d} />
            </div>
          </div>

          {/* note */}
          <p className="text-ink-300 text-sm leading-relaxed">
            <T v={s.note} />
          </p>
        </div>
      </div>
    </div>
  );
}
