"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowDownRight, Film, Play, Sparkles } from "lucide-react";
import { ROLES } from "@/data/roles";

interface HeroProps {
  onSeeWorkClick: () => void;
  onReachOutClick: () => void;
}

export default function Hero({ onSeeWorkClick, onReachOutClick }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let hls: any = null;

    const initVideo = async () => {
      const video = videoRef.current;
      if (!video) return;

      const streamUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

      try {
        const HlsModule = await import("hls.js");
        const Hls = HlsModule.default;

        if (Hls.isSupported()) {
          hls = new Hls({ maxMaxBufferLength: 10, enableWorker: true });
          hls.loadSource(streamUrl);
          hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            video.play().catch(() => {});
          });
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = streamUrl;
          video.addEventListener("loadedmetadata", () => {
            video.play().catch(() => {});
          });
        }
      } catch {
        // hls.js not available
      }
    };

    initVideo();
    return () => {
      if (hls) hls.destroy();
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        opacity: 0,
        y: 22,
        duration: 0.65,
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
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-dvh bg-bg plum-atmosphere flex items-center pt-28 pb-16 md:pt-32 md:pb-20 px-4 md:px-8 lg:px-14 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="hero-stagger flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-plum-elevated border border-white/10 text-[11px] font-mono uppercase tracking-[0.2em] text-white">
              <span className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_8px_#39FF14]" aria-hidden="true" />
              LUMENN MOOVIES PRODUTORA
            </span>
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-text-secondary">
              CNAE 5912-5/02 · ARUJÁ, SP
            </span>
          </div>

          <h1 className="hero-stagger font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] leading-[0.95] tracking-[-0.03em] text-white">
            VFX, CGI &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-crimson">
              DIREÇÃO CRIATIVA
            </span>{" "}
            EM ALTA TENSÃO.
          </h1>

          <div className="hero-stagger flex flex-wrap items-center gap-3 text-sm md:text-base">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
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

          <p className="hero-stagger text-base md:text-lg text-text-secondary max-w-[65ch] leading-relaxed">
            Efeitos visuais, simulações 3D, pós-produção cinematográfica, ecossistemas de IA e
            automação para Foundry VTT — unindo engenharia visual e estética dark luxury.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onSeeWorkClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-crimson hover:bg-crimson-hover text-white font-display font-bold text-sm uppercase tracking-wider transition-[transform,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-[0_0_28px_rgba(217,20,72,0.5)] active:scale-[0.97] cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Explorar Estúdio</span>
            </button>

            <button
              type="button"
              onClick={onReachOutClick}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-plum/80 hover:bg-plum-elevated border border-white/15 hover:border-neon-green/50 text-white font-semibold text-sm transition-[transform,background-color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] cursor-pointer"
            >
              <span>Iniciar Projeto</span>
              <ArrowDownRight className="w-4 h-4 text-neon-green" aria-hidden="true" />
            </button>
          </div>

          {/* Quick highlights strip */}
          <div className="hero-stagger grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
            <div>
              <p className="font-display font-bold text-2xl text-white tabular-nums">2021</p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Fundação</p>
            </div>
            <div>
              <p className="font-display font-bold text-2xl text-neon-green">VFX / 3D</p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Pós-Produção</p>
            </div>
            <div>
              <p className="font-display font-bold text-2xl text-crimson">VTT &amp; IA</p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Sistemas</p>
            </div>
          </div>
        </div>

        {/* Right Cinema Viewport Column */}
        <div className="hero-stagger lg:col-span-5">
          <div className="relative rounded-2xl p-2 plum-panel">
            {/* Top cinema frame bar */}
            <div className="flex items-center justify-between px-3 py-2 text-[11px] font-mono text-text-secondary">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-crimson" aria-hidden="true" />
                SHOWREEL · 24FPS
              </span>
              <span className="flex items-center gap-1.5 text-neon-green">
                <Film className="w-3.5 h-3.5" aria-hidden="true" />
                MASTER FEED
              </span>
            </div>

            <div className="relative aspect-[16/11] rounded-xl overflow-hidden bg-bg border border-white/10">
              <video
                ref={videoRef}
                className="w-full h-full object-cover opacity-85 select-none pointer-events-none"
                muted
                loop
                playsInline
                autoPlay
                poster="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1200"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/85 via-transparent to-plum/20 pointer-events-none" />

              {/* Optical corner marks */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-neon-green/60 pointer-events-none" aria-hidden="true" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-crimson/60 pointer-events-none" aria-hidden="true" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-crimson/60 pointer-events-none" aria-hidden="true" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-neon-green/60 pointer-events-none" aria-hidden="true" />

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neon-green">
                    OPTICAL COMPOSITING
                  </p>
                  <p className="font-display font-bold text-lg text-white">
                    VOID PRISM &amp; CGI LAB
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-bg/80 border border-white/10 font-mono text-[10px] text-white">
                  <Sparkles className="w-3 h-3 text-crimson" aria-hidden="true" />
                  4K PIPELINE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
