"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Command,
  CornerDownLeft,
  FileText,
  Layers,
  Search,
  Sparkles,
  Terminal,
  UserCheck,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/samay";

export type PersonaMode = "engineer" | "researcher" | "recruiter";

interface AgentCommandBarProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCv: () => void;
  onOpenAiChat: () => void;
  onChangePersona: (p: PersonaMode) => void;
}

interface ActionEntry {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  shortcut?: string;
  icon: React.ReactNode;
  run: () => void;
}

export const AgentCommandBar: React.FC<AgentCommandBarProps> = ({
  isOpen,
  onClose,
  onOpenCv,
  onOpenAiChat,
  onChangePersona,
}) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      const id = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(id);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const jumpTo = (hash: string) => {
    onClose();
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const actions: ActionEntry[] = [
    {
      id: "ai-chat",
      group: "AI Assistant",
      title: "Ask Samay's AI Assistant",
      subtitle: "Live streaming Q&A on projects, hardware & hackathons",
      shortcut: "AI",
      icon: <Sparkles className="w-4 h-4 text-[var(--accent-signal)]" />,
      run: () => {
        onClose();
        onOpenAiChat();
      },
    },
    {
      id: "open-cv",
      group: "Dossier",
      title: "Open Printable CV / Dossier Modal",
      subtitle: "8.8/10 CGPA · NALCO · IEEE · 7 Systems · Save as PDF",
      shortcut: "CV",
      icon: <FileText className="w-4 h-4 text-[var(--accent-teal)]" />,
      run: () => {
        onClose();
        onOpenCv();
      },
    },
    {
      id: "persona-eng",
      group: "Persona Mode",
      title: "Switch Mode: Engineer",
      subtitle: "Emphasize codebases, ESP32/Kotlin/FastAPI & CLI Lab",
      icon: <Terminal className="w-4 h-4 text-[var(--ink-primary)]" />,
      run: () => {
        onChangePersona("engineer");
        onClose();
      },
    },
    {
      id: "persona-res",
      group: "Persona Mode",
      title: "Switch Mode: Researcher",
      subtitle: "Emphasize AURICARD, biomedical signal processing & topology",
      icon: <Layers className="w-4 h-4 text-[var(--accent-teal)]" />,
      run: () => {
        onChangePersona("researcher");
        onClose();
      },
    },
    {
      id: "persona-rec",
      group: "Persona Mode",
      title: "Switch Mode: Recruiter",
      subtitle: "Emphasize 1st Place wins, internships & verified credentials",
      icon: <UserCheck className="w-4 h-4 text-[var(--accent-cobalt)]" />,
      run: () => {
        onChangePersona("recruiter");
        onClose();
      },
    },
    ...PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      title: `${p.index} · ${p.title}`,
      subtitle: p.subtitle,
      icon: <CornerDownLeft className="w-3.5 h-3.5 text-[var(--ink-muted)]" />,
      run: () => jumpTo("#work"),
    })),
    {
      id: "nav-topology",
      group: "Navigation",
      title: "02 · Neural & Hardware Topology",
      subtitle: "Interactive 4-layer system architecture",
      icon: <Layers className="w-3.5 h-3.5 text-[var(--accent-teal)]" />,
      run: () => jumpTo("#topology"),
    },
    {
      id: "nav-lab",
      group: "Navigation",
      title: "03 · Engineering Lab & Terminal",
      subtitle: "Live PPG Filter Sandbox, CLI Shell & GitHub Heatmap",
      icon: <Terminal className="w-3.5 h-3.5 text-[var(--ink-primary)]" />,
      run: () => jumpTo("#lab"),
    },
    {
      id: "nav-proof",
      group: "Navigation",
      title: "05 · Hackathons, Photos & Certificates",
      subtitle: "₹37k Odisha AI win, IIT Bhubaneswar & 6 verified certs",
      icon: <CornerDownLeft className="w-3.5 h-3.5 text-[var(--accent-signal)]" />,
      run: () => jumpTo("#proof"),
    },
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? actions.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.subtitle.toLowerCase().includes(q) ||
          a.group.toLowerCase().includes(q)
      )
    : actions;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Agent Command Bar"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111114]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl overflow-hidden border border-[var(--border-ink)] bg-[var(--bg-surface)] shadow-[8px_10px_0px_rgba(17,17,20,0.14)]"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)]">
              <Search className="w-4 h-4 text-[var(--accent-signal)] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, switch persona, open CV, or ask AI..."
                className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command bar"
                className="inline-flex items-center gap-1 px-2 py-1 border border-[var(--border-hairline)] bg-white font-mono text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <X className="w-3.5 h-3.5" />
                <span>ESC</span>
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-[var(--border-hairline)]/60">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--ink-muted)]">
                  No matching commands. Try &ldquo;AURICARD&rdquo;, &ldquo;CV&rdquo;, or &ldquo;AI&rdquo;.
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.run}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[var(--bg-paper)] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] flex items-center justify-center shrink-0">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-signal)]">
                          {item.group}
                        </div>
                        <div className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-[var(--ink-muted)] truncate">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                    {item.shortcut && (
                      <kbd className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] font-mono text-[10px] font-semibold text-[var(--ink-primary)] shrink-0">
                        {item.shortcut}
                      </kbd>
                    )}
                  </button>
                ))
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2 border-t border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] font-mono text-[11px] text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Command className="w-3 h-3" /> Quick Portfolio Search &amp; Actions
              </span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
