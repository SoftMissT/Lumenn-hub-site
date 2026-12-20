import { useEffect, useRef, useState, FormEvent } from "react";
import Hls from "hls.js";
import { gsap } from "gsap";

export default function Footer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("VFX_LAB");
  const [message, setMessage] = useState("");

  // UI / Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Array<{ field: string; message: string }> | null>(null);
  const [successLeadId, setSuccessLeadId] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form Submission Handler calling the secure BFF endpoint
  const handleFormSubmission = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    setFieldErrors(null);
    setSuccessLeadId(null);
    setSuccessMsg(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, projectType, message }),
      });

      const result = await response.json();

      if (response.status === 201) {
        // Successful registration
        setSuccessLeadId(result.leadId);
        setSuccessMsg(result.message);
        // Clear fields
        setName("");
        setEmail("");
        setProjectType("VFX_LAB");
        setMessage("");
      } else if (response.status === 400) {
        // Validation Errors (semantic check failed)
        setFieldErrors(result.details || []);
        setSubmitError(result.error);
      } else if (response.status === 429) {
        // Rate Limited (Sliding Window Counter blocked IP)
        setSubmitError(result.message || "Limite de mensagens atingido. Tente mais tarde.");
      } else {
        setSubmitError(result.error || "Algo deu errado durante a validação no servidor.");
      }
    } catch (err) {
      setSubmitError("Erro ao enviar dados para a camada de segurança do servidor.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Playback & setup for streams with HLS hls.js
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const streamUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true,
      });
      hls.loadSource(streamUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((err) => console.log("Video autoPlay failed:", err));
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native Safari/iOS support
      video.src = streamUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch((err) => console.log("Video autoPlay failed:", err));
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  // Infinite GSAP marquee loop
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const animation = gsap.to(marquee, {
      xPercent: -50,
      ease: "none",
      duration: 35,
      repeat: -1,
    });

    return () => {
      animation.kill();
    };
  }, []);

  return (
    <footer
      id="resume"
      className="relative w-full pt-20 md:pt-28 pb-8 md:pb-12 bg-bg border-t border-stroke/30 overflow-hidden"
    >
      {/* Background Video (Flipped vertically, with heavy mask) */}
      <div className="absolute inset-x-0 bottom-0 top-0 overflow-hidden z-0 pointer-events-none select-none">
        <video
          ref={videoRef}
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover transform -translate-x-1/2 -translate-y-1/2 scale-y-[-1] opacity-35"
          muted
          loop
          playsInline
          autoPlay
        />
        {/* Scrim filters */}
        <div className="absolute inset-0 bg-black/60 mix-blend-multiply z-1" />
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-bg to-transparent z-2" />
      </div>

      <div className="relative z-10 w-full">
        {/* GSAP Marquee Track wrapper */}
        <div className="overflow-hidden w-full relative mb-16 md:mb-24 select-none pointer-events-none border-y border-cyan-border/10 py-4 bg-canvas-glass">
          <div
            ref={marqueeRef}
            className="flex whitespace-nowrap font-display font-black text-5xl md:text-7xl lg:text-8xl text-cyan-holo/10 tracking-[-0.02em] leading-none"
          >
            <span className="shrink-0 uppercase pr-8">
              {Array(10).fill("LUMENN MOOVIES PRODUTORA • VFX & CGI CINEMATIC • ").join("")}
            </span>
            <span className="shrink-0 uppercase pr-8">
              {Array(10).fill("LUMENN MOOVIES PRODUTORA • VFX & CGI CINEMATIC • ").join("")}
            </span>
          </div>
        </div>

        <div className="max-w-[1250px] mx-auto px-6 md:px-10 lg:px-16 space-y-16 md:space-y-24">
          
          {/* Main Contact action prompt card with secure interactive form */}
          <div className="sao-glass-panel flex flex-col items-center justify-center p-6 md:p-10 w-full max-w-3xl mx-auto rounded-2xl relative shadow-2xl space-y-6">
            <div className="text-center">
              <span className="text-xs text-crimson font-mono uppercase tracking-[0.3em] mb-3 font-bold block animate-pulse">
                CONTATO // PROTOCOLO DE INTERAÇÃO SEGURO (BFF + RLS SIMULADO)
              </span>
              
              <h3 className="text-4xl md:text-5xl font-display font-black uppercase text-white leading-[1.0] tracking-[-0.03em] mb-4">
                VAMOS PRODUZIR <span className="text-cyan-holo font-brand-thin tracking-widest font-light">ALGO ÉPICO JUNTOS</span>
              </h3>
              
              <p className="text-xs text-[#8BA8C4] font-body max-w-md mx-auto">
                Este formulário conecta-se a uma API Restrita sob proteção de Controle de Taxa por Janela Deslizante, codificação contextual Anti-XSS e isolamento Row-Level Security no Banco de Dados.
              </p>
            </div>

            {/* SECURE SUBMISSION FORM */}
            <form onSubmit={handleFormSubmission} className="w-full space-y-5 text-left md:px-4">
              
              {/* Field block: Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono tracking-widest uppercase text-cyan-holo font-bold flex justify-between">
                  <span>NOME DO REQUISITANTE // ALPHANUMERIC ONLY</span>
                  <span className="text-right text-text-tertiary">MAX 50 CHARS</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nome Ex: Nelson Leme"
                  maxLength={50}
                  className="w-full bg-canvas-base/80 border border-cyan-border/20 focus:border-cyan-holo rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-holo transition-all placeholder:text-text-tertiary font-body"
                />
                {fieldErrors?.find((err) => err.field === "name") && (
                  <p className="text-xs text-status-hp-critical font-mono">
                    ⚠️ {fieldErrors.find((err) => err.field === "name")?.message}
                  </p>
                )}
              </div>

              {/* Field block: Email */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono tracking-widest uppercase text-cyan-holo font-bold flex justify-between">
                  <span>ENDEREÇO DE EMAIL DE CONTATO</span>
                  <span className="text-right text-text-tertiary">MAX 80 CHARS</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu e-mail Ex: nelson@lumenn.com"
                  maxLength={80}
                  className="w-full bg-canvas-base/80 border border-cyan-border/20 focus:border-cyan-holo rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-holo transition-all placeholder:text-text-tertiary font-body"
                />
                {fieldErrors?.find((err) => err.field === "email") && (
                  <p className="text-xs text-status-hp-critical font-mono">
                    ⚠️ {fieldErrors.find((err) => err.field === "email")?.message}
                  </p>
                )}
              </div>

              {/* Field block: Project Type Category */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono tracking-widest uppercase text-cyan-holo font-bold">
                  CATEGORIA DO CONTRATO DE VFX // TYPE ALLOWLIST
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full bg-canvas-base/80 border border-cyan-border/20 focus:border-cyan-holo rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-holo transition-all font-body cursor-pointer"
                >
                  <option value="VFX_LAB" className="bg-canvas-deep text-white">Visuals: Estudos de Partículas Experimentais em VFX</option>
                  <option value="CGI_FANTASY" className="bg-canvas-deep text-white">Direção Dinâmica CGI & Fantasia</option>
                  <option value="SYSTEMS_INTEGRATION" className="bg-canvas-deep text-white">Integração de Sistemas & Shaders customizados</option>
                  <option value="GENERAL_INQUIRY" className="bg-canvas-deep text-white text-muted">Contatos Gerais ou Dúvidas de Parceria</option>
                </select>
              </div>

              {/* Field block: Message */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono tracking-widest uppercase text-cyan-holo font-bold flex justify-between">
                  <span>MENSAGEM CRIPTOGRAFADA // EXPLICIT PURIFICATION</span>
                  <span className="text-right text-text-tertiary">MAX 500 CHARS</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Descreva seu projeto ou estudo cinemático aqui..."
                  maxLength={500}
                  className="w-full bg-canvas-base/80 border border-cyan-border/20 focus:border-cyan-holo rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-holo transition-all placeholder:text-text-tertiary font-body resize-none"
                />
                {fieldErrors?.find((err) => err.field === "message") && (
                  <p className="text-xs text-status-hp-critical font-mono">
                    ⚠️ {fieldErrors.find((err) => err.field === "message")?.message}
                  </p>
                )}
              </div>

              {/* Status and feedback warnings */}
              {submitError && (
                <div className="p-3 bg-crimson-muted/30 border border-crimson/40 text-sm text-white rounded-lg font-mono">
                  ❌ Erro: {submitError}
                </div>
              )}

              {successMsg && (
                <div className="p-4 bg-status-hp-full/10 border border-status-hp-full/40 text-sm text-white rounded-lg font-mono space-y-2">
                  <p className="text-status-hp-full font-bold">✓ {successMsg}</p>
                  <div className="pt-2 border-t border-status-hp-full/20 flex flex-col sm:flex-row sm:justify-between gap-1 text-[11px] text-text-secondary">
                    <span>CUSTÓDIA DB: ISO-TENANTE-LUMENN</span>
                    <span>PROTOCOLO ID: <strong className="text-cyan-holo select-all">{successLeadId}</strong></span>
                  </div>
                </div>
              )}

              {/* Submit CTA Trigger */}
              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group relative cursor-pointer inline-flex items-center justify-center text-xs sm:text-sm font-semibold uppercase tracking-wider px-8 py-4 bg-white text-black rounded-lg select-none shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 disabled:scale-100 disabled:opacity-50"
                >
                  {/* Outer accent borders on hover */}
                  <span className="absolute -inset-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg bg-gradient-to-r from-crimson to-cyan-holo z-0" />
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-canvas-base rounded-lg z-0" />
                  
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-white flex items-center gap-2">
                    {isSubmitting ? (
                      <>
                        <span className="inline-block w-4 h-4 rounded-full border-2 border-cyan-holo border-t-transparent animate-spin" />
                        VALIDANDO E HIGIENIZANDO...
                      </>
                    ) : (
                      <>
                        ENVIAR SOLICITAÇÃO CRIPTOGRAFADA <span className="text-xs transition-transform duration-300 group-hover:translate-x-0.5 text-cyan-holo">▶</span>
                      </>
                    )}
                  </span>
                </button>
              </div>

            </form>
          </div>

          {/* Social and availability footer bar */}
          <div className="pt-8 border-t border-stroke/40 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Left: availability indicator */}
            <div className="flex items-center gap-3 select-none">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <p className="text-xs font-light text-muted uppercase tracking-wider font-body">
                Available for remote projects
              </p>
            </div>

            {/* Center: Social links row */}
            <div className="flex items-center gap-6 text-xs sm:text-sm font-light">
              {[
                { name: "YouTube", url: "https://youtube.com/@lumennmooviesprodutora1354?si=eeuhGWnySiLIPbAE" },
                { name: "LinkedIn", url: "https://www.linkedin.com/in/nelsonasilvaleme" },
                { name: "GitHub", url: "https://github.com/SoftMissT" }
              ].map((platform) => {
                return (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8BA8C4] hover:text-[#00D4F5] transition-colors hover:underline underline-offset-4 decoration-stroke"
                  >
                    {platform.name}
                  </a>
                );
              })}
            </div>

            {/* Right: Copyright disclaimer */}
            <div className="text-[10px] text-muted font-mono tracking-widest uppercase">
              Lumenn Moovies Produtora © {new Date().getFullYear()}
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
