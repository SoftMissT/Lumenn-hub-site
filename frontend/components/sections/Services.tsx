'use client';

import Link from 'next/link';
import {
    ArrowUpRight,
    Bot,
    CheckCircle2,
    Clapperboard,
    Code2,
    Dices,
    ShieldCheck,
} from 'lucide-react';

interface ServiceItem {
    id: string;
    tag: string;
    title: string;
    summary: string;
    deliverables: string[];
    proof: string;
    categoryParam: string;
    icon: typeof Dices;
}

const SERVICES: ServiceItem[] = [
    {
        id: 'srv-foundry',
        tag: 'FOUNDRY VTT V13 / V14',
        title: 'Sistemas e Módulos Sob Encomenda',
        summary:
            'Desenvolvimento completo de sistemas de RPG e módulos funcionais para editoras, criadores independentes e mesas profissionais.',
        deliverables: [
            'Fichas reativas, DataModels V14 e automação de combate',
            'Compêndios estruturados em PT-BR, macros e HUDs próprias',
            'Otimização de performance, diagnósticos e suporte à publicação',
        ],
        proof: 'Brumas RPG, Night Assassins, The Glory Online, Lumenn Frame',
        categoryParam: 'Foundry VTT & RPG',
        icon: Dices,
    },
    {
        id: 'srv-web',
        tag: 'ENGENHARIA FRONTEND & 3D',
        title: 'Sites Comerciais e Interfaces Interativas',
        summary:
            'Landing pages, hubs de produto e portfólios sob medida em Next.js, React, TypeScript e Three.js com foco em conversão e clareza.',
        deliverables: [
            'Arquitetura HTML5 semântica, rápida e responsiva',
            'Componentes 3D interativos em Three.js / WebGL quando fazem sentido',
            'Formulários validados, SEO técnico e adequação básica à LGPD',
        ],
        proof: 'Lumenn Hub Site, Dice Roller 3D PBR, Tudo sobre Vibe Coding',
        categoryParam: 'IA & Sistemas Web',
        icon: Code2,
    },
    {
        id: 'srv-vfx',
        tag: 'CNAE 5912-5/02 · AUDIOVISUAL',
        title: 'Pós-Produção, Edição e VFX',
        summary:
            'Acabamento cinematográfico para vídeos, trailers, aberturas de marca e peças digitais com controle de ritmo, cor e composição.',
        deliverables: [
            'Edição cinematográfica e montagem focada em retenção',
            'Composição VFX, motion graphics e identidade visual em movimento',
            'Color grading e masterização limpa em 1080p / 4K',
        ],
        proof: 'Antes da Quarta Parede, CCXP 2019, Flyer Feed e Lumenn Moovies (desde 2021)',
        categoryParam: 'VFX & Pós-Produção',
        icon: Clapperboard,
    },
    {
        id: 'srv-ai',
        tag: 'IA COM DIREÇÃO TÉCNICA',
        title: 'Workflows e Automação com IA',
        summary:
            'Estruturação prática de agentes, engenharia de contexto e automações para acelerar entregas reais sem perder controle técnico.',
        deliverables: [
            'Desenho de fluxos com agentes e skills reutilizáveis',
            'Revisão de arquitetura, segurança e validação antes de publicar',
            'Documentação direta para sua equipe operar sem depender de improviso',
        ],
        proof: 'Tudo sobre Vibe Coding e pipelines locais de produção',
        categoryParam: 'IA & Sistemas Web',
        icon: Bot,
    },
];

const WORK_PILLARS = [
    {
        step: '01',
        title: 'Escopo fechado antes de codar',
        desc: 'Alinhamos objetivo, entregáveis e prazo no briefing. Você sabe exatamente o que está comprando.',
    },
    {
        step: '02',
        title: 'IA sob minha direção, nunca no piloto automático',
        desc: 'Uso IA para acelerar pesquisa, prototipagem e código repetitivo. Arquitetura, segurança, direção visual e decisão final são minhas, não vibe code solto.',
    },
    {
        step: '03',
        title: 'Entrega testada e código limpo',
        desc: 'Typecheck, build de produção, testes e documentação real. Você recebe um projeto sustentável, não uma caixa-preta quebrada.',
    },
];

