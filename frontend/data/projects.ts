import { Project } from "@/lib/types";

export const PROJECTS: Project[] = [
  {
    id: "proj-vibe-coding",
    title: "Tudo sobre Vibe Coding",
    category: "Hub de IA, Agentes & Contexto",
    image: "https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/banner-tudo-sobre-vibe-coding.webp",
    gridSpan: "md:col-span-6",
    aspectRatio: "aspect-video",
    description:
      "Hub de conhecimento aberto sobre programação guiada por IA, agentes autônomos e engenharia de contexto. Reúne guias, workflows, memória e orquestração multi-agente para Claude, Gemini, Antigravity e Codex.",
    tech: "Python / AI Agents / Context Engineering / Multi-Agent Workflows",
    link: "https://softmisst.github.io/tudo-sobre-vibe-coding/",
  },
  {
    id: "proj-lumenn-frame",
    title: "Lumenn Frame",
    category: "Foundry VTT · Direção Cinematográfica",
    image: "https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/lumenn_frame.webp",
    gridSpan: "md:col-span-6",
    aspectRatio: "aspect-video",
    description:
      "Módulo para Foundry VTT focado em storyboard visual, transições cinematográficas e controle de cena para elevar a imersão de mestres e jogadores durante as sessões.",
    tech: "Foundry VTT / JavaScript / Storyboard & Transitions",
    link: "https://github.com/SoftMissT/Lumenn-Frame",
  },
  {
    id: "proj-lumenn-phone-hub",
    title: "Lumenn Phone Hub",
    category: "Foundry VTT v13-v14 · Diegetic UI",
    image: "https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/lumenn-phone-hub-banner.webp",
    gridSpan: "md:col-span-6",
    aspectRatio: "aspect-video",
    description:
      "Celular diegético independente de sistema para Foundry VTT (v13-v14), integrando mensagens, redes sociais, banco e notícias diretamente dentro da mesa de RPG.",
    tech: "Foundry VTT v13-v14 / JavaScript / System Agnostic UI",
    link: "https://github.com/SoftMissT/Lumenn-phone-hub",
  },
  {
    id: "proj-aincrad-glory",
    title: "The Glory Online: Project Aincrad",
    category: "Sistema Próprio de RPG d20",
    image: "https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/banner-softmisst.webp",
    gridSpan: "md:col-span-6",
    aspectRatio: "aspect-video",
    description:
      "RPG de mesa autoral em d20 para uma torre de 100 andares: maestria por arma, Sword Skills com Mana, morte por zonas e classes com trilhas, construído para rodar no Foundry VTT.",
    tech: "Game Design / Foundry VTT / d20 System / JavaScript",
    link: "https://github.com/SoftMissT/The-Glory-Online-Project-Aincrad",
  },
  {
    id: "proj-void-prism",
    title: "VOID PRISM",
    category: "LUMENN Flagship Group · VFX & Music",
    image: "https://i.imgur.com/F5rRYRF.png",
    gridSpan: "md:col-span-12",
    aspectRatio: "aspect-video md:aspect-auto md:h-[540px]",
    description:
      "Projeto audiovisual e musical dark luxury cyberpunk sob a Lumenn Moovies. Conceito baseado na física da refração: void (vazio) + prism (prisma) = espectro de luz criado quando a luz atravessa o vazio.",
    tech: "5th Gen K-pop / Dark Luxury / Cyberpunk / Visualizers & VFX",
    youtubeId: "kDm3aAZDi14",
    tracks: [
      {
        title: "Void Prism - Back Door",
        youtubeId: "KMyb06TOUVg",
        category: "5th Gen Girl Crush",
        tech: "130 BPM / Futuristic EDM Trap / Deep House Undertones / Industrial Glitch",
        description:
          "Dark luxury girl crush, futuristic EDM trap, sleek synth-pop, deep house undertones, industrial glitch, heavy 808 sub bass.",
      },
      {
        title: "VOID PRISM - VOLTAGE | Official Visualizer",
        youtubeId: "kDm3aAZDi14",
        category: "Title Track Visualizer",
        tech: "140 BPM / High-Voltage Cyberpunk / Heavy sub-bass / Refraction Shaders",
        description:
          "VOLTAGE is a dark cyberpunk K-pop visualizer charged with neon, prism light and electric attitude.",
      },
      {
        title: "Void Prism - Hashtag Psycho",
        youtubeId: "GlR35kEztO4",
        category: "B-Side Single",
        tech: "142 BPM / Dark Funk-Pop / Glossy Trap Beat",
        description:
          "Dark funk-pop, glossy trap beat, heavy 808 bass, punchy clap snares, elastic synth bassline.",
      },
      {
        title: "Void Prism - Midas Void",
        youtubeId: "p18UmTvS36I",
        category: "B-Side Single",
        tech: "140 BPM / Dark Hip-Hop / Slap Bass & Trap Beats",
        description:
          "Dark hip-hop, funk-pop, heavy 808 bass, groovy slap bassline, crisp trap snares.",
      },
    ],
  },
];
