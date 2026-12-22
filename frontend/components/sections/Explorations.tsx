'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from 'lucide-react';

interface ExplorationSlide {
    id: string;
    tag: string;
    title: string;
    italicWord: string;
    description: string;
    image: string;
    href: string;
    external?: boolean;
    ctaLabel: string;
}

const SLIDE_DURATION_MS = 6000;

const SLIDES: ExplorationSlide[] = [
    {
        id: 'exp-1',
        tag: 'SISTEMA FOUNDRY VTT · D12',
        title: 'Brumas RPG',
        italicWord: 'Grimório & Cartas 3D',
        description:
            'Sistema não oficial para Foundry VTT (v13-v14) com ficha Grimório Obsidiana, 126 testes automatizados, cartas 3D em relevo e Moedas do Destino.',
        image: '/images/brumas-rpg.jpg',
        href: 'https://github.com/SoftMissT/brumas-rpg-fvtt-test',
        external: true,
        ctaLabel: 'Ver no GitHub',
    },
    {
        id: 'exp-2',
        tag: 'FOUNDRY VTT CINEMA',
        title: 'Lumenn Frame',
        italicWord: 'Storyboard HUD',
        description:
            'Módulo de storyboard, transições cinematográficas e controle de cena em tempo real integrado ao Foundry VTT.',
        image: 'https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/lumenn_frame.webp',
        href: 'https://github.com/SoftMissT/Lumenn-Frame',
        external: true,
        ctaLabel: 'Abrir no GitHub',
    },
    {
        id: 'exp-3',
        tag: 'SISTEMA FOUNDRY VTT · MMORPG',
        title: 'The Glory Online:',
        italicWord: 'Project Aincrad',
        description:
            'Sistema autoral de RPG de mesa para Foundry VTT com HUD própria, mapas de andares e progressão de equipamentos.',
        image: 'https://raw.githubusercontent.com/SoftMissT/The-Glory-Online-Project-Aincrad/main/assets/banner-readme.webp',
        href: 'https://github.com/SoftMissT/The-Glory-Online-Project-Aincrad',
        external: true,
        ctaLabel: 'Ver Projeto',
    },
    {
        id: 'exp-4',
        tag: 'DATAMODELS V14',
        title: 'Night Assassins',
        italicWord: 'System Art',
        description:
            'Sistema completo de RPG autoral construído para Foundry VTT V14 com fichas reativas, automação e identidade visual própria.',
        image: "https://raw.githubusercontent.com/SoftMissT/night-assassins-system/main/assets/nigh%20assassin's.png",
        href: 'https://github.com/SoftMissT/night-assassins-system',
        external: true,
        ctaLabel: 'Ver Sistema',
    },
    {
        id: 'exp-5',
        tag: 'FOUNDRY CONNECTION GUARD',
        title: 'Connection Guard:',
        italicWord: 'Abyss Link',
        description:
            'Proteção de conexão via túnel/VPN, reconexão inteligente de jogadores e tema escuro/neon Abyss Link para Foundry VTT.',
        image: 'https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/connection_guard_pet.webp',
        href: 'https://github.com/SoftMissT/foundry-vtt-connection-guard',
        external: true,
        ctaLabel: 'Ver Módulo',
    },
    {
        id: 'exp-6',
        tag: 'FOUNDRY DIAGNOSTICS',
        title: 'Batata Ou Não V2',
        italicWord: 'Benchmark',
        description:
            'Diagnóstico em tempo real de GPU, latência e performance de clientes conectados em sessões pesadas de Foundry VTT.',
        image: 'https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/banner-FoundryVTT-BatataOuN-o-V2.webp',
        href: 'https://github.com/SoftMissT/FoundryVTT-BatataOuN-o-V2',
        external: true,
        ctaLabel: 'Ver Diagnóstico',
    },
];

