'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Dices } from 'lucide-react';

interface NavbarProps {
    onNavClick?: (sectionId: string) => void;
    activeSection?: string;
}

const NAV_LINKS = [
    { href: '/', label: 'Início' },
    { href: '/#servicos', label: 'Serviços' },
    { href: '/catalogo', label: 'Catálogo' },
    { href: '/rpg', label: 'Mesa RPG', icon: true },
];

export default function Navbar({ onNavClick }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 36);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-300 ${
                scrolled
                    ? 'bg-bg/95 backdrop-blur-md border-b border-stroke shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
                    : 'bg-linear-to-b from-black/80 via-black/40 to-transparent border-b border-transparent'
            }`}
        >
            <nav
                aria-label="Navegação principal"
                className="max-w-360 mx-auto px-4 sm:px-8 md:px-10 h-16 md:h-18 flex items-center justify-between gap-4"
            >
                <Link
                    href="/"
                    onClick={() => {
                        if (pathname === '/' && onNavClick) {
                            onNavClick('hero');
                        }
                    }}
                    aria-label="Início: Lumenn Moovies"
                    className="inline-flex items-center gap-3 cursor-pointer group"
                >
                    <span className="w-9 h-9 rounded bg-surface border border-stroke flex items-center justify-center group-hover:border-neon-green/60 transition-colors">
                        <svg viewBox="0 0 100 100" aria-hidden="true" className="w-5 h-5">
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
                    <span className="hidden sm:flex flex-col text-left">
                        <span className="text-sm font-bold tracking-[0.06em] uppercase text-white leading-none">
                            Lumenn Moovies
                        </span>
                        <span className="text-[10px] font-mono tracking-[0.18em] text-neon-green mt-1">
                            VFX · CGI · STUDIOS
                        </span>
                    </span>
                </Link>

                <div className="flex items-center gap-1 sm:gap-2">
                    {NAV_LINKS.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={isActive ? 'page' : undefined}
                                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded text-[14px] font-medium transition-colors duration-150 ${
                                    isActive
                                        ? 'text-white font-semibold bg-surface/70 border border-neon-green/35'
                                        : 'text-text-secondary hover:text-white border border-transparent'
                                }`}
                            >
                                {link.icon && (
                                    <Dices
                                        className={`w-3.5 h-3.5 ${
                                            isActive ? 'text-neon-green' : ''
                                        }`}
                                        aria-hidden="true"
                                    />
                                )}
                                <span>{link.label}</span>
                            </Link>
                        );
                    })}

                    <Link
                        href="/contato"
                        aria-current={pathname === '/contato' ? 'page' : undefined}
                        className={`ml-1 sm:ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded border text-[13px] font-medium transition-colors duration-150 ${
                            pathname === '/contato'
                                ? 'bg-plum-elevated border-neon-green text-white'
                                : 'bg-surface hover:bg-plum-elevated border-stroke hover:border-neon-green/60 text-white'
                        }`}
                    >
                        <span>Contato</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-neon-green" aria-hidden="true" />
                    </Link>
                </div>
            </nav>
        </header>
    );
}
