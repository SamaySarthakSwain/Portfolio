"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Command, FileText, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/samay";

export type PersonaMode = "engineer" | "researcher" | "recruiter";

export interface StickyHeaderProps {
  persona: PersonaMode;
  onChangePersona: (persona: PersonaMode) => void;
  onOpenCommandBar: () => void;
  onOpenCv: () => void;
}

const SECTIONS = [
  { id: "intro", label: "Overview" },
  { id: "work", label: "01 Projects" },
  { id: "topology", label: "02 Architecture" },
  { id: "lab", label: "03 Signal Lab" },
  { id: "experience", label: "04 Experience" },
  { id: "proof", label: "05 Awards & Certs" },
  { id: "contact", label: "06 Contact" },
] as const;

const NAV_LINKS = [
  { href: "#work", label: "Projects" },
  { href: "#topology", label: "Architecture" },
  { href: "#lab", label: "Signal Lab" },
  { href: "#experience", label: "Experience" },
  { href: "#proof", label: "Awards" },
] as const;

const PERSONA_OPTIONS: { id: PersonaMode; label: string }[] = [
  { id: "engineer", label: "Engineer" },
  { id: "researcher", label: "Researcher" },
  { id: "recruiter", label: "Recruiter" },
];

export function StickyHeader({
  persona,
  onChangePersona,
  onOpenCommandBar,
  onOpenCv,
}: StickyHeaderProps) {
  const [activeSection, setActiveSection] = useState<string>("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const activeSectionRef = useRef<string>("Overview");

  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    const updateScrollMetrics = () => {
      ticking = false;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const ratio = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      const probeY = window.innerHeight * 0.3;
      let currentLabel: string = SECTIONS[0].label;

      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          currentLabel = sec.label;
        }
      }

      if (currentLabel !== activeSectionRef.current) {
        activeSectionRef.current = currentLabel;
        setActiveSection(currentLabel);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(updateScrollMetrics);
      }
    };

    updateScrollMetrics();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F5F3EE]/90 backdrop-blur-md border-b border-[var(--border-ink)] no-print">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Badge + Name + Live Scroll-Spy Pill */}
        <div className="flex min-w-0 items-center gap-2.5">
          <a
            href="#intro"
            className="flex items-center gap-2.5 text-[var(--ink-primary)] hover:opacity-85 transition-opacity"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              fill="none"
              className="h-7 w-7 shrink-0 rounded-lg shadow-xs"
              aria-hidden="true"
            >
              <rect width="64" height="64" rx="16" fill="#111114" />
              <path
                d="M43 20C43 16.5 39.2 14 33.2 14C26.2 14 21 17.6 21 22.8C21 28.4 26.8 30.4 33 32"
                stroke="#F5F3EE"
                strokeWidth="5.6"
                strokeLinecap="round"
              />
              <path
                d="M21 44C21 47.5 24.8 50 30.8 50C37.8 50 43 46.4 43 41.2C43 35.6 37.2 33.6 31 32"
                stroke="#0D6E6B"
                strokeWidth="5.6"
                strokeLinecap="round"
              />
              <circle cx="45.5" cy="18.5" r="4.5" fill="#C43800" />
            </svg>
            <span className="hidden sm:inline font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight truncate">
              {PROFILE.name}
            </span>
          </a>

          <span
            aria-live="polite"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[var(--ink-secondary)] tabular"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-teal)]" />
            {activeSection}
          </span>
        </div>

        {/* Center: Compact Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 text-xs font-medium text-[var(--ink-secondary)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[var(--ink-primary)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Persona Switcher + CmdK + View CV + Mobile Toggle */}
        <div className="flex items-center gap-2">
          {/* Persona Mode Switcher */}
          <div
            role="group"
            aria-label="View persona mode"
            className="hidden md:flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-0.5"
          >
            {PERSONA_OPTIONS.map((opt) => {
              const isActive = persona === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangePersona(opt.id)}
                  aria-pressed={isActive}
                  className={`relative rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[var(--ink-primary)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="persona-active-pill"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 450, damping: 34, mass: 0.8 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCommandBar}
            aria-label="Open AI Command Bar"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Command className="h-3 w-3 text-[var(--ink-muted)]" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-signal)] hover:bg-[var(--accent-signal-hover)] px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>View CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex xl:hidden items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 text-[var(--ink-primary)] hover:border-[var(--border-strong)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden overflow-hidden border-t border-[var(--border-hairline)] bg-[#F5F3EE]"
          >
            <div className="mx-auto max-w-7xl space-y-4 px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Active Section: {activeSection}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--ink-secondary)]">
                  {PROFILE.name}
                </span>
              </div>

              <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                >
                  Contact
                </a>
              </nav>

              <div className="space-y-2">
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Persona Mode
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {PERSONA_OPTIONS.map((opt) => {
                    const isActive = persona === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangePersona(opt.id)}
                        aria-pressed={isActive}
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[#F5F3EE]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCv();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-[var(--accent-signal)] px-3 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>View CV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommandBar();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 font-[family-name:var(--font-mono)] text-xs font-medium text-[var(--ink-primary)] cursor-pointer"
                >
                  <Command className="h-3.5 w-3.5" />
                  <span>Ask AI</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom 2px Hairline Scroll Progress Bar */}
      <div className="relative h-[2px] w-full bg-[var(--border-hairline)]/40">
        <div
          ref={progressRef}
          aria-hidden="true"
          className="h-full w-full origin-left bg-[var(--accent-signal)]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>
  );
}
