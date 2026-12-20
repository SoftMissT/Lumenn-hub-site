"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { JOURNAL_ENTRIES } from "@/data/journal";

export default function Journal() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="journal" className="relative w-full py-20 md:py-32 px-4 md:px-8 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs text-crimson font-mono uppercase tracking-[0.3em] mb-3 block">DIARIO</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black uppercase text-white tracking-[-0.03em]">
            CONTEUDO & PUBLICACOES
          </h2>
        </div>

        <div className="space-y-4">
          {JOURNAL_ENTRIES.map((entry, i) => (
            <motion.a
              key={entry.id}
              href={entry.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
              whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(i * 0.05, 0.2), ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center gap-4 md:gap-6 p-4 rounded-xl border border-white/5 bg-surface hover:bg-surface/80 hover:border-cyan-holo/20 active:scale-[0.99] transition-colors duration-150 group"
            >
              <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden shrink-0 border border-white/10">
                <Image
                  src={entry.image}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-holo/10 text-cyan-holo border border-cyan-holo/20">
                    {entry.tag}
                  </span>
                  <span className="text-[10px] font-mono text-muted">{entry.date}</span>
                </div>
                <h3 className="text-sm md:text-base font-display font-bold uppercase text-white truncate group-hover:text-cyan-holo transition-colors duration-150">
                  {entry.title}
                </h3>
              </div>

              <div className="text-right shrink-0 flex items-center gap-2">
                <p className="text-xs text-muted">{entry.readTime}</p>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-holo opacity-0 group-hover:opacity-100 transition-opacity duration-150" aria-hidden="true" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
