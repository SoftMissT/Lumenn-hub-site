'use client';

import { motion, useReducedMotion } from 'motion/react';

const STUDIO_METRICS = [
    { value: '2021', label: 'Fundação Lumenn Moovies' },
    { value: '15+', label: 'Repositórios & Sistemas' },
    { value: '5912-5/02', label: 'CNAE Pós-Produção' },
];

export default function Stats() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="stats"
            className="relative w-full py-16 md:py-24 px-4 md:px-10 bg-bg/40 backdrop-blur-[2px] border-t border-stroke"
        >
            <div className="max-w-300 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {STUDIO_METRICS.map((item, i) => (
                        <motion.div
                            key={item.label}
                            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                            whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.35,
                                delay: i * 0.06,
                                ease: [0.23, 1, 0.32, 1],
                            }}
                            className="rounded-xl bg-surface/85 backdrop-blur-sm border border-stroke p-8 text-center"
                        >
                            <p className="text-4xl sm:text-5xl font-display italic text-white tabular-nums mb-2">
                                {item.value}
                            </p>
                            <p className="font-mono text-xs uppercase tracking-[0.18em] text-neon-green">
                                {item.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
