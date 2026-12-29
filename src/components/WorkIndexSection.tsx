"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  Maximize2,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/samay";

type FilterKey = "all" | ProjectCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: `ALL SYSTEMS (${PROJECTS.length})` },
  { key: "biomed", label: "BIOMED AI" },
  { key: "embedded", label: "EMBEDDED" },
  { key: "vision", label: "VISION" },
  { key: "fullstack", label: "FULL-STACK" },
];

const flashcardVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: (colIndex: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: colIndex * 0.065,
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.16, ease: "easeOut" as const },
  },
};

/**
 * Live 30fps Canvas Dual-Channel PPG + ECG Waveform Monitor for AURICARD.
 * Uses IntersectionObserver so it pauses completely when scrolled off-screen.
 */
function AuricardWaveformMonitor({
  disclaimer,
  compact = false,
}: {
  disclaimer?: string;
  compact?: boolean;
}) {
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

    const samplePPG = (t: number) => {
      const p = t % 1;
      const systolic = Math.exp(-Math.pow((p - 0.22) / 0.085, 2)) * 0.95;
      const dicrotic = Math.exp(-Math.pow((p - 0.44) / 0.11, 2)) * 0.36;
      const baseline = Math.sin(p * Math.PI * 2) * 0.04;
      return systolic + dicrotic + baseline;
    };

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
        phase += dt * 1.2;
        bpmTick += dt;
        if (bpmTick > 1.4) {
          bpmTick = 0;
          setBpm(71 + Math.round(Math.sin(now * 0.002) * 2));
        }
      }

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = "#FAF9F6";
      ctx.fillRect(0, 0, width, height);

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

      const midY = height * 0.5;
      ctx.strokeStyle = "rgba(17, 17, 20, 0.12)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = "600 9px ui-monospace, SFMono-Regular, monospace";
      ctx.fillStyle = "#C43800";
      ctx.fillText("CH1 // EAR PPG (IR 880nm)", 10, 14);
      ctx.fillStyle = "#0D6E6B";
      ctx.fillText("CH2 // LEAD-II ECG (MAX86150)", 10, midY + 13);

      const cyclesVisible = compact ? 2.6 : 3.2;

      ctx.strokeStyle = "#C43800";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 2) {
        const t = (x / width) * cyclesVisible - phase + 100;
        const val = samplePPG(t);
        const y = midY - 12 - val * (midY - 26);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = "#0D6E6B";
      ctx.lineWidth = 2;
      ctx.beginPath();
      const ecgBaseline = height - 18;
      const ecgAmp = midY - 26;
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
  }, [paused, compact]);

  return (
    <div
      className={
        compact
          ? "rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-2.5"
          : "mb-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3"
      }
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent-signal)] animate-pulse" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
            MAX86150 · Dual-Channel Telemetry
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] tabular text-[var(--accent-signal)]">
            {bpm} BPM
          </span>
          {!compact && (
            <>
              <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] tabular text-[var(--accent-teal)]">
                SpO₂ 98.4%
              </span>
              <span className="hidden sm:inline-block rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] tabular text-[var(--ink-secondary)]">
                RMSSD 42 ms
              </span>
            </>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPaused((p) => !p);
            }}
            aria-label={paused ? "Resume waveform" : "Pause waveform"}
            className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors"
          >
            {paused ? <Play className="h-2.5 w-2.5" /> : <Pause className="h-2.5 w-2.5" />}
            {paused ? "PLAY" : "PAUSE"}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded border border-[var(--border-hairline)]">
        <canvas
          ref={canvasRef}
          className={compact ? "block h-[126px] w-full" : "block h-[176px] w-full"}
          aria-label="Live synthetic dual-channel PPG and ECG waveform monitor"
        />
      </div>

      {disclaimer && !compact && (
        <div className="mt-2.5 flex items-start gap-2 rounded border border-[var(--accent-ochre)]/25 bg-[var(--accent-ochre-soft)] px-2.5 py-1.5 text-[11px] leading-snug text-[var(--accent-ochre)]">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{disclaimer}</span>
        </div>
      )}
    </div>
  );
}

