"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  ChevronDown,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/samay";

type FilterKey = "all" | ProjectCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: `ALL (${PROJECTS.length})` },
  { key: "biomed", label: "BIOMED AI" },
  { key: "embedded", label: "EMBEDDED" },
  { key: "vision", label: "VISION" },
  { key: "fullstack", label: "FULL-STACK" },
];

/**
 * Live 60fps Canvas Dual-Channel PPG + ECG Waveform Monitor for AURICARD.
 */
function AuricardWaveformMonitor({ disclaimer }: { disclaimer?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [bpm, setBpm] = useState(72);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let phase = 0;
    let lastTime = performance.now();
    let lastDraw = 0;
    let bpmTick = 0;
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

    // Synthetic PPG pulse wave with dicrotic notch (normalized 0..1)
    const samplePPG = (t: number) => {
      const p = t % 1;
      const systolic = Math.exp(-Math.pow((p - 0.22) / 0.085, 2)) * 0.95;
      const dicrotic = Math.exp(-Math.pow((p - 0.44) / 0.11, 2)) * 0.36;
      const baseline = Math.sin(p * Math.PI * 2) * 0.04;
      return systolic + dicrotic + baseline;
    };

    // Synthetic Lead-II ECG (P-QRS-T complex, normalized -0.25..1)
    const sampleECG = (t: number) => {
      const p = t % 1;
      const pWave = Math.exp(-Math.pow((p - 0.16) / 0.035, 2)) * 0.14;
      const qDip = -Math.exp(-Math.pow((p - 0.26) / 0.012, 2)) * 0.16;
      const rPeak = Math.exp(-Math.pow((p - 0.285) / 0.014, 2)) * 0.95;
      const sDip = -Math.exp(-Math.pow((p - 0.31) / 0.014, 2)) * 0.24;
      const tWave = Math.exp(-Math.pow((p - 0.49) / 0.055, 2)) * 0.26;
      return pWave + qDip + rPeak + sDip + tWave;
    };

    const draw = (now: number) => {
      animId = requestAnimationFrame(draw);
      if (!isVisible || document.hidden) {
        lastTime = now;
        return;
      }
      if (now - lastDraw < FRAME_MS) return;
      lastDraw = now;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!paused) {
        phase += dt * 1.2; // ~72 BPM
        bpmTick += dt;
        if (bpmTick > 1.4) {
          bpmTick = 0;
          setBpm(71 + Math.round(Math.sin(now * 0.002) * 2));
        }
      }

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      // Clinical paper background
      ctx.fillStyle = "#FAF9F6";
      ctx.fillRect(0, 0, width, height);

      // Subtle millimeter-style grid
      ctx.strokeStyle = "rgba(17, 17, 20, 0.055)";
      ctx.lineWidth = 1;
      const step = 18;
      ctx.beginPath();
      for (let x = 0; x <= width; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Divider between Channel 1 (PPG) and Channel 2 (ECG)
      const midY = height * 0.5;
      ctx.strokeStyle = "rgba(17, 17, 20, 0.12)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Channel labels
      ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
      ctx.fillStyle = "#C43800";
      ctx.fillText("CH1 // EAR PPG (IR 880nm)", 10, 15);
      ctx.fillStyle = "#0D6E6B";
      ctx.fillText("CH2 // LEAD-II ECG (MAX86150)", 10, midY + 15);

      const cyclesVisible = 3.2;

      // Draw PPG (top half)
      ctx.strokeStyle = "#C43800";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 2) {
        const t = (x / width) * cyclesVisible - phase + 100;
        const val = samplePPG(t);
        const y = midY - 14 - val * (midY - 30);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw ECG (bottom half)
      ctx.strokeStyle = "#0D6E6B";
      ctx.lineWidth = 2;
      ctx.beginPath();
      const ecgBaseline = height - 22;
      const ecgAmp = midY - 32;
      for (let x = 0; x <= width; x += 2) {
        const t = (x / width) * cyclesVisible - phase + 100;
        const val = sampleECG(t);
        const y = ecgBaseline - val * ecgAmp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [paused]);

  return (
    <div className="mb-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent-signal)] animate-pulse" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
            MAX86150 / ESP32 · Dual-Channel Telemetry
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] tabular text-[var(--accent-signal)]">
            HR {bpm} BPM
          </span>
          <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] tabular text-[var(--accent-teal)]">
            SpO₂ 98.4%
          </span>
          <span className="hidden sm:inline-block rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] tabular text-[var(--ink-secondary)]">
            RMSSD 42 ms
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume waveform" : "Pause waveform"}
            className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {paused ? "PLAY" : "PAUSE"}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded border border-[var(--border-hairline)]">
        <canvas
          ref={canvasRef}
          className="block h-[168px] w-full"
          aria-label="Live synthetic dual-channel PPG and ECG waveform monitor"
        />
      </div>

      {disclaimer && (
        <div className="mt-2.5 flex items-start gap-2 rounded border border-[var(--accent-ochre)]/25 bg-[var(--accent-ochre-soft)] px-2.5 py-1.5 text-[11px] leading-snug text-[var(--accent-ochre)]">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{disclaimer}</span>
        </div>
      )}
    </div>
  );
}

