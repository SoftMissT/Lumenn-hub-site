import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SelectedWorks from "./components/SelectedWorks";
import GithubRepositories from "./components/GithubRepositories";
import Journal from "./components/Journal";
import Explorations from "./components/Explorations";
import Stats from "./components/Stats";
import Footer from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  // IntersectionObserver to sync navbar links dynamically with scrolling progress
  useEffect(() => {
    if (isLoading) return;

    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px", // focus is on the middle region of viewport
      threshold: 0.1,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          if (id === "hero") {
            setActiveSection("home");
          } else if (id === "work") {
            setActiveSection("work");
          } else if (id === "repositories") {
            setActiveSection("repos");
          } else if (id === "journal" || id === "explorations") {
            setActiveSection("work");
          } else if (id === "resume") {
            setActiveSection("resume");
          }
        }
      });
    };

    const sectionObserver = new IntersectionObserver(handleIntersect, observerOptions);

    const sectionIds = ["hero", "work", "repositories", "journal", "explorations", "resume"];
    sectionIds.forEach((id) => {
      const sectionElement = document.getElementById(id);
      if (sectionElement) sectionObserver.observe(sectionElement);
    });

    return () => sectionObserver.disconnect();
  }, [isLoading]);

  // Unified click handler to smooth scroll directly into DOM elements
  const handleNavNavigation = (sectionLabel: string) => {
    let targetSectionId = sectionLabel;
    if (sectionLabel === "home") {
      targetSectionId = "hero";
    } else if (sectionLabel === "repos") {
      targetSectionId = "repositories";
    }

    const domElement = document.getElementById(targetSectionId);
    if (domElement) {
      domElement.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionLabel);
    }
  };

  return (
    <div className="relative min-h-screen bg-bg text-text-primary antialiased selection:bg-white/10 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col min-h-screen w-full relative"
          >
            {/* Header Floating Navigation Pill */}
            <Navbar onNavClick={handleNavNavigation} activeSection={activeSection} />

            {/* Main Single-Page Sections Layout */}
            <main className="w-full relative">
              <Hero
                onSeeWorkClick={() => handleNavNavigation("work")}
                onReachOutClick={() => handleNavNavigation("resume")}
              />

              <SelectedWorks />

              <GithubRepositories />

              <Journal />

              <Explorations />

              <Stats />
            </main>

            {/* Footer with email trigger, ticker Marquee and active markers */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