/**
 * Bespoke lightweight SVG / telemetry preview header for each non-canvas project card
 * so every flashcard looks custom-engineered rather than a static screenshot clone.
 */
function AutoPlayProjectReel({
  frames,
  title,
  tall = false,
  isModal = false,
}: {
  frames: { src: string; label: string }[];
  title: string;
  tall?: boolean;
  isModal?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !isVisible || frames.length <= 1) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setIdx((prev) => (prev + 1) % frames.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [paused, isVisible, frames.length]);

  const current = frames[idx] ?? frames[0];

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#111114] ${
        isModal
          ? "h-[280px] sm:h-[340px]"
          : tall
          ? "h-[210px] sm:h-[235px]"
          : "h-[168px]"
      }`}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={current.src}
          src={current.src}
          alt={`${title} — ${current.label}`}
          initial={{ opacity: 0.35, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.35 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover object-top"
        />
      </AnimatePresence>

      {/* Bottom Reel HUD: Screen Label + Progress Bars + Pause/Play */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111114]/90 via-[#111114]/55 to-transparent px-3 pt-6 pb-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-white truncate">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4CAF50] animate-pulse" />
            {idx + 1}/{frames.length} · {current.label}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPaused((p) => !p);
            }}
            aria-label={paused ? "Play walkthrough reel" : "Pause walkthrough reel"}
            className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-0.5 font-mono text-[9px] font-semibold text-white backdrop-blur-sm hover:bg-white/25 transition-colors cursor-pointer"
          >
            {paused ? <Play className="h-2.5 w-2.5 fill-current" /> : <Pause className="h-2.5 w-2.5" />}
            {paused ? "PLAY" : "AUTO"}
          </button>
        </div>

        {/* Clickable Reel Segment Indicators */}
        <div className="mt-1.5 flex gap-1">
          {frames.map((f, fIdx) => (
            <button
              key={f.src}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIdx(fIdx);
              }}
              aria-label={`Show ${f.label}`}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/25 cursor-pointer"
            >
              <span
                className={`block h-full rounded-full transition-all duration-300 ${
                  fIdx === idx
                    ? "w-full bg-[var(--accent-signal)]"
                    : fIdx < idx
                    ? "w-full bg-white/70"
                    : "w-0"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function AutoPlayVideoPreview({
  src,
  poster,
  title,
  tall = false,
  isModal = false,
}: {
  src: string;
  poster?: string;
  title: string;
  tall?: boolean;
  isModal?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !paused) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(vid);
    return () => obs.disconnect();
  }, [paused]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      setPaused(false);
      vid.play().catch(() => {});
    } else {
      setPaused(true);
      vid.pause();
    }
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#111114] ${
        isModal
          ? "h-[280px] sm:h-[360px]"
          : tall
          ? "h-[210px] sm:h-[235px]"
          : "h-[168px]"
      }`}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-label={`${title} concept explainer video`}
        className="h-full w-full object-cover object-center"
      />
      <button
        type="button"
        onClick={togglePlay}
        aria-label={paused ? "Play project video" : "Pause project video"}
        className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-[#111114]/75 px-2.5 py-1 font-mono text-[9px] font-semibold text-white backdrop-blur-sm hover:bg-[#111114]/95 transition-colors cursor-pointer"
      >
        {paused ? <Play className="h-2.5 w-2.5 fill-current" /> : <Pause className="h-2.5 w-2.5" />}
        {paused ? "PLAY" : "LIVE VIDEO"}
      </button>
    </div>
  );
}

function ProjectVisualPreview({
  project,
  tall = false,
}: {
  project: ProjectItem;
  tall?: boolean;
}) {
  const [showRealUi, setShowRealUi] = useState(false);
  const hasRealMedia = Boolean(
    (project.previewFrames && project.previewFrames.length > 0) ||
      project.previewImage
  );

  if (project.previewVideo) {
    const label = project.liveUrl
      ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
      : project.githubUrl?.replace(/^https?:\/\/github\.com\//, "") ?? project.id;

    return (
      <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)]">
        {/* Minimal Browser Chrome Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5">
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#E56B55]" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#EAB348]" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#4CAF50]" />
            <span className="ml-1.5 truncate font-mono text-[10px] text-[var(--ink-muted)]">
              {label}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {hasRealMedia && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowRealUi((prev) => !prev);
                }}
                className="whitespace-nowrap rounded border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-[var(--ink-primary)] hover:border-[var(--border-ink)] transition-colors cursor-pointer"
              >
                {showRealUi ? "SHOW FILM" : "REAL UI"}
              </button>
            )}
            <span
              className={`whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider ${
                project.liveUrl
                  ? "bg-[var(--accent-signal-soft)] text-[var(--accent-signal)]"
                  : "bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
              }`}
            >
              {showRealUi
                ? "REAL SCREENS"
                : project.liveUrl
                ? "IDEA FILM · LIVE"
                : "IDEA FILM"}
            </span>
          </div>
        </div>

        {showRealUi && project.previewFrames && project.previewFrames.length > 0 ? (
          <AutoPlayProjectReel
            frames={project.previewFrames}
            title={project.title}
            tall={tall}
          />
        ) : showRealUi && project.previewImage ? (
          <div
            className={`relative overflow-hidden bg-[#111114] ${
              tall ? "h-[210px] sm:h-[235px]" : "h-[168px]"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.previewImage}
              alt={`${project.title} real interface`}
              className="h-full w-full object-cover object-top"
            />
          </div>
        ) : (
          <AutoPlayVideoPreview
            src={project.previewVideo}
            poster={project.previewImage}
            title={project.title}
            tall={tall}
          />
        )}
      </div>
    );
  }

  if (project.previewFrames && project.previewFrames.length > 0) {
    const label = project.liveUrl
      ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
      : project.githubUrl?.replace(/^https?:\/\/github\.com\//, "") ?? project.id;

    return (
      <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)]">
        {/* Minimal Browser Chrome Bar */}
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#E56B55]" />
            <span className="h-2 w-2 rounded-full bg-[#EAB348]" />
            <span className="h-2 w-2 rounded-full bg-[#4CAF50]" />
            <span className="ml-1.5 font-mono text-[10px] text-[var(--ink-muted)] truncate max-w-[180px] sm:max-w-[260px]">
              {label}
            </span>
          </div>
          <span
            className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider ${
              project.liveUrl
                ? "bg-[var(--accent-signal-soft)] text-[var(--accent-signal)]"
                : "bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
            }`}
          >
            {project.liveUrl ? "LIVE REEL" : "APP REEL"}
          </span>
        </div>

        <AutoPlayProjectReel
          frames={project.previewFrames}
          title={project.title}
          tall={tall}
        />
      </div>
    );
  }

  if (project.previewImage) {
    const label = project.liveUrl
      ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
      : project.githubUrl?.replace(/^https?:\/\/github\.com\//, "") ?? project.id;

    return (
      <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)]">
        {/* Minimal Browser Chrome Bar */}
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#E56B55]" />
            <span className="h-2 w-2 rounded-full bg-[#EAB348]" />
            <span className="h-2 w-2 rounded-full bg-[#4CAF50]" />
            <span className="ml-1.5 font-mono text-[10px] text-[var(--ink-muted)] truncate max-w-[180px] sm:max-w-[260px]">
              {label}
            </span>
          </div>
          <span
            className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider ${
              project.liveUrl
                ? "bg-[var(--accent-signal-soft)] text-[var(--accent-signal)]"
                : "bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
            }`}
          >
            {project.liveUrl ? "LIVE SITE" : "SYSTEM"}
          </span>
        </div>

        {/* Real Website / System Screenshot */}
        <div
          className={`relative overflow-hidden bg-[#111114] ${
            tall ? "h-[210px] sm:h-[235px]" : "h-[162px]"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.previewImage}
            alt={`${project.title} live interface preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {project.liveUrl && (
            <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-[#111114]/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-sm">
              <Play className="h-2.5 w-2.5 fill-current" />
              Click to Play Live
            </span>
          )}
        </div>
      </div>
    );
  }

  if (project.hasWaveform) {
    return <AuricardWaveformMonitor compact />;
  }

  switch (project.id) {
    case "territory-grid":
      return (
        <div className="relative h-[156px] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
            <span>MVVM + HILT DI</span>
            <span className="text-[var(--accent-cobalt)] font-semibold">4 CLOUD SINKS</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 my-auto">
            {["Compose M3", "Firebase", "MongoDB", "Sentry"].map((node, i) => (
              <div
                key={node}
                className={`rounded border px-1.5 py-2 text-center font-mono text-[9px] font-semibold ${
                  i === 0
                    ? "border-[var(--accent-cobalt)]/40 bg-[var(--accent-cobalt-soft)] text-[var(--accent-cobalt)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                }`}
              >
                {node}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-[var(--ink-muted)]">
            <span>SYNC LATENCY: LOW</span>
            <span className="text-[var(--accent-teal)]">● REALTIME ACTIVE</span>
          </div>
        </div>
      );

    case "lets-explore":
      return (
        <div className="relative h-[156px] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
            <span>THREE.JS + AI GUIDE</span>
            <span className="text-[var(--accent-signal)] font-semibold">2ND PRIZE OAIS</span>
          </div>
          <svg viewBox="0 0 260 72" className="h-16 w-full" aria-hidden="true">
            <circle cx="52" cy="36" r="24" fill="none" stroke="#0D6E6B" strokeWidth="1.2" strokeDasharray="3 3" />
            <ellipse cx="52" cy="36" rx="24" ry="9" fill="none" stroke="#0D6E6B" strokeWidth="1.2" />
            <ellipse cx="52" cy="36" rx="10" ry="24" fill="none" stroke="#C43800" strokeWidth="1.2" />
            <path d="M 86 36 L 118 36" stroke="#9C988D" strokeWidth="1.2" strokeDasharray="3 3" />
            <rect x="122" y="14" width="128" height="44" rx="5" fill="#FFFFFF" stroke="#D8D4C9" />
            <text x="132" y="31" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#111114">
              3D MONUMENTS + SOS
            </text>
            <text x="132" y="46" fontSize="8" fontFamily="monospace" fill="#5C5A52">
              Routes · Cabs · Food · Stays
            </text>
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-[var(--ink-muted)]">
            <span>BHUBANESWAR FOCUS</span>
            <span className="text-[var(--accent-signal)]">LIVE WEB APP ↗</span>
          </div>
        </div>
      );

    case "crowd-management":
      return (
        <div className="relative h-[156px] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
            <span>RTSP // YOLO DETECTOR</span>
            <span className="text-[var(--accent-teal)] font-semibold">DENSITY HEAT</span>
          </div>
          <svg viewBox="0 0 260 72" className="h-16 w-full" aria-hidden="true">
            <rect x="4" y="4" width="252" height="64" rx="4" fill="#FFFFFF" stroke="#D8D4C9" />
            <rect x="22" y="14" width="44" height="44" fill="none" stroke="#C43800" strokeWidth="1.5" />
            <text x="24" y="12" fontSize="7" fontFamily="monospace" fill="#C43800">person 0.94</text>
            <rect x="86" y="20" width="38" height="38" fill="none" stroke="#0D6E6B" strokeWidth="1.5" />
            <text x="88" y="18" fontSize="7" fontFamily="monospace" fill="#0D6E6B">person 0.89</text>
            <rect x="148" y="16" width="84" height="42" fill="none" stroke="#0038CC" strokeWidth="1.5" />
            <text x="150" y="14" fontSize="7" fontFamily="monospace" fill="#0038CC">vehicle 0.91</text>
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-[var(--ink-muted)]">
            <span>OPENCV FRAME PIPELINE</span>
            <span>CONGESTION ALERTS</span>
          </div>
        </div>
      );

    case "neurosync":
      return (
        <div className="relative h-[156px] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
            <span>BIOAMP EXG PILL</span>
            <span className="text-[var(--accent-cobalt)] font-semibold">ESP32 HCI</span>
          </div>
          <svg viewBox="0 0 260 66" className="h-16 w-full" aria-hidden="true">
            <line x1="8" y1="22" x2="252" y2="22" stroke="#C43800" strokeWidth="1" strokeDasharray="3 3" />
            <path
              d="M 8 44 L 38 44 L 46 38 L 54 48 L 64 16 L 72 52 L 80 34 L 92 44 L 144 44 L 152 38 L 160 14 L 168 50 L 176 36 L 188 44 L 252 44"
              fill="none"
              stroke="#0D6E6B"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <text x="10" y="16" fontSize="7" fontFamily="monospace" fill="#C43800">TRIGGER THRESHOLD</text>
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-[var(--ink-muted)]">
            <span>EMG / EOG / EEG FILTER</span>
            <span>RELAY DISPATCH</span>
          </div>
        </div>
      );

    case "v2v-blackbox":
      return (
        <div className="relative h-[156px] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
            <span>ESP32 P2P TELEMETRY</span>
            <span className="text-[var(--accent-signal)] font-semibold">MQTT + LOG</span>
          </div>
          <div className="flex items-center justify-between gap-2 my-auto px-2">
            <div className="rounded border border-[var(--border-ink)] bg-[var(--bg-surface)] px-2.5 py-2 font-mono text-[10px] font-bold text-[var(--ink-primary)]">
              NODE A
            </div>
            <div className="flex-1 border-t border-dashed border-[var(--accent-signal)] relative text-center">
              <span className=" -top-3 relative bg-[var(--bg-paper-elevated)] px-1 font-mono text-[8px] text-[var(--accent-signal)]">
                PROXIMITY + FAULT
              </span>
            </div>
            <div className="rounded border border-[var(--border-ink)] bg-[var(--bg-surface)] px-2.5 py-2 font-mono text-[10px] font-bold text-[var(--ink-primary)]">
              NODE B
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-[var(--ink-muted)]">
            <span>BLACK-BOX BUFFER</span>
            <span>OFFLINE P2P</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="relative h-[156px] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
            <span>COMMAND LAUNCHER</span>
            <span className="text-[var(--accent-cobalt)] font-semibold">⌘K FOCUS</span>
          </div>
          <div className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 space-y-1.5 my-auto">
            <div className="flex items-center justify-between font-mono text-[9px] text-[var(--ink-primary)]">
              <span>&gt; switch workspace: research</span>
              <span className="rounded bg-[var(--bg-subtle)] px-1">ENTER</span>
            </div>
            <div className="h-1.5 w-3/4 rounded bg-[var(--bg-subtle)]" />
            <div className="h-1.5 w-1/2 rounded bg-[var(--bg-subtle)]" />
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-[var(--ink-muted)]">
            <span>ZERO-FRICTION UX</span>
            <span>TAB GROUPS</span>
          </div>
        </div>
      );
  }
}

export default function WorkIndexSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [modalMediaMode, setModalMediaMode] = useState<"film" | "screens">("film");

  useEffect(() => {
    setModalMediaMode("film");
  }, [expandedId]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const expandedIndex = useMemo(() => {
    if (!expandedId) return -1;
    return filteredProjects.findIndex((p) => p.id === expandedId);
  }, [expandedId, filteredProjects]);

  const expandedProject =
    expandedIndex >= 0 ? filteredProjects[expandedIndex] : null;

  // Keyboard controls & background scroll lock when a flashcard is expanded
  useEffect(() => {
    if (!expandedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpandedId(null);
      } else if (e.key === "ArrowRight") {
        const next = (expandedIndex + 1) % filteredProjects.length;
        setExpandedId(filteredProjects[next].id);
      } else if (e.key === "ArrowLeft") {
        const prev =
          (expandedIndex - 1 + filteredProjects.length) %
          filteredProjects.length;
        setExpandedId(filteredProjects[prev].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expandedProject, expandedIndex, filteredProjects]);

  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Pills */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-signal)]">
              01 // SELECTED SYSTEMS &amp; RESEARCH FLASHCARDS
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              All Shipped Systems, Visible at a Glance
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
              Every engineering build is laid out below with its live telemetry
              or architecture preview. Click any flashcard to expand its full
              multi-stage pipeline and research breakdown.
            </p>
          </div>

          {/* Animated Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-1.5"
          >
            {FILTERS.map((f) => {
              const active = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(f.key)}
                  className={`relative rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-md bg-[var(--accent-signal)]"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* All-Visible Flashcard Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isFlagship = idx === 0 && activeFilter === "all";
              const colIndex =
                activeFilter === "all"
                  ? idx === 0
                    ? 0
                    : (idx - 1) % 3
                  : idx % 3;
              return (
                <motion.article
                  key={project.id}
                  layout
                  layoutId={`project-card-${project.id}`}
                  custom={colIndex}
                  variants={flashcardVariants}
                  initial="hidden"
                  whileInView="visible"
                  exit="exit"
                  viewport={{ once: true, margin: "-40px" }}
                  whileHover={{ y: -4 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 26,
                    layout: { type: "spring", stiffness: 320, damping: 30 },
                  }}
                  onClick={() => setExpandedId(project.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setExpandedId(project.id);
                    }
                  }}
                  aria-label={`Expand ${project.title} project dossier`}
                  className={`group card-washi light-border-beam flex cursor-pointer flex-col justify-between rounded-xl p-5 text-left ${
                    isFlagship ? "md:col-span-2 lg:col-span-3" : ""
                  }`}
                >
                <div>
                  {/* Bespoke Visual / Real Website Screenshot Header */}
                  <ProjectVisualPreview project={project} tall={isFlagship} />

                  {/* Meta Row */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-teal)]">
                      <Activity className="h-3 w-3" />
                      {project.status}
                    </span>
                    <span className="font-mono text-[11px] tabular text-[var(--ink-muted)]">
                      SYS // {project.index} · {project.year}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3
                    className="mt-3 text-xl font-bold tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--accent-signal)] transition-colors"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[var(--ink-secondary)]">
                    {project.subtitle}
                  </p>

                  {/* Concise Recessed Dossier Box */}
                  <div className="mt-3.5 space-y-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3 text-xs leading-relaxed">
                    <p className="text-[var(--ink-secondary)]">
                      <span className="font-mono font-semibold text-[var(--ink-primary)]">
                        Problem:{" "}
                      </span>
                      {project.problem}
                    </p>
                    <p className="text-[var(--ink-secondary)]">
                      <span className="font-mono font-semibold text-[var(--ink-primary)]">
                        Result:{" "}
                      </span>
                      {project.result}
                    </p>
                  </div>
                </div>

                {/* Footer Tags + Expand Hint */}
                <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex flex-col gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, isFlagship ? 6 : 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 px-2 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > (isFlagship ? 6 : 4) && (
                      <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                        +{project.stack.length - (isFlagship ? 6 : 4)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent-cobalt)]">
                      <Maximize2 className="h-3 w-3" />
                      Click to Expand Full Dossier
                    </span>

                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded bg-[var(--accent-signal-soft)] px-2 py-1 font-mono text-[10px] font-semibold text-[var(--accent-signal)] hover:bg-[var(--accent-signal)] hover:text-white transition-colors"
                        >
                          Live
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[10px] font-semibold text-[var(--ink-primary)] hover:border-[var(--border-ink)] transition-colors"
                        >
                          <GitBranch className="h-2.5 w-2.5" />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
          </AnimatePresence>
        </div>
      </div>

      {/* Expanded Flashcard Modal (Big Dossier View) */}
      <AnimatePresence>
        {expandedProject && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setExpandedId(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#111114]/55 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              data-lenis-prevent
              layoutId={`project-card-${expandedProject.id}`}
              onClick={(e) => e.stopPropagation()}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className="card-washi relative max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl px-6 pb-6 sm:px-8 sm:pb-8 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={`${expandedProject.title} expanded project dossier`}
            >
              {/* Sticky Top Modal Controls */}
              <div className="sticky top-0 z-10 -mx-6 mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-6 pt-5 pb-4 backdrop-blur-md sm:-mx-8 sm:px-8 sm:pt-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-teal)]">
                    <Activity className="h-3 w-3" />
                    {expandedProject.status}
                  </span>
                  <span className="font-mono text-xs tabular text-[var(--ink-muted)]">
                    SYS // {expandedProject.index} · {expandedProject.year}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {expandedProject.liveUrl && (
                    <a
                      href={expandedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-signal)] px-3 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-signal-hover)]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Launch Live Website ↗
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const prev =
                        (expandedIndex - 1 + filteredProjects.length) %
                        filteredProjects.length;
                      setExpandedId(filteredProjects[prev].id);
                    }}
                    aria-label="Previous project"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-ink)] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next =
                        (expandedIndex + 1) % filteredProjects.length;
                      setExpandedId(filteredProjects[next].id);
                    }}
                    aria-label="Next project"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-ink)] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedId(null)}
                    aria-label="Close project dossier"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-ink)] bg-[var(--ink-primary)] px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-[var(--accent-signal)] transition-colors cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                    Close
                  </button>
                </div>
              </div>

              {/* Title & Subtitle */}
              <h3
                className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {expandedProject.title}
              </h3>
              <p className="mt-1 mb-5 text-sm text-[var(--ink-secondary)]">
                {expandedProject.subtitle}
              </p>

              {/* Dual Media Showcase: Idea Film + Real Website/App Screens */}
              {(expandedProject.previewVideo ||
                expandedProject.previewImage ||
                (expandedProject.previewFrames &&
                  expandedProject.previewFrames.length > 0)) && (
                <div className="mb-5 space-y-3">
                  {/* Switcher bar when both Idea Film and Real Screens exist */}
                  {expandedProject.previewVideo &&
                    (expandedProject.previewImage ||
                      (expandedProject.previewFrames &&
                        expandedProject.previewFrames.length > 0)) && (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                          PROJECT PROOF &amp; WALKTHROUGH
                        </span>
                        <div className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-1">
                          <button
                            type="button"
                            onClick={() => setModalMediaMode("film")}
                            className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                              modalMediaMode === "film"
                                ? "bg-[var(--ink-primary)] text-white"
                                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                            }`}
                          >
                            Idea Film (8.5s)
                          </button>
                          <button
                            type="button"
                            onClick={() => setModalMediaMode("screens")}
                            className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                              modalMediaMode === "screens"
                                ? "bg-[var(--accent-signal)] text-white"
                                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                            }`}
                          >
                            Real Live Screens
                          </button>
                        </div>
                      </div>
                    )}

                  {/* Active Player */}
                  {modalMediaMode === "screens" &&
                  expandedProject.previewFrames &&
                  expandedProject.previewFrames.length > 0 ? (
                    <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#111114]">
                      <AutoPlayProjectReel
                        frames={expandedProject.previewFrames}
                        title={expandedProject.title}
                        isModal
                      />
                    </div>
                  ) : modalMediaMode === "screens" &&
                    expandedProject.previewImage ? (
                    <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#111114]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={expandedProject.previewImage}
                        alt={`${expandedProject.title} real interface`}
                        className="max-h-[360px] w-full object-cover object-top"
                      />
                    </div>
                  ) : expandedProject.previewVideo ? (
                    <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#111114]">
                      <AutoPlayVideoPreview
                        src={expandedProject.previewVideo}
                        poster={expandedProject.previewImage}
                        title={expandedProject.title}
                        isModal
                      />
                    </div>
                  ) : expandedProject.previewFrames &&
                    expandedProject.previewFrames.length > 0 ? (
                    <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#111114]">
                      <AutoPlayProjectReel
                        frames={expandedProject.previewFrames}
                        title={expandedProject.title}
                        isModal
                      />
                    </div>
                  ) : (
                    expandedProject.previewImage && (
                      <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#111114]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={expandedProject.previewImage}
                          alt={`${expandedProject.title} interface`}
                          className="max-h-[340px] w-full object-cover object-top"
                        />
                      </div>
                    )
                  )}

                  {/* Always-visible Real UI Thumbnail Strip for instant proof */}
                  {expandedProject.previewFrames &&
                    expandedProject.previewFrames.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {expandedProject.previewFrames.map((frame) => (
                          <button
                            key={frame.src}
                            type="button"
                            onClick={() => setModalMediaMode("screens")}
                            className="group relative overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[#111114] text-left hover:border-[var(--accent-signal)] transition-colors cursor-pointer"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={frame.src}
                              alt={frame.label}
                              className="h-20 w-full object-cover object-top opacity-90 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100"
                            />
                            <span className="block truncate bg-[var(--bg-paper-elevated)] px-2 py-1 font-mono text-[9px] font-semibold text-[var(--ink-secondary)]">
                              {frame.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              )}

              {/* Full Live Waveform Monitor for AURICARD */}
              {expandedProject.hasWaveform && (
                <AuricardWaveformMonitor
                  disclaimer={expandedProject.disclaimer}
                />
              )}

              {/* 4-Row Complete Dossier */}
              <div className="mb-5 divide-y divide-[var(--border-hairline)] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)]">
                {[
                  { label: "PROBLEM", text: expandedProject.problem },
                  { label: "APPROACH", text: expandedProject.approach },
                  { label: "RESULT", text: expandedProject.result },
                  { label: "MY ROLE", text: expandedProject.role },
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
                {expandedProject.telemetry.map((t) => (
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

              {/* Architecture Pipeline Stages (Always Expanded inside Modal) */}
              {expandedProject.architectureStages && (
                <div className="mb-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-4">
                  <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--ink-primary)]">
                    <Layers className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
                    SYSTEM ARCHITECTURE &amp; PIPELINE (
                    {expandedProject.architectureStages.length} STAGES)
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {expandedProject.architectureStages.map((s) => (
                      <div
                        key={s.stage}
                        className="flex items-start gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3"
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
                </div>
              )}

              {/* Exploratory Research Directions or Key Highlights */}
              {expandedProject.researchDirections && (
                <div className="mb-5 rounded-xl border border-[var(--accent-teal)]/25 bg-[var(--accent-teal-soft)]/50 p-4">
                  <p className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-teal)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Exploratory Research Directions
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {expandedProject.researchDirections.map((rd) => (
                      <div
                        key={rd.title}
                        className="rounded-lg border border-[var(--accent-teal)]/20 bg-[var(--bg-surface)] p-3"
                      >
                        <p className="text-xs font-semibold text-[var(--ink-primary)]">
                          {rd.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                          {rd.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {expandedProject.keyHighlights && (
                <ul className="mb-5 space-y-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3.5">
                  {expandedProject.keyHighlights.map((hl) => (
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

              {/* Hardware & Stack Tags */}
              <div className="mb-5 flex flex-wrap items-center gap-1.5">
                {expandedProject.hardware?.map((hw) => (
                  <span
                    key={hw}
                    className="inline-flex items-center gap-1 rounded border border-[var(--accent-cobalt)]/25 bg-[var(--accent-cobalt-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-cobalt)]"
                  >
                    <Cpu className="h-3 w-3" />
                    {hw}
                  </span>
                ))}
                {expandedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Links */}
              {(expandedProject.liveUrl || expandedProject.githubUrl) && (
                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
                  {expandedProject.liveUrl && (
                    <a
                      href={expandedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-signal)] px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-signal-hover)]"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {expandedProject.githubUrl && (
                    <a
                      href={expandedProject.githubUrl}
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
