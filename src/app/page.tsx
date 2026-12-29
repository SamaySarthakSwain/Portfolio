"use client";

import React, { useEffect, useState } from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { IntroCurtain } from "@/components/IntroCurtain";
import { WebGLShaderBackdrop } from "@/components/WebGLShaderBackdrop";
import { StickyHeader, PersonaMode } from "@/components/StickyHeader";
import { HeroSection } from "@/components/HeroSection";
import WorkIndexSection from "@/components/WorkIndexSection";
import { NeuralTopologySection } from "@/components/NeuralTopologySection";
import BentoLabSection from "@/components/BentoLabSection";
import ResearchAndPhilosophySection from "@/components/ResearchAndPhilosophySection";
import ExperienceAndProofSection from "@/components/ExperienceAndProofSection";
import {
  EvaluatorContactSection,
  ResumeDossierModal,
} from "@/components/EvaluatorContactAndCvModal";
import { AgentCommandBar } from "@/components/AgentCommandBar";
import { SupabaseAIAssistant } from "@/components/SupabaseAIAssistant";
import ArchivalLightbox from "@/components/ArchivalLightbox";
import { PROFILE } from "@/data/samay";

interface LightboxState {
  isOpen: boolean;
  items: { src: string; title: string; subtitle?: string }[];
  index: number;
}

export default function HomePage() {
  const [persona, setPersona] = useState<PersonaMode>("engineer");
  const [commandOpen, setCommandOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState>({
    isOpen: false,
    items: [],
    index: 0,
  });

  // Global ⌘K / Ctrl+K shortcut to open Command Bar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openLightbox = (
    items: { src: string; title: string; subtitle?: string }[],
    index = 0
  ) => {
    setLightbox({ isOpen: true, items, index });
  };

  return (
    <SmoothScrollProvider>
      <IntroCurtain />
      <div className="relative min-h-screen flex flex-col washi-noise-overlay">
        <WebGLShaderBackdrop />

        <StickyHeader
          persona={persona}
          onChangePersona={setPersona}
          onOpenCommandBar={() => setCommandOpen(true)}
          onOpenCv={() => setCvOpen(true)}
        />

        <main id="main-content" className="relative z-10 flex-1">
          <HeroSection
            persona={persona}
            onOpenCv={() => setCvOpen(true)}
            onOpenCommandBar={() => setCommandOpen(true)}
            onOpenLightbox={(payload) =>
              openLightbox(
                [
                  {
                    src: payload.src,
                    title: payload.caption,
                    subtitle: payload.subcaption,
                  },
                ],
                0
              )
            }
          />

          <WorkIndexSection />

          <NeuralTopologySection />

          <BentoLabSection />

          <ResearchAndPhilosophySection />

          <ExperienceAndProofSection
            onOpenLightbox={(items, idx) => openLightbox(items, idx)}
          />

          <EvaluatorContactSection onOpenCv={() => setCvOpen(true)} />
        </main>

        <footer className="relative z-10 border-t border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] pt-8 pb-20 md:pb-8 px-4 md:px-10 no-print">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 md:pr-32 font-mono text-xs text-[var(--ink-muted)]">
            <div className="flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 64 64"
                fill="none"
                className="h-6 w-6 shrink-0 rounded-md"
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
              <span>{PROFILE.name.toUpperCase()} · {PROFILE.motto.toUpperCase()}</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent-signal)] transition-colors"
              >
                GITHUB
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent-signal)] transition-colors"
              >
                LINKEDIN
              </a>
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="hover:text-[var(--accent-signal)] transition-colors"
              >
                ⌘K PALETTE
              </button>
            </div>
          </div>
        </footer>

        <AgentCommandBar
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
          onOpenCv={() => setCvOpen(true)}
          onOpenAiChat={() => setAiOpen(true)}
          onChangePersona={setPersona}
        />

        <SupabaseAIAssistant isOpen={aiOpen} onToggle={setAiOpen} />

        <ResumeDossierModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />

        <ArchivalLightbox
          isOpen={lightbox.isOpen}
          items={lightbox.items}
          initialIndex={lightbox.index}
          onClose={() => setLightbox((prev) => ({ ...prev, isOpen: false }))}
        />
      </div>
    </SmoothScrollProvider>
  );
}
