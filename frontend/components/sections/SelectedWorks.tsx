"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";
import { ExternalLink, Play, X } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Project } from "@/lib/types";

export default function SelectedWorks() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const progressRatios = [0.75, 0.6, 0.85, 0.5, 0.95, 0.4, 0.7, 0.65];

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="work" className="relative w-full py-20 md:py-32 px-4 md:px-8 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs text-crimson font-mono uppercase tracking-[0.3em] mb-3 block">SESSOES</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black uppercase text-white tracking-[-0.03em]">
            TRABALHOS SELECIONADOS
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {PROJECTS.map((project, i) => (
            <motion.button
              type="button"
              key={project.id}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
              whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.38, delay: Math.min(i * 0.05, 0.25), ease: [0.23, 1, 0.32, 1] }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => { setSelectedProject(project); setActiveTrackIndex(0); }}
              className={`${project.gridSpan} relative group cursor-pointer rounded-xl overflow-hidden border border-white/5 bg-surface text-left`}
            >
              <div className={`relative ${project.aspectRatio} overflow-hidden`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes={project.gridSpan.includes("col-span-7") ? "(max-width: 768px) 100vw, 58vw" : project.gridSpan.includes("col-span-5") ? "(max-width: 768px) 100vw, 42vw" : "100vw"}
                  priority={i === 0}
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Progress bar */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-stroke/20">
                  <div className="h-full bg-gradient-to-r from-crimson to-cyan-holo" style={{ width: `${progressRatios[i] * 100}%` }} />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-holo mb-1">{project.category}</p>
                  <h3 className="text-lg md:text-xl font-display font-bold uppercase text-white leading-tight">{project.title}</h3>
                </div>

                {project.youtubeId && (
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-crimson/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Play className="w-4 h-4 text-white fill-current ml-0.5" aria-hidden="true" />
                  </div>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-project-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Fechar modal"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 active:scale-95 transition-colors duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              {selectedProject.youtubeId && !selectedProject.tracks && (
                <div className="relative aspect-video">
                  <iframe
                    title={selectedProject.title}
                    src={`https://www.youtube.com/embed/${selectedProject.youtubeId}`}
                    className="absolute inset-0 w-full h-full"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
              )}

              {selectedProject.tracks && (
                <div className="relative aspect-video">
                  <iframe
                    title={selectedProject.tracks[activeTrackIndex].title}
                    src={`https://www.youtube.com/embed/${selectedProject.tracks[activeTrackIndex].youtubeId}`}
                    className="absolute inset-0 w-full h-full"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
              )}

              <div className="p-6 md:p-8">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-holo mb-2">{selectedProject.category}</p>
                <h3 id="lightbox-project-title" className="text-2xl md:text-3xl font-display font-bold uppercase text-white mb-4">{selectedProject.title}</h3>

                {selectedProject.description && (
                  <p className="text-sm text-text-secondary leading-relaxed mb-4">{selectedProject.description}</p>
                )}

                {selectedProject.tech && (
                  <p className="text-xs font-mono text-muted mb-4">{selectedProject.tech}</p>
                )}

                {selectedProject.tracks && (
                  <div className="mt-6 space-y-2">
                    <p className="text-xs font-mono uppercase tracking-wider text-cyan-holo mb-3">PLAYLIST</p>
                    {selectedProject.tracks.map((track, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setActiveTrackIndex(idx)}
                        className={`w-full text-left p-3 rounded-lg border transition-colors duration-150 cursor-pointer ${
                          idx === activeTrackIndex
                            ? "border-cyan-holo/30 bg-cyan-holo/5"
                            : "border-white/5 bg-white/[0.02] hover:bg-white/5"
                        }`}
                      >
                        <p className="text-sm font-medium text-white">{track.title}</p>
                        <p className="text-xs text-muted mt-1">{track.category}</p>
                      </button>
                    ))}
                  </div>
                )}

                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-crimson text-white rounded-lg font-display font-bold text-sm tracking-wider hover:bg-crimson-hover active:scale-[0.98] transition-colors duration-150"
                  >
                    ABRIR EXTERNO <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
