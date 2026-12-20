"use client";

import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="relative w-full py-16 px-4 md:px-8 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-plum-elevated border border-white/15 flex items-center justify-center">
                <svg viewBox="0 0 100 100" aria-hidden="true" className="w-6 h-6">
                  <rect x="22" y="22" width="56" height="56" rx="10" transform="rotate(45 50 50)" fill="none" stroke="#D01452" strokeWidth="7" />
                  <line x1="50" y1="10" x2="50" y2="90" stroke="#D01452" strokeWidth="7" strokeLinecap="round" />
                  <line x1="30" y1="40" x2="70" y2="25" stroke="#D01452" strokeWidth="7" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-display font-bold uppercase text-white">Lumenn Moovies</p>
                <p className="text-[10px] font-mono text-neon-green">PRODUTORA | VFX &amp; CGI</p>
              </div>
            </div>
            <p className="text-xs text-muted leading-relaxed max-w-xs">
              Elevando narrativas digitais atraves da fusao de engenharia visual e design imersivo. Especialista em efeitos visuais (VFX), CGI, simulacoes 3D e pos-producao.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-neon-green mb-4">NAVEGAÇÃO</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Início", href: "#hero" },
                { label: "Estúdio (Abas)", href: "#studio" },
                { label: "Mesa RPG 3D", href: "/rpg" },
                { label: "Contato", href: "/contato" },
                { label: "Privacidade", href: "/privacidade" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-neon-green mb-4">CONTATO &amp; REDES</p>
            <div className="space-y-3">
              <a
                href="mailto:lumennmoovies@gmail.com"
                className="text-sm text-muted hover:text-white transition-colors block"
              >
                lumennmoovies@gmail.com
              </a>
              <a
                href="https://github.com/SoftMissT"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-white transition-colors block"
              >
                GitHub @SoftMissT
              </a>
              <a
                href="https://www.linkedin.com/in/nelsonasilvaleme"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-white transition-colors block"
              >
                LinkedIn /in/nelsonasilvaleme
              </a>
              <a
                href="https://www.instagram.com/_nelsonaleme"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-white transition-colors block"
              >
                Instagram @_nelsonaleme
              </a>
              <p className="text-sm text-muted">Arujá, SP - Brasil</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-mono text-muted">
            © {new Date().getFullYear()} Lumenn Moovies Produtora. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-mono text-muted">FEITO COM</span>
            <span className="text-crimson text-xs">♥</span>
            <span className="text-[10px] font-mono text-muted">POR NELSON ANTONIO</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
