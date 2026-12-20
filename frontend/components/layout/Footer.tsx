'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { Play } from 'lucide-react';

export default function Footer() {
    const marqueeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced || !marqueeRef.current) return;

        const ctx = gsap.context(() => {
            gsap.to(marqueeRef.current, {
                xPercent: -50,
                duration: 36,
                ease: 'none',
                repeat: -1,
            });
        });

        return () => ctx.revert();
    }, []);

    const marqueeItems = Array.from({ length: 8 });

    return (
        <footer className="relative w-full pt-16 md:pt-24 pb-10 bg-bg/45 backdrop-blur-[2px] border-t border-stroke overflow-hidden">
            <div className="relative z-10">
                {/* GSAP Infinite Marquee */}
                <div className="w-full overflow-hidden border-y border-stroke py-5 mb-14 select-none">
                    <div
                        ref={marqueeRef}
                        className="flex whitespace-nowrap w-max"
                    >
                        {marqueeItems.map((_, idx) => (
                            <span
                                key={idx}
                                className="font-display italic text-4xl sm:text-5xl md:text-6xl text-white/90 pr-8"
                            >
                                LUMENN MOOVIES · VFX · CGI · FOUNDRY VTT · ARUJÁ, SP{' '}
                                <span className="text-[#E50914] not-italic">•</span>
                            </span>
                        ))}
                    </div>
                </div>

                {/* Contact CTA */}
                <div className="max-w-360 mx-auto px-4 md:px-10 text-center mb-16">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-text-secondary mb-3">
                        PRÓXIMA PRODUÇÃO
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-white mb-6">
                        Tem um projeto de VFX, vídeo ou{' '}
                        <span className="font-display italic font-normal">Foundry VTT?</span>
                    </h2>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Link
                            href="/contato"
                            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded bg-[#E50914] hover:bg-crimson-hover text-white font-semibold text-[15px] transition-colors"
                        >
                            <Play
                                className="w-4 h-4 fill-current"
                                aria-hidden="true"
                            />
                            <span>Iniciar Projeto</span>
                        </Link>
                        <a
                            href="mailto:lumennmoovies@gmail.com"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-surface hover:bg-plum-elevated border border-stroke hover:border-neon-green/50 text-white text-[15px] font-medium transition-colors"
                        >
                            lumennmoovies@gmail.com
                        </a>
                    </div>
                </div>

                {/* Bottom Footer Bar */}
                <div className="max-w-360 mx-auto px-4 md:px-10 pt-8 border-t border-stroke flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded bg-surface border border-stroke flex items-center justify-center">
                            <svg
                                viewBox="0 0 100 100"
                                aria-hidden="true"
                                className="w-4 h-4"
                            >
                                <path
                                    d="M50 8 L83 61 L50 92 L17 61 Z"
                                    fill="none"
                                    stroke="#E50914"
                                    strokeWidth="6"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M34 34 L42 21 L42 33 L50 25 L58 25 L42 42 L42 50 L64 29 L67 35 L42 60 L42 82 L34 74 Z"
                                    fill="#E50914"
                                />
                            </svg>
                        </span>
                        <span className="font-mono text-[11px] text-text-secondary">
                            © {new Date().getFullYear()} Lumenn Moovies Produtora · Arujá, SP ·
                            Imagens cósmicas: NASA/ESA/CSA/STScI
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-text-secondary">
                        <a
                            href="https://github.com/SoftMissT"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white transition-colors"
                        >
                            GitHub
                        </a>
                        <a
                            href="https://www.linkedin.com/in/nelsonasilvaleme"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white transition-colors"
                        >
                            LinkedIn
                        </a>
                        <a
                            href="https://www.instagram.com/_nelsonaleme"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white transition-colors"
                        >
                            Instagram
                        </a>
                        <Link
                            href="/privacidade"
                            className="hover:text-white transition-colors"
                        >
                            Privacidade
                        </Link>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-xs text-text-secondary">
                        <span
                            className="relative flex h-2 w-2"
                            aria-hidden="true"
                        >
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green" />
                        </span>
                        <span>Disponível para projetos</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
