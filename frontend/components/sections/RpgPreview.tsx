'use client';

import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { Dices, Play } from 'lucide-react';

export default function RpgPreview() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="relative w-full py-16 md:py-24 px-4 md:px-10 bg-bg/40 backdrop-blur-[2px]">
            <div className="max-w-360 mx-auto">
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                    className="rounded-xl bg-surface/85 backdrop-blur-sm border border-stroke p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
                >
                    <div className="flex items-start gap-5">
                        <div className="w-14 h-14 rounded-lg bg-plum-elevated border border-stroke flex items-center justify-center shrink-0">
                            <Dices
                                className="w-7 h-7 text-neon-green"
                                aria-hidden="true"
                            />
                        </div>

                        <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neon-green mb-1.5">
                                INTERATIVO 3D // FOUNDRY VTT
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white mb-2">
                                Mesa RPG &amp; Dice 3D
                            </h2>
                            <p className="text-[15px] text-text-secondary leading-relaxed max-w-xl">
                                Rolador de dados 3D com física em tempo real, módulos autorais e
                                ferramentas de automação para Foundry VTT.
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/rpg"
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded bg-[#E50914] hover:bg-crimson-hover text-white font-semibold text-[15px] transition-colors shrink-0"
                    >
                        <Play
                            className="w-4 h-4 fill-current"
                            aria-hidden="true"
                        />
                        <span>Abrir Mesa RPG</span>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
