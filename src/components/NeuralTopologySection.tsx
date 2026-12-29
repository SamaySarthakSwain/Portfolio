"use client";

import { Fragment, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Cpu, Layers, Radio } from "lucide-react";

type PathwayId =
  | "ALL"
  | "BIOMED AI"
  | "EMBEDDED IOT"
  | "COMPUTER VISION"
  | "FULL-STACK";

type LayerIndex = 0 | 1 | 2 | 3;

interface TopologyNode {
  id: string;
  label: string;
  sub: string;
  layer: LayerIndex;
  x: number;
  y: number;
  pathways: Exclude<PathwayId, "ALL">[];
  specs: string;
  roleNote: string;
}

interface TopologyEdge {
  from: string;
  to: string;
  pathways: Exclude<PathwayId, "ALL">[];
}

const PATHWAY_FILTERS: PathwayId[] = [
  "ALL",
  "BIOMED AI",
  "EMBEDDED IOT",
  "COMPUTER VISION",
  "FULL-STACK",
];

const LAYER_LABELS = [
  "01 // INPUTS",
  "02 // BACKBONES",
  "03 // EDGE & CLOUD",
  "04 // DEPLOYED",
];

const NODES: TopologyNode[] = [
  // Layer 0: Inputs (x = 95)
  {
    id: "in-ppg",
    label: "PPG / ECG",
    sub: "MAX86150",
    layer: 0,
    x: 95,
    y: 44,
    pathways: ["BIOMED AI", "EMBEDDED IOT"],
    specs: "Optical PPG + single-lead ECG front-end via I²C at high sample rate",
    roleNote: "Primary cardiac pulse-wave & HRV acquisition for AURICARD.",
  },
  {
    id: "in-imu",
    label: "IMU + Thermal",
    sub: "BMI270 · LM35",
    layer: 0,
    x: 95,
    y: 108,
    pathways: ["BIOMED AI", "EMBEDDED IOT"],
    specs: "6-axis motion artifact reference + analog ear-surface thermal sensor",
    roleNote: "Synchronizes motion & temperature compensation in wearable R&D.",
  },
  {
    id: "in-exg",
    label: "BioAmp EXG",
    sub: "Bio-Potentials",
    layer: 0,
    x: 95,
    y: 172,
    pathways: ["BIOMED AI", "EMBEDDED IOT"],
    specs: "Analog bio-potential amplifier for EMG/EOG/EEG signal capture",
    roleNote: "Drives experimental human-computer control in NeuroSync BCI.",
  },
  {
    id: "in-cctv",
    label: "CCTV / IP Feed",
    sub: "Multi-Angle RTSP",
    layer: 0,
    x: 95,
    y: 236,
    pathways: ["COMPUTER VISION"],
    specs: "Continuous video frame ingestion across campus & traffic cameras",
    roleNote: "Feeds real-time person/vehicle detection pipelines.",
  },
  {
    id: "in-geo",
    label: "Geo + User State",
    sub: "Mobile & Web",
    layer: 0,
    x: 95,
    y: 300,
    pathways: ["FULL-STACK"],
    specs: "Location telemetry, session auth & 3D spatial interaction events",
    roleNote: "Powers Territory Grid multiplayer state & Let's Explore routing.",
  },

  // Layer 1: Backbones (x = 305)
  {
    id: "bb-hrv",
    label: "PyTorch / HRV",
    sub: "5-Stage Signal AI",
    layer: 1,
    x: 305,
    y: 62,
    pathways: ["BIOMED AI"],
    specs: "Bandpass filtering, baseline modeling, HRV & morphology extraction",
    roleNote: "Core multimodal cardiac risk screening pipeline (AURICARD).",
  },
  {
    id: "bb-cpp",
    label: "Embedded C++",
    sub: "I²C · MQTT · DSP",
    layer: 1,
    x: 305,
    y: 146,
    pathways: ["EMBEDDED IOT", "BIOMED AI"],
    specs: "Deterministic firmware drivers, thresholding & P2P packet framing",
    roleNote: "Shared across AURICARD, NeuroSync BCI & V2V Black Box.",
  },
  {
    id: "bb-yolo",
    label: "YOLO + OpenCV",
    sub: "Vision Detector",
    layer: 1,
    x: 305,
    y: 226,
    pathways: ["COMPUTER VISION"],
    specs: "Pretrained YOLO object detection & crowd density estimation",
    roleNote: "Automated congestion alerts & monument visual context.",
  },
  {
    id: "bb-three",
    label: "React + Three.js",
    sub: "M3 · TypeScript",
    layer: 1,
    x: 305,
    y: 298,
    pathways: ["FULL-STACK", "COMPUTER VISION"],
    specs: "Interactive 3D Sketchfab/Three.js scenes + Jetpack Compose M3",
    roleNote: "Human-centered interfaces for web & Android clients.",
  },

  // Layer 2: Edge / Cloud Runtime (x = 515)
  {
    id: "rt-esp32",
    label: "ESP32 Edge MCU",
    sub: "Serial · BLE · Wi-Fi",
    layer: 2,
    x: 515,
    y: 86,
    pathways: ["BIOMED AI", "EMBEDDED IOT"],
    specs: "Dual-core microcontroller handling sensor fusion & wireless dispatch",
    roleNote: "Edge compute backbone for all hardware prototypes.",
  },
  {
    id: "rt-api",
    label: "FastAPI / Node",
    sub: "Python & REST",
    layer: 2,
    x: 515,
    y: 182,
    pathways: ["BIOMED AI", "COMPUTER VISION", "FULL-STACK"],
    specs: "Low-latency inference endpoints, telemetry streams & API orchestration",
    roleNote: "Connects ML models to live web & mobile dashboards.",
  },
  {
    id: "rt-cloud",
    label: "Supabase + Atlas",
    sub: "Firebase · Sentry",
    layer: 2,
    x: 515,
    y: 278,
    pathways: ["FULL-STACK"],
    specs: "Auth, Firestore, MongoDB Atlas, Supabase Edge & Sentry observability",
    roleNote: "Production cloud persistence & structured crash telemetry.",
  },

  // Layer 3: Deployed Systems (x = 725)
  {
    id: "out-auricard",
    label: "AURICARD",
    sub: "1st Place · ₹37k",
    layer: 3,
    x: 725,
    y: 44,
    pathways: ["BIOMED AI", "EMBEDDED IOT"],
    specs: "Ear-to-Heart multimodal cardiac screening + live Vercel dashboard",
    roleNote: "Odisha AI Conference 2026 Grand Finale & South Zone Winner.",
  },
  {
    id: "out-neuro",
    label: "NeuroSync BCI",
    sub: "Biosignal HCI",
    layer: 3,
    x: 725,
    y: 106,
    pathways: ["BIOMED AI", "EMBEDDED IOT"],
    specs: "BioAmp EXG Pill → ESP32 thresholding → smart control dispatch",
    roleNote: "Experimental assistive biosignal-to-action prototype.",
  },
  {
    id: "out-v2v",
    label: "V2V Black Box",
    sub: "P2P Telemetry",
    layer: 3,
    x: 725,
    y: 168,
    pathways: ["EMBEDDED IOT"],
    specs: "ESP32 vehicle-to-vehicle proximity alerts & MQTT event logger",
    roleNote: "Low-cost disconnected-road safety logging.",
  },
  {
    id: "out-crowd",
    label: "Smart Crowd",
    sub: "Density Alerts",
    layer: 3,
    x: 725,
    y: 230,
    pathways: ["COMPUTER VISION"],
    specs: "YOLO + OpenCV CCTV person/vehicle counting & heat telemetry",
    roleNote: "Smart-city & campus safety analytics pipeline.",
  },
  {
    id: "out-apps",
    label: "Grid & Explore",
    sub: "Android + 3D Web",
    layer: 3,
    x: 725,
    y: 294,
    pathways: ["FULL-STACK", "COMPUTER VISION"],
    specs: "Territory Grid (Kotlin MVVM) & Let's Explore (2nd Prize OAIS '25)",
    roleNote: "Shipped mobile & 3D AI web platforms.",
  },
];

