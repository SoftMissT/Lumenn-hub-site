'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface LoadingScreenProps {
    onComplete: () => void;
}

const WORDS = ['VFX & CGI', 'Criar', 'Inspirar'];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
    const [count, setCount] = useState(0);
    const [wordIndex, setWordIndex] = useState(0);
    const shouldReduceMotion = useReducedMotion();
    const completedRef = useRef(false);

    useEffect(() => {
        if (shouldReduceMotion) {
            onComplete();
            return;
        }

        const duration = 2200;
        const startTime = performance.now();
        let raf: number;
        let doneTimer: ReturnType<typeof setTimeout>;

        const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const value = Math.floor(progress * 100);
            setCount(value);

            if (progress < 1) {
                raf = requestAnimationFrame(tick);
            } else if (!completedRef.current) {
                completedRef.current = true;
                doneTimer = setTimeout(onComplete, 350);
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
        }, 750);
        return () => clearInterval(interval);
    }, [shouldReduceMotion]);

    return (
        <div
            role="status"
            aria-label="Carregando portfólio Lumenn Moovies"
            className="fixed inset-0 z-9999 bg-bg plum-atmosphere flex flex-col justify-between p-6 md:p-10"
        >
            {/* Top-left label */}
            <motion.div
                initial={{ y: -16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                className="flex items-center justify-between"
            >
                <span className="text-xs font-mono text-text-secondary uppercase tracking-[0.3em]">
                    Lumenn Moovies · Portfolio
                </span>
                <span className="text-[11px] font-mono text-neon-green tracking-[0.2em]">
                    HUD // INIT
                </span>
            </motion.div>

            {/* Center rotating Instrument Serif italic words */}
            <div className="flex-1 flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={wordIndex}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -18 }}
                        transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                        className="text-5xl md:text-6xl lg:text-7xl font-display italic text-white/90"
                    >
                        {WORDS[wordIndex]}
                    </motion.p>
                </AnimatePresence>
            </div>

            {/* Bottom-right tabular counter + #E50914 progress bar */}
            <div className="space-y-4">
                <div className="flex justify-end">
                    <p className="text-6xl md:text-8xl lg:text-9xl font-display text-white tabular-nums leading-none">
                        {String(count).padStart(3, '0')}
                    </p>
                </div>
                <div className="w-full h-0.75 bg-stroke overflow-hidden">
                    <div
                        className="h-full w-full origin-left bg-[#E50914] will-change-transform"
                        style={{
                            transform: `scaleX(${count / 100})`,
                            boxShadow: '0 0 10px rgba(229, 9, 20, 0.45)',
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
