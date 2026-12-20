'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight, Play } from 'lucide-react';
import { ROLES } from '@/data/roles';

interface HeroProps {
    onSeeWorkClick: () => void;
    onReachOutClick: () => void;
}

export default function Hero({ onSeeWorkClick, onReachOutClick }: HeroProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ctx = gsap.context(() => {
            gsap.from('.hero-stagger', {
                opacity: 0,
                y: 18,
                duration: 0.6,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform',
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
            aria-labelledby="hero-heading"
            className="relative w-full min-h-dvh bg-transparent flex items-end md:items-center pt-24 pb-16 md:py-24 overflow-hidden"
        >
            {/* Cinema Foreground Content */}
            <div className="relative z-20 max-w-360 w-full mx-auto px-6 md:px-14">
                <div className="max-w-2xl space-y-6">
                    {/* Metadata Eyebrow */}
                    <div className="hero-stagger flex flex-wrap items-center gap-3 font-mono text-[12px] tracking-[0.16em] uppercase text-text-secondary">
                        <span className="px-2.5 py-1 rounded bg-surface/85 border border-stroke text-white backdrop-blur-sm">
                            LUMENN MOOVIES
                        </span>
                        <time dateTime="2021">2021</time>
                        <span aria-hidden="true">·</span>
                        <span>CNAE 5912-5/02</span>
                        <span aria-hidden="true">·</span>
                        <span>ARUJÁ, SP</span>
                    </div>

                    {/* Direct, concrete headline */}
                    <h1
                        id="hero-heading"
                        className="hero-stagger text-[38px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.06] tracking-[-0.02em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
                    >
                        VFX, CGI e{' '}
                        <span className="font-display italic font-normal">Pós-Produção</span> para
                        Cinema e Games
                    </h1>

                    {/* Role HUD Line */}
                    <div className="hero-stagger flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
                        <span className="text-white">NELSON ANTONIO</span>
                        <span aria-hidden="true" className="text-stroke">
                            /
                        </span>
                        <span key={roleIndex} className="text-neon-green animate-role-fade-in">
                            {ROLES[roleIndex]}
                        </span>
                    </div>

                    {/* Concrete body copy naming real work */}
                    <p className="hero-stagger text-[15px] leading-[1.6] text-text-secondary max-w-[58ch]">
                        Composição VFX, 3D, finalização audiovisual e sistemas autorais para
                        Foundry VTT. De visualizers como VOID PRISM a módulos open source usados em
                        mesa real.
                    </p>

                    {/* Two Primary CTAs: Surgical #E50914 Play + Secondary Outline */}
                    <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-2">
                        <button
                            type="button"
                            onClick={onSeeWorkClick}
                            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded bg-[#E50914] hover:bg-crimson-hover text-white font-semibold text-[15px] transition-[background-color,transform] duration-150 active:scale-[0.97] cursor-pointer shadow-[0_12px_32px_rgba(229,9,20,0.38)]"
                        >
                            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                            <span>Ver Projetos</span>
                        </button>

                        <button
                            type="button"
                            onClick={onReachOutClick}
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded bg-surface/80 hover:bg-plum-elevated border border-stroke hover:border-neon-green/50 backdrop-blur-md text-white font-semibold text-[15px] transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] cursor-pointer"
                        >
                            <span>Falar sobre um projeto</span>
                            <ArrowUpRight
                                className="w-4 h-4 text-neon-green"
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div
                aria-hidden="true"
                className="pointer-events-none hidden md:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
            >
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-text-secondary">
                    SCROLL
                </span>
                <div className="relative w-px h-9 bg-stroke overflow-hidden">
                    <div className="absolute inset-x-0 h-1/2 bg-neon-green animate-scroll-down" />
                </div>
            </div>
        </section>
    );
}