const EDGES: TopologyEdge[] = [
  { from: "in-ppg", to: "bb-hrv", pathways: ["BIOMED AI"] },
  { from: "in-ppg", to: "bb-cpp", pathways: ["EMBEDDED IOT", "BIOMED AI"] },
  { from: "in-imu", to: "bb-hrv", pathways: ["BIOMED AI"] },
  { from: "in-imu", to: "bb-cpp", pathways: ["EMBEDDED IOT"] },
  { from: "in-exg", to: "bb-cpp", pathways: ["BIOMED AI", "EMBEDDED IOT"] },
  { from: "in-cctv", to: "bb-yolo", pathways: ["COMPUTER VISION"] },
  { from: "in-geo", to: "bb-three", pathways: ["FULL-STACK"] },

  { from: "bb-hrv", to: "rt-api", pathways: ["BIOMED AI"] },
  { from: "bb-cpp", to: "rt-esp32", pathways: ["EMBEDDED IOT", "BIOMED AI"] },
  { from: "bb-yolo", to: "rt-api", pathways: ["COMPUTER VISION"] },
  { from: "bb-three", to: "rt-api", pathways: ["FULL-STACK", "COMPUTER VISION"] },
  { from: "bb-three", to: "rt-cloud", pathways: ["FULL-STACK"] },

  { from: "rt-esp32", to: "out-auricard", pathways: ["BIOMED AI", "EMBEDDED IOT"] },
  { from: "rt-esp32", to: "out-neuro", pathways: ["BIOMED AI", "EMBEDDED IOT"] },
  { from: "rt-esp32", to: "out-v2v", pathways: ["EMBEDDED IOT"] },
  { from: "rt-api", to: "out-auricard", pathways: ["BIOMED AI"] },
  { from: "rt-api", to: "out-crowd", pathways: ["COMPUTER VISION"] },
  { from: "rt-api", to: "out-apps", pathways: ["FULL-STACK", "COMPUTER VISION"] },
  { from: "rt-cloud", to: "out-apps", pathways: ["FULL-STACK"] },
];

