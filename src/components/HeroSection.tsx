"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Command,
  Copy,
  ExternalLink,
  FileText,
  RotateCw,
  ZoomIn,
} from "lucide-react";
import { HERO_KPIS, PROFILE } from "@/data/samay";
import type { PersonaMode } from "./StickyHeader";

export interface LightboxPayload {
  src: string;
  caption: string;
  subcaption?: string;
}

export interface HeroSectionProps {
  persona: PersonaMode;
  onOpenCv: () => void;
  onOpenCommandBar: () => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

const PERSONA_COPY: Record<
  PersonaMode,
  {
    eyebrow: string;
    leadA: string;
    leadItalic: string;
    leadB: string;
    summary: string;
  }
> = {
  engineer: {
    eyebrow: "AI / ML · EMBEDDED EDGE · FULL-STACK",
    leadA: "Engineering ",
    leadItalic: "intelligent",
    leadB: " systems from silicon to cloud.",
    summary:
      "B.Tech CSE (AI/ML) at NIST University (8.8/10 CGPA). I build real-time biomedical AI pipelines, ESP32 sensor hardware, and full-stack web & Kotlin platforms — 1st Place at Odisha AI Hackathon 2026.",
  },
  researcher: {
    eyebrow: "BIOMEDICAL SIGNALS · EDGE INFERENCE · HCI",
    leadA: "Investigating ",
    leadItalic: "biosignal",
    leadB: " AI & edge clinical hardware.",
    summary:
      "Lead ML & Signal Processing researcher on AURICARD (ear-centric PPG/ECG + IMU + thermal fusion) and NeuroSync BCI. Exploring candidate physiological features and low-power edge inference.",
  },
  recruiter: {
    eyebrow: "SHIPPED SYSTEMS · HACKATHON WINNER · 2026–27",
    leadA: "Shipping ",
    leadItalic: "award-winning",
    leadB: " AI & full-stack products.",
    summary:
      "Statewide 1st Place winner (₹37k) at Odisha AI Hackathon 2026, IIT Bhubaneswar TechZephyr 4.0 Grand Finalist, Ex-Intern at NALCO, and IEEE Student Branch Webmaster with 7 shipped systems.",
  },
};

const MARQUEE_ITEMS = [
  "BIOMEDICAL AI · PPG & ECG",
  "ESP32 EDGE HARDWARE",
  "PYTORCH & XGBOOST",
  "REACT · NEXT.JS · THREE.JS",
  "KOTLIN · JETPACK COMPOSE M3",
  "YOLO & OPENCV VISION",
  "IEEE WEBMASTER",
  "ODISHA AI 1ST PLACE · ₹37K",
];

const HERO_EASE = [0.16, 1, 0.3, 1] as const;

const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.72,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: HERO_EASE },
  },
};

const ribbonContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.04,
    },
  },
};

const ribbonCellVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.46, ease: HERO_EASE },
  },
};

const cardHoverLift = { y: -2 };
const cardHoverSpring = {
  type: "spring",
  stiffness: 420,
  damping: 24,
} as const;

