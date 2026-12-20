import { motion } from "motion/react";
import { JOURNAL_ENTRIES } from "../data";

export default function Journal() {
  return (
    <section id="journal" className="bg-bg py-16 md:py-24 border-t border-stroke/30">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Header - Matching selected works header pattern */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.0, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-[1px] bg-cyan-border/50" />
              <span className="text-xs text-[#00D4F5] uppercase tracking-[0.3em] font-brand-thin font-bold">
                DIÁRIO DO DESENVOLVEDOR
              </span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-display font-black tracking-[-0.03em] uppercase text-white">
              SISTEMAS <span className="text-cyan-holo font-brand-thin tracking-widest font-light">&amp; ARTIGOS</span>
            </h2>
            
            <p className="text-sm md:text-base text-muted font-light leading-relaxed font-body">
              Pesquisa analítica sobre inteligência visual, simulações avançadas de dinâmica de fluidos e partículas para CGI, renderização em tempo real e interfaces holográficas.
            </p>
          </div>

          {/* View All Thoughts Button - Desktop visible */}
          <div className="hidden md:inline-flex">
            <a
              href="#journal"
              className="group relative inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs tracking-wider font-semibold uppercase bg-canvas-glass border border-cyan-border text-white overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1.5px] rounded-lg">
                <span className="absolute inset-0 bg-gradient-to-r from-crimson to-cyan-holo rounded-lg" />
                <span className="absolute inset-0 bg-canvas-base rounded-lg" />
              </span>
              <span className="relative z-10 flex items-center gap-2">
                VER TODOS OS ARTIGOS <span className="text-xs transition-transform duration-300 group-hover:translate-x-1 text-cyan-holo">→</span>
              </span>
            </a>
          </div>
        </motion.div>

        {/* Journal Entries List structured as horizontal pills */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {JOURNAL_ENTRIES.map((entry, index) => {
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
                whileHover={{ y: -2 }}
                className="block"
              >
                <a
                  href={entry.link || "#journal"}
                  target={entry.link ? "_blank" : undefined}
                  rel={entry.link ? "noopener noreferrer" : undefined}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 pr-6 sm:pr-8 bg-canvas-deep/40 hover:bg-canvas-glass border border-cyan-border/15 rounded-2xl transition-all duration-300 group cursor-pointer hover:border-cyan-holo/40 hover:shadow-[0_0_15px_rgba(0,212,245,0.15)] text-left"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                    {/* Circular visual avatar */}
                    <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 mx-auto sm:mx-0 border border-cyan-border/30">
                      <img
                        src={entry.image}
                        alt={entry.title}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.src = "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&q=80&w=300";
                        }}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/10" />
                    </div>

                    {/* Classification tag & title */}
                    <div className="space-y-1 text-center sm:text-left">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <span className="text-[9px] uppercase tracking-wider text-cyan-holo font-mono bg-cyan-border/20 border border-cyan-border/40 rounded-full px-2.5 py-0.5 max-w-fit mx-auto sm:mx-0">
                          {entry.tag}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-semibold text-text-primary group-hover:text-[#00D4F5] transition-colors leading-snug">
                        {entry.title}
                      </h4>
                    </div>
                  </div>

                  {/* Right Metadata timeline */}
                  <div className="flex items-center justify-center sm:justify-end gap-4 text-xs text-[#8BA8C4] font-mono">
                    <span className="font-light">{entry.readTime}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-border/40 shrink-0" />
                    <span className="font-light">{entry.date}</span>
                  </div>
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* View All Thoughts Button - Mobile visible */}
        <div className="mt-8 text-center md:hidden">
          <a
            href="#journal"
            className="group relative inline-flex items-center gap-2 rounded-lg px-5 py-3 text-xs tracking-wider font-semibold uppercase bg-canvas-glass border border-cyan-border text-white overflow-hidden transition-all duration-300"
          >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1.5px] rounded-lg">
              <span className="absolute inset-0 bg-gradient-to-r from-crimson to-cyan-holo rounded-lg" />
              <span className="absolute inset-0 bg-canvas-base rounded-lg" />
            </span>
            <span className="relative z-10 flex items-center gap-2">
              VER ARTIGOS <span className="text-xs text-cyan-holo">→</span>
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}
