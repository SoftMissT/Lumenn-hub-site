'use client';

import { motion } from 'motion/react';
import { FOUNDRY_FEATURES } from '@/data/rpg';

export default function FoundrySection() {
    return (
        <section className="relative w-full py-20 px-4 md:px-8 lg:px-16">
            <div className="max-w-350 mx-auto">
                <div className="text-center mb-12">
                    <span className="text-xs font-mono text-crimson uppercase tracking-[0.3em] mb-3 block">
                        FOUNDRY VTT
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-black uppercase text-white tracking-[-0.03em]">
                        AUTOMACAO DE MESA
                    </h2>
                    <p className="text-sm text-text-secondary mt-3 max-w-xl mx-auto">
                        Macros, modulos e automacoes para tornar sua mesa mais fluida e imersiva.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {FOUNDRY_FEATURES.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.08 }}
                            className="group p-5 rounded-xl border border-white/5 bg-surface hover:border-cyan-holo/15 transition-all duration-300"
                        >
                            <div className="text-2xl mb-3">{feature.icon}</div>
                            <h3 className="text-sm font-display font-bold uppercase text-white mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-xs text-text-secondary leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
