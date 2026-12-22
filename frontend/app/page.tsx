'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';
import LoadingScreen from '@/components/layout/LoadingScreen';

const Hero = dynamic(() => import('@/components/sections/Hero'));

const Services = dynamic(() => import('@/components/sections/Services'), {
    loading: () => <div className="h-96" />,
});

const Explorations = dynamic(() => import('@/components/sections/Explorations'), {
    loading: () => <div className="h-96" />,
});

const Stats = dynamic(() => import('@/components/sections/Stats'), {
    loading: () => <div className="h-48" />,
});

const RpgPreview = dynamic(() => import('@/components/sections/RpgPreview'), {
    loading: () => <div className="h-48" />,
});

const Footer = dynamic(() => import('@/components/layout/Footer'), {
    loading: () => <div className="h-64" />,
});

export default function Home() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    const handleLoadingComplete = useCallback(() => {
        setLoading(false);
        document.body.style.overflow = 'auto';
    }, []);

    useEffect(() => {
        if (loading) {
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [loading]);

    const handleNavClick = useCallback((sectionId: string) => {
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, []);

    const handleSeeServicesClick = useCallback(() => {
        const el = document.getElementById('servicos');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, []);

    const handleReachOutClick = useCallback(() => {
        router.push('/contato');
    }, [router]);

    return (
        <>
            {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

            <div
                className={`transition-opacity duration-700 ${loading ? 'opacity-0' : 'opacity-100'}`}
            >
                <Navbar onNavClick={handleNavClick} />

                <main id="main-content">
                    <Hero
                        onSeeWorkClick={handleSeeServicesClick}
                        onReachOutClick={handleReachOutClick}
                    />
                    <Services />
                    <Explorations />
                    <Stats />
                    <RpgPreview />
                </main>

                <Footer />
            </div>
        </>
    );
}
