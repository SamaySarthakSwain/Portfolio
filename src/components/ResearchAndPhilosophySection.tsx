"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Compass,
  FlaskConical,
  GitCommitHorizontal,
  Layers,
} from "lucide-react";
import {
  ENGINEERING_METHODOLOGY,
  RESEARCH_DOMAINS,
} from "@/data/samay";

export default function ResearchAndPhilosophySection() {
  const [expandedIds, setExpandedIds] = useState<string[]>([
    "multimodal-ai",
    "biomed-dsp",
    "healthcare-ai",
  ]);

  const toggleDomain = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = expandedIds.length === RESEARCH_DOMAINS.length;

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(RESEARCH_DOMAINS.map((d) => d.id));
    }
  };

  return (
    <section id="research" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header + Expand All control */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-teal)]">
              03B // RESEARCH AGENDA &amp; ENGINEERING PROCESS
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Seven Research Directions &amp; Build Methodology
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
              Focused on multimodal artificial intelligence, physiological signal
              processing, and edge hardware co-design. Expand any domain to
              inspect active research themes.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)] sm:self-auto"
          >
            <Layers className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
            {allExpanded ? "Collapse All Domains" : "Expand All 7 Domains"}
          </button>
        </div>

        {/* 7 Research Domains Expandable Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_DOMAINS.map((domain, idx) => {
            const isOpen = expandedIds.includes(domain.id);
            const isSeventh = idx === RESEARCH_DOMAINS.length - 1;
            return (
              <motion.article
                key={domain.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className={`card-washi rounded-xl overflow-hidden transition-colors ${
                  isSeventh ? "md:col-span-2 lg:col-span-3" : ""
                } ${
                  isOpen
                    ? "border-[var(--accent-teal)]/45"
                    : "hover:border-[var(--border-strong)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleDomain(domain.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-3 p-5 text-left"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-teal)]">
                      <FlaskConical className="h-3 w-3" />
                      {domain.code}
                    </span>
                    <h3
                      className="mt-1 text-base font-bold text-[var(--ink-primary)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {domain.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {domain.summary}
                    </p>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[var(--accent-teal)]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)]"
                    >
                      <div className="space-y-3 p-4">
                        <div className="flex flex-wrap gap-1.5">
                          {domain.topics.map((topic) => (
                            <span
                              key={topic}
                              className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-primary)]"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 font-mono text-[11px]">
                          <span className="text-[var(--ink-muted)]">
                            ACTIVE IN
                          </span>
                          <span className="font-semibold text-[var(--accent-signal)]">
                            {domain.linkedProject}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        {/* 6-Step Engineering Methodology */}
        <div className="card-washi rounded-xl p-6 sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-[var(--accent-signal)]" />
              <h3
                className="text-xl font-bold text-[var(--ink-primary)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Engineering &amp; Research Workflow
              </h3>
            </div>
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              THINK · RESEARCH · ENGINEER · INNOVATE
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ENGINEERING_METHODOLOGY.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-4"
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="rounded bg-[var(--accent-signal-soft)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--accent-signal)]">
                    {item.step}
                  </span>
                  <GitCommitHorizontal className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                  <h4
                    className="text-sm font-bold text-[var(--ink-primary)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
