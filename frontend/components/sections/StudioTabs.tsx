'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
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
    GitFork,
    Layers,
    Play,
    ShieldCheck,
    Sparkles,
    Star,
    Swords,
    Wand2,
    X,
} from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { GITHUB_REPOS } from '@/data/repos';
import { JOURNAL_ENTRIES } from '@/data/journal';
import { Project } from '@/lib/types';

type StudioTabId = 'projetos' | 'foundry' | 'edicao';

const TABS: { id: StudioTabId; label: string; icon: typeof FolderKanban }[] = [
    { id: 'projetos', label: 'Projetos', icon: FolderKanban },
    { id: 'foundry', label: 'Foundry VTT', icon: Dices },
    { id: 'edicao', label: 'Edição & VFX', icon: Clapperboard },
];

const CARD_PROGRESS = [92, 84, 78, 95, 72, 68, 88, 76, 100];

const VFX_CAPABILITIES = [
    {
        title: 'Composição VFX & Optical',
        desc: 'Integração de CGI, chroma key avançado, tracking 3D, partículas e acabamento fotorrealista.',
        tag: 'VFX PIPELINE',
        icon: Wand2,
    },
    {
        title: 'Edição & Montagem Cinematográfica',
        desc: 'Ritmo narrativo, cortes dinâmicos, sound design sincronizado e visualizers musicais.',
        tag: 'POST-PRODUCTION',
        icon: Film,
    },
    {
        title: 'Simulações 3D & Shaders',
        desc: 'Refração prismática, iluminação volumétrica, assets em Three.js e ambientes escuros.',
        tag: 'CGI / 3D',
        icon: Layers,
    },
    {
        title: 'Color Grading & Finalização',
        desc: 'Look development dedicado em alto contraste, calibração para cinema digital e entrega multi-formato.',
        tag: 'COLOR LAB',
        icon: Sparkles,
    },
];

const getRepoIcon = (name: string) => {
    if (name.toLowerCase().includes('connection')) return ShieldCheck;
    if (name.toLowerCase().includes('batata')) return Gamepad2;
    if (name.toLowerCase().includes('vibe')) return Code2;
    return Cpu;
};

