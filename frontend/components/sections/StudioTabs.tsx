"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  ArrowUpRight,
  Clapperboard,
  Code2,
  Cpu,
  Dices,
  ExternalLink,
  Film,
  FolderKanban,
  Gamepad2,
  GitBranch,
  GitFork,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Swords,
  Wand2,
  X,
} from "lucide-react";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { GITHUB_REPOS } from "@/data/repos";
import { JOURNAL_ENTRIES } from "@/data/journal";
import { Project } from "@/lib/types";

type StudioTabId = "projetos" | "foundry" | "edicao";

const TABS: { id: StudioTabId; label: string; subtitle: string; icon: typeof FolderKanban }[] = [
  { id: "projetos", label: "Projetos", subtitle: "IA, Sistemas & Music", icon: FolderKanban },
  { id: "foundry", label: "Foundry VTT", subtitle: "Módulos & Sistemas", icon: Dices },
  { id: "edicao", label: "Edição & VFX", subtitle: "CGI, Pós & Pipeline", icon: Clapperboard },
];

const VFX_CAPABILITIES = [
  {
    title: "Composição VFX & Optical",
    desc: "Integração de CGI, chroma key avançado, tracking 3D, partículas e acabamento fotorrealista.",
    tag: "VFX PIPELINE",
    icon: Wand2,
  },
  {
    title: "Edição & Montagem Cinematográfica",
    desc: "Ritmo narrativo, cortes dinâmicos, sound design sincronizado e visualizers musicais em alta frequência.",
    tag: "POST-PRODUCTION",
    icon: Film,
  },
  {
    title: "Simulações 3D & Shaders",
    desc: "Refração prismática, iluminação volumétrica, assets em Three.js e ambientes dark luxury.",
    tag: "CGI / 3D",
    icon: Layers,
  },
  {
    title: "Color Grading & Finalização",
    desc: "Look development dedicado em alto contraste, calibração para cinema digital e entrega multi-formato.",
    tag: "COLOR LAB",
    icon: Sparkles,
  },
];

const getRepoIcon = (name: string) => {
  if (name.toLowerCase().includes("connection")) return ShieldCheck;
  if (name.toLowerCase().includes("batata")) return Gamepad2;
  if (name.toLowerCase().includes("vibe")) return Code2;
  return Cpu;
};