const NODE_WIDTH = 132;
const NODE_HEIGHT = 44;

export function NeuralTopologySection() {
  const [activePathway, setActivePathway] = useState<PathwayId>("ALL");
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>("out-auricard");
  const prefersReducedMotion = useReducedMotion();

  const nodeMap = useMemo(() => {
    const map = new Map<string, TopologyNode>();
    for (const node of NODES) map.set(node.id, node);
    return map;
  }, []);

  const inspectedNode =
    (hoveredNodeId ? nodeMap.get(hoveredNodeId) : undefined) ??
    NODES.find(
      (n) => activePathway === "ALL" || n.pathways.includes(activePathway)
    ) ??
    NODES[0];

  const isNodeHighlighted = (node: TopologyNode) => {
    if (hoveredNodeId) {
      if (node.id === hoveredNodeId) return true;
      const connected = EDGES.some(
        (e) =>
          (e.from === hoveredNodeId && e.to === node.id) ||
          (e.to === hoveredNodeId && e.from === node.id)
      );
      if (activePathway === "ALL") return connected;
      return connected && node.pathways.includes(activePathway);
    }
    if (activePathway === "ALL") return true;
    return node.pathways.includes(activePathway);
  };

  const isEdgeHighlighted = (edge: TopologyEdge) => {
    if (hoveredNodeId) {
      const touchesHovered =
        edge.from === hoveredNodeId || edge.to === hoveredNodeId;
      if (activePathway === "ALL") return touchesHovered;
      return touchesHovered && edge.pathways.includes(activePathway);
    }
    if (activePathway === "ALL") return true;
    return edge.pathways.includes(activePathway);
  };

  return (
    <section id="topology" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              02 // SYSTEMS ARCHITECTURE
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Neural &amp; Hardware Topology
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
              Interactive 4-layer signal &amp; software graph — filter by engineering
              pathway or hover any node to trace sensor inputs to deployed systems.
            </p>
          </div>

          {/* Pathway Filter Buttons */}
          <div
            role="group"
            aria-label="Filter topology by engineering pathway"
            className="flex flex-wrap gap-1.5"
          >
            {PATHWAY_FILTERS.map((pathway) => {
              const active = activePathway === pathway;
              return (
                <button
                  key={pathway}
                  type="button"
                  onClick={() => setActivePathway(pathway)}
                  aria-pressed={active}
                  className={`rounded-md border px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-wide transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[#F5F3EE]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {pathway}
                </button>
              );
            })}
          </div>
        </div>

        {/* Diagram + Inspector Layout */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive SVG Topology */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="card-washi rounded-xl p-4 sm:p-5 lg:col-span-8"
          >
            {/* Layer Column Headers + Mobile Swipe Cue */}
            <div className="mb-1.5 flex items-center justify-between sm:hidden">
              <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold text-[var(--accent-teal)]">
                INTERACTIVE 4-LAYER GRAPH
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--ink-muted)]">
                Swipe diagram →
              </span>
            </div>

            <div className="w-full overflow-x-auto pb-1">
              <div className="min-w-[600px]">
                <div className="mb-2 grid grid-cols-4 gap-2 px-2 font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-wider text-[var(--ink-secondary)]">
                  {LAYER_LABELS.map((label) => (
                    <span key={label} className="whitespace-nowrap">
                      {label}
                    </span>
                  ))}
                </div>
                <svg
                  viewBox="0 0 820 340"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Interactive 4-layer neural and hardware topology diagram"
                  onMouseLeave={() => setHoveredNodeId(null)}
                >
                {/* Bezier Edges */}
                <g fill="none">
                  {EDGES.map((edge) => {
                    const from = nodeMap.get(edge.from);
                    const to = nodeMap.get(edge.to);
                    if (!from || !to) return null;

                    const x1 = from.x + NODE_WIDTH / 2;
                    const y1 = from.y;
                    const x2 = to.x - NODE_WIDTH / 2;
                    const y2 = to.y;
                    const dx = (x2 - x1) * 0.5;
                    const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

                    const lit = isEdgeHighlighted(edge);
                    const isBiomedOrEmbedded =
                      edge.pathways.includes("BIOMED AI") ||
                      edge.pathways.includes("EMBEDDED IOT");
                    const strokeColor = lit
                      ? isBiomedOrEmbedded
                        ? "#C43800"
                        : "#0D6E6B"
                      : "#9C988D";

                    return (
                      <Fragment key={`${edge.from}-${edge.to}`}>
                        <path
                          d={d}
                          stroke={strokeColor}
                          strokeWidth={lit ? 2.1 : 1.3}
                          strokeOpacity={lit ? 0.42 : 0.38}
                          className="transition-opacity duration-200"
                        />
                        {lit && !prefersReducedMotion && (
                          <motion.path
                            d={d}
                            stroke={strokeColor}
                            strokeWidth={2.3}
                            strokeLinecap="round"
                            strokeDasharray="6 10"
                            strokeOpacity={0.95}
                            initial={{ strokeDashoffset: 0 }}
                            animate={{ strokeDashoffset: -32 }}
                            transition={{
                              duration: 1.4,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                        )}
                      </Fragment>
                    );
                  })}
                </g>

                {/* Nodes */}
                <g>
                  {NODES.map((node) => {
                    const lit = isNodeHighlighted(node);
                    const isSelected = inspectedNode.id === node.id;
                    const isSignal =
                      node.pathways.includes("BIOMED AI") ||
                      node.pathways.includes("EMBEDDED IOT");
                    const accentHex = isSignal ? "#C43800" : "#0D6E6B";

                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x - NODE_WIDTH / 2}, ${
                          node.y - NODE_HEIGHT / 2
                        })`}
                        onMouseEnter={() => setHoveredNodeId(node.id)}
                        onFocus={() => setHoveredNodeId(node.id)}
                        onClick={() => setHoveredNodeId(node.id)}
                        tabIndex={0}
                        role="button"
                        aria-label={`${node.label}: ${node.sub}`}
                        className={`cursor-pointer transition-opacity duration-200 outline-none ${
                          lit ? "opacity-100" : "opacity-30"
                        }`}
                      >
                        <rect
                          width={NODE_WIDTH}
                          height={NODE_HEIGHT}
                          rx={7}
                          fill={isSelected ? "#FAF9F6" : "#FFFFFF"}
                          stroke={isSelected ? accentHex : lit ? "#111114" : "#D8D4C9"}
                          strokeWidth={isSelected ? 2 : 1.2}
                        />
                        <circle cx={12} cy={NODE_HEIGHT / 2} r={3.5} fill={accentHex} />
                        <text
                          x={22}
                          y={19}
                          fontSize="10.5"
                          fontWeight="700"
                          fill="#111114"
                          fontFamily="var(--font-display), sans-serif"
                        >
                          {node.label}
                        </text>
                        <text
                          x={22}
                          y={33}
                          fontSize="9"
                          fill="#5C5A52"
                          fontFamily="var(--font-mono), monospace"
                        >
                          {node.sub}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
              </div>
            </div>
          </motion.div>

          {/* Inspector Card */}
          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            aria-live="polite"
            className="card-washi rounded-xl p-5 sm:p-6 lg:col-span-4 flex flex-col"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
              <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-signal)]">
                <Cpu className="h-3.5 w-3.5" />
                <span>Node Inspector</span>
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={inspectedNode.layer}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--ink-muted)]"
                >
                  {LAYER_LABELS[inspectedNode.layer]}
                </motion.span>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={inspectedNode.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col justify-between"
              >
                <div>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink-primary)]">
                    {inspectedNode.label}
                  </h3>
                  <p className="mt-0.5 font-[family-name:var(--font-mono)] text-xs font-medium text-[var(--accent-teal)]">
                    {inspectedNode.sub}
                  </p>

                  <div className="mt-4 space-y-3 text-sm text-[var(--ink-secondary)]">
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        Hardware / Software Spec
                      </p>
                      <p className="mt-1 leading-relaxed">{inspectedNode.specs}</p>
                    </div>

                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        System Role
                      </p>
                      <p className="mt-1 leading-relaxed">{inspectedNode.roleNote}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                  <p className="mb-2 flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    <Layers className="h-3 w-3" />
                    <span>Active Pathways</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {inspectedNode.pathways.map((p) => (
                      <span
                        key={p}
                        className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium text-[var(--ink-primary)]"
                      >
                        <Radio className="h-2.5 w-2.5 text-[var(--accent-teal)]" />
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
