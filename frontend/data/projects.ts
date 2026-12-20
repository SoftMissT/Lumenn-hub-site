import { Project } from '@/lib/types';

export const PROJECTS: Project[] = [
    {
        id: 'proj-vibe-coding',
        title: 'Tudo sobre Vibe Coding',
        category: 'Hub de IA, Agentes & Contexto',
        image: 'https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/banner-tudo-sobre-vibe-coding.webp',
        gridSpan: 'lg:col-span-7',
        aspectRatio: 'aspect-[16/9]',
        description:
            'Hub de conhecimento aberto sobre programação guiada por IA, agentes autônomos e engenharia de contexto. Reúne guias, workflows, memória e orquestração multi-agente.',
        tech: 'Python / AI Agents / Context Engineering / Multi-Agent Workflows',
        link: 'https://softmisst.github.io/tudo-sobre-vibe-coding/',
    },
    {
        id: 'proj-lumenn-frame',
        title: 'Lumenn Frame',
        category: 'Foundry VTT · Direção Cinematográfica',
        image: 'https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/lumenn_frame.webp',
        gridSpan: 'lg:col-span-5',
        aspectRatio: 'aspect-[16/9]',
        description:
            'Módulo para Foundry VTT focado em storyboard visual, transições cinematográficas e controle de cena para elevar a imersão de mestres e jogadores.',
        tech: 'Foundry VTT / JavaScript / Storyboard & Transitions',
        link: 'https://github.com/SoftMissT/Lumenn-Frame',
    },
    {
        id: 'proj-lumenn-phone-hub',
        title: 'Lumenn Phone Hub',
        category: 'Foundry VTT v13-v14 · Diegetic UI',
        image: 'https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/lumenn-phone-hub-banner.webp',
        gridSpan: 'lg:col-span-5',
        aspectRatio: 'aspect-[16/9]',
        description:
            'Celular diegético independente de sistema para Foundry VTT (v13-v14), integrando mensagens, redes sociais, banco e notícias diretamente dentro da mesa.',
        tech: 'Foundry VTT v13-v14 / JavaScript / System Agnostic UI',
        link: 'https://github.com/SoftMissT/Lumenn-phone-hub',
    },
    {
        id: 'proj-night-assassins',
        title: 'Night Assassins System',
        category: 'Sistema Foundry VTT v14 · DataModels',
        image: "https://raw.githubusercontent.com/SoftMissT/night-assassins-system/main/assets/nigh%20assassin's.png",
        gridSpan: 'lg:col-span-7',
        aspectRatio: 'aspect-[16/9]',
        description:
            'Sistema Night Assassins para Foundry VTT v14 com fichas, progressão, combate e Respirações em DataModels próprios (sucessor do CSB Automation).',
        tech: 'Foundry VTT v14 / DataModels / CSS & JavaScript',
        link: 'https://github.com/SoftMissT/night-assassins-system',
    },
    {
        id: 'proj-glory-online',
        title: 'The Glory Online: Project Aincrad',
        category: 'Sistema Foundry VTT · RPG de Mesa',
        image: 'https://raw.githubusercontent.com/SoftMissT/The-Glory-Online-Project-Aincrad/main/assets/banner-readme.webp',
        gridSpan: 'lg:col-span-7',
        aspectRatio: 'aspect-[16/9]',
        description:
            'Sistema completo de RPG de mesa construído para Foundry VTT, com HUD própria, mapas de andares, equipamentos e progressão inspirados em MMORPGs.',
        tech: 'Foundry VTT / Custom System / HUD & Progression / JavaScript',
        link: 'https://github.com/SoftMissT/The-Glory-Online-Project-Aincrad',
    },
    {
        id: 'proj-abyss-link',
        title: 'Connection Guard: Abyss Link',
        category: 'Foundry VTT · Conexão & Tema Abyss Link',
        image: 'https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/connection_guard_pet.webp',
        gridSpan: 'lg:col-span-5',
        aspectRatio: 'aspect-[16/9]',
        description:
            'Módulo Foundry VTT para proteger e estabilizar conexões via túnel/VPN com reconexão automática de jogadores e tema visual escuro/neon Abyss Link.',
        tech: 'Foundry VTT / Network Resilience / Abyss Link Theme / JavaScript',
        link: 'https://github.com/SoftMissT/foundry-vtt-connection-guard',
    },
    {
        id: 'proj-batata-ou-nao-v2',
        title: 'Batata Ou Não V2',
        category: 'Foundry VTT · Benchmark Visual',
        image: 'https://raw.githubusercontent.com/SoftMissT/SoftMissT/main/assets/banner-FoundryVTT-BatataOuN-o-V2.webp',
        gridSpan: 'lg:col-span-6',
        aspectRatio: 'aspect-[16/9]',
        description:
            'Benchmark visual para Foundry VTT que transforma diagnósticos de desempenho da máquina e da mesa em uma experiência clara e temática.',
        tech: 'Foundry VTT / Performance Diagnostics / JavaScript',
        link: 'https://github.com/SoftMissT/FoundryVTT-BatataOuN-o-V2',
    },
    {
        id: 'proj-marvel-multiverso',
        title: 'Marvel Multiverso RPG (PT-BR)',
        category: 'Sistema Foundry VTT v14+ · PT-BR',
        image: 'https://raw.githubusercontent.com/SoftMissT/marvel-multiverso-rpg/main/assets/ui/mmrpg-repo.jpg',
        gridSpan: 'lg:col-span-6',
        aspectRatio: 'aspect-[16/9]',
        description:
            'Sistema completo do Marvel Multiverso RPG em Português (BR) construído para Foundry VTT v14+, com fichas, poderes, combate e automações nativas.',
        tech: 'Foundry VTT v14+ / JavaScript / System Development / PT-BR',
        link: 'https://github.com/SoftMissT/marvel-multiverso-rpg',
    },
    {
        id: 'proj-void-prism',
        title: 'VOID PRISM',
        category: 'LUMENN Flagship Group · VFX & Music',
        image: 'https://i.imgur.com/F5rRYRF.png',
        gridSpan: 'lg:col-span-12',
        aspectRatio: 'aspect-video',
        description:
            'Projeto audiovisual e musical dark luxury cyberpunk sob a Lumenn Moovies. Conceito baseado na física da refração: void (vazio) + prism (prisma) = espectro de luz criado quando a luz atravessa o vazio.',
        tech: '5th Gen K-pop / Dark Luxury / Cyberpunk / Visualizers & VFX',
        youtubeId: 'kDm3aAZDi14',
        tracks: [
            {
                title: 'Void Prism - Back Door',
                youtubeId: 'KMyb06TOUVg',
                category: '5th Gen Girl Crush',
                tech: '130 BPM / Futuristic EDM Trap / Deep House Undertones / Industrial Glitch',
                description:
                    'Dark luxury girl crush, futuristic EDM trap, sleek synth-pop, deep house undertones, industrial glitch, heavy 808 sub bass.',
            },
            {
                title: 'VOID PRISM - VOLTAGE | Official Visualizer',
                youtubeId: 'kDm3aAZDi14',
                category: 'Title Track Visualizer',
                tech: '140 BPM / High-Voltage Cyberpunk / Heavy sub-bass / Refraction Shaders',
                description:
                    'VOLTAGE is a dark cyberpunk K-pop visualizer charged with neon, prism light and electric attitude.',
            },
            {
                title: 'Void Prism - Hashtag Psycho',
                youtubeId: 'GlR35kEztO4',
                category: 'B-Side Single',
                tech: '142 BPM / Dark Funk-Pop / Glossy Trap Beat',
                description:
                    'Dark funk-pop, glossy trap beat, heavy 808 bass, punchy clap snares, elastic synth bassline.',
            },
            {
                title: 'Void Prism - Midas Void',
                youtubeId: 'p18UmTvS36I',
                category: 'B-Side Single',
                tech: '140 BPM / Dark Hip-Hop / Slap Bass & Trap Beats',
                description:
                    'Dark hip-hop, funk-pop, heavy 808 bass, groovy slap bassline, crisp trap snares.',
            },
        ],
    },
];
