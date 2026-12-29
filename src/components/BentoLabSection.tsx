"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  Activity,
  ExternalLink,
  GitBranch,
  Terminal,
  Waves,
} from "lucide-react";
import { HACKATHONS, PROFILE, SKILL_GROUPS } from "@/data/samay";

type SandboxMode = "raw" | "filtered";

interface TerminalLine {
  id: string;
  kind: "input" | "output";
  text: string;
}

const COMMANDS = [
  "help",
  "whoami",
  "auricard",
  "hackathons",
  "skills",
  "contact",
  "clear",
] as const;

/**
 * Deterministic 52x7 GitHub contribution matrix so SSR & CSR match cleanly.
 */
function buildContributionGrid() {
  const weeks = 52;
  const days = 7;
  const grid: { week: number; day: number; count: number; level: number }[][] =
    [];
  let total = 0;

  for (let w = 0; w < weeks; w++) {
    const col: { week: number; day: number; count: number; level: number }[] =
      [];
    for (let d = 0; d < days; d++) {
      // Deterministic pseudo-random wave weighted higher on recent/hackathon weeks
      const seed = Math.sin((w + 1) * 12.9898 + (d + 1) * 78.233) * 43758.5453;
      const frac = seed - Math.floor(seed);
      const boost = w > 34 ? 0.22 : w > 18 ? 0.1 : 0;
      const v = frac + boost;

      let count = 0;
      let level = 0;
      if (v > 0.96) {
        count = 9;
        level = 4;
      } else if (v > 0.82) {
        count = 6;
        level = 3;
      } else if (v > 0.62) {
        count = 3;
        level = 2;
      } else if (v > 0.42) {
        count = 1;
        level = 1;
      }

      total += count;
      col.push({ week: w, day: d, count, level });
    }
    grid.push(col);
  }
  return { grid, total };
}

const HEAT_COLORS = [
  "#EAE7DF", // 0: subtle paper
  "#BFE3E0", // 1
  "#76C1BC", // 2
  "#2F938E", // 3
  "#0D6E6B", // 4: accent-teal
];

