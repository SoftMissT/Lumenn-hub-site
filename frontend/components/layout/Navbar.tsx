"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Dices } from "lucide-react";

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { label: "Início", id: "hero" },
  { label: "Estúdio", id: "studio" },
  { label: "RPG 3D", id: "rpg-portal" },
];

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const scrolledRef = useRef(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const next = window.scrollY > 80;
        if (next !== scrolledRef.current) {
          scrolledRef.current = next;
          setIsScrolled(next);
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      id="main-nav"
      aria-label="Navegação principal"
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-5 px-4 pointer-events-none"
    >
      <div
        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-[transform,box-shadow,border-color,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] pointer-events-auto ${
          isScrolled
            ? "bg-plum/90 border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.7)] scale-[0.98]"
            : "bg-plum/70 border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
        }`}
      >
        {/* Logo */}
        <button
          type="button"
          aria-label="Voltar ao topo — Lumenn Moovies"
          onClick={() => onNavClick("hero")}
          className="group relative flex items-center justify-center w-9 h-9 rounded-full bg-bg border border-white/15 hover:border-neon-green/60 transition-colors duration-150 active:scale-95 cursor-pointer"
        >
          <svg viewBox="0 0 100 100" aria-hidden="true" className="w-5 h-5">
            <rect
              x="22"
              y="22"
              width="56"
              height="56"
              rx="10"
              transform="rotate(45 50 50)"
              fill="none"
              stroke="#D91448"
              strokeWidth="7"
              className="group-hover:stroke-[#39FF14] transition-colors duration-200"
            />
            <line x1="50" y1="10" x2="50" y2="90" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
            <line x1="30" y1="40" x2="70" y2="25" stroke="#D91448" strokeWidth="7" strokeLinecap="round" />
          </svg>
        </button>

        <div className="w-px h-4 bg-white/10 mx-1 hidden sm:block" aria-hidden="true" />

        {/* Section links */}
        <div className="flex items-center gap-1">
          {NAV_ITEMS.map(({ label, id }) => {
            const isActive = activeSection === id;
            return (
              <button
                type="button"
                key={id}
                aria-current={isActive ? "page" : undefined}
                onClick={() => onNavClick(id)}
                className={`relative text-xs sm:text-sm font-medium rounded-full px-3 sm:px-4 py-1.5 transition-colors duration-150 active:scale-[0.97] cursor-pointer ${
                  isActive ? "text-white" : "text-text-secondary hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : "navPill"}
                    transition={{ type: "spring", duration: 0.4, bounce: 0.18 }}
                    className="absolute inset-0 rounded-full bg-plum-elevated border border-neon-green/35 -z-10"
                  />
                )}
                <span className="flex items-center gap-1.5">
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-neon-green" aria-hidden="true" />}
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="w-px h-4 bg-white/10 mx-1" aria-hidden="true" />

        {/* RPG 3D route */}
        <a
          href="/rpg"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium rounded-full px-3 py-1.5 text-text-secondary hover:text-neon-green hover:bg-neon-green/10 border border-transparent hover:border-neon-green/25 transition-colors duration-150 active:scale-[0.97]"
        >
          <Dices className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Mesa RPG</span>
        </a>

        {/* Primary CTA */}
        <a
          href="mailto:lumennmoovies@gmail.com"
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold rounded-full py-1.5 px-3.5 sm:px-4 bg-crimson hover:bg-crimson-hover text-white transition-colors duration-150 active:scale-[0.97] shadow-[0_0_20px_rgba(217,20,72,0.35)]"
        >
          <span>Contato</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </nav>
  );
}