export function HeroSection({
  persona,
  onOpenCv,
  onOpenCommandBar,
  onOpenLightbox,
}: HeroSectionProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const ctaRef = useRef<HTMLAnchorElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 260, damping: 20 });
  const sy = useSpring(my, { stiffness: 260, damping: 20 });

  const copy = PERSONA_COPY[persona];

  const handleMagneticMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!ctaRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    mx.set(offsetX);
    my.set(offsetY);
  };

  const handleMagneticLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="intro" className="relative pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 12-Col Split-Poster Hero */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Cols */}
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            {/* Pulsing Clinical-Teal Availability Badge */}
            <motion.div
              variants={heroItemVariants}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-teal)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-teal)]" />
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-wide text-[var(--accent-teal)]">
                Available for 2026–27 Research &amp; Engineering Roles
              </span>
            </motion.div>

            {/* Eyebrow */}
            <motion.p
              variants={heroItemVariants}
              className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]"
            >
              {copy.eyebrow}
            </motion.p>

            {/* Giant Masked Headline */}
            <motion.div variants={heroItemVariants} className="overflow-hidden">
              <motion.h1
                key={persona}
                initial={{ opacity: 0.4, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: HERO_EASE }}
                className="font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.04] tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem]"
              >
                {copy.leadA}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[var(--accent-signal)]">
                  {copy.leadItalic}
                </span>
                {copy.leadB}
              </motion.h1>
            </motion.div>

            {/* Concise Summary */}
            <motion.p
              variants={heroItemVariants}
              className="max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]"
            >
              {copy.summary}
            </motion.p>

            {/* Above-the-Fold Verified Affiliations & Recognition Strip */}
            <motion.div
              variants={heroItemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1"
            >
              <motion.a
                href="#experience"
                whileHover={cardHoverLift}
                transition={cardHoverSpring}
                className="flex items-center gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 hover:border-[var(--border-ink)] transition-colors"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-white p-1">
                  <img
                    src="/images/orgs/ieee.png"
                    alt="IEEE Student Branch"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                    Webmaster
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)] truncate">
                    IEEE Student Branch
                  </div>
                </div>
              </motion.a>

              <motion.a
                href="#experience"
                whileHover={cardHoverLift}
                transition={cardHoverSpring}
                className="flex items-center gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 hover:border-[var(--border-ink)] transition-colors"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[#0b2611] p-1">
                  <img
                    src="/images/orgs/rec.png"
                    alt="NIST Renewable Energy Club"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                    Technical Lead
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)] truncate">
                    NIST_REC Club
                  </div>
                </div>
              </motion.a>

              <motion.a
                href="#experience"
                whileHover={cardHoverLift}
                transition={cardHoverSpring}
                className="flex items-center gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 hover:border-[var(--border-ink)] transition-colors"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-white p-1">
                  <img
                    src="/images/orgs/nalco.png"
                    alt="NALCO"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                    Summer Intern
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)] truncate">
                    NALCO (Enterprise IT)
                  </div>
                </div>
              </motion.a>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              variants={heroItemVariants}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.a
                ref={ctaRef}
                href="#work"
                style={{ x: sx, y: sy }}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--ink-primary)] px-5 py-3 text-sm font-semibold text-[#F5F3EE] shadow-sm hover:bg-[var(--accent-signal)] transition-colors"
              >
                <span>Explore Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </motion.a>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-ink)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4 text-[var(--accent-signal)]" />
                <span>View CV</span>
              </button>

              <button
                type="button"
                onClick={onOpenCommandBar}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-4 py-3 font-[family-name:var(--font-mono)] text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <Command className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                <span>Quick Search / AI</span>
              </button>
            </motion.div>

            {/* Verified Social Cards (Prominent Bordered Style) */}
            <motion.div
              variants={heroItemVariants}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <motion.a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={cardHoverLift}
                transition={cardHoverSpring}
                className="inline-flex min-w-[148px] items-center justify-between gap-4 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-4 py-2.5 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-surface)]"
              >
                <span>GITHUB</span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
              </motion.a>

              <motion.a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={cardHoverLift}
                transition={cardHoverSpring}
                className="inline-flex min-w-[148px] items-center justify-between gap-4 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-4 py-2.5 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-surface)]"
              >
                <span>LINKEDIN</span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
              </motion.a>

              <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--ink-muted)] pl-1">
                {PROFILE.location}
              </span>
            </motion.div>
          </motion.div>

          {/* Right 5 Cols: Large Featured Portrait & Flippable Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 26,
              delay: 0.16,
            }}
            className="lg:col-span-5"
          >
            <div className="pass-scene mx-auto max-w-[430px]">
              <div className={`pass-body ${isFlipped ? "is-flipped" : ""}`}>
                {/* FRONT FACE */}
                <div className="pass-face card-washi light-border-beam rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 mb-4">
                    <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-wide text-[var(--ink-primary)]">
                      {PROFILE.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsFlipped(true)}
                      aria-pressed={isFlipped}
                      aria-label="Flip profile card to contact details"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[var(--ink-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                    >
                      <span>Contact Card</span>
                      <RotateCw className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Large Prominent Portrait */}
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: PROFILE.headshot,
                        caption: PROFILE.name,
                        subcaption: PROFILE.university,
                      })
                    }
                    aria-label="Enlarge Samay Sarthak Swain portrait"
                    className="group relative block aspect-square w-full overflow-hidden rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] cursor-pointer"
                  >
                    <Image
                      src={PROFILE.headshot}
                      alt="Samay Sarthak Swain"
                      width={520}
                      height={520}
                      priority
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#111114]/80 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-3 w-3" />
                      <span>Expand</span>
                    </span>
                  </button>

                  {/* Clear Role & University Strip */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[var(--accent-teal)]">
                        B.Tech CSE (AI/ML) · CGPA 8.8/10
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                        NIST University · IEEE Webmaster · REC Tech Lead
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--accent-signal-soft)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-[var(--accent-signal)]">
                      Batch 2024–28
                    </span>
                  </div>

                  {/* Verified Highlights & Core Focus Strip (replaces static diagram) */}
                  <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3.5 space-y-3">
                    <div className="grid grid-cols-3 divide-x divide-[var(--border-hairline)] text-center">
                      <a
                        href="#proof"
                        className="group px-2 transition-colors hover:bg-[var(--bg-surface)] rounded-l-md py-1"
                      >
                        <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[var(--accent-signal)] tabular">
                          1st · ₹37k
                        </p>
                        <p className="mt-0.5 text-[10px] font-medium text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] truncate">
                          Odisha AI &apos;26
                        </p>
                      </a>
                      <a
                        href="#proof"
                        className="group px-2 transition-colors hover:bg-[var(--bg-surface)] py-1"
                      >
                        <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[var(--ink-primary)] tabular">
                          Finalist
                        </p>
                        <p className="mt-0.5 text-[10px] font-medium text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] truncate">
                          IIT BBSR ML
                        </p>
                      </a>
                      <a
                        href="#work"
                        className="group px-2 transition-colors hover:bg-[var(--bg-surface)] rounded-r-md py-1"
                      >
                        <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[var(--accent-teal)] tabular">
                          7 Systems
                        </p>
                        <p className="mt-0.5 text-[10px] font-medium text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] truncate">
                          AI · IoT · Web
                        </p>
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--border-hairline)] pt-2.5">
                      {[
                        "Multimodal AI",
                        "Biomedical PPG/ECG",
                        "ESP32 Edge",
                        "Full-Stack",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium text-[var(--ink-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Metadata */}
                  <div className="mt-4 flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] text-[var(--ink-muted)]">
                    <span>STATUS: ACTIVE R&amp;D</span>
                    <span>BERHAMPUR, IN</span>
                  </div>
                </div>

                {/* BACK FACE */}
                <div className="pass-back card-washi rounded-xl p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                      <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-widest uppercase text-[var(--accent-signal)]">
                        CREDENTIALS // BACK
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsFlipped(false)}
                        aria-pressed={!isFlipped}
                        aria-label="Flip lab pass back to front"
                        className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-2 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-[var(--ink-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                      >
                        <span>FLIP</span>
                        <RotateCw className="h-3 w-3" />
                      </button>
                    </div>

                    <dl className="mt-4 space-y-2.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[var(--ink-muted)]">
                          Email
                        </dt>
                        <dd className="font-medium text-[var(--ink-primary)] truncate">
                          {PROFILE.email}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[var(--ink-muted)]">
                          Phone
                        </dt>
                        <dd className="font-[family-name:var(--font-mono)] font-medium text-[var(--ink-primary)] tabular">
                          {PROFILE.phone}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[var(--ink-muted)]">
                          Base
                        </dt>
                        <dd className="font-medium text-[var(--ink-primary)]">
                          Berhampur · NIST University
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-4">
                      <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        Core Domains
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {[
                          "Biomedical AI",
                          "Embedded IoT",
                          "Computer Vision",
                          "Full-Stack & Kotlin",
                        ].map((domain) => (
                          <span
                            key={domain}
                            className="rounded border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[var(--ink-secondary)]"
                          >
                            {domain}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[var(--border-ink)] bg-[var(--ink-primary)] px-3 py-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#F5F3EE] hover:bg-[var(--accent-signal)] hover:border-[var(--accent-signal)] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied Email</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Dark-Ink Kinetic Marquee Strip */}
      <div
        aria-hidden="true"
        className="mt-12 w-full overflow-hidden border-y border-[var(--border-ink)] bg-[var(--ink-primary)] py-2.5 text-[#F5F3EE]"
      >
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-4 px-4 font-[family-name:var(--font-mono)] text-xs font-medium tracking-widest uppercase whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-[var(--accent-signal)]">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Unified Architectural Telemetry Instrument Ribbon */}
      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-surface)] shadow-[4px_5px_0px_rgba(17,17,20,0.06)]">
          <motion.div
            variants={ribbonContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {HERO_KPIS.map((kpi) => (
              <motion.div
                key={kpi.index}
                variants={ribbonCellVariants}
                className={`relative p-5 sm:p-6 transition-colors hover:bg-[var(--bg-paper-elevated)] ${
                  kpi.accent ? "bg-[var(--accent-signal-soft)]/25" : ""
                }`}
              >
                {kpi.accent && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-[var(--accent-signal)]"
                  />
                )}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    {kpi.index}
                  </span>
                  {kpi.accent ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-signal)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                      VERIFIED WIN
                    </span>
                  ) : (
                    <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--ink-muted)]">
                      ◆
                    </span>
                  )}
                </div>
                <p
                  className={`mt-2.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight tabular sm:text-[26px] ${
                    kpi.accent
                      ? "text-[var(--accent-signal)]"
                      : "text-[var(--ink-primary)]"
                  }`}
                >
                  {kpi.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                  {kpi.label}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                  {kpi.subNote}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
