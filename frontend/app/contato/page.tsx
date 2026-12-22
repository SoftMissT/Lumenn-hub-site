'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import {
    AlertCircle,
    ArrowLeft,
    Check,
    CheckCircle2,
    Copy,
    Mail,
    Send,
    Sparkles,
} from 'lucide-react';

type ProjectCategory =
    'VFX & Pós-Produção' | 'CGI & Simulação 3D' | 'Foundry VTT & RPG' | 'IA & Sistemas Web';

type TimelineOption = 'Urgente (1-2 semanas)' | 'Curto prazo (1 mês)' | 'Flexível';

interface FormValues {
    name: string;
    email: string;
    company: string;
    category: ProjectCategory;
    timeline: TimelineOption;
    budget: string;
    message: string;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const CATEGORIES: ProjectCategory[] = [
    'VFX & Pós-Produção',
    'CGI & Simulação 3D',
    'Foundry VTT & RPG',
    'IA & Sistemas Web',
];

const TIMELINES: TimelineOption[] = ['Urgente (1-2 semanas)', 'Curto prazo (1 mês)', 'Flexível'];

function validateField(field: keyof FormValues, value: string): string | undefined {
    if (field === 'name') {
        if (!value.trim()) return 'Informe seu nome para sabermos com quem falar.';
        if (value.trim().length < 2) return 'O nome precisa ter pelo menos 2 caracteres.';
    }
    if (field === 'email') {
        if (!value.trim()) return 'Informe um e-mail válido para retorno.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
            return 'Formato de e-mail inválido (ex.: nome@empresa.com).';
        }
    }
    if (field === 'message') {
        if (!value.trim()) return 'Descreva brevemente o escopo ou objetivo do projeto.';
        if (value.trim().length < 15) {
            return 'Conte um pouco mais (mínimo de 15 caracteres) para prepararmos uma proposta.';
        }
    }
    return undefined;
}

