"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowRight, Dices } from "lucide-react";

export default function RpgPreview() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full py-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
          className="relative rounded-2xl overflow-hidden border border-white/5 bg-surface"
        >
          {/* Background grid */}
          <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
            <div
              className="w-full h-full"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(0,212,245,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0,212,245,0.3) 1px, transparent 1px)
                `,
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            {/* Dice visual */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-gradient-to-br from-crimson/20 to-cyan-holo/10 border border-white/10 flex items-center justify-center">
                <Dices className="w-12 h-12 md:w-14 md:h-14 text-cyan-holo" aria-hidden="true" />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              <span className="text-[10px] font-mono text-crimson uppercase tracking-[0.3em] mb-2 block">
                TABLETOP RPG
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-black uppercase text-white mb-3">
                RPG DE MESA
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed mb-6 max-w-lg">
                Dice roller 3D interativo, assistentes IA para worldbuilding, automacao Foundry VTT
                e ferramentas para mestres. Tudo na seção RPG.
              </p>

              <Link
                href="/rpg"
                className="inline-flex items-center gap-2 px-6 py-3 bg-crimson text-white rounded-lg font-display font-bold text-sm tracking-wider hover:bg-crimson-hover active:scale-[0.98] transition-colors duration-150 hover:shadow-[0_0_16px_rgba(208,20,82,0.4)]"
              >
                EXPLORAR SEÇÃO RPG <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Dice icons */}
            <div className="hidden lg:flex flex-col gap-2" aria-hidden="true">
              {["d20", "d12", "d8", "d6"].map((dice) => (
                <div
                  key={dice}
                  className="w-10 h-10 rounded-lg bg-stroke/20 border border-white/5 flex items-center justify-center"
                >
                  <span className="text-[10px] font-mono text-cyan-holo">{dice}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
