import { motion } from "motion/react";
import { 
  GitBranch, 
  GitFork, 
  Star, 
  ExternalLink, 
  ShieldCheck, 
  Code2, 
  BookOpen,
  FolderGit2,
  Gamepad2,
  Sparkles
} from "lucide-react";
import { GITHUB_REPOS } from "../data";

export default function GithubRepositories() {
  return (
    <section id="repositories" className="bg-bg py-16 md:py-24 border-t border-stroke/30 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-holo/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-16 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-[1px] bg-cyan-border/50" />
              <span className="text-xs text-[#00D4F5] uppercase tracking-[0.3em] font-mono font-bold flex items-center gap-2">
                <FolderGit2 className="w-3.5 h-3.5" />
                ECOSSISTEMA OPEN SOURCE &amp; DEV
              </span>
            </div>

            <h2 className="text-4xl md:text-6xl font-display font-black tracking-[-0.03em] uppercase text-white">
              REPOSITÓRIOS <span className="text-cyan-holo font-brand-thin tracking-widest font-light">&amp; GITHUB</span>
            </h2>

            <p className="text-sm md:text-base text-muted font-light leading-relaxed font-body">
              Acesse diretamente os códigos-fonte, módulos para Foundry Virtual Tabletop, manifestos de IA e ferramentas desenvolvidas por Nelson Antonio no GitHub.
            </p>
          </div>

          {/* Direct Organization Link Button */}
          <div className="flex items-center gap-3">
            <a
              id="github-profile-link"
              href="https://github.com/SoftMissT"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2.5 rounded-lg px-6 py-3.5 text-xs tracking-wider font-semibold uppercase bg-canvas-glass border border-cyan-border text-white overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(0,212,245,0.12)] hover:border-cyan-holo"
            >
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1.5px] rounded-lg">
                <span className="absolute inset-0 bg-gradient-to-r from-crimson to-cyan-holo rounded-lg" />
                <span className="absolute inset-0 bg-canvas-base rounded-lg" />
              </span>
              <span className="relative z-10 flex items-center gap-2 font-mono font-bold">
                <Code2 className="w-4 h-4 text-cyan-holo" />
                VER PERFIL NO GITHUB (@SoftMissT)
                <ExternalLink className="w-3.5 h-3.5 text-cyan-holo transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </motion.div>

        {/* Repositories Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GITHUB_REPOS.map((repo, index) => {
            const isConnectionGuard = repo.repoName.includes("connection-guard");
            const isBatata = repo.repoName.includes("Batata");

            const IconComponent = isConnectionGuard 
              ? ShieldCheck 
              : isBatata 
                ? Gamepad2 
                : BookOpen;

            return (
              <motion.div
                key={repo.id}
                id={`repo-card-${repo.repoName}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                className="group relative flex flex-col justify-between rounded-2xl bg-canvas-deep/80 border border-cyan-border/20 backdrop-blur-md p-6 sm:p-7 transition-all duration-500 hover:border-cyan-holo/60 hover:shadow-[0_0_35px_rgba(0,212,245,0.15)] hover:-translate-y-1"
              >
                {/* Diegetic corner reticles */}
                <div className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-cyan-holo/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-cyan-holo/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 w-2.5 h-2.5 border-b border-l border-cyan-holo/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-cyan-holo/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="space-y-4">
                  {/* Top Badges & Meta */}
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-cyan-border/15">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-holo/10 border border-cyan-holo/30 text-[10px] font-mono text-cyan-holo font-bold uppercase tracking-wider">
                        <IconComponent className="w-3.5 h-3.5 text-cyan-holo shrink-0" />
                        {repo.status}
                      </span>
                      {repo.version && (
                        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#8BA8C4]">
                          {repo.version}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-[#8BA8C4]">
                      <span 
                        className="w-2 h-2 rounded-full inline-block"
                        style={{ backgroundColor: repo.languageColor || "#00D4F5" }}
                      />
                      <span className="text-[11px] text-text-primary/90 font-medium">{repo.language}</span>
                    </div>
                  </div>

                  {/* Title and Repo Name */}
                  <div className="space-y-2">
                    <p className="text-xs font-mono text-[#8BA8C4] flex items-center gap-1">
                      <span>{repo.owner}</span>
                      <span className="text-cyan-border/40">/</span>
                      <span className="text-cyan-holo/70 font-semibold">{repo.repoName}</span>
                    </p>

                    <a
                      href={repo.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-xl font-bold font-display text-white group-hover:text-cyan-holo transition-colors leading-snug"
                    >
                      {repo.name}
                    </a>

                    <p className="text-xs sm:text-sm text-[#8BA8C4] font-light font-body leading-relaxed line-clamp-4">
                      {repo.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {repo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.03] border border-cyan-border/20 text-[#8BA8C4] group-hover:border-cyan-holo/30 transition-colors"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Direct CTA Link to the real Repository */}
                <div className="pt-6 mt-6 border-t border-cyan-border/15 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[#8BA8C4]/80">
                    <div className="flex items-center gap-3">
                      {repo.stars !== undefined && (
                        <div className="flex items-center gap-1 hover:text-amber-300 transition-colors">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
                          <span>{repo.stars} stars</span>
                        </div>
                      )}
                      {repo.forks !== undefined && (
                        <div className="flex items-center gap-1 hover:text-cyan-holo transition-colors">
                          <GitFork className="w-3.5 h-3.5 text-cyan-holo" />
                          <span>{repo.forks}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-[10px] text-muted">
                      <GitBranch className="w-3 h-3 text-cyan-holo/70" />
                      <span>main</span>
                    </div>
                  </div>

                  {/* Real Link Action Button */}
                  <a
                    id={`open-repo-link-${repo.repoName}`}
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-crimson hover:bg-crimson-hover text-white text-xs font-bold font-mono uppercase tracking-wider transition-all duration-300 shadow-[0_0_15px_rgba(208,20,82,0.35)] hover:shadow-[0_0_22px_rgba(208,20,82,0.6)] hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>ACESSAR REPOSITÓRIO OFICIAL</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-0.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
