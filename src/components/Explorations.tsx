import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPLORATIONS } from "../data";
import { ExplorationItem } from "../types";

// Register ScrollTrigger to avoid any execution gaps
gsap.registerPlugin(ScrollTrigger);

export default function Explorations() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeItem, setActiveItem] = useState<ExplorationItem | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Create asymmetric ScrollTrigger-driven parallax offsets for our columns
      gsap.fromTo(
        ".col-left-card",
        { y: 80 },
        {
          y: -120,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );

      gsap.fromTo(
        ".col-right-card",
        { y: -80 },
        {
          y: 120,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="explorations"
      ref={sectionRef}
      className="relative w-full min-h-[160vh] md:min-h-[200vh] bg-bg flex flex-col md:flex-row p-6 md:p-16 border-t border-stroke/30 overflow-visible"
    >
      {/* Layer 1: Pinned Center details (Sticky Left side on Desktop) */}
      <div className="w-full md:w-5/12 md:sticky md:top-24 h-fit md:h-[calc(100vh-140px)] flex flex-col justify-center gap-6 z-10 pt-12 md:pt-0 pb-12 md:pb-0 select-none font-body">
        
        {/* Custom header block */}
        <div className="space-y-4 max-w-md">
          <div className="flex items-center gap-3">
            <div className="w-8 h-[1px] bg-cyan-border/50" />
            <span className="text-xs text-[#00D4F5] uppercase tracking-[0.3em] font-brand-thin font-bold">
              LAB DE EFEITOS ESPECIAIS
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-display font-black tracking-[-0.03em] uppercase text-white">
            PLAYGROUND <span className="text-cyan-holo font-brand-thin tracking-widest font-light">VISUAL</span>
          </h2>

          <p className="text-sm md:text-base text-[#8BA8C4] font-light leading-relaxed font-body">
            Um laboratório persistente de testes experimentais onde projeto distorções físicas de lentes, simulações volumétricas de névoa e fumaça, shaders ruidosos rústicos e matrizes eletromagnéticas diegéticas de partículas.
          </p>
        </div>

        {/* View on Dribbble Button */}
        <div>
          <a
            href="https://youtube.com/@lumennmooviesprodutora1354?si=eeuhGWnySiLIPbAE"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs tracking-wider font-semibold uppercase bg-canvas-glass border border-cyan-border text-white overflow-visible transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          >
            {/* Outline gradient highlight on hover */}
            <span className="absolute -inset-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg bg-gradient-to-r from-crimson to-cyan-holo z-0" />
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-canvas-base rounded-lg z-0" />
            
            <span className="relative z-10 flex items-center gap-2">
              VER NO CANAL DO YOUTUBE <span className="text-[10px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-cyan-holo">↗</span>
            </span>
          </a>
        </div>
      </div>

      {/* Layer 2: Parallax Columns (Right side containing asymmetric cards) */}
      <div className="w-full md:w-7/12 relative z-20 pb-20">
        <div className="grid grid-cols-2 gap-6 md:gap-10 max-w-[720px] mx-auto select-none">
          
          {EXPLORATIONS.map((item, index) => {
            const isLeft = index % 2 === 0;
            const columnClass = isLeft ? "col-left-card" : "col-right-card";

            return (
              <div
                key={item.id}
                className={`${columnClass} relative aspect-square w-full rounded-2xl md:rounded-3xl border border-cyan-border/20 bg-canvas-deep pointer-events-auto transform transition-all duration-500 ease-out overflow-hidden cursor-pointer ${item.rotation} hover:rotate-0 hover:scale-[1.03] group hover:border-[#00D4F5]/40 hover:shadow-[0_0_20px_rgba(0,212,245,0.15)]`}
                style={{ contentVisibility: "auto" }}
                onClick={() => setActiveItem(item)}
              >
                {/* Parallax Image item */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.src = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600";
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out"
                />

                {/* Halftone matrix screen */}
                <div className="absolute inset-0 halftone-overlay mix-blend-multiply opacity-20 pointer-events-none" />

                {/* Micro hover shadow cover showing specific title overlay on mouseenter */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 backdrop-blur-[1px] transition-all duration-300 flex flex-col justify-end p-4 md:p-6 text-left">
                  <span className="text-[9px] text-cyan-holo font-mono tracking-widest uppercase mb-1 font-bold">
                    EXPERIMENTO 0{index + 1}
                  </span>
                  <h4 className="text-sm md:text-base font-display font-semibold uppercase tracking-wide text-white leading-tight">
                    {item.title}
                  </h4>
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-text-secondary font-body font-light">
                    Ampliar Visão <span className="text-[10px] text-cyan-holo">↗</span>
                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* Lightbox Closer overlay panel */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl select-none cursor-pointer"
            onClick={() => setActiveItem(null)}
          >
            {/* Close trigger */}
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-6 right-6 z-50 p-2 text-[#8BA8C4] hover:text-white transition-colors cursor-pointer text-xl font-brand-thin tracking-widest uppercase text-xs"
            >
              ✕ Fechar
            </button>

            {/* Scale card in view */}
            <motion.div
              initial={{ scale: 0.95, rotate: 1 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.95, rotate: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="sao-glass-panel relative w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl p-4 md:p-6 space-y-4 cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Closeup visual image container */}
              <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-cyan-border/20">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.src = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800";
                  }}
                  className="w-full h-full object-cover"
                />
                {/* Minor halftone screen effect */}
                <div className="absolute inset-0 halftone-overlay opacity-15 pointer-events-none" />
              </div>

              {/* Description title */}
              <div className="text-left space-y-1 py-1">
                <span className="text-[10px] text-cyan-holo tracking-widest font-mono uppercase font-bold">
                  LUMENN VFX EXPERIMENTAL LAB SERIES
                </span>
                <h3 className="text-xl md:text-2xl font-display font-black uppercase text-white tracking-wide">
                  {activeItem.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
