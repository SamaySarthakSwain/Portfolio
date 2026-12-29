"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Printer,
  Send,
  X,
} from "lucide-react";
import { EXPERIENCE, HACKATHONS, PROFILE, PROJECTS } from "@/data/samay";

const EVALUATOR_BRIEFS = [
  {
    id: "research",
    index: "01",
    title: "For Research Labs & Professors",
    tag: "Multimodal AI & Biomedical Signals",
    summary:
      "B.Tech CSE (AI/ML) Third-Year undergraduate (8.8/10 CGPA) building investigational hardware-software pipelines across PPG/ECG/motion sensor fusion and edge computer vision.",
    points: [
      "Lead ML & Signal Processing engineer on AURICARD (Team HEART) — 1st Place at Odisha AI Hackathon 2026 Grand Finale (₹25k + ₹12k).",
      "Clear scientific rigor: distinguishes investigational waveform hypotheses from clinically validated diagnostic biomarkers.",
      "Hands-on embedded acquisition across ESP32, MAX86150, BMI270, LM35, and BioAmp EXG Pill (NeuroSync BCI).",
    ],
  },
  {
    id: "recruiters",
    index: "02",
    title: "For AI / Full-Stack Engineering Recruiters",
    tag: "Production Systems & Ownership",
    summary:
      "Ships end-to-end systems from Kotlin/Jetpack Compose mobile clients and FastAPI/Node backends to React/Next.js + WebGL interfaces.",
    points: [
      "Industrial exposure at NALCO (Computer Systems Summer Intern, Jun 2026) + UI/UX Design Internship at MMG Graphics (2025).",
      "Territory Grid: MVVM Android app with Dagger Hilt, Firebase, MongoDB Atlas, Supabase, Node.js, and Sentry observability.",
      "IEEE Student Branch Webmaster & Renewable Energy Club Technical Lead at NIST University.",
    ],
  },
  {
    id: "founders",
    index: "03",
    title: "For Hackathon & Startup Collaborators",
    tag: "Rapid Prototyping (24h–36h)",
    summary:
      "Proven track record turning raw concepts into live, demonstrable hardware + AI prototypes under tight competition timelines.",
    points: [
      "IIT Bhubaneswar TechZephyr 4.0 Grand Finalist (both ML Hackathon & B-Plan tracks).",
      "Startup Odisha Campus HackFest 2026 Finalist & Odisha AI Symposium 1st Runner-Up (Let's Explore).",
      "Strong UI/UX craft — combines functional ML pipelines with editorial, high-craft web interfaces.",
    ],
  },
];

