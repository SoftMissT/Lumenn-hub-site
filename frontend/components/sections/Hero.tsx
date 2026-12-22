'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight, Film, Play, X } from 'lucide-react';
import { ROLES } from '@/data/roles';

interface HeroProps {
    onSeeWorkClick: () => void;
    onReachOutClick: () => void;
}

export default function Hero({ onSeeWorkClick, onReachOutClick }: HeroProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [roleIndex, setRoleIndex] = useState(0);
    const [showreelOpen, setShowreelOpen] = useState(false);

    useEffect(() => {
        if (!showreelOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setShowreelOpen(false);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [showreelOpen]);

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

                    {/* Direct commercial headline: clear offer in 3 seconds */}
                    <h1
                        id="hero-heading"
                        className="hero-stagger text-[38px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.06] tracking-[-0.02em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
                    >
                        Desenvolvimento Web,{' '}
                        <span className="font-display italic font-normal">Foundry VTT</span> e
                        Pós-Produção Audiovisual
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

                    {/* Concrete body copy: real services + transparent AI under human direction */}
                    <p className="hero-stagger text-[15px] leading-[1.6] text-text-secondary max-w-[60ch]">
                        Crio sites comerciais interativos, sistemas e módulos sob encomenda para
                        Foundry VTT (V13/V14), edição/VFX e fluxos com IA sob minha direção
                        técnica. Uso IA para acelerar entregas, mas arquitetura, código, direção
                        visual e revisão final são meus, sem vibe code solto.
                    </p>

                    {/* Primary Sales CTA + Services CTA */}
                    <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-2">
                        <button
                            type="button"
                            onClick={onReachOutClick}
                            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded bg-[#E50914] hover:bg-crimson-hover text-white font-semibold text-[15px] transition-[background-color,transform] duration-150 active:scale-[0.97] cursor-pointer shadow-[0_12px_32px_rgba(229,9,20,0.38)]"
                        >
                            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                            <span>Solicitar Orçamento</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowreelOpen(true)}
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-surface/80 hover:bg-plum-elevated border border-stroke hover:border-neon-green/50 backdrop-blur-md text-white font-semibold text-[15px] transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] cursor-pointer"
                        >
                            <Film className="w-4 h-4 text-neon-green" aria-hidden="true" />
                            <span>Assistir Showreel (20s)</span>
                        </button>

                        <button
                            type="button"
                            onClick={onSeeWorkClick}
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-transparent hover:bg-surface/60 border border-stroke/80 hover:border-white/40 text-text-secondary hover:text-white font-medium text-[15px] transition-colors duration-150 cursor-pointer"
                        >
                            <span>Ver Serviços</span>
                            <ArrowUpRight
                                className="w-4 h-4 text-neon-green"
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* Commercial Showreel Lightbox Modal */}
            {showreelOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Showreel Lumenn Moovies"
                    onClick={() => setShowreelOpen(false)}
                    className="fixed inset-0 z-100 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-4xl rounded-xl overflow-hidden bg-surface border border-stroke shadow-2xl"
                    >
                        <button
                            type="button"
                            aria-label="Fechar Showreel"
                            onClick={() => setShowreelOpen(false)}
                            className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-bg/90 border border-stroke flex items-center justify-center text-white hover:bg-plum-elevated transition-colors cursor-pointer"
                        >
                            <X className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <div className="relative aspect-video bg-black">
                            <video
                                src="/videos/lumenn-showreel.mp4"
                                poster="/images/lumenn-hero-poster.jpg"
                                controls
                                autoPlay
                                playsInline
                                className="w-full h-full object-contain bg-black"
                            />
                        </div>

                        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-stroke">
                            <div>
                                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neon-green">
                                    SHOWREEL 2026 · ENTREGAS REAIS
                                </p>
                                <p className="text-sm text-text-secondary mt-0.5">
                                    Edição, aftermovie, motion 4:5, Foundry VTT e 3D sob direção técnica.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setShowreelOpen(false);
                                    onReachOutClick();
                                }}
                                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-[#E50914] hover:bg-crimson-hover text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
                            >
                                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                                <span>Solicitar Orçamento</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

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
