import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
  key?: string;
}

const ROTATING_WORDS = ["CGI & VFX", "PÓS-PRODUÇÃO", "ART DIRECTION", "LUMENN"];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const rafRef = useRef<number | null>(null);

  // Animate counter from 0 to 100 over exactly 2700ms
  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 2700;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      const currentCount = Math.floor(progress * 100);

      setCount(currentCount);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        // Delay by 400ms on complete, then call onComplete
        const timer = setTimeout(() => {
          onComplete();
        }, 400);
        return () => clearTimeout(timer);
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [onComplete]);

  // Cycle words every 900ms
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      id="loading-screen"
      className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-8 md:p-16 select-none"
    >
      {/* Top Left: Label with animation */}
      <div className="flex justify-between items-start">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-xs text-[#00D4F5] uppercase tracking-[0.3em] font-mono"
        >
          LUMENN MOOVIES PRODUTORA
        </motion.div>
        
        <div className="text-[10px] text-muted font-mono uppercase tracking-widest hidden sm:block">
          NELSON ANTONIO © 2026
        </div>
      </div>

      {/* Center: Rotating display words */}
      <div className="flex justify-center items-center h-1/3">
        <AnimatePresence mode="wait">
          <motion.div
            key={wordIndex}
            initial={{ y: 25, opacity: 0, filter: "blur(4px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: -25, opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase text-white text-center tracking-[-0.02em]"
          >
            {ROTATING_WORDS[wordIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom section: Counter and progress bar */}
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <div className="max-w-xs text-xs text-[#8BA8C4] leading-relaxed font-body">
            Desenvolvendo efeitos visuais extraordinários e direções artísticas de imersão total.
          </div>
          
          {/* Bottom Right: High-impact tabular counter */}
          <div className="text-7xl md:text-9xl lg:text-[10rem] font-display font-black text-white select-none tabular-nums leading-none tracking-[-0.04em]">
            {String(count).padStart(3, "0")}
          </div>
        </div>

        {/* Bottom Progress Bar */}
        <div className="relative w-full h-[3px] bg-cyan-border/20 overflow-hidden rounded-full">
          <div
            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-crimson to-cyan-holo h-full rounded-full origin-left transition-transform duration-100 ease-out"
            style={{
              width: "100%",
              transform: `scaleX(${count / 100})`,
              boxShadow: "0 0 12px rgba(0, 212, 245, 0.4)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
