import { motion } from "motion/react";
import { STATS } from "../data";
import { ShieldCheck, FileText, MapPin, Layers } from "lucide-react";

export default function Stats() {
  return (
    <section id="stats" className="bg-bg py-16 md:py-24 border-t border-stroke/30 relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Metric column wrappers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto select-none mb-16">
          {STATS.map((stat, index) => {
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                className="relative bg-canvas-deep/40 hover:bg-canvas-glass border border-cyan-border/10 rounded-2xl p-8 md:p-10 flex flex-col items-center text-center transition-all duration-300 group hover:border-[#00D4F5]/30 hover:shadow-[0_0_20px_rgba(0,212,245,0.08)]"
              >
                <div className="relative z-10 flex flex-col items-center">
                  {/* Styled numerical title using display bold brand font */}
                  <h3 className="text-5xl md:text-6xl font-display font-black tracking-[-0.03em] uppercase text-white mb-2">
                    {stat.number}
                  </h3>
                  
                  {/* Subtle label text */}
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8BA8C4] font-brand-thin font-bold">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Corporate Info HUD Section - SAO Glass Panel style */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mt-12 overflow-hidden rounded-2xl sao-glass-panel p-6 md:p-8 relative"
        >
          {/* Subtle branding watermarks */}
          <div className="absolute top-0 right-0 p-3 opacity-15 font-mono text-[9px] text-[#00D4F5] tracking-widest pointer-events-none select-none">
            SYSTEM-HUD // LMN-V1.0
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-cyan-border/20 pb-6 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#2EFF7A] animate-pulse" />
                <span className="text-[10px] text-[#00D4F5] tracking-[0.3em] uppercase font-mono">
                  SITUAÇÃO ATIVA
                </span>
              </div>
              <h4 className="text-2xl md:text-3xl font-display font-black uppercase text-white tracking-wide">
                Lumenn Moovies Produtora
              </h4>
              <p className="text-xs text-muted mt-1">
                Razão Social: <span className="text-text-primary">Nelson Antônio Silva Leme Gonçalves (ME)</span>
              </p>
            </div>
            
            <div className="mt-4 md:mt-0 px-4 py-2 bg-crimson-muted/30 border border-crimson/30 rounded-lg flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-crimson animate-pulse" />
              <div>
                <div className="text-[10px] text-muted leading-none uppercase">Porte</div>
                <div className="text-xs font-semibold text-white">Microempresa</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="flex gap-3">
              <div className="w-10 h-10 shrink-0 rounded-lg bg-cyan-holo/5 border border-cyan-holo/15 flex items-center justify-center text-cyan-holo">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-muted block uppercase tracking-wider font-mono">CNPJ</span>
                <span className="text-sm font-semibold text-white">44.622.794/0001-09</span>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-10 h-10 shrink-0 rounded-lg bg-cyan-holo/5 border border-cyan-holo/15 flex items-center justify-center text-cyan-holo">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-muted block uppercase tracking-wider font-mono">Atividade PRINCIPAL</span>
                <span className="text-xs text-white leading-relaxed font-medium">
                  CNAE 59.12-0/99 <br /> 
                  <span className="text-muted">Pós-produção cinematográfica, vídeos e TV (Artes/Cultura)</span>
                </span>
              </div>
            </div>

            <div className="flex gap-3 sm:col-span-2 md:col-span-1">
              <div className="w-10 h-10 shrink-0 rounded-lg bg-cyan-holo/5 border border-cyan-holo/15 flex items-center justify-center text-cyan-holo">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-muted block uppercase tracking-wider font-mono">Endereço</span>
                <address className="text-xs text-neutral-300 not-italic leading-relaxed font-medium">
                  Av. João Manoel, 600 - Centro <br />
                  Arujá - SP - CEP 07400-610
                </address>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
