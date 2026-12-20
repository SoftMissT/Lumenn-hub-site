import { Project, JournalEntry, ExplorationItem, StatItem, GitHubRepo } from "./types";

export const ROLES = [
  "Visual Effects Specialist",
  "CGI & 3D Artist",
  "Post-Production Expert",
  "Creative Director"
];

export const PROJECTS: Project[] = [
  {
    id: "proj-arthur",
    title: "ARTHUR LEYWIN King of Architecture",
    category: "Narrative, RPG & Worldbuilding GPT",
    image: "https://i.imgur.com/fUifbNE.png",
    gridSpan: "md:col-span-12",
    aspectRatio: "aspect-video md:aspect-auto md:h-[520px]",
    description: "Arthur Leywin é o arquiteto supremo de narrativas, worldbuilding de alta fantasia, campanhas de RPG e automação avançada para Foundry VTT. Unindo mecânica pura, sustentabilidade de enredo e consequências de longo prazo, ele constrói NPCs vivos, sistemas de magia autorreferentes e macros inteligentes.",
    tech: "Narrative Design / Worldbuilding / Foundry VTT Automation / Lore Systems & Dialects",
    link: "https://chatgpt.com/g/g-6a164ae791f88191bcef62945889d6fd-arthur-leywin",
  },
  {
    id: "proj-mako",
    title: "MAKO-MORI Orquestração da Frota Fluctlight",
    category: "Neural Fleet Commander",
    image: "https://i.imgur.com/4AK9Fpf.png",
    gridSpan: "md:col-span-12",
    aspectRatio: "aspect-video md:aspect-auto md:h-[520px]",
    description: "Mako-Mori é a comandante da Fluctlight Fleet, um ecossistema neural de agentes especializados para desenvolvimento full-stack, automação, Foundry VTT e estruturação de Obsidian Hive. Inspirada no protocolo DRIFT (Pacific Rim), ela se conecta e orquestra automaticamente missões completas entregues a especialistas técnicos.",
    tech: "Multi-Agent System / Foundry VTT Automation / Next.js & Supabase Architecture / Knowledge Graphs",
    link: "https://chatgpt.com/g/g-6a1823f2f4d08191b902c42d9772d9b4-mako-mori",
  },
  {
    id: "proj-power",
    title: "POWER — Entidade Criativa Suprema",
    category: "Visual & Music GPT Entity",
    image: "https://i.imgur.com/vCQGYYy.png",
    gridSpan: "md:col-span-12",
    aspectRatio: "aspect-video md:aspect-auto md:h-[520px]",
    description: "Power é uma entidade criativa e caótica de altíssima escala especializada em produção musical, roteiros audiovisuais, trilhas sonoras épicas e conceitos cênicos. Inspirada em Chainsaw Man, ela canaliza seu estilo exuberante, teatral e intenso para conceber pacotes complexos, BPMs, tonalidades, estruturas e prompts polidos para Suno AI de forma imediata.",
    tech: "Creative Direction / Audio Prompting / Film & Music Structure / YouTube Strategy",
    link: "https://chatgpt.com/g/g-6a180e196b8881918b5faac7f98e4be6-power",
  },
  {
    id: "proj-artemis",
    title: "Artemis Prompt Architect",
    category: "Visual AI Companion",
    image: "https://i.imgur.com/iUilrTc.png",
    gridSpan: "md:col-span-12",
    aspectRatio: "aspect-video md:aspect-auto md:h-[520px]",
    description: "Artemis é uma arquiteta de prompts de altíssimo nível e companheira de geração visual. Inspirada nas musas élficas de Aincrad e na precisão matemática de runas antigas, ela atua como uma diretora de arte inteligente projetando comandos premium consistentes para Midjourney, Niji 7, Stable Diffusion, FLUX e OpenAI ImageGen.",
    tech: "Prompt Engineering / LLM Fine-Tuning / Generative Art Guidance",
    link: "https://chatgpt.com/g/g-6a0e4304c1348191a47b966d9db09536-artemis",
  },
  {
    id: "proj-void-prism",
    title: "VOID PRISM",
    category: "LUMENN Flagship Group",
    image: "https://i.imgur.com/F5rRYRF.png",
    gridSpan: "md:col-span-12",
    aspectRatio: "aspect-video md:aspect-auto md:h-[540px]",
    description: "Girl group de 4 membros sob a Stellar Bridge Entertainment. O conceito do grupo é baseado na física da refração: void (vazio) + prism (prisma) = espectro de luz criado quando a luz atravessa o vazio. Estética dark luxury cyberpunk com temáticas de frequência, código e sinal.",
    tech: "5th Gen K-pop / Dark Luxury / Cyberpunk / Futuristic EDM Trap",
    youtubeId: "kDm3aAZDi14", // Default starting single (Voltage)
    tracks: [
      {
        title: "Void Prism - Back Door",
        youtubeId: "KMyb06TOUVg",
        category: "5th Gen Girl Crush",
        tech: "130 BPM / Futuristic EDM Trap / Deep House Undertones / Industrial Glitch",
        description: "Dark luxury girl crush, futuristic EDM trap, sleek synth-pop, deep house undertones, industrial glitch, heavy 808 sub bass, punchy kick, metallic hi-hats, distorted synth stabs, atmospheric pads, selective brass hits, powerful female vocals, icy sharp rap."
      },
      {
        title: "VOID PRISM - VOLTAGE | Official Visualizer",
        youtubeId: "kDm3aAZDi14",
        category: "Title Track Visualizer",
        tech: "140 BPM / High-Voltage Cyberpunk / Heavy sub-bass / Refraction Shaders",
        description: "VOLTAGE is a dark cyberpunk K-pop visualizer charged with neon, prism light and electric attitude. In a city where light breaks into frequencies, VOID PRISM becomes the signal."
      },
      {
        title: "Void Prism - Hashtag Psycho",
        youtubeId: "GlR35kEztO4",
        category: "B-Side Single",
        tech: "142 BPM / Dark Funk-Pop / Glossy Trap Beat",
        description: "Girl group quartet, dark funk-pop, glossy trap beat, heavy 808 bass, punchy clap snares, elastic synth bassline, seductive whisper intro, bratty rap, layered chant hooks, confident feminine swagger, luxury chaos vibe."
      },
      {
        title: "Void Prism - Midas Void",
        youtubeId: "p18UmTvS36I",
        category: "B-Side Single",
        tech: "140 BPM / Dark Hip-Hop / Slap Bass & Trap Beats",
        description: "K-pop girl group quartet, dark hip-hop, funk-pop, heavy 808 bass, groovy slap bassline, crisp trap snares, dramatic piano chords, stereo harmonies, whisper intro, high-pitched belting, conversational rap, downbeat phrasing."
      }
    ]
  },
  {
    id: "proj-1",
    title: "Cinematic VFX Render",
    category: "Lumenn VFX Lab",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1200",
    gridSpan: "md:col-span-7",
    aspectRatio: "aspect-video md:aspect-auto md:h-[480px]",
    description: "Pesquisa e desenvolvimento em efeitos visuais avançados para narrativa cinemática. Unindo partículas em tempo real, iluminação física e pipelines de CGI de alta densidade no ecossistema Lumenn Moovies.",
  },
  {
    id: "proj-2",
    title: "Aincrad Blue Sky Study",
    category: "3D Environments",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=1200",
    gridSpan: "md:col-span-5",
    aspectRatio: "aspect-video md:aspect-auto md:h-[480px]",
    description: "Recriação e refinamento de superfícies estilizadas baseadas nas noites e céus e colinas virtuais do castelo flutuante de Aincrad, explorando o contraste térmico do azul com iluminações secundárias.",
  },
  {
    id: "proj-3",
    title: "Procedural Portals & Lights",
    category: "Holographic VFX",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
    gridSpan: "md:col-span-5",
    aspectRatio: "aspect-video md:aspect-auto md:h-[480px]",
    description: "Composição de shaders holográficos e portais interativos utilizando física de fumaça e fluidos digitais com forte luminescência em ciano holográfico.",
  },
  {
    id: "proj-4",
    title: "Cybernetic Particles Simulation",
    category: "Dynamic Particles",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
    gridSpan: "md:col-span-7",
    aspectRatio: "aspect-video md:aspect-auto md:h-[480px]",
    description: "Matrizes eletromagnéticas de partículas diegéticas de alta resolução, simulando reações físicas complexas de fluidos não-newtonianos sob forças gravitacionais personalizadas.",
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "vibe-coding-repository",
    title: "Tudo sobre Vibe Coding: O Manifesto & Repositório Oficial",
    image: "https://i.imgur.com/9tnLAvA.png",
    readTime: "Código Fonte",
    date: "Atualizado",
    tag: "Vibe Coding",
    link: "https://github.com/SoftMissT/tudo-sobre-vibe-coding.git",
  }
];

