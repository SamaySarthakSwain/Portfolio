"use client";

import React, { useEffect, useState } from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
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
              <span className="px-2 py-0.5 bg-[var(--ink-primary)] text-white font-semibold">
                {PROFILE.shortCode}
              </span>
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
