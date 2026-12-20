import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StudioTabs from '@/components/sections/StudioTabs';
import Journal from '@/components/sections/Journal';

export default function CatalogoPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main id="main-content" className="flex-1 pt-20">
                <header className="relative w-full pt-12 pb-4 px-4 md:px-10 bg-bg/40 backdrop-blur-[2px]">
                    <div className="max-w-360 mx-auto">
                        <p className="font-mono text-xs uppercase tracking-[0.28em] text-neon-green mb-2">
                            ARQUIVO COMPLETO · LUMENN MOOVIES
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-white">
                            Catálogo de{' '}
                            <span className="font-display italic font-normal">Produções</span>
                        </h1>
                        <p className="text-[15px] text-text-secondary max-w-2xl mt-3 leading-relaxed">
                            Projetos audiovisuais, módulos e sistemas para Foundry VTT V14, pipeline
                            de edição e publicações open source mantidas por Nelson Antonio.
                        </p>
                    </div>
                </header>

                <StudioTabs />
                <Journal />
            </main>

            <Footer />
        </div>
    );
}