export default function ContatoPage() {
    const shouldReduceMotion = useReducedMotion();
    const errorSummaryRef = useRef<HTMLDivElement>(null);

    const [values, setValues] = useState<FormValues>({
        name: '',
        email: '',
        company: '',
        category: 'VFX & Pós-Produção',
        timeline: 'Curto prazo (1 mês)',
        budget: '',
        message: '',
    });

    const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
    const [errors, setErrors] = useState<FieldErrors>({});
    const [submitted, setSubmitted] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const cat = params.get('categoria');
        if (cat && CATEGORIES.includes(cat as ProjectCategory)) {
            setValues((prev) => ({ ...prev, category: cat as ProjectCategory }));
        }
    }, []);

    const isDirty = Boolean(
        !submitted &&
        (values.name.trim() ||
            values.email.trim() ||
            values.message.trim() ||
            values.company.trim())
    );

    useEffect(() => {
        if (!isDirty) return;
        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            e.preventDefault();
        };
        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [isDirty]);

    const handleChange = (field: keyof FormValues, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        if (touched[field] || errors[field]) {
            const nextErr = validateField(field, value);
            setErrors((prev) => ({ ...prev, [field]: nextErr }));
        }
    };

    const handleBlur = (field: keyof FormValues) => {
        setTouched((prev) => ({ ...prev, [field]: true }));
        const nextErr = validateField(field, values[field]);
        setErrors((prev) => ({ ...prev, [field]: nextErr }));
    };

    const formatBriefText = () =>
        [
            `Nome: ${values.name.trim()}`,
            `E-mail: ${values.email.trim()}`,
            values.company.trim() ? `Empresa / Canal: ${values.company.trim()}` : null,
            `Área: ${values.category}`,
            `Prazo: ${values.timeline}`,
            values.budget.trim() ? `Orçamento estimado: ${values.budget.trim()}` : null,
            '',
            'Briefing:',
            values.message.trim(),
        ]
            .filter(Boolean)
            .join('\n');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const nextErrors: FieldErrors = {
            name: validateField('name', values.name),
            email: validateField('email', values.email),
            message: validateField('message', values.message),
        };

        const hasError = Object.values(nextErrors).some(Boolean);
        if (hasError) {
            setErrors(nextErrors);
            setTouched({ name: true, email: true, message: true });
            requestAnimationFrame(() => {
                errorSummaryRef.current?.focus();
            });
            return;
        }

        setSubmitted(true);
    };

    const handleCopyBrief = async () => {
        try {
            await navigator.clipboard.writeText(formatBriefText());
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // clipboard unavailable
        }
    };

    const mailtoHref = `mailto:lumennmoovies@gmail.com?subject=${encodeURIComponent(
        `[Briefing] ${values.category} - ${values.name.trim()}`
    )}&body=${encodeURIComponent(formatBriefText())}`;

    const activeErrorList = (
        Object.entries(errors) as [keyof FormValues, string | undefined][]
    ).filter(([, msg]) => Boolean(msg));

    return (
        <div className="min-h-dvh bg-bg plum-atmosphere text-white px-4 md:px-8 py-10 md:py-16">
            <div className="max-w-4xl mx-auto">
                {/* Top bar */}
                <div className="flex items-center justify-between gap-4 mb-10">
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

                    <div className="flex items-center gap-2.5">
                        <svg
                            viewBox="0 0 100 100"
                            aria-hidden="true"
                            className="w-6 h-6"
                        >
                            <rect
                                x="22"
                                y="22"
                                width="56"
                                height="56"
                                rx="10"
                                transform="rotate(45 50 50)"
                                fill="none"
                                stroke="#D01452"
                                strokeWidth="7"
                            />
                            <line
                                x1="50"
                                y1="10"
                                x2="50"
                                y2="90"
                                stroke="#D01452"
                                strokeWidth="7"
                                strokeLinecap="round"
                            />
                            <line
                                x1="30"
                                y1="40"
                                x2="70"
                                y2="25"
                                stroke="#D01452"
                                strokeWidth="7"
                                strokeLinecap="round"
                            />
                        </svg>
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">
                            LUMENN MOOVIES
                        </span>
                    </div>
                </div>

                {/* Header */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                    className="mb-10"
                >
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-neon-green mb-3">
                        <span
                            className="w-2 h-2 rounded-full bg-crimson"
                            aria-hidden="true"
                        />
                        NOVO PROJETO · BRIEFING
                    </span>
                    <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-[-0.03em] mb-3">
                        INICIAR PROJETO
                    </h1>
                    <p className="text-base text-text-secondary max-w-2xl leading-relaxed">
                        Preencha os detalhes abaixo sobre sua produção em VFX, CGI, Foundry VTT ou
                        sistema com IA.
                    </p>
                </motion.div>

                {submitted ? (
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                        className="plum-panel rounded-2xl p-8 md:p-10 space-y-6"
                    >
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-neon-green/15 border border-neon-green/40 flex items-center justify-center shrink-0">
                                <CheckCircle2
                                    className="w-6 h-6 text-neon-green"
                                    aria-hidden="true"
                                />
                            </div>
                            <div>
                                <h2 className="font-display font-bold text-2xl text-white mb-1">
                                    Briefing pronto para envio
                                </h2>
                                <p className="text-sm text-text-secondary">
                                    Revise seu resumo abaixo e finalize enviando diretamente para{' '}
                                    <span className="text-white font-mono">
                                        lumennmoovies@gmail.com
                                    </span>{' '}
                                    ou copiando o texto.
                                </p>
                            </div>
                        </div>

                        <pre className="p-4 rounded-xl bg-bg/80 border border-white/10 text-xs font-mono text-text-secondary whitespace-pre-wrap leading-relaxed">
                            {formatBriefText()}
                        </pre>

                        <div className="flex flex-wrap items-center gap-3">
                            <a
                                href={mailtoHref}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-crimson hover:bg-crimson-hover text-white font-display font-bold text-sm uppercase tracking-wider transition-colors"
                            >
                                <Mail
                                    className="w-4 h-4"
                                    aria-hidden="true"
                                />
                                <span>Enviar por E-mail</span>
                            </a>

                            <button
                                type="button"
                                onClick={handleCopyBrief}
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-plum-elevated border border-white/15 hover:border-neon-green/50 text-white text-sm font-medium transition-colors cursor-pointer"
                            >
                                {copied ? (
                                    <>
                                        <Check
                                            className="w-4 h-4 text-neon-green"
                                            aria-hidden="true"
                                        />
                                        <span>Copiado</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy
                                            className="w-4 h-4 text-neon-green"
                                            aria-hidden="true"
                                        />
                                        <span>Copiar Briefing</span>
                                    </>
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() => setSubmitted(false)}
                                className="px-4 py-3 text-sm text-text-secondary hover:text-white transition-colors cursor-pointer"
                            >
                                Editar dados
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="plum-panel rounded-2xl p-6 md:p-10 space-y-8"
                    >
                        {/* Error summary */}
                        {activeErrorList.length > 0 && (
                            <div
                                ref={errorSummaryRef}
                                tabIndex={-1}
                                className="rounded-xl bg-crimson/15 border border-crimson/50 p-4 space-y-2 focus:outline-none"
                            >
                                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                                    <AlertCircle
                                        className="w-4 h-4 text-crimson"
                                        aria-hidden="true"
                                    />
                                    <span>Corrija os campos abaixo antes de continuar:</span>
                                </div>
                                <ul className="list-disc list-inside text-xs text-text-secondary space-y-1">
                                    {activeErrorList.map(([field, msg]) => (
                                        <li key={field}>
                                            <a
                                                href={`#field-${field}`}
                                                className="underline hover:text-white"
                                            >
                                                {msg}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Identification */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label
                                    htmlFor="field-name"
                                    className="block text-sm font-medium text-white mb-2"
                                >
                                    Nome completo <span className="text-crimson">*</span>
                                </label>
                                <input
                                    id="field-name"
                                    name="name"
                                    type="text"
                                    required
                                    autoComplete="name"
                                    value={values.name}
                                    onChange={(e) => handleChange('name', e.target.value)}
                                    onBlur={() => handleBlur('name')}
                                    aria-invalid={Boolean(errors.name)}
                                    aria-describedby={errors.name ? 'error-name' : undefined}
                                    placeholder="Ex.: Nelson Antonio…"
                                    className="w-full px-4 py-3 rounded-xl bg-bg/80 border border-white/15 text-white placeholder:text-muted focus-visible:border-neon-green focus-visible:outline-2 focus-visible:outline-neon-green transition-colors"
                                />
                                {errors.name && (
                                    <p
                                        id="error-name"
                                        role="alert"
                                        className="mt-2 text-xs text-crimson"
                                    >
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="field-email"
                                    className="block text-sm font-medium text-white mb-2"
                                >
                                    E-mail para contato <span className="text-crimson">*</span>
                                </label>
                                <input
                                    id="field-email"
                                    name="email"
                                    type="email"
                                    required
                                    spellCheck={false}
                                    autoComplete="email"
                                    value={values.email}
                                    onChange={(e) => handleChange('email', e.target.value)}
                                    onBlur={() => handleBlur('email')}
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={errors.email ? 'error-email' : undefined}
                                    placeholder="voce@empresa.com…"
                                    className="w-full px-4 py-3 rounded-xl bg-bg/80 border border-white/15 text-white placeholder:text-muted focus-visible:border-neon-green focus-visible:outline-2 focus-visible:outline-neon-green transition-colors"
                                />
                                {errors.email && (
                                    <p
                                        id="error-email"
                                        role="alert"
                                        className="mt-2 text-xs text-crimson"
                                    >
                                        {errors.email}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Category Selection */}
                        <fieldset>
                            <legend className="text-sm font-medium text-white mb-3">
                                Tipo de projeto <span className="text-crimson">*</span>
                            </legend>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {CATEGORIES.map((cat) => {
                                    const active = values.category === cat;
                                    return (
                                        <button
                                            type="button"
                                            key={cat}
                                            onClick={() => handleChange('category', cat)}
                                            aria-pressed={active}
                                            className={`text-left px-4 py-3.5 rounded-xl border transition-colors duration-150 cursor-pointer flex items-center justify-between ${
                                                active
                                                    ? 'bg-plum-elevated border-neon-green text-white shadow-[0_0_16px_rgba(57,255,20,0.12)]'
                                                    : 'bg-bg/60 border-white/10 text-text-secondary hover:border-white/25 hover:text-white'
                                            }`}
                                        >
                                            <span className="font-medium text-sm">{cat}</span>
                                            <span
                                                className={`w-2.5 h-2.5 rounded-full ${
                                                    active ? 'bg-neon-green' : 'bg-white/15'
                                                }`}
                                                aria-hidden="true"
                                            />
                                        </button>
                                    );
                                })}
                            </div>
                        </fieldset>

                        {/* Company, Timeline, Budget */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label
                                    htmlFor="field-company"
                                    className="block text-sm font-medium text-white mb-2"
                                >
                                    Empresa / Canal{' '}
                                    <span className="text-xs text-muted">(opcional)</span>
                                </label>
                                <input
                                    id="field-company"
                                    name="company"
                                    type="text"
                                    autoComplete="organization"
                                    value={values.company}
                                    onChange={(e) => handleChange('company', e.target.value)}
                                    placeholder="Estúdio, marca ou mesa…"
                                    className="w-full px-4 py-3 rounded-xl bg-bg/80 border border-white/15 text-white placeholder:text-muted focus-visible:border-neon-green focus-visible:outline-2 focus-visible:outline-neon-green transition-colors"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="field-timeline"
                                    className="block text-sm font-medium text-white mb-2"
                                >
                                    Prazo desejado
                                </label>
                                <select
                                    id="field-timeline"
                                    name="timeline"
                                    value={values.timeline}
                                    onChange={(e) =>
                                        handleChange('timeline', e.target.value as TimelineOption)
                                    }
                                    className="w-full px-4 py-3 rounded-xl bg-bg/80 border border-white/15 text-white focus-visible:border-neon-green focus-visible:outline-2 focus-visible:outline-neon-green transition-colors"
                                >
                                    {TIMELINES.map((t) => (
                                        <option
                                            key={t}
                                            value={t}
                                            className="bg-plum text-white"
                                        >
                                            {t}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="field-budget"
                                    className="block text-sm font-medium text-white mb-2"
                                >
                                    Orçamento estimado{' '}
                                    <span className="text-xs text-muted">(opcional)</span>
                                </label>
                                <input
                                    id="field-budget"
                                    name="budget"
                                    type="text"
                                    value={values.budget}
                                    onChange={(e) => handleChange('budget', e.target.value)}
                                    placeholder="Ex.: R$ 2.500 - R$ 5.000…"
                                    className="w-full px-4 py-3 rounded-xl bg-bg/80 border border-white/15 text-white placeholder:text-muted focus-visible:border-neon-green focus-visible:outline-2 focus-visible:outline-neon-green transition-colors"
                                />
                            </div>
                        </div>

                        {/* Project Message */}
                        <div>
                            <label
                                htmlFor="field-message"
                                className="block text-sm font-medium text-white mb-2"
                            >
                                Escopo e referências <span className="text-crimson">*</span>
                            </label>
                            <textarea
                                id="field-message"
                                name="message"
                                required
                                rows={5}
                                value={values.message}
                                onChange={(e) => handleChange('message', e.target.value)}
                                onBlur={() => handleBlur('message')}
                                aria-invalid={Boolean(errors.message)}
                                aria-describedby={
                                    errors.message ? 'error-message' : 'helper-message'
                                }
                                placeholder="Descreva o que precisa produzir, referências visuais, duração do vídeo ou módulos desejados…"
                                className="w-full px-4 py-3 rounded-xl bg-bg/80 border border-white/15 text-white placeholder:text-muted focus-visible:border-neon-green focus-visible:outline-2 focus-visible:outline-neon-green transition-colors resize-y"
                            />
                            {errors.message ? (
                                <p
                                    id="error-message"
                                    role="alert"
                                    className="mt-2 text-xs text-crimson"
                                >
                                    {errors.message}
                                </p>
                            ) : (
                                <p
                                    id="helper-message"
                                    className="mt-2 text-xs text-muted"
                                >
                                    Quanto mais claro o contexto, mais rápida será a estimativa de
                                    prazo e produção.
                                </p>
                            )}
                        </div>

                        {/* LGPD Notice */}
                        <div className="rounded-xl bg-bg/60 border border-white/10 p-4 text-xs text-text-secondary leading-relaxed">
                            <strong className="text-white">
                                Privacidade (LGPD, Lei 13.709/2018):
                            </strong>{' '}
                            este site não grava seus dados em banco de dados nem usa cookies de
                            rastreamento. O briefing é montado localmente no seu navegador para
                            envio voluntário por e-mail para{' '}
                            <span className="font-mono text-white">lumennmoovies@gmail.com</span>.{' '}
                            <Link
                                href="/privacidade"
                                className="text-neon-green underline hover:text-white"
                            >
                                Ler política de privacidade
                            </Link>
                            .
                        </div>

                        {/* Submit */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
                            <p className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary">
                                <Sparkles
                                    className="w-3.5 h-3.5 text-neon-green"
                                    aria-hidden="true"
                                />
                                Atendimento direto para lumennmoovies@gmail.com
                            </p>

                            <button
                                type="submit"
                                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-crimson hover:bg-crimson-hover text-white font-display font-bold text-sm uppercase tracking-wider transition-[transform,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-[0_0_24px_rgba(217,20,72,0.45)] active:scale-[0.97] cursor-pointer"
                            >
                                <Send
                                    className="w-4 h-4"
                                    aria-hidden="true"
                                />
                                <span>Gerar Briefing</span>
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
