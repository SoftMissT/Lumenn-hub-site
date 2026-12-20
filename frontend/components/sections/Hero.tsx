"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import { ROLES } from "@/data/roles";

const HeroPrism3D = dynamic(() => import("./HeroPrism3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-crimson/30 via-plum-elevated to-neon-green/20 blur-2xl" />
    </div>
  ),
});

interface HeroProps {
  onSeeWorkClick: () => void;
  onReachOutClick: () => void;
}

export default function Hero({ onSeeWorkClick, onReachOutClick }: HeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        opacity: 0,
        y: 26,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-dvh bg-bg plum-atmosphere flex items-center pt-28 pb-20 md:pt-36 md:pb-28 px-4 md:px-8 lg:px-14 overflow-hidden"
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 space-y-7">
          <div className="hero-stagger flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-plum-elevated/90 border border-white/10 text-[10px] font-mono uppercase tracking-[0.22em] text-white">
              <span className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_8px_#39FF14]" aria-hidden="true" />
              LUMENN MOOVIES PRODUTORA
            </span>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
              CNAE 5912-5/02 · ARUJÁ, SP
            </span>
          </div>

          <h1 className="hero-stagger font-display font-extrabold text-5xl sm:text-6xl xl:text-[4.85rem] leading-[0.98] tracking-[-0.035em] text-white">
            VFX, CGI &amp;{" "}
            <span className="font-serif italic font-normal text-crimson tracking-[-0.01em]">
              Direção Criativa
            </span>{" "}
            em Alta Tensão.
          </h1>

          <div className="hero-stagger flex flex-wrap items-center gap-3 text-sm">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">
              NELSON ANTONIO
            </span>
            <span className="w-1 h-1 rounded-full bg-crimson" aria-hidden="true" />
            <span
              key={roleIndex}
              className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-neon-green animate-role-fade-in"
            >
              {ROLES[roleIndex]}
            </span>
          </div>

          <p className="hero-stagger text-base md:text-lg text-text-secondary max-w-[58ch] leading-relaxed">
            Efeitos visuais, simulações 3D, pós-produção cinematográfica, ecossistemas de IA e
            módulos para Foundry VTT — engenharia visual desenhada com precisão de estúdio.
          </p>

          {/* Button-in-Button Pill CTAs */}
          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onSeeWorkClick}
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-crimson hover:bg-crimson-hover text-white font-display font-bold text-sm tracking-wide transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-[0_0_32px_rgba(208,20,82,0.48)] active:scale-[0.97] cursor-pointer"
            >
              <span>Explorar Estúdio</span>
              <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105 group-hover:translate-x-0.5">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={onReachOutClick}
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-plum/85 hover:bg-plum-elevated border border-white/15 hover:border-neon-green/50 text-white font-semibold text-sm transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97] cursor-pointer"
            >
              <span>Iniciar Projeto</span>
              <span className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-neon-green/15">
                <ArrowUpRight className="w-4 h-4 text-neon-green" aria-hidden="true" />
              </span>
            </button>
          </div>

          {/* Metrics strip */}
          <div className="hero-stagger grid grid-cols-3 gap-6 pt-7 border-t border-white/10 max-w-lg">
            <div>
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">2021</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mt-1">Fundação</p>
            </div>
            <div>
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-neon-green">VFX / 3D</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mt-1">Pós-Produção</p>
            </div>
            <div>
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-crimson">VTT &amp; IA</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mt-1">Ecossistema</p>
            </div>
          </div>
        </div>

        {/* Right Double-Bezel Real-Time 3D WebGL Viewport */}
        <div className="hero-stagger lg:col-span-5">
          <div className="bezel-outer">
            <div className="bezel-inner overflow-hidden relative">
              {/* Top telemetry bar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/8 text-[10px] font-mono tracking-[0.18em] text-text-secondary">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-crimson shadow-[0_0_8px_#D01452]" aria-hidden="true" />
                  OPTICAL PRISM · REALTIME 3D
                </span>
                <span className="text-neon-green">WEBGL · 60FPS</span>
              </div>

              {/* Interactive 3D Canvas */}
              <div className="relative aspect-[4/4.2] sm:aspect-[16/13] w-full bg-[radial-gradient(circle_at_50%_45%,rgba(208,20,82,0.16),rgba(11,6,17,0.98)_72%)]">
                {reducedMotion ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-40 h-40 rotate-45 rounded-3xl border border-crimson/50 bg-gradient-to-br from-plum-elevated via-bg to-crimson/20 shadow-[0_0_60px_rgba(208,20,82,0.3)]" />
                  </div>
                ) : (
                  <HeroPrism3D />
                )}

                {/* Corner optical reticles */}
                <div className="pointer-events-none absolute top-4 left-4 w-4 h-4 border-t border-l border-neon-green/50" aria-hidden="true" />
                <div className="pointer-events-none absolute top-4 right-4 w-4 h-4 border-t border-r border-crimson/60" aria-hidden="true" />
                <div className="pointer-events-none absolute bottom-4 left-4 w-4 h-4 border-b border-l border-crimson/60" aria-hidden="true" />
                <div className="pointer-events-none absolute bottom-4 right-4 w-4 h-4 border-b border-r border-neon-green/50" aria-hidden="true" />

                {/* Bottom caption overlay */}
                <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-green">
                      REFRACTION ENGINE
                    </p>
                    <p className="font-display font-bold text-lg text-white">
                      LUMENN OPTICAL LAB
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg/85 border border-white/10 font-mono text-[10px] text-white">
                    <Sparkles className="w-3 h-3 text-crimson" aria-hidden="true" />
                    INTERATIVO
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
