import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { gsap } from "gsap";
import { ROLES } from "../data";

interface HeroProps {
  onSeeWorkClick: () => void;
  onReachOutClick: () => void;
}

export default function Hero({ onSeeWorkClick, onReachOutClick }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Playback & setup for streams with HLS hls.js
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const streamUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true,
      });
      hls.loadSource(streamUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((err) => console.log("Video autoPlay failed:", err));
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native Safari/iOS support
      video.src = streamUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch((err) => console.log("Video autoPlay failed:", err));
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  // GSAP Entrance Timeline on Mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Ensure elements are styled gracefully before animation
      gsap.set(".name-reveal", { opacity: 0, y: 50 });
      gsap.set(".blur-in", { opacity: 0, y: 20 });
      gsap.set(".fade-up", { opacity: 0, y: 20 });

      tl.to(".name-reveal", {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.1,
      })
      .to(".blur-in", {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.0,
        stagger: 0.1,
        ease: "power3.out",
      }, "-=0.9")
      .to(".fade-up", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      }, "-=0.7");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Cycle through Chicago occupant roles every 2.0 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-screen bg-bg flex items-center justify-center overflow-hidden"
    >
      {/* Background Video using absolute centering parameters */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <video
          ref={videoRef}
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover transform -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none opacity-40"
          muted
          loop
          playsInline
          autoPlay
        />
        {/* Soft layout overlay & bottom visual fade */}
        <div className="absolute inset-0 bg-black/30 mix-blend-multiply z-1" />
        <div className="absolute bottom-0 left-0 right-0 h-52 bg-gradient-to-t from-bg to-transparent z-2" />
      </div>

      {/* Centered Hero Contents */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center select-none pt-12">
        {/* Eyebrow element */}
        <div className="blur-in inline-block mb-6 md:mb-8" style={{ filter: "blur(10px)" }}>
          <p className="text-xs text-crimson font-mono uppercase tracking-[0.3em]">
            LUMENN MOOVIES PRODUTORA
          </p>
        </div>

        {/* Name Title */}
        <h1 className="name-reveal text-7xl md:text-9xl lg:text-[10rem] font-display leading-[0.85] tracking-[-0.04em] uppercase text-white mb-6">
          Nelson Antonio
        </h1>

        {/* Role line */}
        <div className="fade-up text-md md:text-xl text-[#8BA8C4] font-body mb-6 flex items-center justify-center gap-2 h-8 flex-wrap">
          <span className="font-brand-thin uppercase tracking-[0.2em] text-xs text-text-secondary">PRODUTOR</span>
          <span className="w-1 h-1 rounded-full bg-cyan-holo/40" />
          <span 
            key={roleIndex} 
            className="font-brand-thin tracking-[0.15em] text-[#00D4F5] animate-role-fade-in inline-block font-bold uppercase text-sm"
          >
            {ROLES[roleIndex]}
          </span>
          <span className="w-1 h-1 rounded-full bg-cyan-holo/40" />
          <span className="font-brand-thin uppercase tracking-[0.2em] text-xs text-text-secondary">ARUJÁ, SP</span>
        </div>

        {/* Description */}
        <p className="fade-up text-sm md:text-base text-muted max-w-xl mx-auto mb-10 md:mb-12 leading-relaxed font-body font-light">
          Especialista em efeitos visuais (VFX), CGI, simulações 3D e pós-produção de cinema e vídeo. Elevando narrativas digitais através da fusão de engenharia visual e design imersivo.
        </p>

        {/* CTA rows */}
        <div className="fade-up flex flex-row items-center justify-center gap-4">
          {/* Action button: See Works (LUMENN Crimson Play) */}
          <button
            onClick={onSeeWorkClick}
            className="group relative cursor-pointer px-7 py-3 bg-crimson text-white rounded transition-all duration-300 hover:scale-105 active:scale-95 hover:bg-crimson-hover hover:shadow-[0_0_16px_rgba(208,20,82,0.45)]"
          >
            <span className="relative z-10 font-display font-bold text-[15px] tracking-wider flex items-center justify-center gap-2">
              ▶ VER SESSÕES
            </span>
          </button>

          {/* Action button: Reach Out (Glass Outline) */}
          <button
            onClick={onReachOutClick}
            className="group relative cursor-pointer px-7 py-3 bg-[#00D4F5]/[0.06] border border-[#00D4F5]/30 text-white rounded transition-all duration-300 hover:scale-105 active:scale-95 hover:border-[#00D4F5]/60 hover:bg-[#00D4F5]/12 hover:shadow-[0_0_12px_rgba(0,212,245,0.2)]"
          >
            <span className="relative z-10 font-brand-thin uppercase tracking-[0.1em] text-xs font-bold text-text-primary">
              ENTRAR EM CONTATO
            </span>
          </button>
        </div>
      </div>

      {/* Hero bottom indicator: Scroll dots */}
      <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-3 z-10 select-none pointer-events-none">
        <span className="text-[10px] text-muted tracking-[0.25em] font-body">
          SCROLL
        </span>
        <div className="relative w-[1.5px] h-10 bg-stroke/50 overflow-hidden rounded-full">
          {/* Scrolling dash highlight line */}
          <div className="absolute w-full h-1/3 accent-gradient animate-scroll-down rounded-full shadow-inner" style={{ boxShadow: "0 0 6px #00D4F5" }} />
        </div>
      </div>
    </section>
  );
}
