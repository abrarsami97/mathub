/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import CollectionsGrid from "./components/CollectionsGrid";
import FinishLibrary from "./components/FinishLibrary";
import CraftStatement from "./components/CraftStatement";
import SpecBand from "./components/SpecBand";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sectionIds = ["hero", "collections", "finish-library", "craft-statement", "contact"];
    
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Keep active header navigation highlight matched to currently viewed section
          if (entry.target.id === "contact") {
            setActiveSection("contact");
          } else if (entry.target.id === "craft-statement") {
            setActiveSection("contact"); // Group with contact or leave empty for design aesthetics
          } else {
            setActiveSection(entry.target.id);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: "-30% 0px -50% 0px",
      threshold: 0,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 64; // Match nav bar bar height exactly
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-brand-bg text-brand-fg overflow-x-hidden selection:bg-brand-accent selection:text-white">
      {/* SECTION 1 — Navigation Bar */}
      <Nav onScrollToSection={handleScrollToSection} activeSection={activeSection} />

      {/* SECTION 2 — Hero (Dark, Cinema Video Layout) */}
      <Hero onScrollToSection={handleScrollToSection} />

      {/* SECTION 3 — Collections Grid (Light/White surface layout) */}
      <CollectionsGrid />

      {/* SECTION 4 — Finish Library (Warm Stone Neutral layout) */}
      <FinishLibrary />

      {/* SECTION 5 — Craft Statement (Dark thematic transition) */}
      <CraftStatement />

      {/* SECTION 6 — Spec Binder Banner Band (Off-White responsive layout) */}
      <SpecBand />

      {/* SECTION 7 — Footer (Dark, graphite contrast border layout) */}
      <Footer onScrollToSection={handleScrollToSection} />
    </div>
  );
}