export const EXPLORATIONS: ExplorationItem[] = [
  {
    id: "exp-1",
    title: "Neon light refraction study",
    image: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&q=80&w=600",
    rotation: "-rotate-6",
  },
  {
    id: "exp-2",
    title: "Brutalist architectural render",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
    rotation: "rotate-3",
  },
  {
    id: "exp-3",
    title: "Volumetric smoke & fog simulation",
    image: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&q=80&w=600",
    rotation: "-rotate-2",
  },
  {
    id: "exp-4",
    title: "Cybernetic chrome fluid render",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
    rotation: "rotate-6",
  },
  {
    id: "exp-5",
    title: "Crystalline refraction shaders",
    image: "https://images.unsplash.com/photo-1504297050568-910d24c426d3?auto=format&fit=crop&q=80&w=600",
    rotation: "-rotate-3",
  },
  {
    id: "exp-6",
    title: "Atmospheric shadow projections",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=600",
    rotation: "rotate-4",
  },
];

export const STATS: StatItem[] = [
  {
    number: "VFX",
    label: "Foco Principal",
  },
  {
    number: "2021",
    label: "Abertura Lumenn",
  },
  {
    number: "CNAE",
    label: "Pós-Produção",
  },
];

export const GITHUB_REPOS: GitHubRepo[] = [
  {
    id: "repo-foundry-vtt-connection-guard",
    name: "Foundry VTT Connection Guard",
    repoName: "foundry-vtt-connection-guard",
    owner: "SoftMissT",
    description: "Módulo inteligente e sentinela de rede para Foundry Virtual Tabletop (VTT). Executa monitoramento ativo de latência, tolerância a micro-desconexões de WebSockets, sincronização de heartbeat em tempo real e reconexão resiliente sem perda de estado na sessão.",
    gitUrl: "https://github.com/SoftMissT/foundry-vtt-connection-guard.git",
    repoUrl: "https://github.com/SoftMissT/foundry-vtt-connection-guard",
    tags: ["Foundry VTT", "TypeScript", "WebSocket", "Network Sentinel", "VTT Module"],
    language: "TypeScript",
    languageColor: "#3178c6",
    status: "Active / Open Source",
    version: "v1.0.0",
    featured: true,
    stars: 14,
    forks: 3
  },
  {
    id: "repo-foundryvtt-batata-ou-nao-v2",
    name: "FoundryVTT Batata Ou Não V2",
    repoName: "FoundryVTT-BatataOuN-o-V2",
    owner: "SoftMissT",
    description: "Módulo e sistema interativo para Foundry Virtual Tabletop (VTT). Implementação reativa da mecânica 'Batata ou Não V2' com lógica orientada a eventos, automação de turnos dinâmicos e sincronização de estado com a mesa de RPG.",
    gitUrl: "https://github.com/SoftMissT/FoundryVTT-BatataOuN-o-V2.git",
    repoUrl: "https://github.com/SoftMissT/FoundryVTT-BatataOuN-o-V2",
    tags: ["Foundry VTT", "JavaScript", "RPG Automation", "VTT System", "Gaming Module"],
    language: "JavaScript",
    languageColor: "#f1e05a",
    status: "Active / V2 Release",
    version: "v2.0.0",
    featured: true,
    stars: 9,
    forks: 2
  },
  {
    id: "repo-tudo-sobre-vibe-coding",
    name: "Tudo sobre Vibe Coding",
    repoName: "tudo-sobre-vibe-coding",
    owner: "SoftMissT",
    description: "O Manifesto e guia de referência definitivo para a era do Vibe Coding com Inteligência Artificial. Estrutura métodos de especificação dirigida por intenção, arquitetura modular sem overengineering e pipelines acelerados com LLMs.",
    gitUrl: "https://github.com/SoftMissT/tudo-sobre-vibe-coding.git",
    repoUrl: "https://github.com/SoftMissT/tudo-sobre-vibe-coding",
    tags: ["Vibe Coding", "AI Architecture", "Manifesto", "Prompt Engineering", "Developer Guide"],
    language: "Markdown / AI",
    languageColor: "#00D4F5",
    status: "Official Release",
    version: "v2.0",
    featured: true,
    stars: 28,
    forks: 7
  }
];
