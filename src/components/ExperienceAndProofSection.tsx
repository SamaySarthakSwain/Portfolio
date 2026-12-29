"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  BookOpen,
  Briefcase,
  Camera,
  ChevronDown,
  FileCheck2,
  GraduationCap,
  MapPin,
  Maximize2,
  Trophy,
} from "lucide-react";
import {
  ACADEMIC_COURSEWORK,
  CERTIFICATES,
  EVENT_PHOTOS,
  EXPERIENCE,
  HACKATHONS,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/samay";
import type { LightboxItem } from "./ArchivalLightbox";

interface ExperienceAndProofSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

export default function ExperienceAndProofSection({
  onOpenLightbox,
}: ExperienceAndProofSectionProps) {
  const [openExpIndex, setOpenExpIndex] = useState<string | null>("EXP // 01");
  const [courseworkOpen, setCourseworkOpen] = useState(true);
  const [pressedSkill, setPressedSkill] = useState<string | null>(null);

  const photoLightboxItems: LightboxItem[] = EVENT_PHOTOS.map((p) => ({
    src: p.src,
    title: p.caption,
    subtitle: p.event,
  }));

  const certLightboxItems: LightboxItem[] = CERTIFICATES.map((c) => ({
    src: c.image,
    title: c.title,
    subtitle: c.org,
  }));

  return (
    <>
      {/* 04 // EXPERIENCE, EDUCATION & SKILLS */}
      <section id="experience" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-cobalt)]">
              04 // EXPERIENCE &amp; CAPABILITIES
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Internships, Leadership &amp; Technical Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Experience Ledger (8 cols) */}
            <div className="lg:col-span-8 space-y-3">
              {EXPERIENCE.map((exp, idx) => (
                <motion.article
                  key={exp.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="card-washi rounded-xl p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      {exp.org.includes("NALCO") && (
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-white p-1">
                          <img src="/images/orgs/nalco.png" alt="NALCO" className="h-full w-full object-contain" />
                        </span>
                      )}
                      {exp.org.includes("IEEE") && (
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-white p-1">
                          <img src="/images/orgs/ieee.png" alt="IEEE" className="h-full w-full object-contain" />
                        </span>
                      )}
                      {exp.org.includes("REC") && (
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[#0b2611] p-1">
                          <img src="/images/orgs/rec.png" alt="NIST REC" className="h-full w-full object-contain" />
                        </span>
                      )}
                      {!exp.org.includes("NALCO") && !exp.org.includes("IEEE") && !exp.org.includes("REC") && (
                        <span className="mt-1 font-mono text-[11px] font-bold text-[var(--accent-cobalt)]">
                          {exp.index}
                        </span>
                      )}
                      <div>
                        <h3
                          className="text-base font-bold text-[var(--ink-primary)] sm:text-lg"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-[var(--ink-secondary)]">
                          {exp.org}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                        {exp.type}
                      </span>
                      <span className="font-mono text-xs tabular text-[var(--ink-muted)]">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1.5 border-t border-[var(--border-hairline)] pt-3">
                    {exp.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-sm text-[var(--ink-secondary)]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-cobalt)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1 font-mono text-[11px] text-[var(--ink-muted)]">
                      <MapPin className="h-3 w-3" />
                      <span>{exp.location}</span>
                    </div>

                    {(exp.highlights || exp.tools) && (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenExpIndex((prev) =>
                            prev === exp.index ? null : exp.index
                          )
                        }
                        aria-expanded={openExpIndex === exp.index}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent-cobalt)] hover:underline"
                      >
                        {openExpIndex === exp.index
                          ? "Hide Details"
                          : "Expand Details"}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            openExpIndex === exp.index ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  <AnimatePresence initial={false}>
                    {openExpIndex === exp.index && (exp.highlights || exp.tools) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 space-y-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-3.5">
                          {exp.highlights && (
                            <ul className="space-y-1.5">
                              {exp.highlights.map((h) => (
                                <li
                                  key={h}
                                  className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink-secondary)]"
                                >
                                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-teal)]" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {exp.tools && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {exp.tools.map((t) => (
                                <span
                                  key={t}
                                  className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-primary)]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              ))}
            </div>

            {/* Education Card (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="card-washi rounded-xl p-6">
                <div className="mb-4 flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-[var(--accent-signal)]" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    EDUCATION // ACADEMIC RECORD
                  </span>
                </div>

                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-4">
                  <p className="font-mono text-[11px] font-semibold text-[var(--accent-signal)]">
                    B.TECH · COMPUTER SCIENCE &amp; ENG.
                  </p>
                  <h3
                    className="mt-1 text-lg font-bold text-[var(--ink-primary)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    NIST University
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    Specialization in AI &amp; Machine Learning (2024–2028)
                  </p>
                  <div className="mt-3 inline-flex items-baseline gap-1.5 rounded border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] px-2.5 py-1">
                    <span className="font-mono text-xs text-[var(--accent-teal)]">
                      CGPA
                    </span>
                    <span className="font-mono text-sm font-bold tabular text-[var(--accent-teal)]">
                      {PROFILE.cgpa}
                    </span>
                  </div>
                </div>

                <div className="mt-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-4">
                  <p className="font-mono text-[11px] font-semibold text-[var(--ink-muted)]">
                    HIGHER SECONDARY &amp; MATRICULATION
                  </p>
                  <h4
                    className="mt-1 text-base font-bold text-[var(--ink-primary)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    KC Public School
                  </h4>
                  <p className="mt-1 font-mono text-xs tabular text-[var(--ink-secondary)]">
                    Class XII: 80% · Class X: 93%
                  </p>
                </div>

                <div className="mt-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] p-4">
                  <button
                    type="button"
                    onClick={() => setCourseworkOpen((prev) => !prev)}
                    aria-expanded={courseworkOpen}
                    className="flex w-full items-center justify-between text-left"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent-cobalt)]">
                      <BookOpen className="h-3.5 w-3.5" />
                      CORE COURSEWORK ({ACADEMIC_COURSEWORK.length})
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-200 ${
                        courseworkOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {courseworkOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {ACADEMIC_COURSEWORK.map((course) => (
                            <span
                              key={course}
                              className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-4 font-mono text-xs text-[var(--ink-muted)]">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Skill Matrix */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.code} className="card-washi rounded-xl p-5">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-teal)]">
                  {group.code}
                </p>
                <h3
                  className="mt-1 mb-1.5 text-base font-bold text-[var(--ink-primary)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {group.title}
                </h3>
                {group.context && (
                  <p className="mb-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {group.context}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const isPressed = pressedSkill === item;
                    return (
                      <motion.button
                        key={item}
                        type="button"
                        onClick={() =>
                          setPressedSkill((prev) => (prev === item ? null : item))
                        }
                        whileHover={{ y: -2 }}
                        whileTap={{ y: 2 }}
                        transition={{ type: "spring", stiffness: 520, damping: 28 }}
                        className={`cursor-pointer select-none rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                          isPressed
                            ? "border-[var(--accent-signal)] border-b-2 bg-[var(--accent-signal-soft)] text-[var(--accent-signal)] shadow-none translate-y-[1px]"
                            : "border-[var(--border-hairline)] border-b-[3px] border-b-[var(--border-strong)] bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] shadow-[0_1px_0_rgba(17,17,20,0.06)] hover:border-[var(--border-ink)] hover:bg-[var(--bg-surface)]"
                        }`}
                      >
                        {item}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 // HACKATHONS, EVENT GALLERY & VERIFIED CERTIFICATES */}
      <section id="proof" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Hackathon Victory Ledger */}
          <div>
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-signal)]">
                  05 // VERIFIED PROOF &amp; FIELD RECORD
                </p>
                <h2
                  className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Hackathon Victory Ledger
                </h2>
              </div>
              <Trophy className="hidden sm:block h-7 w-7 text-[var(--accent-signal)]" />
            </div>

            {/* Archival Editorial Ledger Table */}
            <div className="overflow-hidden rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-surface)] shadow-[4px_5px_0px_rgba(17,17,20,0.06)]">
              <div className="hidden md:grid md:grid-cols-12 gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                <span className="col-span-3">Distinction &amp; Date</span>
                <span className="col-span-4">Competition &amp; Venue</span>
                <span className="col-span-5">System &amp; Verified Outcome</span>
              </div>

              <div className="divide-y divide-[var(--border-hairline)]">
                {HACKATHONS.map((hack, idx) => (
                  <motion.div
                    key={hack.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.36,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`relative grid grid-cols-1 gap-3 p-5 sm:px-6 md:grid-cols-12 md:items-start md:gap-4 transition-colors duration-200 hover:bg-[var(--bg-paper-elevated)] ${
                      hack.highlight ? "bg-[var(--accent-signal-soft)]/15" : ""
                    }`}
                  >
                    {hack.highlight && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-1 bg-[var(--accent-signal)]"
                      />
                    )}

                    {/* Col 1: Badge & Date */}
                    <div className="md:col-span-3 space-y-1.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider ${
                          hack.highlight
                            ? "bg-[var(--accent-signal)] text-white"
                            : "bg-[var(--bg-subtle)] text-[var(--ink-secondary)]"
                        }`}
                      >
                        <Award className="h-3 w-3" />
                        {hack.badge}
                      </span>
                      <p className="font-mono text-[11px] tabular text-[var(--ink-muted)]">
                        0{idx + 1} · {hack.date}
                      </p>
                    </div>

                    {/* Col 2: Title & Org */}
                    <div className="md:col-span-4">
                      <h3
                        className="text-base font-bold text-[var(--ink-primary)]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {hack.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                        {hack.org}
                      </p>
                    </div>

                    {/* Col 3: Detail & Impact */}
                    <div className="md:col-span-5 space-y-1">
                      <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {hack.detail}
                      </p>
                      {hack.impact && (
                        <p className="font-mono text-[11px] leading-relaxed text-[var(--accent-teal)]">
                          → {hack.impact}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Event Photo Masonry */}
          <div>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Camera className="h-5 w-5 text-[var(--accent-teal)]" />
                <h3
                  className="text-2xl font-bold text-[var(--ink-primary)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Event &amp; Competition Archive ({EVENT_PHOTOS.length})
                </h3>
              </div>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                Click any photo to inspect
              </span>
            </div>

            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 space-y-4">
              {EVENT_PHOTOS.map((photo, idx) => (
                <motion.button
                  key={photo.src}
                  type="button"
                  onClick={() => onOpenLightbox(photoLightboxItems, idx)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.38,
                    delay: (idx % 3) * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-left shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-[var(--border-strong)] hover:shadow-md"
                >
                  <div className="relative overflow-hidden bg-[var(--bg-subtle)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-black/65 p-1.5 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-3.5 transition-colors duration-200 group-hover:bg-[var(--bg-paper-elevated)]">
                    <p className="text-xs font-semibold text-[var(--ink-primary)] leading-snug transition-colors duration-200 group-hover:text-[var(--accent-teal)]">
                      {photo.caption}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)] transition-colors duration-200 group-hover:text-[var(--ink-secondary)]">
                      {photo.event}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Verified Certificates Grid */}
          <div>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="h-5 w-5 text-[var(--accent-cobalt)]" />
                <h3
                  className="text-2xl font-bold text-[var(--ink-primary)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Verified Certificates ({CERTIFICATES.length})
                </h3>
              </div>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                Zoomable archival view
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATES.map((cert, idx) => (
                <motion.button
                  key={cert.image}
                  type="button"
                  onClick={() => onOpenLightbox(certLightboxItems, idx)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.38,
                    delay: (idx % 3) * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="card-washi group cursor-pointer overflow-hidden rounded-xl text-left"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-paper-elevated)] border-b border-[var(--border-hairline)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-black/65 p-1.5 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-4 transition-colors duration-200 group-hover:bg-[var(--bg-paper-elevated)]">
                    <h4
                      className="text-sm font-bold text-[var(--ink-primary)] transition-colors duration-200 group-hover:text-[var(--accent-cobalt)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {cert.title}
                    </h4>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-muted)] transition-colors duration-200 group-hover:text-[var(--ink-secondary)]">
                      {cert.org}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
