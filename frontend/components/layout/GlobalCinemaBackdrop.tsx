'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function GlobalCinemaBackdrop() {
    const [videoFailed, setVideoFailed] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mq.matches);
        const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-bg"
        >
            {reducedMotion || videoFailed ? (
                <Image
                    src="/images/lumenn-hero-poster.jpg"
                    alt=""
                    fill
                    priority
                    loading="eager"
                    quality={90}
                    sizes="100vw"
                    className="object-cover object-center"
                />
            ) : (
                <video
                    src="/videos/lumenn-hero.mp4"
                    poster="/images/lumenn-hero-poster.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    tabIndex={-1}
                    onError={() => setVideoFailed(true)}
                    className="w-full h-full object-cover object-center will-change-transform"
                />
            )}

            {/* Directional dark plum cinema vignettes keeping >= 4.5:1 text legibility across all pages */}
            <div className="absolute inset-0 bg-linear-to-r from-[#0F0714]/92 via-[#0F0714]/55 to-[#0F0714]/15" />
            <div className="absolute inset-0 bg-linear-to-t from-[#0F0714]/85 via-transparent to-[#0F0714]/45" />
        </div>
    );
}