export default function Services() {
    return (
        <section
            id="servicos"
            aria-labelledby="servicos-heading"
            className="relative w-full py-20 md:py-28 px-4 md:px-10 bg-bg/45 backdrop-blur-[2px] border-t border-stroke scroll-mt-20"
        >
            <div className="max-w-360 mx-auto space-y-14">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <div className="max-w-2xl">
                        <p className="font-mono text-xs uppercase tracking-[0.28em] text-neon-green mb-2">
                            SERVIÇOS &amp; COMPETÊNCIAS
                        </p>
                        <h2
                            id="servicos-heading"
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white"
                        >
                            O que você pode{' '}
                            <span className="font-display italic font-normal">contratar aqui</span>
                        </h2>
                        <p className="text-[15px] text-text-secondary mt-3 leading-relaxed">
                            Sem pacote genérico: você contrata minhas competências práticas em
                            Foundry VTT, desenvolvimento web, pós-produção audiovisual e automação
                            com IA com direção técnica do começo ao fim.
                        </p>
                    </div>

                    <Link
                        href="/contato"
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded bg-[#E50914] hover:bg-crimson-hover text-white font-semibold text-sm transition-[background-color,transform] duration-150 active:scale-[0.97] self-start lg:self-auto shadow-[0_10px_28px_rgba(229,9,20,0.32)]"
                    >
                        <span>Solicitar orçamento sob medida</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                </div>

                {/* 4 Concrete Service Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {SERVICES.map((service) => {
                        const Icon = service.icon;
                        return (
                            <article
                                key={service.id}
                                className="rounded-xl bg-surface/88 backdrop-blur-md border border-stroke hover:border-neon-green/45 p-6 md:p-8 flex flex-col justify-between gap-6 transition-colors duration-200"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neon-green">
                                            {service.tag}
                                        </span>
                                        <div className="w-10 h-10 rounded-lg bg-plum-elevated border border-stroke flex items-center justify-center shrink-0">
                                            <Icon
                                                className="w-5 h-5 text-neon-green"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.01em] text-white">
                                            {service.title}
                                        </h3>
                                        <p className="text-[15px] text-text-secondary leading-relaxed mt-2">
                                            {service.summary}
                                        </p>
                                    </div>

                                    <ul className="space-y-2.5 pt-2">
                                        {service.deliverables.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm text-white/90"
                                            >
                                                <CheckCircle2
                                                    className="w-4 h-4 text-neon-green shrink-0 mt-0.5"
                                                    aria-hidden="true"
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-5 border-t border-stroke flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <p className="font-mono text-[11px] text-text-secondary">
                                        <span className="text-white">Base real:</span>{' '}
                                        {service.proof}
                                    </p>

                                    <Link
                                        href={`/contato?categoria=${encodeURIComponent(service.categoryParam)}`}
                                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-plum-elevated hover:bg-stroke border border-stroke hover:border-neon-green/50 text-white text-xs font-mono uppercase tracking-[0.14em] transition-colors duration-150 shrink-0"
                                    >
                                        <span>Pedir proposta</span>
                                        <ArrowUpRight
                                            className="w-3.5 h-3.5 text-neon-green"
                                            aria-hidden="true"
                                        />
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Transparent AI-Under-Direction Manifesto */}
                <aside
                    aria-labelledby="ai-position-heading"
                    className="rounded-xl bg-surface/90 backdrop-blur-md border border-neon-green/30 p-6 md:p-8 space-y-6"
                >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-stroke">
                        <div className="flex items-start gap-3.5">
                            <div className="w-10 h-10 rounded-lg bg-plum-elevated border border-neon-green/40 flex items-center justify-center shrink-0 mt-0.5">
                                <ShieldCheck
                                    className="w-5 h-5 text-neon-green"
                                    aria-hidden="true"
                                />
                            </div>
                            <div>
                                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neon-green">
                                    TRANSPARÊNCIA TÉCNICA · COMO EU TRABALHO
                                </p>
                                <h3
                                    id="ai-position-heading"
                                    className="text-xl sm:text-2xl font-bold text-white mt-1"
                                >
                                    Uso IA com direção técnica e criativa, não vibe code sem critério
                                </h3>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {WORK_PILLARS.map((pillar) => (
                            <div key={pillar.step} className="space-y-2">
                                <span className="font-mono text-xs text-neon-green tabular-nums">
                                    {pillar.step}
                                </span>
                                <h4 className="text-base font-bold text-white">{pillar.title}</h4>
                                <p className="text-sm text-text-secondary leading-relaxed">
                                    {pillar.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </aside>
            </div>
        </section>
    );
}
