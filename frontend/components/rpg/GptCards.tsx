"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { RPG_GPTS } from "@/data/rpg";

export default function GptCards() {
  return (
    <section className="relative w-full py-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-crimson uppercase tracking-[0.3em] mb-3 block">
            GPTs ESPECIALIZADOS
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black uppercase text-white tracking-[-0.03em]">
            ASSISTENTES RPG
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {RPG_GPTS.map((gpt, i) => (
            <motion.a
              key={gpt.id}
              href={gpt.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative rounded-xl overflow-hidden border border-white/5 bg-surface hover:border-cyan-holo/20 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={gpt.image}
                  alt={gpt.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>

              <div className="p-6">
                <p className="text-[10px] font-mono text-cyan-holo uppercase tracking-wider mb-1">
                  {gpt.category}
                </p>
                <h3 className="text-lg font-display font-bold uppercase text-white mb-2">
                  {gpt.title}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed mb-3">
                  {gpt.description}
                </p>
                <p className="text-[10px] font-mono text-muted mb-4">{gpt.tech}</p>

                <div className="flex items-center gap-2 text-crimson text-xs font-display font-bold tracking-wider group-hover:text-crimson-hover transition-colors">
                  ABRIR NO CHATGPT <span>↗</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
