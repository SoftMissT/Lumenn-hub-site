"use client";

import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck, FileText, Layers } from "lucide-react";
import { STATS } from "@/data/stats";

const icons = [ShieldCheck, FileText, Layers];

export default function Stats() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section id="stats" className="relative w-full py-20 md:py-32 px-4 md:px-8 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {STATS.map((stat, i) => {
            const Icon = icons[i] || ShieldCheck;
            return (
              <motion.div
                key={i}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
                className="sao-glass-panel rounded-xl p-8 text-center"
              >
                <Icon className="w-6 h-6 text-cyan-holo mx-auto mb-4" />
                <p className="text-4xl md:text-5xl font-display font-black text-white mb-2">{stat.number}</p>
                <p className="text-sm text-muted font-mono uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Corporate HUD Panel */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          className="sao-glass-panel rounded-2xl p-8 max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-cyan-holo mb-1">CNPJ</p>
              <p className="text-sm text-white font-mono">**.***.***/****-**</p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-cyan-holo mb-1">CNAE</p>
              <p className="text-sm text-white font-mono">5912-5/02</p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-cyan-holo mb-1">LOCAL</p>
              <p className="text-sm text-white font-mono">ARUJA, SP</p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-cyan-holo mb-1">STATUS</p>
              <div className="flex items-center justify-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-new opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-status-new" />
                </span>
                <p className="text-sm text-status-new font-mono">ATIVA</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 text-center">
            <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-gold/10 text-gold border border-gold/20">
              MICROEMPRESA
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
