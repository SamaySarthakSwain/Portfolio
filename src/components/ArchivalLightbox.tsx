"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export interface LightboxItem {
  src: string;
  title: string;
  subtitle?: string;
}

interface ArchivalLightboxProps {
  items: LightboxItem[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function ArchivalLightbox({
  items,
  initialIndex,
  isOpen,
  onClose,
}: ArchivalLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      setZoom(1);
    }
  }, [initialIndex, isOpen]);

  const handlePrev = useCallback(() => {
    if (items.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    setZoom(1);
  }, [items.length]);

  const handleNext = useCallback(() => {
    if (items.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % items.length);
    setZoom(1);
  }, [items.length]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === "ArrowRight") handleNext();
      else if (e.key === "+" || e.key === "=") {
        setZoom((z) => Math.min(3.5, Number((z + 0.35).toFixed(2))));
      } else if (e.key === "-") {
        setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    setZoom((z) => Math.min(3.5, Math.max(1, Number((z + delta).toFixed(2)))));
  };

  const current = items[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
          >
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] px-4 py-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] font-semibold tabular text-[var(--ink-secondary)]">
                    {String(currentIndex + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
                  </span>
                  <h3
                    className="truncate text-sm font-bold text-[var(--ink-primary)] sm:text-base"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {current.title}
                  </h3>
                </div>
                {current.subtitle && (
                  <p className="mt-0.5 truncate font-mono text-[11px] text-[var(--ink-muted)]">
                    {current.subtitle}
                  </p>
                )}
              </div>

              {/* Zoom & Close Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))
                  }
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                  className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-40"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-mono text-xs tabular text-[var(--ink-secondary)]">
                  {zoom.toFixed(1)}×
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.min(3.5, Number((z + 0.35).toFixed(2))))
                  }
                  disabled={zoom >= 3.5}
                  aria-label="Zoom in"
                  className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-40"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close lightbox"
                  className="ml-1 rounded border border-[var(--border-ink)] bg-[var(--ink-primary)] p-1.5 text-white hover:opacity-90"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div
              onWheel={handleWheel}
              className="relative flex flex-1 items-center justify-center overflow-auto bg-[#F5F3EE] p-4 min-h-[320px] max-h-[76vh]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.title}
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: "center center",
                }}
                className="max-h-[68vh] w-auto max-w-full rounded border border-[var(--border-hairline)] object-contain shadow-md transition-transform duration-150 ease-out"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 p-2 text-[var(--ink-primary)] shadow-md hover:bg-[var(--bg-surface)]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 p-2 text-[var(--ink-primary)] shadow-md hover:bg-[var(--bg-surface)]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
