'use client';

import { motion } from 'motion/react';

export default function RpgHero() {
    return (
        <section className="relative w-full min-h-[60vh] flex items-center justify-center overflow-hidden">
            {/* Background grid */}
            <div className="absolute inset-0 opacity-[0.03]">
                <div
                    className="w-full h-full"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(0,212,245,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,245,0.3) 1px, transparent 1px)
            `,
                        backgroundSize: '60px 60px',
                    }}
                />
            </div>

            {/* Hex pattern overlay */}
            <div className="absolute inset-0 opacity-[0.02]">
                <svg
                    width="100%"
                    height="100%"
                >
                    <defs>
                        <pattern
                            id="hex"
                            width="56"
                            height="97"
                            patternUnits="userSpaceOnUse"
                            patternTransform="scale(0.5)"
                        >
                            <polygon
                                points="28,0 56,16 56,49 28,65 0,49 0,16"
                                fill="none"
                                stroke="#D01452"
                                strokeWidth="0.5"
                            />
                        </pattern>
                    </defs>
                    <rect
                        width="100%"
                        height="100%"
                        fill="url(#hex)"
                    />
                </svg>
            </div>

            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-xs font-mono text-crimson uppercase tracking-[0.3em] mb-4 block">
                        TABLETOP RPG
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase text-white tracking-[-0.03em] mb-6"
                >
                    RPG DE MESA
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-sm md:text-base text-text-secondary max-w-2xl mx-auto leading-relaxed font-body"
                >
                    Automação, módulos autorais e ferramentas para mestres e jogadores. Foundry VTT,
                    macros e dados 3D em tempo real para campanhas épicas.
                </motion.p>

                {/* Dice decoration */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-10 flex justify-center gap-3"
                >
                    {['d20', 'd12', 'd8', 'd6', 'd4'].map((dice, i) => (
                        <div
                            key={dice}
                            className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-stroke/20 border border-white/5 flex items-center justify-center"
                            style={{ animationDelay: `${i * 0.1}s` }}
                        >
                            <span className="text-[10px] md:text-xs font-mono text-cyan-holo uppercase">
                                {dice}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Bottom gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-bg to-transparent" />
        </section>
    );
}
