export interface RpgGpt {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  tech: string;
  link: string;
}

export const RPG_GPTS: RpgGpt[] = [
  {
    id: "arthur-leywin",
    title: "ARTHUR LEYWIN",
    category: "Narrative, RPG & Worldbuilding GPT",
    image: "https://i.imgur.com/fUifbNE.png",
    description:
      "Arquiteto supremo de narrativas, worldbuilding de alta fantasia, campanhas de RPG e automacao avancada para Foundry VTT. Unindo mecanica pura, sustentabilidade de enredo e consequencias de longo prazo.",
    tech: "Narrative Design / Worldbuilding / Foundry VTT / Lore Systems",
    link: "https://chatgpt.com/g/g-6a164ae791f88191bcef62945889d6fd-arthur-leywin",
  },
  {
    id: "mako-mori",
    title: "MAKO-MORI",
    category: "Neural Fleet Commander",
    image: "https://i.imgur.com/4AK9Fpf.png",
    description:
      "Comandante da Fluctlight Fleet, ecossistema neural de agentes especializados para desenvolvimento full-stack, automacao, Foundry VTT e estruturacao de Obsidian Hive.",
    tech: "Multi-Agent System / Foundry VTT / Knowledge Graphs",
    link: "https://chatgpt.com/g/g-6a1823f2f4d08191b902c42d9772d9b4-mako-mori",
  },
];

export interface FoundryFeature {
  title: string;
  description: string;
  icon: string;
}

export const FOUNDRY_FEATURES: FoundryFeature[] = [
  {
    title: "Midi-QOL",
    description:
      "Automacao completa de combate: ataques, dano, condicoes, saves e efeitos de area executados automaticamente.",
    icon: "⚔️",
  },
  {
    title: "DAE (Dynamic Effects)",
    description:
      "Active Effects dinamicas para itens, magias e habilidades. Aplica e remove buff/debuffs automaticamente.",
    icon: "✨",
  },
  {
    title: "Sequencer",
    description:
      "Sistema de efeitos visuais e sonoros em sequencia. Animações de magias, particulas e som em sincronia.",
    icon: "🎬",
  },
  {
    title: "Warp Gate",
    description:
      "Teleporte, summoning e moldagem de tokens. Spawna criaturas com menus interativos para jogadores.",
    icon: "🌀",
  },
  {
    title: "Token Magic FX",
    description:
      "Filtros visuais em tempo real para tokens: brilho, sombras, distorcao, holograma e efeitos de elementos.",
    icon: "🔮",
  },
  {
    title: "Macro Pill",
    description:
      "Biblioteca de macros inteligentes para automacao de turnos, geracao de tabelas aleatorias e controle de cena.",
    icon: "📜",
  },
];

export interface RpgTool {
  name: string;
  description: string;
  formula?: string;
}

export const RPG_TOOLS: RpgTool[] = [
  {
    name: "Calculadora de Dados",
    description: "Rola qualquer formula: 2d6+3, 4d8kh2, 1d20+5",
    formula: "NdS+M",
  },
  {
    name: "Gerador de NPCs",
    description: "Combina raca, classe, traco de personalidade e nome aleatorio",
  },
  {
    name: "Tabela de Encontros",
    description: "Tabela de encontros aleatorios por nivel do grupo e bioma",
  },
  {
    name: "Calculadora de CR",
    description: "Calcula Challenge Rating baseado em HP, AC e abilities",
  },
];
