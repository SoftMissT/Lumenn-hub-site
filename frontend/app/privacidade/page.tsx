import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Política de Privacidade (LGPD) | Lumenn Moovies Produtora',
    description:
        'Informações de transparência e proteção de dados pessoais da Lumenn Moovies Produtora conforme a LGPD (Lei nº 13.709/2018).',
};

export default function PrivacidadePage() {
    return (
        <div className="min-h-dvh bg-bg plum-atmosphere text-white px-4 md:px-8 py-12 md:py-16">
            <div className="max-w-3xl mx-auto space-y-8">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-white transition-colors"
                >
                    <ArrowLeft
                        className="w-4 h-4 text-neon-green"
                        aria-hidden="true"
                    />
                    <span>Voltar para Lumenn</span>
                </Link>

                <header className="space-y-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neon-green">
                        <ShieldCheck
                            className="w-4 h-4"
                            aria-hidden="true"
                        />
                        TRANSPARÊNCIA LGPD · LEI 13.709/2018
                    </span>
                    <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                        Política de Privacidade
                    </h1>
                    <p className="text-sm font-mono text-muted">
                        Controlador: Lumenn Moovies Produtora (Microempresa · CNAE 5912-5/02 ·
                        Arujá, SP)
                    </p>
                </header>

                <article className="plum-panel rounded-2xl p-6 md:p-8 space-y-6 text-sm md:text-base text-text-secondary leading-relaxed max-w-[65ch]">
                    <section className="space-y-2">
                        <h2 className="font-display font-bold text-xl text-white">
                            1. Dados coletados e finalidade
                        </h2>
                        <p>
                            Este portfólio é estático e não possui banco de dados próprio nem
                            cookies de publicidade ou rastreamento. Na página{' '}
                            <Link
                                href="/contato"
                                className="text-neon-green underline"
                            >
                                Iniciar Projeto (/contato)
                            </Link>
                            , os dados informados (nome, e-mail, empresa/canal opcional e escopo)
                            são processados apenas no navegador para formatar o briefing que você
                            escolhe enviar diretamente ao nosso e-mail.
                        </p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-display font-bold text-xl text-white">
                            2. Base legal e retenção
                        </h2>
                        <p>
                            O tratamento das mensagens recebidas por e-mail ocorre com fundamento em
                            procedimentos preliminares relacionados a contrato ou atendimento ao
                            solicitante (Art. 7º, V da LGPD), sendo mantido apenas pelo tempo
                            necessário à negociação ou prestação do serviço.
                        </p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-display font-bold text-xl text-white">
                            3. Canal do titular (ATPP)
                        </h2>
                        <p>
                            Como Agente de Tratamento de Pequeno Porte (Resolução CD/ANPD nº 2/2022,
                            Art. 11), disponibilizamos o canal direto para solicitações de acesso,
                            correção ou eliminação de dados pelo e-mail{' '}
                            <a
                                href="mailto:lumennmoovies@gmail.com"
                                className="text-neon-green underline font-mono"
                            >
                                lumennmoovies@gmail.com
                            </a>
                            .
                        </p>
                    </section>
                </article>
            </div>
        </div>
    );
}