export default function StudioTabs() {
    const [activeTab, setActiveTab] = useState<StudioTabId>('projetos');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [activeTrackIndex, setActiveTrackIndex] = useState(0);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const aba = params.get('aba');
        if (aba === 'projetos' || aba === 'foundry' || aba === 'edicao') {
            setActiveTab(aba);
        }
    }, []);

    const handleSelectTab = (tabId: StudioTabId) => {
        setActiveTab(tabId);
        const url = new URL(window.location.href);
        url.searchParams.set('aba', tabId);
        window.history.replaceState(null, '', url.toString());
    };

    useEffect(() => {
        if (!selectedProject) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedProject(null);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedProject]);

    const orderedProjects = PROJECTS;
    const foundryRepos = GITHUB_REPOS.filter((r) => r.id !== 'repo-tudo-sobre-vibe-coding');

    return (
        <section
            id="studio"
            className="relative w-full py-20 md:py-28 px-4 md:px-10 bg-bg/40 backdrop-blur-[2px]"
        >
            <div className="max-w-360 mx-auto">
                {/* Header + Tabs */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-stroke">
                    <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neon-green mb-2">
                            CATÁLOGO // LUMENN MOOVIES
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white">
                            Produções{' '}
                            <span className="font-display italic font-normal">selecionadas</span>
                        </h2>
                    </div>

                    <div
                        role="tablist"
                        aria-label="Categorias do estúdio"
                        className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface border border-stroke self-start md:self-auto"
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
                                    className={`relative flex items-center gap-2 px-4 py-2 rounded-md text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                                        isSelected
                                            ? 'text-white'
                                            : 'text-text-secondary hover:text-white'
                                    }`}
                                >
                                    {isSelected && (
                                        <motion.span
                                            layoutId="studio-tab-indicator"
                                            transition={
                                                shouldReduceMotion
                                                    ? { duration: 0.1 }
                                                    : {
                                                          type: 'spring',
                                                          stiffness: 440,
                                                          damping: 34,
                                                      }
                                            }
                                            className="absolute inset-0 rounded-md bg-plum-elevated border border-neon-green/45"
                                        />
                                    )}
                                    <Icon
                                        className={`relative z-10 w-4 h-4 shrink-0 transition-colors duration-150 ${
                                            isSelected ? 'text-neon-green' : ''
                                        }`}
                                        aria-hidden="true"
                                    />
                                    <span className="relative z-10">{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Tab Panels */}
                <div className="relative min-h-105">
                    <AnimatePresence
                        mode="popLayout"
                        initial={false}
                    >
                        {activeTab === 'projetos' && (
                            <motion.div
                                key="tab-projetos"
                                role="tabpanel"
                                initial={
                                    shouldReduceMotion
                                        ? { opacity: 0 }
                                        : { opacity: 0, y: 10, filter: 'blur(3px)' }
                                }
                                animate={
                                    shouldReduceMotion
                                        ? { opacity: 1 }
                                        : { opacity: 1, y: 0, filter: 'blur(0px)' }
                                }
                                exit={
                                    shouldReduceMotion
                                        ? { opacity: 0, transition: { duration: 0.12 } }
                                        : {
                                              opacity: 0,
                                              y: -6,
                                              filter: 'blur(2px)',
                                              transition: {
                                                  duration: 0.14,
                                                  ease: [0.23, 1, 0.32, 1],
                                              },
                                          }
                                }
                                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                            >
                                {orderedProjects.map((project, i) => {
                                    const progress = CARD_PROGRESS[i % CARD_PROGRESS.length];
                                    return (
                                        <motion.button
                                            type="button"
                                            key={project.id}
                                            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                                            whileTap={
                                                shouldReduceMotion ? undefined : { scale: 0.985 }
                                            }
                                            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                                            onClick={() => {
                                                setSelectedProject(project);
                                                setActiveTrackIndex(0);
                                            }}
                                            className="group relative aspect-video w-full rounded-lg overflow-hidden bg-surface border border-stroke hover:border-neon-green/50 text-left cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-colors duration-150"
                                        >
                                            {project.image ? (
                                                <Image
                                                    src={project.image}
                                                    alt={project.title}
                                                    fill
                                                    loading={i < 6 ? 'eager' : 'lazy'}
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-surface flex flex-col justify-between p-5">
                                                    <div className="flex items-center justify-between">
                                                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neon-green">
                                                            FOUNDRY VTT V14+
                                                        </span>
                                                        <Swords
                                                            className="w-4 h-4 text-text-secondary"
                                                            aria-hidden="true"
                                                        />
                                                    </div>
                                                </div>
                                            )}

                                            {/* Halftone + dark base gradient for >= 4.5:1 text contrast */}
                                            <div className="absolute inset-0 halftone-overlay opacity-20 mix-blend-multiply pointer-events-none" />
                                            <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/45 to-black/10" />

                                            {/* Hover blur + editorial pill */}
                                            <div className="pointer-events-none absolute inset-0 bg-black/45 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-4">
                                                <span className="px-4 py-1.5 rounded-full bg-white text-[#141414] text-xs font-medium shadow-xl">
                                                    Abrir{' '}
                                                    <span className="font-display italic text-sm">
                                                        {project.title}
                                                    </span>
                                                </span>
                                            </div>

                                            {/* Top HUD index + Play indicator on hover */}
                                            <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                                                <span className="font-mono text-[10px] tracking-[0.16em] px-2 py-0.5 rounded bg-bg/80 border border-stroke text-neon-green tabular-nums">
                                                    {String(i + 1).padStart(2, '0')}
                                                </span>
                                                <span className="w-8 h-8 rounded-full bg-[#E50914] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg">
                                                    <Play
                                                        className="w-3.5 h-3.5 fill-current ml-0.5"
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                            </div>

                                            {/* Bottom Card Copy */}
                                            <div className="absolute bottom-3 left-4 right-4">
                                                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neon-green mb-1 truncate">
                                                    {project.category}
                                                </p>
                                                <h3 className="text-[17px] font-bold text-white leading-snug line-clamp-1">
                                                    {project.title}
                                                </h3>
                                            </div>

                                            {/* Surgical #E50914 Progress Bar at bottom of card */}
                                            <div className="absolute bottom-0 left-0 right-0 h-0.75 bg-stroke/80">
                                                <div
                                                    className="h-full bg-[#E50914]"
                                                    style={{ width: `${progress}%` }}
                                                />
                                            </div>
                                        </motion.button>
                                    );
                                })}
                            </motion.div>
                        )}

                        {activeTab === 'foundry' && (
                            <motion.div
                                key="tab-foundry"
                                role="tabpanel"
                                initial={
                                    shouldReduceMotion
                                        ? { opacity: 0 }
                                        : { opacity: 0, y: 10, filter: 'blur(3px)' }
                                }
                                animate={
                                    shouldReduceMotion
                                        ? { opacity: 1 }
                                        : { opacity: 1, y: 0, filter: 'blur(0px)' }
                                }
                                exit={
                                    shouldReduceMotion
                                        ? { opacity: 0, transition: { duration: 0.12 } }
                                        : {
                                              opacity: 0,
                                              y: -6,
                                              filter: 'blur(2px)',
                                              transition: {
                                                  duration: 0.14,
                                                  ease: [0.23, 1, 0.32, 1],
                                              },
                                          }
                                }
                                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                            >
                                {foundryRepos.map((repo, i) => {
                                    const Icon = getRepoIcon(repo.name);
                                    const progress = CARD_PROGRESS[i % CARD_PROGRESS.length];
                                    return (
                                        <motion.div
                                            key={repo.id}
                                            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                                            transition={{
                                                duration: 0.22,
                                                ease: [0.23, 1, 0.32, 1],
                                            }}
                                            className="relative rounded-lg bg-surface border border-stroke hover:border-neon-green/45 p-6 flex flex-col justify-between gap-5 overflow-hidden transition-colors"
                                        >
                                            <div>
                                                <div className="flex items-center justify-between gap-3 mb-4">
                                                    <div className="w-9 h-9 rounded bg-plum-elevated border border-stroke flex items-center justify-center">
                                                        <Icon
                                                            className="w-4 h-4 text-neon-green"
                                                            aria-hidden="true"
                                                        />
                                                    </div>
                                                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-plum-elevated border border-stroke text-neon-green">
                                                        {repo.status}
                                                    </span>
                                                </div>

                                                <h3 className="text-lg font-bold text-white mb-2">
                                                    {repo.name}
                                                </h3>
                                                <p className="text-[15px] text-text-secondary leading-relaxed mb-4">
                                                    {repo.description}
                                                </p>

                                                <div className="flex flex-wrap gap-1.5">
                                                    {repo.tags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="font-mono text-[11px] px-2 py-0.5 rounded bg-bg border border-stroke text-text-secondary"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="space-y-4 pt-4 border-t border-stroke">
                                                <div className="flex items-center gap-4 text-xs font-mono text-text-secondary">
                                                    <span className="text-white">
                                                        {repo.language}
                                                    </span>
                                                    {repo.stars !== undefined && (
                                                        <span className="flex items-center gap-1">
                                                            <Star
                                                                className="w-3.5 h-3.5 text-neon-green"
                                                                aria-hidden="true"
                                                            />{' '}
                                                            {repo.stars}
                                                        </span>
                                                    )}
                                                    {repo.forks !== undefined && (
                                                        <span className="flex items-center gap-1">
                                                            <GitFork
                                                                className="w-3.5 h-3.5"
                                                                aria-hidden="true"
                                                            />{' '}
                                                            {repo.forks}
                                                        </span>
                                                    )}
                                                </div>

                                                <a
                                                    href={repo.repoUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded bg-plum-elevated hover:bg-stroke border border-stroke hover:border-neon-green/50 text-white text-sm font-medium transition-colors"
                                                >
                                                    <span>Ver no GitHub</span>
                                                    <ExternalLink
                                                        className="w-3.5 h-3.5 text-neon-green"
                                                        aria-hidden="true"
                                                    />
                                                </a>
                                            </div>

                                            <div className="absolute bottom-0 left-0 right-0 h-0.75 bg-stroke">
                                                <div
                                                    className="h-full bg-[#E50914]"
                                                    style={{ width: `${progress}%` }}
                                                />
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </motion.div>
                        )}

                        {activeTab === 'edicao' && (
                            <motion.div
                                key="tab-edicao"
                                role="tabpanel"
                                initial={
                                    shouldReduceMotion
                                        ? { opacity: 0 }
                                        : { opacity: 0, y: 10, filter: 'blur(3px)' }
                                }
                                animate={
                                    shouldReduceMotion
                                        ? { opacity: 1 }
                                        : { opacity: 1, y: 0, filter: 'blur(0px)' }
                                }
                                exit={
                                    shouldReduceMotion
                                        ? { opacity: 0, transition: { duration: 0.12 } }
                                        : {
                                              opacity: 0,
                                              y: -6,
                                              filter: 'blur(2px)',
                                              transition: {
                                                  duration: 0.14,
                                                  ease: [0.23, 1, 0.32, 1],
                                              },
                                          }
                                }
                                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                                className="space-y-8"
                            >
                                {/* Real Audiovisual Showcase Videos */}
                                <div className="space-y-4">
                                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neon-green">
                                        PEÇAS REAIS · EDIÇÃO, AFTERMOVIE &amp; MOTION
                                    </p>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {PROJECTS.filter((p) => Boolean(p.videoSrc)).map((vid) => (
                                            <button
                                                key={vid.id}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedProject(vid);
                                                    setActiveTrackIndex(0);
                                                }}
                                                className="group relative aspect-video w-full rounded-lg overflow-hidden bg-surface border border-stroke hover:border-neon-green/50 text-left cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-colors duration-150"
                                            >
                                                <Image
                                                    src={vid.image}
                                                    alt={vid.title}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 33vw"
                                                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/35 to-black/15" />
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <span className="w-12 h-12 rounded-full bg-[#E50914] group-hover:bg-crimson-hover text-white flex items-center justify-center shadow-[0_8px_24px_rgba(229,9,20,0.5)] transition-transform duration-200 group-hover:scale-110">
                                                        <Play
                                                            className="w-5 h-5 fill-current ml-0.5"
                                                            aria-hidden="true"
                                                        />
                                                    </span>
                                                </div>
                                                <div className="absolute bottom-3 left-4 right-4">
                                                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neon-green truncate">
                                                        {vid.category}
                                                    </p>
                                                    <h3 className="text-base font-bold text-white leading-snug line-clamp-1">
                                                        {vid.title}
                                                    </h3>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {VFX_CAPABILITIES.map((cap) => {
                                        const Icon = cap.icon;
                                        return (
                                            <div
                                                key={cap.title}
                                                className="rounded-lg bg-surface border border-stroke p-6 flex items-start gap-4"
                                            >
                                                <div className="w-10 h-10 rounded bg-plum-elevated border border-stroke flex items-center justify-center shrink-0">
                                                    <Icon
                                                        className="w-5 h-5 text-neon-green"
                                                        aria-hidden="true"
                                                    />
                                                </div>
                                                <div>
                                                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neon-green block mb-1">
                                                        {cap.tag}
                                                    </span>
                                                    <h3 className="text-lg font-bold text-white mb-1.5">
                                                        {cap.title}
                                                    </h3>
                                                    <p className="text-[15px] text-text-secondary leading-relaxed">
                                                        {cap.desc}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                                    <div className="lg:col-span-7 rounded-lg bg-surface border border-stroke p-6">
                                        <div className="flex items-center justify-between gap-4 mb-5">
                                            <div>
                                                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neon-green">
                                                    FICHA CORPORATIVA
                                                </p>
                                                <h3 className="text-xl font-bold text-white mt-1">
                                                    Lumenn Moovies Produtora
                                                </h3>
                                            </div>
                                            <span className="font-mono text-xs px-3 py-1 rounded bg-plum-elevated border border-neon-green/40 text-neon-green">
                                                ATIVA
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-stroke">
                                            <div>
                                                <p className="font-mono text-[11px] uppercase text-text-secondary mb-1">
                                                    CNAE
                                                </p>
                                                <p className="font-mono text-sm text-white">
                                                    5912-5/02
                                                </p>
                                            </div>
                                            <div>
                                                <p className="font-mono text-[11px] uppercase text-text-secondary mb-1">
                                                    FOCO
                                                </p>
                                                <p className="font-mono text-sm text-white">
                                                    Pós-Produção
                                                </p>
                                            </div>
                                            <div>
                                                <p className="font-mono text-[11px] uppercase text-text-secondary mb-1">
                                                    LOCAL
                                                </p>
                                                <p className="font-mono text-sm text-white">
                                                    Arujá, SP
                                                </p>
                                            </div>
                                            <div>
                                                <p className="font-mono text-[11px] uppercase text-text-secondary mb-1">
                                                    PORTE
                                                </p>
                                                <p className="font-mono text-sm text-white">
                                                    Microempresa
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="lg:col-span-5 rounded-lg bg-surface border border-stroke p-6 space-y-3">
                                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neon-green">
                                            PUBLICAÇÕES &amp; REPOSITÓRIOS
                                        </p>
                                        {JOURNAL_ENTRIES.map((entry) => (
                                            <a
                                                key={entry.id}
                                                href={entry.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group flex items-center gap-3 p-2 -mx-2 rounded hover:bg-plum-elevated transition-colors"
                                            >
                                                <div className="relative w-12 h-9 rounded overflow-hidden shrink-0 border border-stroke">
                                                    <Image
                                                        src={entry.image}
                                                        alt=""
                                                        fill
                                                        sizes="48px"
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-semibold text-white truncate">
                                                        {entry.title}
                                                    </p>
                                                    <p className="font-mono text-[11px] text-text-secondary">
                                                        {entry.tag} · {entry.date}
                                                    </p>
                                                </div>
                                                <ArrowUpRight
                                                    className="w-4 h-4 text-neon-green shrink-0"
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Expanded Lightbox Modal with Player & Technical Sheet */}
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
                        className="fixed inset-0 z-100 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={
                                shouldReduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0 }
                            }
                            animate={shouldReduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
                            exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-xl bg-surface border border-stroke shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                aria-label="Fechar modal"
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-bg/90 border border-stroke flex items-center justify-center text-white hover:bg-plum-elevated transition-colors cursor-pointer"
                            >
                                <X
                                    className="w-4 h-4"
                                    aria-hidden="true"
                                />
                            </button>

                            {/* Integrated Player (Local MP4, YouTube) or 16:9 Key Art */}
                            {selectedProject.videoSrc ? (
                                <div className="relative aspect-video bg-black">
                                    <video
                                        key={selectedProject.videoSrc}
                                        src={selectedProject.videoSrc}
                                        poster={selectedProject.image}
                                        controls
                                        playsInline
                                        autoPlay
                                        preload="metadata"
                                        className="w-full h-full object-contain bg-black"
                                    />
                                </div>
                            ) : selectedProject.youtubeId && !selectedProject.tracks ? (
                                <div className="relative aspect-video bg-black">
                                    <iframe
                                        title={selectedProject.title}
                                        src={`https://www.youtube.com/embed/${selectedProject.youtubeId}`}
                                        className="absolute inset-0 w-full h-full"
                                        loading="lazy"
                                        allowFullScreen
                                    />
                                </div>
                            ) : selectedProject.tracks ? (
                                <div className="relative aspect-video bg-black">
                                    <iframe
                                        title={selectedProject.tracks[activeTrackIndex].title}
                                        src={`https://www.youtube.com/embed/${selectedProject.tracks[activeTrackIndex].youtubeId}`}
                                        className="absolute inset-0 w-full h-full"
                                        loading="lazy"
                                        allowFullScreen
                                    />
                                </div>
                            ) : selectedProject.image ? (
                                <div className="relative aspect-video bg-black">
                                    <Image
                                        src={selectedProject.image}
                                        alt={selectedProject.title}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 896px"
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-surface via-transparent to-transparent" />
                                </div>
                            ) : null}

                            {/* Technical Sheet */}
                            <div className="p-6 md:p-8 space-y-5">
                                <div>
                                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-neon-green mb-1.5">
                                        {selectedProject.category}
                                    </p>
                                    <h3
                                        id="lightbox-project-title"
                                        className="text-2xl md:text-3xl font-bold tracking-[-0.02em] text-white"
                                    >
                                        {selectedProject.title}
                                    </h3>
                                </div>

                                {selectedProject.description && (
                                    <p className="text-[15px] text-text-secondary leading-relaxed max-w-[65ch]">
                                        {selectedProject.description}
                                    </p>
                                )}

                                {selectedProject.tech && (
                                    <div className="p-4 rounded-lg bg-bg border border-stroke">
                                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neon-green mb-1">
                                            FICHA TÉCNICA
                                        </p>
                                        <p className="font-mono text-xs text-white">
                                            {selectedProject.tech}
                                        </p>
                                    </div>
                                )}

                                {selectedProject.tracks && (
                                    <div className="space-y-2 pt-2">
                                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-neon-green">
                                            EPISÓDIOS / FAIXAS
                                        </p>
                                        {selectedProject.tracks.map((track, idx) => (
                                            <button
                                                type="button"
                                                key={idx}
                                                onClick={() => setActiveTrackIndex(idx)}
                                                className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                                                    idx === activeTrackIndex
                                                        ? 'bg-plum-elevated border-neon-green/50 text-white'
                                                        : 'bg-bg border-stroke text-text-secondary hover:bg-plum-elevated/60 hover:text-white'
                                                }`}
                                            >
                                                <div>
                                                    <p className="text-sm font-semibold text-white">
                                                        {track.title}
                                                    </p>
                                                    <p className="text-xs text-text-secondary mt-0.5">
                                                        {track.category}
                                                    </p>
                                                </div>
                                                {idx === activeTrackIndex && (
                                                    <span className="w-7 h-7 rounded-full bg-[#E50914] text-white flex items-center justify-center shrink-0">
                                                        <Play
                                                            className="w-3 h-3 fill-current ml-0.5"
                                                            aria-hidden="true"
                                                        />
                                                    </span>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                <div className="flex flex-wrap items-center gap-3 pt-2">
                                    {selectedProject.link && (
                                        <a
                                            href={selectedProject.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#E50914] hover:bg-crimson-hover text-white font-semibold text-sm transition-colors"
                                        >
                                            <Play
                                                className="w-4 h-4 fill-current"
                                                aria-hidden="true"
                                            />
                                            <span>Abrir Projeto</span>
                                            <ExternalLink
                                                className="w-3.5 h-3.5"
                                                aria-hidden="true"
                                            />
                                        </a>
                                    )}
                                    <Link
                                        href="/contato"
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded bg-plum-elevated hover:bg-stroke border border-stroke hover:border-neon-green/50 text-white font-medium text-sm transition-colors"
                                    >
                                        <span>Solicitar Orçamento</span>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
