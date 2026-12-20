'use client';

import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_ENTRIES } from '@/data/journal';

export default function Journal() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="journal"
            className="relative w-full py-16 md:py-24 px-4 md:px-10 bg-bg/40 backdrop-blur-[2px] border-t border-stroke"
        >
            <div className="max-w-300 mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <span
                                className="w-8 h-px bg-stroke"
                                aria-hidden="true"
                            />
                            <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green">
                                DIÁRIO &amp; REPOSITÓRIOS
                            </span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white">
                            Publicações{' '}
                            <span className="font-display italic font-normal">recentes</span>
                        </h2>
                        <p className="text-[15px] text-text-secondary mt-2">
                            Guias de Vibe Coding, sistemas open source e documentação técnica.
                        </p>
                    </div>

                    <a
                        href="https://github.com/SoftMissT"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface hover:bg-plum-elevated border border-stroke hover:border-white/40 text-sm text-white font-medium transition-colors"
                    >
                        <span>Ver GitHub</span>
                        <ArrowUpRight
                            className="w-4 h-4 text-text-secondary"
                            aria-hidden="true"
                        />
                    </a>
                </div>

                <div className="space-y-4">
                    {JOURNAL_ENTRIES.map((entry, i) => (
                        <motion.a
                            key={entry.id}
                            href={entry.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                            whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.32,
                                delay: i * 0.06,
                                ease: [0.23, 1, 0.32, 1],
                            }}
                            className="group flex items-center gap-4 sm:gap-6 p-3.5 sm:p-4 rounded-4xl sm:rounded-full bg-surface/60 hover:bg-surface border border-stroke hover:border-neon-green/45 transition-colors"
                        >
                            <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border border-stroke">
                                <Image
                                    src={entry.image}
                                    alt=""
                                    fill
                                    sizes="56px"
                                    className="object-cover"
                                />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2.5 mb-1 font-mono text-[11px] text-text-secondary">
                                    <span className="px-2 py-0.5 rounded-full bg-[#2D2D2D] text-white">
                                        {entry.tag}
                                    </span>
                                    <span>{entry.date}</span>
                                </div>
                                <h3 className="text-base sm:text-lg font-semibold text-white truncate">
                                    {entry.title}
                                </h3>
                            </div>

                            <div className="hidden sm:flex items-center gap-3 pr-3 shrink-0 font-mono text-xs text-text-secondary">
                                <span>{entry.readTime}</span>
                                <ArrowUpRight
                                    className="w-4 h-4 text-text-secondary group-hover:text-white transition-colors"
                                    aria-hidden="true"
                                />
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