export default function Explorations() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isHovered, setIsHovered] = useState(false);
    const [progress, setProgress] = useState(0);
    const [lightboxSlide, setLightboxSlide] = useState<ExplorationSlide | null>(null);
    const shouldReduceMotion = useReducedMotion();

    const elapsedRef = useRef(0);
    const lastTickRef = useRef<number | null>(null);

    const goToSlide = useCallback((index: number) => {
        const next = (index + SLIDES.length) % SLIDES.length;
        setActiveIndex(next);
        elapsedRef.current = 0;
        lastTickRef.current = null;
        setProgress(0);
    }, []);

    const handleNext = useCallback(() => {
        goToSlide(activeIndex + 1);
    }, [activeIndex, goToSlide]);

    const handlePrev = useCallback(() => {
        goToSlide(activeIndex - 1);
    }, [activeIndex, goToSlide]);

    // Autoplay rAF timer that freezes cleanly on hover, pause, lightbox open, or reduced motion
    const paused = !isPlaying || isHovered || lightboxSlide !== null || Boolean(shouldReduceMotion);

    useEffect(() => {
        if (paused) {
            lastTickRef.current = null;
            return;
        }

        let rafId = 0;
        const tick = (now: number) => {
            if (lastTickRef.current === null) {
                lastTickRef.current = now;
            }
            const dt = now - lastTickRef.current;
            lastTickRef.current = now;
            elapsedRef.current += dt;

            if (elapsedRef.current >= SLIDE_DURATION_MS) {
                elapsedRef.current = 0;
                setProgress(0);
                setActiveIndex((prev) => (prev + 1) % SLIDES.length);
            } else {
                setProgress(elapsedRef.current / SLIDE_DURATION_MS);
            }

            rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(rafId);
    }, [paused, activeIndex]);

    // Escape closes lightbox
    useEffect(() => {
        if (!lightboxSlide) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setLightboxSlide(null);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [lightboxSlide]);

    const currentSlide = SLIDES[activeIndex];

    return (
        <section
            id="explorations"
            aria-roledescription="carousel"
            aria-label="Laboratório Visual: Carrossel de Explorações"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'ArrowRight') handleNext();
                if (e.key === 'ArrowLeft') handlePrev();
            }}
            className="relative w-full py-20 md:py-28 px-4 md:px-10 bg-bg/40 backdrop-blur-[2px] border-t border-stroke focus:outline-none"
        >
            <div className="max-w-360 mx-auto">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green mb-2">
                            DESTAQUES · LUMENN MOOVIES
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white">
                            Vitrine de <span className="font-display italic font-normal">produções</span>
                        </h2>
                        <p className="text-[15px] text-text-secondary max-w-xl mt-2">
                            Key arts, módulos de Foundry VTT, banners e peças de VFX produzidos na Lumenn.
                        </p>
                    </div>

                    <Link
                        href="/catalogo"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface/85 hover:bg-plum-elevated border border-stroke hover:border-neon-green/50 text-white text-xs font-mono uppercase tracking-[0.16em] transition-colors duration-150 self-start md:self-auto"
                    >
                        <span>Abrir catálogo completo</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-neon-green" aria-hidden="true" />
                    </Link>
                </div>

                {/* Cinematic Auto-Playing Hero Banner Carousel */}
                <div
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="relative rounded-2xl overflow-hidden border border-stroke bg-surface shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
                >
                    {/* Main Hero Viewport */}
                    <div className="relative h-115 sm:h-130 lg:h-150 w-full overflow-hidden bg-bg">
                        <AnimatePresence
                            mode="sync"
                            initial={false}
                        >
                            <motion.div
                                key={currentSlide.id}
                                initial={
                                    shouldReduceMotion
                                        ? { opacity: 0 }
                                        : { opacity: 0, scale: 1.04 }
                                }
                                animate={
                                    shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1.0 }
                                }
                                exit={{
                                    opacity: 0,
                                    transition: { duration: 0.45, ease: 'easeOut' },
                                }}
                                transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
                                className="absolute inset-0"
                            >
                                <motion.div
                                    initial={false}
                                    animate={
                                        shouldReduceMotion || paused
                                            ? { scale: 1.0 }
                                            : { scale: 1.07 }
                                    }
                                    transition={{
                                        duration: SLIDE_DURATION_MS / 1000,
                                        ease: 'linear',
                                    }}
                                    className="relative w-full h-full"
                                >
                                    <Image
                                        src={currentSlide.image}
                                        alt={`${currentSlide.title} ${currentSlide.italicWord}`}
                                        fill
                                        priority={activeIndex === 0}
                                        sizes="(max-width: 1440px) 100vw, 1440px"
                                        className="object-cover"
                                    />
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Cinematic Vignettes & Halftone for >= 4.5:1 text legibility */}
                        <div className="pointer-events-none absolute inset-0 halftone-overlay opacity-20 mix-blend-multiply" />
                        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-bg/95 via-bg/65 to-transparent" />
                        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-bg via-bg/25 to-bg/30" />

                        {/* Top HUD Bar: Slide Counter + Autoplay Controls */}
                        <div className="absolute top-4 left-5 right-5 z-20 flex items-center justify-between gap-4">
                            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-bg/75 border border-stroke backdrop-blur-md">
                                <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                        paused ? 'bg-text-secondary' : 'bg-neon-green animate-pulse'
                                    }`}
                                />
                                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white tabular-nums">
                                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                                    {String(SLIDES.length).padStart(2, '0')}
                                </span>
                                <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.18em] text-neon-green">
                                    · {currentSlide.tag}
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setIsPlaying((p) => !p)}
                                    aria-label={
                                        isPlaying ? 'Pausar carrossel' : 'Reproduzir carrossel'
                                    }
                                    className="w-9 h-9 rounded-full bg-bg/75 hover:bg-plum-elevated border border-stroke hover:border-neon-green/50 backdrop-blur-md flex items-center justify-center text-white transition-colors duration-150 cursor-pointer"
                                >
                                    {isPlaying ? (
                                        <Pause
                                            className="w-3.5 h-3.5 text-neon-green"
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <Play
                                            className="w-3.5 h-3.5 fill-current text-white ml-0.5"
                                            aria-hidden="true"
                                        />
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={handlePrev}
                                    aria-label="Slide anterior"
                                    className="w-9 h-9 rounded-full bg-bg/75 hover:bg-plum-elevated border border-stroke hover:border-neon-green/50 backdrop-blur-md flex items-center justify-center text-white transition-colors duration-150 cursor-pointer"
                                >
                                    <ChevronLeft
                                        className="w-4 h-4"
                                        aria-hidden="true"
                                    />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    aria-label="Próximo slide"
                                    className="w-9 h-9 rounded-full bg-bg/75 hover:bg-plum-elevated border border-stroke hover:border-neon-green/50 backdrop-blur-md flex items-center justify-center text-white transition-colors duration-150 cursor-pointer"
                                >
                                    <ChevronRight
                                        className="w-4 h-4"
                                        aria-hidden="true"
                                    />
                                </button>
                            </div>
                        </div>

                        {/* Slide Editorial Content Overlay */}
                        <div
                            aria-live="polite"
                            className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-10 lg:p-12 flex flex-col justify-end"
                        >
                            <AnimatePresence
                                mode="wait"
                                initial={false}
                            >
                                <motion.div
                                    key={currentSlide.id}
                                    initial={
                                        shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }
                                    }
                                    animate={
                                        shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                                    }
                                    exit={
                                        shouldReduceMotion
                                            ? { opacity: 0, transition: { duration: 0.12 } }
                                            : { opacity: 0, y: -8, transition: { duration: 0.16 } }
                                    }
                                    transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
                                    className="max-w-2xl"
                                >
                                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-neon-green mb-2.5">
                                        {currentSlide.tag}
                                    </p>
                                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white leading-[1.06] mb-3">
                                        {currentSlide.title}{' '}
                                        <span className="font-display italic font-normal text-white/95">
                                            {currentSlide.italicWord}
                                        </span>
                                    </h3>
                                    <p className="text-[15px] text-text-secondary leading-relaxed max-w-xl mb-6">
                                        {currentSlide.description}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setLightboxSlide(currentSlide)}
                                            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#E50914] hover:bg-[#ff1622] text-white text-sm font-semibold transition-colors duration-150 cursor-pointer shadow-[0_10px_28px_rgba(229,9,20,0.35)]"
                                        >
                                            <Maximize2
                                                className="w-4 h-4"
                                                aria-hidden="true"
                                            />
                                            <span>Expandir Arte</span>
                                        </button>

                                        {currentSlide.external ? (
                                            <a
                                                href={currentSlide.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-surface/85 hover:bg-plum-elevated border border-stroke hover:border-neon-green/50 backdrop-blur-md text-white text-sm font-medium transition-colors duration-150"
                                            >
                                                <span>{currentSlide.ctaLabel}</span>
                                                <ArrowUpRight
                                                    className="w-4 h-4 text-neon-green"
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        ) : (
                                            <a
                                                href={currentSlide.href}
                                                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-surface/85 hover:bg-plum-elevated border border-stroke hover:border-neon-green/50 backdrop-blur-md text-white text-sm font-medium transition-colors duration-150"
                                            >
                                                <span>{currentSlide.ctaLabel}</span>
                                                <ArrowUpRight
                                                    className="w-4 h-4 text-neon-green"
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        )}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Interactive Filmstrip Thumbnail Selector with Synced #E50914 Progress Bar */}
                    <div className="bg-surface/95 border-t border-stroke p-3 sm:p-4">
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
                            {SLIDES.map((slide, idx) => {
                                const isActive = idx === activeIndex;
                                const fillScale = isActive ? progress : idx < activeIndex ? 1 : 0;

                                return (
                                    <button
                                        key={slide.id}
                                        type="button"
                                        onClick={() => goToSlide(idx)}
                                        aria-label={`Ir para slide ${idx + 1}: ${slide.title} ${slide.italicWord}`}
                                        aria-current={isActive ? 'true' : undefined}
                                        className={`group relative rounded-lg overflow-hidden border text-left transition-[border-color,opacity,transform] duration-200 cursor-pointer ${
                                            isActive
                                                ? 'border-neon-green opacity-100 scale-[1.01] shadow-[0_0_16px_rgba(57,255,20,0.18)]'
                                                : 'border-stroke opacity-60 hover:opacity-100 hover:border-white/30'
                                        }`}
                                    >
                                        <div className="relative aspect-video w-full bg-bg">
                                            <Image
                                                src={slide.image}
                                                alt=""
                                                fill
                                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 220px"
                                                className="object-cover"
                                            />
                                            <div className="absolute inset-0 bg-linear-to-t from-bg/95 via-bg/30 to-transparent" />
                                            <div className="absolute bottom-2 left-2.5 right-2.5">
                                                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-neon-green truncate">
                                                    {String(idx + 1).padStart(2, '0')} · {slide.tag}
                                                </p>
                                                <p className="text-[11px] font-semibold text-white truncate">
                                                    {slide.italicWord}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Surgical #E50914 Linear Progress Bar (scaleX composite-only) */}
                                        <div className="h-0.75 w-full bg-stroke/80 overflow-hidden">
                                            <div
                                                className="h-full w-full bg-[#E50914] origin-left"
                                                style={{
                                                    transform: `scaleX(${fillScale})`,
                                                }}
                                            />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Fullscreen Exploration Lightbox */}
            <AnimatePresence>
                {lightboxSlide && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="exploration-modal-title"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="fixed inset-0 z-100 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setLightboxSlide(null)}
                    >
                        <motion.div
                            initial={
                                shouldReduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0 }
                            }
                            animate={shouldReduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
                            exit={
                                shouldReduceMotion
                                    ? { opacity: 0, transition: { duration: 0.14 } }
                                    : { scale: 0.95, opacity: 0, transition: { duration: 0.16 } }
                            }
                            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-4xl rounded-xl overflow-hidden bg-surface border border-stroke overscroll-contain shadow-2xl"
                        >
                            <button
                                type="button"
                                aria-label="Fechar visualização"
                                onClick={() => setLightboxSlide(null)}
                                className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-bg/90 border border-stroke flex items-center justify-center text-white hover:bg-plum-elevated transition-colors duration-150 cursor-pointer"
                            >
                                <X
                                    className="w-4 h-4"
                                    aria-hidden="true"
                                />
                            </button>
                            <div className="relative aspect-video bg-black">
                                <Image
                                    src={lightboxSlide.image}
                                    alt={`${lightboxSlide.title} ${lightboxSlide.italicWord}`}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 896px"
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neon-green">
                                        {lightboxSlide.tag}
                                    </p>
                                    <h3
                                        id="exploration-modal-title"
                                        className="text-xl font-bold text-white mt-0.5"
                                    >
                                        {lightboxSlide.title}{' '}
                                        <span className="font-display italic font-normal">
                                            {lightboxSlide.italicWord}
                                        </span>
                                    </h3>
                                    <p className="text-sm text-text-secondary mt-1 max-w-xl">
                                        {lightboxSlide.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
