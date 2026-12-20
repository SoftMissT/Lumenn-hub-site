"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, Dices } from "lucide-react";

export default function RpgPreview() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full py-20 md:py-28 px-4 md:px-8 lg:px-14">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          className="bezel-outer"
        >
          <div className="bezel-inner relative overflow-hidden p-8 md:p-12 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-crimson/25 via-plum-elevated to-neon-green/15 border border-white/15 flex items-center justify-center shrink-0">
                <Dices className="w-9 h-9 text-neon-green" aria-hidden="true" />
              </div>

              <div>
                <span className="font-mono text-[10px] text-crimson uppercase tracking-[0.25em] mb-2 block">
                  TABLETOP RPG · THREE.JS
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white mb-2">
                  Mesa RPG &amp;{" "}
                  <span className="font-serif italic font-normal text-neon-green">Dice 3D</span>
                </h2>
                <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-xl">
                  Rolador de dados 3D com física em tempo real, assistentes para worldbuilding e
                  ferramentas de automação para Foundry VTT.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <div className="hidden xl:flex items-center gap-2" aria-hidden="true">
                {["d20", "d12", "d8", "d6"].map((dice) => (
                  <span
                    key={dice}
                    className="w-10 h-10 rounded-full bg-bg/80 border border-white/10 flex items-center justify-center font-mono text-[11px] text-neon-green"
                  >
                    {dice}
                  </span>
                ))}
              </div>

              <Link
                href="/rpg"
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-crimson hover:bg-crimson-hover text-white font-display font-bold text-sm transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-[0_0_28px_rgba(208,20,82,0.45)] active:scale-[0.97]"
              >
                <span>Explorar Seção RPG</span>
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
