"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import LoadingScreen from "@/components/layout/LoadingScreen";

const Footer = dynamic(() => import("@/components/layout/Footer"), {
  loading: () => <div className="h-64" />,
});

const StudioTabs = dynamic(() => import("@/components/sections/StudioTabs"), {
  loading: () => <div className="h-96" />,
});

const RpgPreview = dynamic(() => import("@/components/sections/RpgPreview"), {
  loading: () => <div className="h-64" />,
});

const Hero = dynamic(() => import("@/components/sections/Hero"));

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
    document.body.style.overflow = "auto";
  }, []);

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    }
  }, [loading]);

  const handleNavClick = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSeeWorkClick = useCallback(() => {
    const el = document.getElementById("studio");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleReachOutClick = useCallback(() => {
    router.push("/contato");
  }, [router]);

  useEffect(() => {
    if (loading) return;

    let ticking = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
          ticking = false;
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    const sections = ["hero", "studio", "rpg-portal"];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [loading]);

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

      <div
        className={`transition-opacity duration-700 ${loading ? "opacity-0" : "opacity-100"}`}
      >
        <Navbar onNavClick={handleNavClick} activeSection={activeSection} />

        <main id="main-content">
          <Hero onSeeWorkClick={handleSeeWorkClick} onReachOutClick={handleReachOutClick} />
          <StudioTabs />
          <div id="rpg-portal">
            <RpgPreview />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