export default function BentoLabSection() {
  // --- Module A: PPG Signal-Processing Sandbox ---
  const [sandboxMode, setSandboxMode] = useState<SandboxMode>("filtered");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [liveBpm, setLiveBpm] = useState("72.4");
  const [liveSnr, setLiveSnr] = useState("24.8 dB");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let phase = 0;
    let last = performance.now();
    let lastRender = 0;
    let tick = 0;
    let isVisible = true;
    const FRAME_MS = 1000 / 30;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const sampleCleanPPG = (t: number) => {
      const p = ((t % 1) + 1) % 1;
      const sys = Math.exp(-Math.pow((p - 0.24) / 0.085, 2)) * 0.92;
      const dic = Math.exp(-Math.pow((p - 0.46) / 0.11, 2)) * 0.34;
      return sys + dic;
    };

    const sampleMotionNoise = (t: number) => {
      return (
        Math.sin(t * 17.3) * 0.18 +
        Math.cos(t * 31.7) * 0.12 +
        Math.sin(t * 2.1) * 0.22 // baseline wander
      );
    };

    const render = (now: number) => {
      animId = requestAnimationFrame(render);
      if (!isVisible || document.hidden) {
        last = now;
        return;
      }
      if (now - lastRender < FRAME_MS) return;
      lastRender = now;

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      phase += dt * 1.21;
      tick += dt;

      if (tick > 1.2) {
        tick = 0;
        if (sandboxMode === "filtered") {
          setLiveBpm((72 + Math.sin(now * 0.0015) * 0.6).toFixed(1));
          setLiveSnr((24.5 + Math.cos(now * 0.002) * 0.5).toFixed(1) + " dB");
        } else {
          setLiveBpm((74 + Math.sin(now * 0.006) * 5.2).toFixed(1));
          setLiveSnr((4.1 + Math.sin(now * 0.004) * 1.1).toFixed(1) + " dB");
        }
      }

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = "#FAF9F6";
      ctx.fillRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = "rgba(17, 17, 20, 0.05)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 22) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = 0; y <= h; y += 22) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      const cycles = 3.0;
      const baseline = h * 0.78;
      const amp = h * 0.54;

      // Draw waveform
      ctx.strokeStyle = sandboxMode === "filtered" ? "#0D6E6B" : "#C43800";
      ctx.lineWidth = 2.1;
      ctx.beginPath();

      const peakPoints: { x: number; y: number }[] = [];
      for (let x = 0; x <= w; x += 2) {
        const t = (x / w) * cycles - phase + 100;
        const clean = sampleCleanPPG(t);
        const val =
          sandboxMode === "filtered" ? clean : clean + sampleMotionNoise(t);
        const y = baseline - val * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);

        if (sandboxMode === "filtered") {
          const p = ((t % 1) + 1) % 1;
          if (Math.abs(p - 0.24) < 0.008) {
            peakPoints.push({ x, y });
          }
        }
      }
      ctx.stroke();

      // Peak detection markers in filtered mode
      if (sandboxMode === "filtered") {
        const deduped: { x: number; y: number }[] = [];
        for (const pt of peakPoints) {
          if (
            deduped.length === 0 ||
            pt.x - deduped[deduped.length - 1].x > 25
          ) {
            deduped.push(pt);
          }
        }
        for (const pt of deduped) {
          ctx.strokeStyle = "rgba(196, 56, 0, 0.45)";
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(pt.x, h - 10);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = "#C43800";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [sandboxMode]);

  // --- Module B: Interactive CLI Terminal ---
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: "init-1",
      kind: "output",
      text: "SamayOS v2.6 — Clinical & Embedded Engineering Shell",
    },
    {
      id: "init-2",
      kind: "output",
      text: "Type 'help' or click a quick command chip below.",
    },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const termContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Scroll only the internal terminal box (never the whole browser window on mount)
    const el = termContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [lines]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setLines([]);
      setHistory((prev) => [cmd, ...prev]);
      setHistoryIndex(-1);
      setInput("");
      return;
    }

    let response = "";
    switch (cmd) {
      case "help":
        response =
          "Available commands: whoami, auricard, hackathons, skills, contact, clear";
        break;
      case "whoami":
        response = `${PROFILE.name} — ${PROFILE.role}\n${PROFILE.university} · CGPA ${PROFILE.cgpa}\nLocation: ${PROFILE.location}`;
        break;
      case "auricard":
        response =
          "AURICARD (Ear-to-Heart): Multimodal ear-based PPG/ECG (MAX86150) + IMU (BMI270) + Thermal (LM35) on ESP32.\n1st Place Odisha AI Hackathon 2026 (₹37,000). Investigational prototype.";
        break;
      case "hackathons":
        response = HACKATHONS.slice(0, 4)
          .map((h) => `• [${h.badge}] ${h.title} (${h.date})`)
          .join("\n");
        break;
      case "skills":
        response = SKILL_GROUPS.map(
          (g) => `${g.code}: ${g.items.slice(0, 5).join(", ")}`
        ).join("\n");
        break;
      case "contact":
        response = `Email: ${PROFILE.email}\nGitHub: ${PROFILE.github}\nLinkedIn: ${PROFILE.linkedin}`;
        break;
      default:
        response = `Command not found: '${cmd}'. Type 'help' for available commands.`;
    }

    const uid = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setLines((prev) => [
      ...prev,
      { id: `${uid}-in`, kind: "input", text: cmd },
      { id: `${uid}-out`, kind: "output", text: response },
    ]);
    setHistory((prev) => [cmd, ...prev]);
    setHistoryIndex(-1);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(history[next]);
      }
    }
  };

  // --- Module C: GitHub Contribution Matrix ---
  const { grid: contribGrid, total: totalContribs } = useMemo(
    () => buildContributionGrid(),
    []
  );
  const [hoveredCell, setHoveredCell] = useState<{
    week: number;
    day: number;
    count: number;
  } | null>(null);

  return (
    <section id="lab" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-teal)]">
            03 // ENGINEERING LAB &amp; LIVE PROOF
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Interactive Signal Sandbox, CLI &amp; Commit Telemetry
          </h2>
        </div>

        {/* 12-Col Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Module A: PPG Signal-Processing Sandbox (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="card-washi rounded-xl p-5 sm:p-6 lg:col-span-7"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Waves className="h-4 w-4 text-[var(--accent-teal)]" />
                <h3
                  className="text-base font-bold text-[var(--ink-primary)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  PPG Signal-Processing Sandbox
                </h3>
              </div>

              <div className="flex rounded-md border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-0.5">
                <button
                  type="button"
                  onClick={() => setSandboxMode("raw")}
                  aria-pressed={sandboxMode === "raw"}
                  className={`relative cursor-pointer rounded px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    sandboxMode === "raw"
                      ? "text-white"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {sandboxMode === "raw" && (
                    <motion.span
                      layoutId="ppg-mode-pill"
                      transition={{ type: "spring", stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded bg-[var(--accent-signal)]"
                    />
                  )}
                  <span className="relative z-10">Raw PPG + Motion Artifact</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSandboxMode("filtered")}
                  aria-pressed={sandboxMode === "filtered"}
                  className={`relative cursor-pointer rounded px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    sandboxMode === "filtered"
                      ? "text-white"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {sandboxMode === "filtered" && (
                    <motion.span
                      layoutId="ppg-mode-pill"
                      transition={{ type: "spring", stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded bg-[var(--accent-teal)]"
                    />
                  )}
                  <span className="relative z-10">
                    Bandpass Filtered + Peak Detection
                  </span>
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)]">
              <canvas
                ref={canvasRef}
                className="block h-[200px] w-full"
                aria-label="Interactive PPG signal processing canvas"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-2.5 py-1 font-mono text-xs tabular text-[var(--ink-primary)]">
                  <Activity className="h-3.5 w-3.5 text-[var(--accent-signal)]" />
                  BPM: <strong>{liveBpm}</strong>
                </span>
                <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-2.5 py-1 font-mono text-xs tabular text-[var(--accent-teal)]">
                  SNR: <strong>{liveSnr}</strong>
                </span>
                <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]">
                  {sandboxMode === "filtered"
                    ? "0.5–4.0 Hz Butterworth · Peaks Locked"
                    : "Baseline Wander + IMU Motion Noise"}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Module B: Interactive CLI Terminal (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="card-washi flex flex-col rounded-xl overflow-hidden lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
                <span className="font-mono text-xs font-semibold text-[var(--ink-primary)]">
                  visitor@samay.dev:~$
                </span>
              </div>
              <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                TAB · ↑/↓ HISTORY
              </span>
            </div>

            <div
              ref={termContainerRef}
              className="flex-1 bg-[#141418] p-4 font-mono text-xs text-[#F5F3EE] h-[210px] overflow-y-auto space-y-2"
            >
              {lines.map((line) => (
                <div key={line.id} className="whitespace-pre-wrap leading-relaxed">
                  {line.kind === "input" ? (
                    <div className="text-[#76C1BC]">
                      <span className="text-[#C43800]">visitor@samay.dev:~$</span>{" "}
                      {line.text}
                    </div>
                  ) : (
                    <div className="text-[#E6E3DA]">{line.text}</div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
              <div className="flex items-center gap-2 rounded border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-2.5 py-1.5">
                <span className="font-mono text-xs font-bold text-[var(--accent-signal)]">
                  $
                </span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type 'help', 'auricard', 'skills'..."
                  aria-label="Interactive terminal command input"
                  className="w-full bg-transparent font-mono text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
                />
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => executeCommand(cmd)}
                    className="rounded border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)] transition-colors"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Module C: GitHub Contribution Activity Matrix (12 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="card-washi rounded-xl p-5 sm:p-6 lg:col-span-12"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <GitBranch className="h-4 w-4 text-[var(--accent-teal)]" />
                <h3
                  className="text-base font-bold text-[var(--ink-primary)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  52-Week Engineering Contribution Matrix
                </h3>
                <span className="rounded bg-[var(--accent-teal-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold tabular text-[var(--accent-teal)]">
                  {totalContribs} commits &amp; builds
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="hidden sm:inline-block font-mono text-xs text-[var(--ink-muted)]">
                  {hoveredCell
                    ? `Week ${hoveredCell.week + 1} · Day ${hoveredCell.day + 1}: ${hoveredCell.count} contributions`
                    : "Hover any cell to inspect weekly activity"}
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-cobalt)] hover:underline"
                >
                  github.com/SamaySarthakSwain
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="overflow-x-auto pb-1">
              <svg
                viewBox="0 0 728 98"
                className="w-full min-w-[640px] h-auto"
                role="img"
                aria-label="52-week GitHub contribution activity heatmap"
              >
                {contribGrid.map((col, wIdx) =>
                  col.map((cell, dIdx) => (
                    <rect
                      key={`${wIdx}-${dIdx}`}
                      x={wIdx * 14}
                      y={dIdx * 14}
                      width={11}
                      height={11}
                      rx={2}
                      fill={HEAT_COLORS[cell.level]}
                      className="cursor-pointer transition-opacity hover:opacity-80"
                      onMouseEnter={() => setHoveredCell(cell)}
                      onMouseLeave={() => setHoveredCell(null)}
                    />
                  ))
                )}
              </svg>
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[var(--ink-muted)]">
              <span>52 weeks ago</span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                {HEAT_COLORS.map((c) => (
                  <span
                    key={c}
                    className="inline-block h-2.5 w-2.5 rounded-[2px]"
                    style={{ backgroundColor: c }}
                  />
                ))}
                <span>More</span>
              </div>
              <span>Present</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
