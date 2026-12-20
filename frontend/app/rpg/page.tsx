'use client';

import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion } from 'motion/react';
import RpgHero from '@/components/rpg/RpgHero';

const DiceRoller = dynamic(() => import('@/components/rpg/DiceRoller'), {
    ssr: false,
    loading: () => (
        <div className="h-105 md:h-125 rounded-2xl border border-stroke bg-bg flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-neon-green/30 border-t-neon-green rounded-full animate-spin" />
        </div>
    ),
});

const FoundrySection = dynamic(() => import('@/components/rpg/FoundrySection'), {
    loading: () => <div className="h-64" />,
});

const RpgTools = dynamic(() => import('@/components/rpg/RpgTools'), {
    loading: () => <div className="h-64" />,
});

const RPG_SECTIONS = [
    { id: 'dice', label: 'Dice Roller' },
    { id: 'foundry', label: 'Foundry VTT' },
    { id: 'tools', label: 'Ferramentas' },
] as const;

type RpgSectionId = (typeof RPG_SECTIONS)[number]['id'];

export default function RpgPage() {
    const [activeSection, setActiveSection] = useState<RpgSectionId>('dice');
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        const elements = RPG_SECTIONS.map((s) => document.getElementById(s.id)).filter(
            (el): el is HTMLElement => el !== null
        );
        if (elements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible[0]?.target.id) {
                    setActiveSection(visible[0].target.id as RpgSectionId);
                }
            },
            {
                rootMargin: '-25% 0px -45% 0px',
                threshold: [0.1, 0.35, 0.6],
            }
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const handleNavClick = useCallback((sectionId: RpgSectionId) => {
        setActiveSection(sectionId);
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, []);

    return (
        <div className="min-h-screen bg-bg/45 backdrop-blur-[2px]">
            {/* RPG Navbar */}
            <nav
                aria-label="Navegação da seção RPG"
                className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 pointer-events-none"
            >
                <div className="inline-flex items-center gap-1 rounded-full border border-stroke bg-surface/90 px-2 py-2 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.45)] pointer-events-auto">
                    <Link
                        href="/"
                        className="text-xs font-mono text-text-secondary hover:text-white transition-colors duration-150 px-3 py-1.5 rounded-full hover:bg-plum-elevated/60"
                    >
                        ← HOME
                    </Link>

                    <div
                        className="w-px h-4 bg-stroke mx-1"
                        aria-hidden="true"
                    />

                    {RPG_SECTIONS.map((s) => {
                        const isActive = activeSection === s.id;
                        return (
                            <button
                                key={s.id}
                                type="button"
                                aria-current={isActive ? 'true' : undefined}
                                onClick={() => handleNavClick(s.id)}
                                className={`relative text-xs font-medium rounded-full px-3.5 py-1.5 transition-colors duration-150 cursor-pointer ${
                                    isActive ? 'text-white' : 'text-text-secondary hover:text-white'
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="rpg-nav-indicator"
                                        transition={
                                            shouldReduceMotion
                                                ? { duration: 0.1 }
                                                : { type: 'spring', stiffness: 420, damping: 34 }
                                        }
                                        className="absolute inset-0 rounded-full bg-plum-elevated border border-neon-green/50"
                                    />
                                )}
                                <span className="relative z-10">{s.label}</span>
                            </button>
                        );
                    })}
                </div>
            </nav>

            <main id="main-content">
                <RpgHero />

                {/* Dice Roller Section */}
            <section
                id="dice"
                className="relative w-full py-16 px-4 md:px-8 lg:px-16 scroll-mt-24"
            >
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-8">
                        <span className="text-xs font-mono text-neon-green uppercase tracking-[0.3em] mb-2 block">
                            THREE.JS · PBR INTERATIVO
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.02em] text-white">
                            Dice Roller{' '}
                            <span className="font-display italic font-normal text-neon-green">
                                3D
                            </span>
                        </h2>
                    </div>
                    <DiceRoller />
                </div>
            </section>

            {/* Foundry Section */}
            <div
                id="foundry"
                className="scroll-mt-24"
            >
                <FoundrySection />
            </div>

                {/* Tools Section */}
                <div
                    id="tools"
                    className="scroll-mt-24"
                >
                    <RpgTools />
                </div>
            </main>

            {/* Footer */}
            <footer className="relative w-full py-12 px-4 border-t border-stroke">
                <div className="max-w-350 mx-auto text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-white transition-colors duration-150"
                    >
                        ← Voltar para Lumenn Moovies
                    </Link>
                </div>
            </footer>
        </div>
    );
}