export default function WorkIndexSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const activeProject: ProjectItem = useMemo(() => {
    return (
      filteredProjects.find((p) => p.id === selectedId) ??
      filteredProjects[0] ??
      PROJECTS[0]
    );
  }, [filteredProjects, selectedId]);

  const handleFilterChange = (key: FilterKey) => {
    setActiveFilter(key);
    const nextList =
      key === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(key));
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 3.2, ry: x * 3.2 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-signal)]">
              01 // SELECTED SYSTEMS
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Engineered Systems &amp; Research Prototypes
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by engineering domain"
          >
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(f.key)}
                  className={`rounded-md border px-3 py-1.5 font-mono text-xs font-medium tracking-wider transition-all ${
                    isActive
                      ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)] shadow-sm"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Master-Detail Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Numbered Index */}
          <div className="lg:col-span-5 space-y-2.5">
            {filteredProjects.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <motion.button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  whileHover={{ x: isSelected ? 0 : 3 }}
                  transition={{ duration: 0.18 }}
                  className={`w-full text-left rounded-lg border p-4 transition-all ${
                    isSelected
                      ? "bg-[var(--accent-cobalt-soft)] border-[var(--accent-cobalt)]/35 border-l-4 border-l-[var(--accent-cobalt)] shadow-sm"
                      : "bg-[var(--bg-surface)] border-[var(--border-hairline)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-xs font-bold tabular ${
                          isSelected
                            ? "text-[var(--accent-cobalt)]"
                            : "text-[var(--ink-muted)]"
                        }`}
                      >
                        {project.index}
                      </span>
                      <div>
                        <h3
                          className="text-base font-bold text-[var(--ink-primary)]"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {project.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[var(--ink-secondary)] line-clamp-1">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="font-mono text-[11px] tabular text-[var(--ink-muted)]">
                        {project.year}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform ${
                          isSelected
                            ? "text-[var(--accent-cobalt)] translate-x-0.5 -translate-y-0.5"
                            : "text-[var(--ink-muted)] opacity-50"
                        }`}
                      />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Column: Sticky Detail Stage */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: "transform 180ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className="card-washi light-border-beam rounded-xl p-6 sm:p-7"
            >
              {/* Status & Year */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-teal)]">
                    <Activity className="h-3 w-3" />
                    {activeProject.status}
                  </span>
                </div>
                <span className="font-mono text-xs tabular text-[var(--ink-muted)]">
                  SYS // {activeProject.index} · {activeProject.year}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3
                className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {activeProject.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)] mb-5">
                {activeProject.subtitle}
              </p>

              {/* Live Waveform Monitor for AURICARD */}
              {activeProject.hasWaveform && (
                <AuricardWaveformMonitor disclaimer={activeProject.disclaimer} />
              )}

              {/* 4-Row Recessed Dossier Box */}
              <div className="mb-5 divide-y divide-[var(--border-hairline)] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)]">
                {[
                  { label: "PROBLEM", text: activeProject.problem },
                  { label: "APPROACH", text: activeProject.approach },
                  { label: "RESULT", text: activeProject.result },
                  { label: "MY ROLE", text: activeProject.role },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1.5 p-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] sm:col-span-3">
                      {row.label}
                    </span>
                    <p className="text-sm leading-relaxed text-[var(--ink-primary)] sm:col-span-9">
                      {row.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Telemetry Pills */}
              <div className="mb-5 flex flex-wrap gap-2">
                {activeProject.telemetry.map((t) => (
                  <div
                    key={t.key}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs tabular ${
                      t.accent
                        ? "border-[var(--accent-signal)]/25 bg-[var(--accent-signal-soft)] text-[var(--accent-signal)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] text-[var(--ink-secondary)]"
                    }`}
                  >
                    <span className="opacity-70">{t.key}: </span>
                    <span className="font-semibold">{t.value}</span>
                  </div>
                ))}
              </div>

              {/* Hardware & Stack Tags */}
              <div className="mb-5 flex flex-wrap items-center gap-1.5">
                {activeProject.hardware?.map((hw) => (
                  <span
                    key={hw}
                    className="inline-flex items-center gap-1 rounded border border-[var(--accent-cobalt)]/25 bg-[var(--accent-cobalt-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-cobalt)]"
                  >
                    <Cpu className="h-3 w-3" />
                    {hw}
                  </span>
                ))}
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Expandable Full System Architecture & Research Breakdown */}
              {(activeProject.architectureStages ||
                activeProject.researchDirections ||
                activeProject.keyHighlights) && (
                <ExpandableProjectArchitecture project={activeProject} />
              )}

              {/* Action Links */}
              {(activeProject.liveUrl || activeProject.githubUrl) && (
                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-signal)] px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-signal-hover)]"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-ink)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      GitHub ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExpandableProjectArchitecture({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);

  // Reset or keep open? Keeping user's toggle state per project id via key or simple toggle:
  useEffect(() => {
    setExpanded(project.id === "auricard");
  }, [project.id]);

  const stageCount = project.architectureStages?.length ?? 0;

  return (
    <div className="mb-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[var(--bg-subtle)]/50"
      >
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--ink-primary)]">
          <Layers className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
          SYSTEM ARCHITECTURE &amp; PIPELINE ({stageCount} STAGES)
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent-cobalt)]">
          {expanded ? "Collapse" : "Expand"}
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[var(--border-hairline)]"
          >
            <div className="space-y-4 p-4">
              {project.architectureStages && (
                <div className="space-y-2.5">
                  {project.architectureStages.map((s) => (
                    <div
                      key={s.stage}
                      className="flex items-start gap-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3"
                    >
                      <span className="mt-0.5 shrink-0 rounded bg-[var(--accent-cobalt-soft)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--accent-cobalt)]">
                        {s.stage}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[var(--ink-primary)]">
                          {s.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {s.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {project.researchDirections && (
                <div className="rounded-md border border-[var(--accent-teal)]/25 bg-[var(--accent-teal-soft)]/50 p-3">
                  <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-teal)]">
                    <Sparkles className="h-3 w-3" />
                    Exploratory Research Directions
                  </p>
                  <div className="space-y-2">
                    {project.researchDirections.map((rd) => (
                      <div key={rd.title}>
                        <p className="text-xs font-semibold text-[var(--ink-primary)]">
                          {rd.title}
                        </p>
                        <p className="text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                          {rd.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.keyHighlights && (
                <ul className="space-y-1.5 pt-1">
                  {project.keyHighlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-signal)]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
