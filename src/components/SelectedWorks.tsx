import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS } from "../data";
import { Project } from "../types";

export default function SelectedWorks() {
  const [activeLightbox, setActiveLightbox] = useState<Project | null>(null);
  const [selectedTrackIndex, setSelectedTrackIndex] = useState<number>(0);

  const handleOpenLightbox = (project: Project) => {
    setActiveLightbox(project);
    setSelectedTrackIndex(0);
  };

  return (
    <section id="work" className="bg-bg py-20 md:py-28 relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Section Header with Framer Motion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.0, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6"
        >
          <div className="space-y-4 max-w-xl">
            {/* Custom line indicator with tracking eyebrow */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-[1px] bg-cyan-holo/30" />
              <span className="text-xs text-[#00D4F5] uppercase tracking-[0.3em] font-brand-thin font-bold">
                Lumenn VFX Lab
              </span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-display font-black tracking-[-0.03em] uppercase text-white">
              Sessões <span className="text-cyan-holo font-brand-thin tracking-widest font-light">&amp; Portfólio</span>
            </h2>
            
            <p className="text-sm md:text-base text-muted font-light leading-relaxed font-body">
              Produções originais, simulações virtuais de partículas, renderizações CGI e estudos analíticos ambientais desenvolvidos com precisão diegética para o cinema.
            </p>
          </div>

          {/* View All Button - Desktop visible */}
          <div className="hidden md:inline-flex">
            <a
              href="#work"
              className="group relative inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs tracking-wider font-semibold uppercase bg-canvas-glass border border-cyan-border text-white overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
            >
              {/* Hover highlight border */}
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1.5px] rounded-lg">
                <span className="absolute inset-0 bg-gradient-to-r from-crimson to-cyan-holo rounded-lg" />
                <span className="absolute inset-0 bg-canvas-base rounded-lg" />
              </span>
              <span className="relative z-10 flex items-center gap-2">
                VER PORTFÓLIO COMPLETO <span className="text-xs transition-transform duration-300 group-hover:translate-x-1 text-cyan-holo">→</span>
              </span>
            </a>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {PROJECTS.map((project, index) => {
            // Fake progress values to give the "Continue Watching" / playback context
            const progressRatio = index === 0 ? "w-[75%]" : index === 1 ? "w-[40%]" : index === 2 ? "w-[90%]" : "w-[15%]";
            
            return (
              <motion.div
                key={project.id}
                id={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                whileHover={{
                  y: -8,
                  scale: 1.018,
                  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                }}
                whileTap={{
                  scale: 0.985,
                  transition: { duration: 0.15 }
                }}
                className={`${project.gridSpan} group relative bg-[#0D1117] border border-cyan-border/20 hover:border-cyan-holo/50 rounded-2xl overflow-hidden cursor-pointer ${project.aspectRatio} transition-colors duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_12px_40px_rgba(0,212,245,0.18),0_0_20px_rgba(208,20,82,0.25)]`}
                onClick={() => handleOpenLightbox(project)}
              >
                {/* 1. Project Background Image with smooth Zoom & Pan */}
                <div className="relative w-full h-full overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src.includes("maxresdefault.jpg")) {
                        target.src = target.src.replace("maxresdefault.jpg", "hqdefault.jpg");
                      } else {
                        target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800";
                      }
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />

                  {/* 2. Halftone overlay applying radial design */}
                  <div className="absolute inset-0 halftone-overlay mix-blend-multiply opacity-20 pointer-events-none" />

                  {/* Aesthetic card vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent opacity-95 transition-opacity duration-400 group-hover:opacity-85" />

                  {/* Interactive Floating Holographic Play Badge on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-400 transform scale-90 group-hover:scale-100">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/75 backdrop-blur-md border border-cyan-holo/50 shadow-[0_0_20px_rgba(0,212,245,0.4)] text-cyan-holo text-xs font-mono font-bold tracking-widest uppercase">
                      <span className="w-2 h-2 rounded-full bg-crimson shadow-[0_0_8px_#D01452] animate-pulse" />
                      EXPLORAR PROJETO
                    </div>
                  </div>

                  {/* Diegetic SAO HUD Corner Reticles (Framer Motion feel) */}
                  <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-cyan-holo/40 group-hover:border-cyan-holo group-hover:w-4 group-hover:h-4 transition-all duration-300 pointer-events-none" />
                  <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-cyan-holo/40 group-hover:border-cyan-holo group-hover:w-4 group-hover:h-4 transition-all duration-300 pointer-events-none" />
                  <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-cyan-holo/40 group-hover:border-cyan-holo group-hover:w-4 group-hover:h-4 transition-all duration-300 pointer-events-none" />
                  <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-cyan-holo/40 group-hover:border-cyan-holo group-hover:w-4 group-hover:h-4 transition-all duration-300 pointer-events-none" />

                  {/* Top Category Badges */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 transform transition-transform duration-300 group-hover:translate-x-1">
                    <span className="px-2.5 py-0.5 bg-canvas-glass border border-cyan-border/40 group-hover:border-cyan-holo/60 backdrop-blur-sm rounded-full text-[9px] font-mono text-cyan-holo tracking-wider transition-colors">
                      {project.category}
                    </span>
                    <span className="px-2 py-0.5 bg-crimson-muted/35 border border-crimson/30 group-hover:border-crimson/60 backdrop-blur-sm rounded-full text-[9px] font-mono text-crimson tracking-wider transition-colors">
                      EPISÓDIO {index + 1}
                    </span>
                  </div>

                  {/* Bottom Static metadata and crimson progress bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10 select-none transform transition-transform duration-300 group-hover:-translate-y-1">
                    <p className="text-[10px] text-[#8BA8C4] group-hover:text-cyan-holo/90 uppercase tracking-[0.2em] mb-1 font-brand-thin font-bold transition-colors">
                      COLEÇÃO &apos;26 SYSTEM
                    </p>
                    <h3 className="text-xl md:text-2xl font-display font-black uppercase text-white group-hover:text-cyan-holo tracking-wide mb-3 transition-colors">
                      {project.title}
                    </h3>
                    
                    <div className="flex items-center gap-3 text-xs text-[#8BA8C4]">
                      <span className="text-[#46D369] font-semibold text-[10px] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#46D369] animate-pulse" />
                        98% Match
                      </span>
                      <span>•</span>
                      <span>2026</span>
                      <span>•</span>
                      <span className="px-1.5 py-0.5 bg-white/10 group-hover:bg-cyan-holo/20 text-white group-hover:text-cyan-holo rounded text-[9px] font-mono transition-colors">
                        4K MASTER
                      </span>
                    </div>

                    {/* Crimson progress bar (playback context) */}
                    <div className="w-full h-[3px] bg-white/10 rounded-full mt-4 overflow-hidden relative">
                      <div className={`h-full bg-crimson ${progressRatio} rounded-full transition-all duration-500 group-hover:bg-gradient-to-r group-hover:from-crimson group-hover:to-cyan-holo`} />
                    </div>
                  </div>

                  {/* Absolute holographic hover overlay: Aincrad HUD element */}
                  <div className="absolute inset-0 bg-cyan-holo/[0.02] group-hover:bg-cyan-holo/[0.06] border-[1.5px] border-transparent group-hover:border-cyan-holo/30 rounded-2xl pointer-events-none transition-all duration-400" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Button - Visible on mobile under the grid */}
        <div className="mt-8 text-center md:hidden">
          <a
            href="#work"
            className="group relative inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs tracking-wider font-semibold uppercase bg-surface border border-stroke text-text-primary overflow-hidden transition-all duration-300"
          >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1.5px] rounded-full">
              <span className="absolute inset-0 accent-gradient rounded-full" />
              <span className="absolute inset-0 bg-bg rounded-full" />
            </span>
            <span className="relative z-10 flex items-center gap-2">
              View all work <span className="text-xs">→</span>
            </span>
          </a>
        </div>

      </div>

      {/* Lightbox / Details Overlay Modal */}
      <AnimatePresence>
        {activeLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl select-none"
            onClick={() => setActiveLightbox(null)}
          >
            {/* Close button */}
            <button
              onClick={() => setActiveLightbox(null)}
              className="absolute top-6 right-6 z-50 p-2 text-muted hover:text-text-primary transition-colors cursor-pointer text-xl"
            >
              ✕ Close
            </button>

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.4 }}
              className="sao-glass-panel relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Media viewer (Immersive Custom Player to bypass CSP constraints with elegance) */}
              {(() => {
                const currentYoutubeId = activeLightbox.tracks 
                  ? activeLightbox.tracks[selectedTrackIndex]?.youtubeId 
                  : activeLightbox.youtubeId;

                const currentImageUrl = currentYoutubeId 
                  ? `https://img.youtube.com/vi/${currentYoutubeId}/maxresdefault.jpg` 
                  : activeLightbox.image;

                return (
                  <div className="relative w-full overflow-hidden rounded-xl h-[220px] sm:h-[350px] md:h-[440px] bg-black border border-cyan-border/20 group/viewer shadow-[inset_0_0_40px_rgba(0,212,245,0.15)]">
                    {/* Background Artwork */}
                    <img
                      src={currentImageUrl}
                      alt={activeLightbox.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src.includes("maxresdefault.jpg")) {
                          target.src = target.src.replace("maxresdefault.jpg", "hqdefault.jpg");
                        } else if (target.src.includes("hqdefault.jpg")) {
                          target.src = target.src.replace("hqdefault.jpg", "sddefault.jpg");
                        } else {
                          target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800";
                        }
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover/viewer:scale-[1.03]"
                    />
                    
                    {/* Retro Grid / Halftone Matrix Layout Overlay */}
                    <div className="absolute inset-0 halftone-overlay opacity-15 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/70" />
                    
                    {/* Tech Corners / Reticle Crosshair (SAO Diegetic HUD feel) */}
                    <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#00D4F5] opacity-60" />
                    <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#00D4F5] opacity-60" />
                    <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#00D4F5] opacity-60" />
                    <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#00D4F5] opacity-60" />

                    {/* Immersive Play Action Target Link */}
                    <a
                      href={currentYoutubeId ? `https://youtu.be/${currentYoutubeId}` : (activeLightbox.link || "#")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center cursor-pointer group/play"
                    >
                      {/* Crimson Core Hologram Ring */}
                      <div className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D01452] shadow-[0_0_35px_rgba(208,20,82,0.6)] group-hover/play:bg-[#E81A60] group-hover/play:shadow-[0_0_50px_rgba(232,26,96,0.85)] transition-all duration-300 transform scale-100 group-hover/play:scale-105 active:scale-95">
                        <svg className="w-8 h-8 text-white ml-1.5 fill-white transition-transform group-hover/play:scale-110" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        
                        {/* High-frequency outward sonar pulses */}
                        <div className="absolute -inset-2 rounded-full border border-crimson/30 animate-[ping_2s_infinite] pointer-events-none" />
                        <div className="absolute -inset-4 rounded-full border border-cyan-border/20 animate-[ping_3s_infinite] pointer-events-none" />
                      </div>

                      <div className="mt-5 space-y-2">
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-black/85 backdrop-blur-md border border-[#00D4F5]/35 text-[10px] text-[#00D4F5] uppercase tracking-[0.25em] font-mono rounded-full font-bold shadow-[0_0_15px_rgba(0,212,245,0.25)] group-hover/play:text-white group-hover/play:border-crimson group-hover/play:shadow-[0_0_20px_rgba(208,20,82,0.4)] transition-all duration-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-ping" />
                          REPRODUZIR NO YOUTUBE
                        </span>
                        <p className="text-[9px] text-[#8BA8C4] uppercase tracking-wider max-w-xs sm:max-w-md mx-auto opacity-75 font-mono">
                          Para melhor imersão e áudio espacial, a faixa abrirá diretamente na plataforma oficial do YouTube
                        </p>
                      </div>
                    </a>

                    {/* Dynamic Graphic Equalizer (Real Framer Motion Animation) */}
                    <div className="absolute bottom-5 left-5 hidden sm:flex items-end gap-1 px-3 py-1.5 bg-black/60 backdrop-blur-md border border-cyan-border/20 rounded-md">
                      <span className="text-[8px] text-cyan-holo font-mono mr-2 uppercase tracking-wider font-bold">Signal Frequency</span>
                      {[0.3, 0.7, 0.2, 0.9, 0.5, 0.8, 0.1, 0.6].map((delay, idx) => (
                        <motion.div
                          key={idx}
                          animate={{ height: ["4px", "18px", "4px"] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut",
                            delay: delay,
                          }}
                          className="w-[3px] bg-cyan-holo rounded-full"
                        />
                      ))}
                    </div>

                    {/* HUD Metadata Overlay */}
                    <div className="absolute top-5 right-5 hidden sm:flex items-center gap-2 px-3 py-1 bg-black/60 backdrop-blur-md border border-cyan-border/20 rounded-md font-mono text-[8px] text-[#8BA8C4]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00D4F5] animate-pulse" />
                      <span>FPS: 60.00</span>
                      <span className="text-cyan-border/40">|</span>
                      <span>SRC: VP_STATION</span>
                    </div>
                  </div>
                );
              })()}

              {/* Playlist Section if it is a Grouped/Showcase release */}
              {activeLightbox.tracks && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-crimson shadow-[0_0_8px_#D01452] animate-pulse" />
                    <h4 className="text-[10px] text-cyan-holo uppercase tracking-[0.25em] font-mono font-bold">
                      Void Prism Playlist — Selecione a Faixa
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {activeLightbox.tracks.map((track, trackIdx) => {
                      const isPlaying = trackIdx === selectedTrackIndex;
                      return (
                        <button
                          key={trackIdx}
                          onClick={() => setSelectedTrackIndex(trackIdx)}
                          className={`text-left p-3 rounded-lg border transition-all duration-300 relative group cursor-pointer ${
                            isPlaying
                              ? "bg-canvas-glass border-cyan-holo/50 shadow-[0_0_12px_rgba(0,212,245,0.12)]"
                              : "bg-black/35 border-cyan-border/5 hover:border-cyan-border/30"
                          }`}
                        >
                          <div className="flex gap-2 min-w-0">
                            <span className={`font-mono text-[9px] mt-0.5 shrink-0 ${isPlaying ? 'text-[#00D4F5] font-bold' : 'text-[#8BA8C4]/40'}`}>
                              {String(trackIdx + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0 space-y-0.5">
                              <p className={`text-xs font-bold uppercase tracking-wider truncate transition-colors ${isPlaying ? 'text-[#00D4F5]' : 'text-text-primary'}`}>
                                {track.title.replace("Void Prism - ", "").replace("VOID PRISM - ", "")}
                              </p>
                              <p className="text-[8px] text-[#8BA8C4] font-mono uppercase tracking-wider truncate">
                                {track.category || "Single"}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Informational description header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-2">
                <div className="space-y-4 flex-1">
                  <div>
                    <span className="text-xs text-cyan-holo uppercase tracking-[0.25em] font-mono">
                      {activeLightbox.tracks ? activeLightbox.tracks[selectedTrackIndex].category : activeLightbox.category}
                    </span>
                    <h3 className="text-3xl md:text-5xl font-display font-black uppercase text-white tracking-wide mt-1">
                      {activeLightbox.tracks ? activeLightbox.tracks[selectedTrackIndex].title : activeLightbox.title}
                    </h3>
                  </div>

                  <div className="pt-2">
                    <a
                      href={activeLightbox.tracks ? `https://youtu.be/${activeLightbox.tracks[selectedTrackIndex].youtubeId}` : (activeLightbox.link || "#")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs tracking-wider font-bold uppercase rounded bg-crimson hover:bg-crimson-hover text-white transition-all duration-300 shadow-[0_0_15px_rgba(208,20,82,0.4)] hover:scale-105 active:scale-95"
                    >
                      <span>
                        {activeLightbox.tracks 
                          ? "🎬 ASSISTIR ESSE SINGLE NO YOUTUBE" 
                          : activeLightbox.youtubeId 
                            ? "🎬 ASSISTIR NO YOUTUBE" 
                            : "🩸 ACESSAR GPT NO CHATGPT"
                        }
                      </span>
                      <span className="text-sm font-bold">→</span>
                    </a>
                  </div>
                </div>

                <div className="max-w-md font-body text-xs md:text-sm text-[#8BA8C4] font-light leading-relaxed whitespace-pre-line">
                  {activeLightbox.tracks ? activeLightbox.tracks[selectedTrackIndex].description : activeLightbox.description}
                </div>
              </div>

              {/* Metadata details row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-cyan-border/20 text-xs">
                <div>
                  <p className="text-muted/65 uppercase tracking-wider mb-1 font-brand-thin font-bold font-bold">PRODUTOR</p>
                  <p className="font-semibold text-text-primary">Stellar Bridge Ent.</p>
                </div>
                <div>
                  <p className="text-muted/65 uppercase tracking-wider mb-1 font-brand-thin font-bold">BPM / FREQUÊNCIA</p>
                  <p className="font-semibold text-[#00D4F5]">
                    {activeLightbox.tracks 
                      ? (activeLightbox.tracks[selectedTrackIndex].tech?.match(/\d+\s*BPM/)?.[0] || "140 BPM") 
                      : "44.1 kHz"}
                  </p>
                </div>
                <div>
                  <p className="text-muted/65 uppercase tracking-wider mb-1 font-brand-thin font-bold font-bold font-bold">GRUPO</p>
                  <p className="font-semibold text-text-primary">VOID PRISM</p>
                </div>
                <div>
                  <p className="text-muted/65 uppercase tracking-wider mb-1 font-brand-thin font-bold font-bold">TECNOLOGIA & SOUND</p>
                  <p className="font-semibold text-[#C8A84B]">
                    {activeLightbox.tracks 
                      ? (activeLightbox.tracks[selectedTrackIndex].tech || activeLightbox.tech) 
                      : (activeLightbox.tech || "Houdini / UE5 / Nuke / WebGL")}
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
