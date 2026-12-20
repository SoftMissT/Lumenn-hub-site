import { useState, useEffect } from "react";
import { motion } from "motion/react";

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [scrollY, setScrollY] = useState(0);
  const [logoHovered, setLogoHovered] = useState(false);
  const [sayHiHovered, setSayHiHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isScrolled = scrollY > 100;

  return (
    <nav
      id="main-nav"
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none"
    >
      <div
        className={`inline-flex items-center rounded-full border border-white/10 bg-surface/90 px-2 py-2 backdrop-blur-md transition-all duration-300 pointer-events-auto ${
          isScrolled ? "shadow-lg shadow-black/80 border-white/15 scale-95" : "shadow-md shadow-black/20"
        }`}
      >
        {/* 1. Lumenn Diamond Logo with special SAO glow */}
        <button
          onClick={() => onNavClick("hero")}
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
          className="relative flex items-center justify-center w-10 h-10 rounded-full overflow-hidden transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer p-[1.5px]"
        >
          {/* Accent gradient ring */}
          <div
            className={`absolute inset-0 transition-all duration-500 ease-in-out ${
              logoHovered 
                ? "bg-gradient-to-r from-cyan-holo to-crimson shadow-[0_0_15px_rgba(0,212,245,0.4)]" 
                : "bg-gradient-to-r from-crimson to-cyan-holo"
            }`}
          />
          {/* Inner Bg-bg circle */}
          <div className="relative w-full h-full bg-bg rounded-full flex items-center justify-center">
            {/* Custom Diamond Mark SVG rúnico */}
            <svg viewBox="0 0 100 100" className="w-6 h-6 transition-transform duration-500 hover:rotate-12">
              <rect
                x="22"
                y="22"
                width="56"
                height="56"
                rx="10"
                transform="rotate(45 50 50)"
                fill="none"
                stroke={logoHovered ? "#00D4F5" : "#D01452"}
                strokeWidth="7"
                className="transition-colors duration-350"
              />
              <line
                x1="50"
                y1="10"
                x2="50"
                y2="90"
                stroke={logoHovered ? "#00D4F5" : "#D01452"}
                strokeWidth="7"
                strokeLinecap="round"
                className="transition-colors duration-350"
              />
              <line
                x1="30"
                y1="40"
                x2="70"
                y2="25"
                stroke={logoHovered ? "#00D4F5" : "#D01452"}
                strokeWidth="7"
                strokeLinecap="round"
                className="transition-colors duration-350"
              />
            </svg>
          </div>
        </button>

        {/* 2. Divider - hidden on mobile */}
        <div className="w-px h-5 bg-stroke mx-2 hidden sm:block" />

        {/* 3. Nav Links */}
        <div className="flex items-center gap-1">
          {["Home", "Work", "Repos", "Resume"].map((label) => {
            const sectionTarget = label.toLowerCase();
            const isActive = activeSection === sectionTarget;

            return (
              <button
                key={label}
                onClick={() => onNavClick(sectionTarget)}
                className={`text-xs sm:text-sm font-medium rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "text-text-primary bg-stroke/60 font-semibold border border-cyan-holo/10"
                    : "text-muted hover:text-text-primary hover:bg-stroke/30"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* 4. Divider */}
        <div className="w-px h-5 bg-stroke mx-2" />

        {/* 5. "Say hi" button targeting Lumenn's actual email */}
        <a
          href="mailto:lumennmoovies@gmail.com"
          onMouseEnter={() => setSayHiHovered(true)}
          onMouseLeave={() => setSayHiHovered(false)}
          className="relative inline-flex items-center justify-center text-xs sm:text-sm font-medium rounded-full py-1.5 sm:py-2 px-3 sm:px-4 cursor-pointer transition-all duration-300 overflow-visible"
        >
          {/* Accent gradient border on hover using absolute overlay of larger size */}
          {sayHiHovered && (
            <motion.span
              layoutId="sayHiBorder"
              className="absolute -inset-[1.5px] rounded-full bg-gradient-to-r from-crimson to-cyan-holo z-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
          )}

          {/* Inner Content wrapped in surface */}
          <span className="relative z-10 flex items-center gap-1 text-text-primary">
            Say hi <span className="text-[10px] sm:text-xs">↗</span>
          </span>
        </a>
      </div>
    </nav>
  );
}
