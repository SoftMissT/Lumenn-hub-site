import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Catálogo de Produções & Foundry VTT | Lumenn Moovies Produtora',
    description:
        'Catálogo completo da Lumenn Moovies: projetos audiovisuais, VFX, sistemas e módulos para Foundry VTT V14 e publicações técnicas.',
};

export default function CatalogoLayout({ children }: { children: React.ReactNode }) {
    return children;
}
