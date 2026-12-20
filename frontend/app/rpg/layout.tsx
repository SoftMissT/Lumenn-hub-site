import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'RPG de Mesa | Lumenn Moovies',
    description:
        'Dice roller 3D, módulos autorais, automação Foundry VTT e ferramentas para mestres de RPG de mesa.',
};

export default function RpgLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
