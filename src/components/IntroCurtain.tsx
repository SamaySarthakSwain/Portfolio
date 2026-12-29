"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * Fast (~0.95s), non-blocking architectural monogram intro curtain.
 * Splits upward cleanly into the Light-Theme Archival Paper Hero.
 */
export function IntroCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 920);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        setVisible(false);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="archival-intro-curtain"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.62, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={() => setVisible(false)}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#111114] px-6 text-[#F5F3EE] select-none no-print"
        >
          {/* Subtle architectural blueprint grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(245,243,238,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,243,238,0.08) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Animated Geometric S Monogram */}
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              fill="none"
              className="h-16 w-16 mb-5"
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="16"
                fill="#18181D"
                stroke="rgba(245,243,238,0.18)"
                strokeWidth="1.5"
              />
              <motion.path
                d="M43 20C43 16.5 39.2 14 33.2 14C26.2 14 21 17.6 21 22.8C21 28.4 26.8 30.4 33 32"
                stroke="#F5F3EE"
                strokeWidth="5.6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
              <motion.path
                d="M21 44C21 47.5 24.8 50 30.8 50C37.8 50 43 46.4 43 41.2C43 35.6 37.2 33.6 31 32"
                stroke="#0D6E6B"
                strokeWidth="5.6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              />
              <motion.circle
                cx="45.5"
                cy="18.5"
                r="4.5"
                fill="#C43800"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 22,
                  delay: 0.25,
                }}
              />
            </motion.svg>

            {/* Name & Domain Calibration */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.15 }}
              className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[#F5F3EE] sm:text-2xl"
            >
              Samay Sarthak Swain
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.24 }}
              className="mt-1.5 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.22em] uppercase text-[#9C988D]"
            >
              AI / ML · EMBEDDED EDGE · FULL-STACK
            </motion.p>

            {/* Calibrated Signal Bar */}
            <div className="mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#0D6E6B] to-[#C43800]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