export default function StudioTabs() {
  const [activeTab, setActiveTab] = useState<StudioTabId>("projetos");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const aba = params.get("aba");
    if (aba === "projetos" || aba === "foundry" || aba === "edicao") {
      setActiveTab(aba);
    }
  }, []);

  const handleSelectTab = (tabId: StudioTabId) => {
    setActiveTab(tabId);
    const url = new URL(window.location.href);
    url.searchParams.set("aba", tabId);
    window.history.replaceState(null, "", url.toString());
  };

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const featuredProject = PROJECTS[PROJECTS.length - 1]; // VOID PRISM
  const bentoProjects = PROJECTS.slice(0, PROJECTS.length - 1);
  const foundryRepos = GITHUB_REPOS.filter((r) => r.id !== "repo-tudo-sobre-vibe-coding");
  const vibeRepo = GITHUB_REPOS.find((r) => r.id === "repo-tudo-sobre-vibe-coding");

  return (
    <section id="studio" className="relative w-full py-24 md:py-36 px-4 md:px-8 lg:px-14">
      <div className="max-w-[1400px] mx-auto">
        {/* Header + Tab Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 pb-8 border-b border-white/10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-plum-elevated/80 border border-white/10 text-[10px] font-mono uppercase tracking-[0.22em] text-neon-green mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-crimson" aria-hidden="true" />
              ARQUIVO DO ESTÚDIO
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              Trabalhos por{" "}
              <span className="font-serif italic font-normal text-crimson">Disciplina</span>
            </h2>
          </div>

          {/* Double-Bezel Tab Switcher */}
          <div className="bezel-outer self-start lg:self-auto !rounded-2xl !p-1">
            <div
              role="tablist"
              aria-label="Categorias do estúdio"
              className="flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-[calc(1rem-4px)] bg-bg/90 p-1"
            >
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectTab(tab.id)}
                    className={`relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-left transition-colors duration-200 cursor-pointer ${
                      isSelected ? "text-white" : "text-text-secondary hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : "studioActiveTab"}
                        transition={{ type: "spring", duration: 0.42, bounce: 0.16 }}
                        className="absolute inset-0 rounded-xl bg-plum-elevated border border-crimson/55 shadow-[0_0_24px_rgba(208,20,82,0.28)] -z-10"
                      />
                    )}
                    <Icon
                      className={`w-4 h-4 shrink-0 ${isSelected ? "text-neon-green" : "text-muted"}`}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-display font-bold text-sm leading-none">
                        {tab.label}
                      </span>
                      <span className="hidden md:block font-mono text-[10px] text-muted mt-1">
                        {tab.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "projetos" && (
            <motion.div
              key="tab-projetos"
              role="tabpanel"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="space-y-8"
            >
              {/* Double-Bezel Featured Spotlight: VOID PRISM */}
              <div className="bezel-outer">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(featuredProject);
                    setActiveTrackIndex(0);
                  }}
                  className="bezel-inner group w-full text-left overflow-hidden cursor-pointer grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="relative lg:col-span-7 aspect-video lg:aspect-auto lg:min-h-[420px] overflow-hidden">
                    <Image
                      src={featuredProject.image}
                      alt={featuredProject.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg/85 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#150A1F]" />
                    <span className="absolute top-5 left-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg/85 border border-neon-green/40 font-mono text-[10px] uppercase tracking-[0.2em] text-neon-green">
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-green" aria-hidden="true" />
                      FLAGSHIP · {featuredProject.tracks?.length ?? 0} FAIXAS
                    </span>
                  </div>

                  <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between gap-6">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-crimson mb-2">
                        {featuredProject.category}
                      </p>
                      <h3 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-4 tracking-[-0.02em]">
                        {featuredProject.title}
                      </h3>
                      <p className="text-sm md:text-base text-text-secondary leading-relaxed mb-5">
                        {featuredProject.description}
                      </p>
                      {featuredProject.tech && (
                        <p className="font-mono text-xs text-muted">{featuredProject.tech}</p>
                      )}
                    </div>

                    <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-crimson text-white font-display font-bold text-xs uppercase tracking-wider">
                        <span>Abrir Visualizer</span>
                        <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5">
                          <Play className="w-3 h-3 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-neon-green" aria-hidden="true" />
                    </div>
                  </div>
                </button>
              </div>

              {/* Asymmetric 12-Col Bento Grid (8 Cards = 4 Perfectly Balanced Rows) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {bentoProjects.map((project, i) => (
                  <motion.div
                    key={project.id}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                    whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.2), ease: [0.32, 0.72, 0, 1] }}
                    className={`${project.gridSpan} bezel-outer`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(project);
                        setActiveTrackIndex(0);
                      }}
                      className="bezel-inner group w-full h-full text-left overflow-hidden cursor-pointer flex flex-col"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        {project.image ? (
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                          />
                        ) : (
                          /* Bespoke architectural cover when no dedicated artwork exists */
                          <div className="w-full h-full bg-[radial-gradient(ellipse_at_30%_30%,rgba(208,20,82,0.35),rgba(18,9,25,0.98)_70%)] flex flex-col justify-between p-6 pb-11 relative">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-green px-2.5 py-1 rounded-full bg-bg/70 border border-neon-green/30">
                                FOUNDRY VTT V14+
                              </span>
                              <Swords className="w-5 h-5 text-crimson" aria-hidden="true" />
                            </div>
                            <div>
                              <p className="font-serif italic text-2xl sm:text-3xl text-white/90">
                                Marvel Multiverso
                              </p>
                              <p className="font-mono text-xs text-text-secondary mt-1">
                                Sistema Completo PT-BR · Open Source
                              </p>
                            </div>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0614] via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-5 font-mono text-[10px] uppercase tracking-[0.2em] text-neon-green">
                          {project.category}
                        </span>
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2 group-hover:text-neon-green transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-xs font-mono text-muted pt-3 border-t border-white/8">
                          <span className="truncate pr-4">{project.tech}</span>
                          <span className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:bg-crimson/20 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <ArrowUpRight className="w-3.5 h-3.5 text-crimson group-hover:text-neon-green" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "foundry" && (
            <motion.div
              key="tab-foundry"
              role="tabpanel"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {foundryRepos.map((repo) => {
                  const Icon = getRepoIcon(repo.name);
                  return (
                    <div key={repo.id} className="bezel-outer">
                      <div className="bezel-inner p-6 h-full flex flex-col justify-between gap-5">
                        <div>
                          <div className="flex items-start justify-between gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-neon-green/10 border border-neon-green/30 flex items-center justify-center">
                              <Icon className="w-5 h-5 text-neon-green" aria-hidden="true" />
                            </div>
                            <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-neon-green/10 text-neon-green border border-neon-green/30">
                              {repo.status}
                            </span>
                          </div>

                          <h3 className="font-display font-bold text-xl text-white mb-2">
                            {repo.name}
                          </h3>
                          <p className="text-sm text-text-secondary leading-relaxed mb-4">
                            {repo.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {repo.tags.map((tag) => (
                              <span
                                key={tag}
                                className="font-mono text-[10px] px-2 py-0.5 rounded bg-bg/80 border border-white/10 text-text-secondary"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-white/8">
                          <div className="flex items-center gap-4 text-xs font-mono text-muted">
                            <span className="flex items-center gap-1.5 text-white">
                              <span className="w-2 h-2 rounded-full bg-neon-green" aria-hidden="true" />
                              {repo.language}
                            </span>
                            {repo.stars !== undefined && (
                              <span className="flex items-center gap-1">
                                <Star className="w-3.5 h-3.5 text-crimson" aria-hidden="true" /> {repo.stars}
                              </span>
                            )}
                            {repo.forks !== undefined && (
                              <span className="flex items-center gap-1">
                                <GitFork className="w-3.5 h-3.5" aria-hidden="true" /> {repo.forks}
                              </span>
                            )}
                          </div>

                          <a
                            href={repo.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-white font-display font-bold text-xs uppercase tracking-wider transition-colors duration-150"
                          >
                            <span>Abrir no GitHub</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Project Aincrad + Vibe Coding + RPG 3D */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bezel-outer">
                  <div className="bezel-inner p-7 h-full flex flex-col justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-green block mb-2">
                        SISTEMA AUTORAL D20 · 100 ANDARES
                      </span>
                      <h3 className="font-display font-bold text-2xl text-white mb-2">
                        The Glory Online: Project Aincrad
                      </h3>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        RPG de mesa autoral em d20 para Foundry VTT com maestria por arma, Sword Skills com Mana,
                        morte por zonas e classes com trilhas.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                      <a
                        href="https://github.com/SoftMissT/The-Glory-Online-Project-Aincrad"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-neon-green transition-colors"
                      >
                        <GitBranch className="w-4 h-4 text-crimson" aria-hidden="true" />
                        <span>Ver Repositório no GitHub</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      {vibeRepo && (
                        <a
                          href={vibeRepo.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-muted hover:text-white transition-colors"
                        >
                          Tudo sobre Vibe Coding (8 ★)
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bezel-outer">
                  <div className="bezel-inner p-7 h-full flex flex-col justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-crimson block mb-2">
                        INTERATIVO 3D
                      </span>
                      <h3 className="font-display font-bold text-2xl text-white mb-2">
                        Mesa RPG &amp; Dice 3D
                      </h3>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        Rolador de dados 3D com física em Three.js e guias de automação para Foundry VTT.
                      </p>
                    </div>
                    <Link
                      href="/rpg"
                      className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-neon-green/15 hover:bg-neon-green/25 border border-neon-green/40 text-neon-green font-display font-bold text-xs uppercase tracking-wider transition-colors"
                    >
                      <Dices className="w-4 h-4" aria-hidden="true" />
                      <span>Acessar Seção RPG</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "edicao" && (
            <motion.div
              key="tab-edicao"
              role="tabpanel"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {VFX_CAPABILITIES.map((cap) => {
                  const Icon = cap.icon;
                  return (
                    <div key={cap.title} className="bezel-outer">
                      <div className="bezel-inner p-7 h-full flex items-start gap-4">
                        <div className="w-11 h-11 rounded-xl bg-crimson/15 border border-crimson/35 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-crimson" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neon-green block mb-1">
                            {cap.tag}
                          </span>
                          <h3 className="font-display font-bold text-xl text-white mb-2">{cap.title}</h3>
                          <p className="text-sm text-text-secondary leading-relaxed">{cap.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bezel-outer">
                  <div className="bezel-inner p-7 h-full">
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-green">
                          DADOS DA PRODUTORA
                        </p>
                        <h3 className="font-display font-bold text-2xl text-white mt-1">
                          Lumenn Moovies Produtora
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-green/10 border border-neon-green/30 font-mono text-xs text-neon-green">
                        <span className="w-2 h-2 rounded-full bg-neon-green" aria-hidden="true" />
                        ATIVA
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10">
                      <div>
                        <p className="font-mono text-[10px] uppercase text-muted mb-1">CNAE</p>
                        <p className="font-mono text-sm text-white">5912-5/02</p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase text-muted mb-1">FOCO</p>
                        <p className="font-mono text-sm text-white">Pós-Produção</p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase text-muted mb-1">LOCAL</p>
                        <p className="font-mono text-sm text-white">Arujá, SP</p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase text-muted mb-1">PORTE</p>
                        <p className="font-mono text-sm text-white">Microempresa</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bezel-outer">
                  <div className="bezel-inner p-7 h-full space-y-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-crimson">
                      DIÁRIO &amp; PUBLICAÇÕES
                    </p>
                    {JOURNAL_ENTRIES.map((entry) => (
                      <a
                        key={entry.id}
                        href={entry.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3.5 p-2.5 -mx-2.5 rounded-xl hover:bg-white/5 transition-colors"
                      >
                        <div className="relative w-11 h-11 rounded-xl overflow-hidden shrink-0 border border-white/10">
                          <Image src={entry.image} alt="" fill sizes="44px" className="object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-[10px] text-neon-green uppercase">
                            {entry.tag} · {entry.date}
                          </span>
                          <p className="font-display font-bold text-sm text-white truncate group-hover:text-neon-green transition-colors">
                            {entry.title}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-neon-green shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-3xl plum-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Fechar modal"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-bg/85 border border-white/15 flex items-center justify-center text-white hover:border-crimson hover:text-crimson active:scale-95 transition-colors duration-150 cursor-pointer"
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

              <div className="p-7 md:p-9">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-neon-green mb-2">
                  {selectedProject.category}
                </p>
                <h3 id="lightbox-project-title" className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                  {selectedProject.title}
                </h3>

                {selectedProject.description && (
                  <p className="text-sm md:text-base text-text-secondary leading-relaxed mb-4">
                    {selectedProject.description}
                  </p>
                )}

                {selectedProject.tech && (
                  <p className="text-xs font-mono text-muted mb-4">{selectedProject.tech}</p>
                )}

                {selectedProject.tracks && (
                  <div className="mt-6 space-y-2">
                    <p className="text-xs font-mono uppercase tracking-wider text-neon-green mb-3">
                      PLAYLIST
                    </p>
                    {selectedProject.tracks.map((track, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setActiveTrackIndex(idx)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-colors duration-150 cursor-pointer ${
                          idx === activeTrackIndex
                            ? "border-neon-green/50 bg-neon-green/10"
                            : "border-white/10 bg-bg/40 hover:bg-white/5"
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
                    className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-crimson text-white rounded-full font-display font-bold text-xs uppercase tracking-wider hover:bg-crimson-hover active:scale-[0.98] transition-colors duration-150"
                  >
                    <span>Abrir Externo</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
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
