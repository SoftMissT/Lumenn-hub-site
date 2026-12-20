"use client";

import { motion, useReducedMotion } from "motion/react";
import { GitBranch, GitFork, Star, ExternalLink, ShieldCheck, FolderGit2, Gamepad2, Sparkles } from "lucide-react";
import { GITHUB_REPOS } from "@/data/repos";

const getIcon = (name: string) => {
  if (name.toLowerCase().includes("connection")) return ShieldCheck;
  if (name.toLowerCase().includes("batata")) return Gamepad2;
  if (name.toLowerCase().includes("vibe")) return Sparkles;
  return FolderGit2;
};

export default function GithubRepositories() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section id="repositories" className="relative w-full py-20 md:py-32 px-4 md:px-8 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs text-crimson font-mono uppercase tracking-[0.3em] mb-3 block">REPOSITORIOS</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black uppercase text-white tracking-[-0.03em]">
            CODIGO ABERTO
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GITHUB_REPOS.map((repo, i) => {
            const Icon = getIcon(repo.name);
            return (
              <motion.div
                key={repo.id}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.36, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
                className="sao-glass-panel rounded-xl p-6 flex flex-col h-full"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-cyan-holo/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-cyan-holo" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-muted uppercase">{repo.owner}</p>
                      <p className="text-xs font-mono text-cyan-holo">{repo.version}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-1 rounded-full bg-status-new/10 text-status-new border border-status-new/20">
                    {repo.status}
                  </span>
                </div>

                <h3 className="text-lg font-display font-bold uppercase text-white mb-2">{repo.name}</h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-4 flex-1">{repo.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {repo.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-stroke/30 text-muted">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-xs text-muted mb-4">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: repo.languageColor }} />
                    {repo.language}
                  </span>
                  {repo.stars !== undefined && (
                    <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {repo.stars}</span>
                  )}
                  {repo.forks !== undefined && (
                    <span className="flex items-center gap-1"><GitFork className="w-3 h-3" /> {repo.forks}</span>
                  )}
                </div>

                <a
                  href={repo.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-crimson/10 border border-crimson/20 text-crimson rounded-lg font-display font-bold text-sm tracking-wider hover:bg-crimson hover:text-white active:scale-[0.98] transition-colors duration-150"
                >
                  VER NO GITHUB <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/SoftMissT"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 rounded-full text-sm text-text-secondary hover:text-white hover:border-white/30 active:scale-[0.98] transition-colors duration-150"
          >
            <GitBranch className="w-4 h-4" aria-hidden="true" /> Ver Perfil GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