export const EvaluatorContactSection: React.FC<{ onOpenCv: () => void }> = ({
  onOpenCv,
}) => {
  const [openBrief, setOpenBrief] = useState<string>("research");
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`);
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        {/* Evaluator Brief Accordion */}
        <div className="mb-16">
          <span className="font-mono text-xs font-semibold text-[var(--accent-signal)] uppercase tracking-wider">
            06 // EVALUATOR BRIEF &amp; CONTACT
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-2 mb-6">
            For Admissions, Labs,{" "}
            <span className="font-serif italic font-normal text-[var(--accent-teal)]">
              Recruiters &amp; Builders
            </span>
          </h2>

          <div className="space-y-3">
            {EVALUATOR_BRIEFS.map((b) => {
              const isOpen = openBrief === b.id;
              return (
                <div key={b.id} className="card-washi overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenBrief(isOpen ? "" : b.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[var(--bg-paper-elevated)] transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-bold text-[var(--accent-signal)]">
                        {b.index}
                      </span>
                      <span className="font-display font-bold text-base md:text-lg text-[var(--ink-primary)]">
                        {b.title}
                      </span>
                      <span className="px-2.5 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] font-mono text-[11px] text-[var(--ink-secondary)]">
                        {b.tag}
                      </span>
                    </div>
                    <span
                      className={`w-7 h-7 border border-[var(--border-strong)] flex items-center justify-center font-mono text-sm font-bold shrink-0 ${
                        isOpen
                          ? "bg-[var(--accent-signal)] text-white border-[var(--accent-signal)]"
                          : "bg-white text-[var(--ink-primary)]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)]">
                      <p className="text-sm font-medium text-[var(--ink-primary)] mb-2.5">
                        {b.summary}
                      </p>
                      <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--ink-secondary)]">
                        {b.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Direct Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 card-washi p-6 md:p-8 space-y-5"
          >
            <div>
              <span className="font-mono text-xs font-semibold text-[var(--accent-teal)]">
                DIRECT CHANNELS
              </span>
              <h3 className="font-display text-2xl font-bold mt-1">
                Let&apos;s Build Something Meaningful.
              </h3>
              <p className="text-sm text-[var(--ink-secondary)] mt-2">
                Open for 2026–27 International Research Internships, AI/ML engineering roles,
                and collaborative hardware-software builds.
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 p-3 border border-[var(--border-strong)] bg-[var(--bg-paper-elevated)]">
              <div className="flex items-center gap-2 min-w-0">
                <Mail className="w-4 h-4 text-[var(--accent-signal)] shrink-0" />
                <span className="font-mono text-xs truncate">{PROFILE.email}</span>
              </div>
              <motion.button
                type="button"
                onClick={copyEmail}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 border border-[var(--border-hairline)] bg-white font-mono text-[11px] font-semibold transition-colors hover:border-[var(--ink-primary)] shrink-0"
              >
                {copied ? <Check className="w-3 h-3 text-[var(--accent-teal)]" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? "COPIED" : "COPY"}</span>
              </motion.button>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]">
              <Phone className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
              <span>{PROFILE.phone} · {PROFILE.location}</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] hover:border-[var(--ink-primary)] font-mono text-xs font-semibold"
              >
                <span>GITHUB</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] hover:border-[var(--ink-primary)] font-mono text-xs font-semibold"
              >
                <span>LINKEDIN</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenCv}
              className="w-full py-3 bg-[var(--ink-primary)] text-white hover:bg-[var(--accent-signal)] font-mono text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>OPEN PRINTABLE DOSSIER / CV</span>
            </button>
          </motion.div>

          {/* Right Postcard Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 card-washi p-6 md:p-8 space-y-4 relative"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
              <div>
                <span className="font-mono text-xs font-semibold text-[var(--accent-signal)]">
                  DIRECT MESSAGE
                </span>
                <h3 className="font-display text-xl font-bold mt-0.5">
                  Send a Message
                </h3>
              </div>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                BERHAMPUR · IN
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[11px] font-semibold">NAME</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Dr. / Recruiter / Founder"
                  className="px-3.5 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-paper-elevated)] text-sm focus:outline-none focus:border-[var(--accent-signal)]"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[11px] font-semibold">EMAIL</span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@organization.com"
                  className="px-3.5 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-paper-elevated)] text-sm focus:outline-none focus:border-[var(--accent-signal)]"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] font-semibold">MESSAGE</span>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share context about a research lab, internship, or collaboration..."
                className="px-3.5 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-paper-elevated)] text-sm focus:outline-none focus:border-[var(--accent-signal)]"
              />
            </label>

            <div className="flex items-center justify-between gap-4 pt-1">
              {sent ? (
                <span className="font-mono text-xs font-semibold text-[var(--accent-teal)]">
                  Mail draft opened — thank you!
                </span>
              ) : (
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  Opens your default mail client pre-addressed to Samay
                </span>
              )}
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="inline-flex cursor-pointer shrink-0 whitespace-nowrap items-center gap-2 px-5 sm:px-6 py-3 bg-[var(--accent-signal)] hover:bg-[var(--accent-signal-hover)] text-white font-mono text-xs font-semibold transition-colors"
              >
                <span>SEND NOTE</span>
                <Send className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export const ResumeDossierModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="resume-dossier-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Printable Curriculum Vitae"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111114]/60 backdrop-blur-sm no-print"
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[var(--border-ink)] p-6 md:p-10 shadow-2xl print-only-cv"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[var(--border-hairline)] no-print">
              <span className="font-mono text-xs font-semibold text-[var(--accent-signal)]">
                PRINTABLE ACADEMIC &amp; ENGINEERING DOSSIER
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--accent-signal)] text-white font-mono text-xs font-semibold hover:bg-[var(--accent-signal-hover)]"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>PRINT / SAVE PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV modal"
                  className="w-9 h-9 border border-[var(--border-ink)] flex items-center justify-center hover:bg-[var(--ink-primary)] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Sheet Content */}
            <div className="space-y-6 text-[var(--ink-primary)]">
              <div className="border-b-2 border-[var(--ink-primary)] pb-4">
                <h2 className="font-display text-3xl font-bold">{PROFILE.name}</h2>
                <p className="text-sm font-semibold text-[var(--accent-signal)] mt-1">
                  {PROFILE.role}
                </p>
                <p className="font-mono text-xs text-[var(--ink-muted)] mt-2">
                  {PROFILE.email} · {PROFILE.phone} · {PROFILE.location} · CGPA {PROFILE.cgpa}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs font-bold uppercase text-[var(--accent-signal)] mb-2">
                  Education
                </h3>
                <p className="text-sm">
                  <strong>{PROFILE.university}</strong> — CGPA: <strong>{PROFILE.cgpa}</strong>
                </p>
                <p className="text-xs text-[var(--ink-secondary)] mt-0.5">{PROFILE.school}</p>
              </div>

              <div>
                <h3 className="font-mono text-xs font-bold uppercase text-[var(--accent-signal)] mb-2">
                  Experience &amp; Leadership
                </h3>
                <ul className="space-y-2 text-sm">
                  {EXPERIENCE.map((e) => (
                    <li key={e.index}>
                      <strong>{e.role}</strong> — {e.org} ({e.period})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs font-bold uppercase text-[var(--accent-signal)] mb-2">
                  Selected Projects
                </h3>
                <ul className="space-y-2 text-sm">
                  {PROJECTS.slice(0, 5).map((p) => (
                    <li key={p.id}>
                      <strong>{p.title}:</strong> {p.result}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs font-bold uppercase text-[var(--accent-signal)] mb-2">
                  Honors &amp; Hackathons
                </h3>
                <ul className="space-y-1.5 text-sm">
                  {HACKATHONS.slice(0, 4).map((h) => (
                    <li key={h.title}>
                      <strong>[{h.badge}]</strong> {h.title} — {h.org}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
