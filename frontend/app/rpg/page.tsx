"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import RpgHero from "@/components/rpg/RpgHero";

const DiceRoller = dynamic(() => import("@/components/rpg/DiceRoller"), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] rounded-xl border border-white/5 bg-[#060a10] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-cyan-holo/30 border-t-cyan-holo rounded-full animate-spin" />
    </div>
  ),
});

const GptCards = dynamic(() => import("@/components/rpg/GptCards"), {
  loading: () => <div className="h-64" />,
});

const FoundrySection = dynamic(() => import("@/components/rpg/FoundrySection"), {
  loading: () => <div className="h-64" />,
});

const RpgTools = dynamic(() => import("@/components/rpg/RpgTools"), {
  loading: () => <div className="h-64" />,
});

const RPG_SECTIONS = [
  { id: "dice", label: "Dice Roller" },
  { id: "gpts", label: "GPTs RPG" },
  { id: "foundry", label: "Foundry VTT" },
  { id: "tools", label: "Ferramentas" },
];

export default function RpgPage() {
  const [activeSection, setActiveSection] = useState("dice");

  const handleNavClick = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-bg">
      {/* RPG Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 pointer-events-none">
        <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-surface/90 px-2 py-2 backdrop-blur-md pointer-events-auto">
          <Link
            href="/"
            className="text-xs font-mono text-muted hover:text-white transition-colors px-3 py-1.5 rounded-full hover:bg-stroke/30"
          >
            ← HOME
          </Link>

          <div className="w-px h-4 bg-stroke mx-1" />

          {RPG_SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => handleNavClick(s.id)}
              className={`text-xs font-medium rounded-full px-3 py-1.5 transition-all cursor-pointer ${
                activeSection === s.id
                  ? "text-text-primary bg-stroke/60"
                  : "text-muted hover:text-white hover:bg-stroke/30"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </nav>

      <RpgHero />

      {/* Dice Roller Section */}
      <section id="dice" className="relative w-full py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-mono text-crimson uppercase tracking-[0.3em] mb-2 block">
              INTERATIVO
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-black uppercase text-white">
              DICE ROLLER 3D
            </h2>
          </div>
          <DiceRoller />
        </div>
      </section>

      {/* GPTs Section */}
      <div id="gpts">
        <GptCards />
      </div>

      {/* Foundry Section */}
      <div id="foundry">
        <FoundrySection />
      </div>

      {/* Tools Section */}
      <div id="tools">
        <RpgTools />
      </div>

      {/* Footer */}
      <footer className="relative w-full py-12 px-4 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted hover:text-white transition-colors"
          >
            ← Voltar para Lumenn Moovies
          </Link>
        </div>
      </footer>
    </div>
  );
}
