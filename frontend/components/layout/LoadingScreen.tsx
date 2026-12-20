"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const WORDS = ["CGI & VFX", "POS-PRODUCAO", "ART DIRECTION", "LUMENN"];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const countRef = useRef<HTMLParagraphElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      onComplete();
      return;
    }

    const duration = 900;
    const startTime = Date.now();
    let raf: number;
    let doneTimer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(progress * 100);

      if (countRef.current) countRef.current.textContent = String(value);
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        doneTimer = setTimeout(onComplete, 150);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [onComplete, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 300);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  return (
    <div
      role="status"
      aria-label="Carregando portfólio"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg"
    >
      <div className="text-center space-y-8">
        <AnimatePresence mode="wait">
          <motion.p
            key={wordIndex}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="text-xs font-mono tracking-[0.3em] text-cyan-holo uppercase"
          >
            {WORDS[wordIndex]}
          </motion.p>
        </AnimatePresence>

        <div className="w-64 h-[2px] bg-stroke/30 rounded-full overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full origin-left accent-gradient rounded-full will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        <p ref={countRef} className="text-6xl font-display tracking-[-0.02em] text-white tabular-nums">
          0
        </p>
      </div>
    </div>
  );
}
