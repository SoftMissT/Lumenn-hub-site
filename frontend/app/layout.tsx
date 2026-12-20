import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import GlobalCinemaBackdrop from '@/components/layout/GlobalCinemaBackdrop';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
    weight: ['300', '400', '500', '600', '700', '800'],
    subsets: ['latin'],
    variable: '--font-body',
    display: 'swap',
});

const instrumentSerif = Instrument_Serif({
    weight: '400',
    style: ['normal', 'italic'],
    subsets: ['latin'],
    variable: '--font-display',
    display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
    weight: ['400', '500', '600'],
    subsets: ['latin'],
    variable: '--font-mono',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Lumenn Moovies Produtora | VFX, CGI & Direção Criativa',
    description:
        'Estúdio de efeitos visuais (VFX), CGI, simulações 3D, pós-produção cinematográfica, ecossistemas de IA e módulos Foundry VTT.',
    icons: {
        icon: '/icon.svg',
        shortcut: '/icon.svg',
    },
};

export const viewport: Viewport = {
    themeColor: '#0F0714',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html
            lang="pt-BR"
            data-scroll-behavior="smooth"
            className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
        >
            <body className="relative min-h-screen bg-bg text-text-primary antialiased selection:bg-white/20 selection:text-white overflow-x-hidden">
                {/* Fixed 1080p Cinema Video Background spanning the entire site */}
                <GlobalCinemaBackdrop />

                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:px-4 focus:py-2 focus:rounded focus:bg-surface focus:text-white focus:border focus:border-white"
                >
                    Pular para o conteúdo principal
                </a>
                <div className="relative z-10">{children}</div>
            </body>
        </html>
    );
}
