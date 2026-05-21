import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface NavProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Nav({ onScrollToSection, activeSection }: NavProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Transition past the hero image/video
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Collections", id: "collections" },
    { label: "Handles", id: "handles" },
    { label: "Doors", id: "doors" },
    { label: "Shelving", id: "shelving" },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed z-50 transition-all duration-500 top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-[1200px] rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.15)] ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border border-brand-hairline text-brand-ink py-2"
            : "bg-black/25 backdrop-blur-md border border-white/10 text-white py-3"
        }`}
        style={{ minHeight: "56px" }}
      >
        <div className="max-w-[1260px] mx-auto px-6 sm:px-8 h-full flex justify-between items-center">
          {/* Logo */}
          <button
            id="nav-logo"
            onClick={() => handleLinkClick("hero")}
            className="flex items-center text-left focus:outline-none shrink-0 whitespace-nowrap"
          >
            <span className="font-display font-medium text-xl tracking-tight transition-colors duration-300 whitespace-nowrap">
              <span className={isScrolled ? "text-brand-ink" : "text-white"}>
                Material
              </span>
              <span className="text-brand-muted"> Hub</span>
              <sup className="text-[0.55em] align-super ml-0.5 text-brand-accent">
                ®
              </sup>
            </span>
          </button>

          {/* Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              const hoverClass = isScrolled ? "liquid-glass-link-scrolled" : "liquid-glass-link";
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-xs uppercase tracking-widest font-semibold transition-all duration-300 cursor-pointer ${hoverClass} ${
                    isActive
                      ? isScrolled
                        ? "text-brand-ink"
                        : "text-white"
                      : isScrolled
                        ? "text-brand-muted hover:text-brand-ink"
                        : "text-brand-tertiary hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      id={`active-indicator-${link.id}`}
                      className="absolute bottom-1.5 left-4 right-4 h-[1.5px] bg-brand-accent transition-all duration-300"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* CTA Selector button with Gold neon border */}
          <div className="hidden md:block">
            <div className="neon-gold-container">
              <div className="neon-gold-border-wrap">
                <div className="neon-gold-beam" />
              </div>
              <div className="neon-gold-inner">
                <button
                  id="nav-cta-desktop"
                  onClick={() => handleLinkClick("contact")}
                  className={`px-5 py-2 text-xs uppercase tracking-wider font-bold transition-all duration-300 cursor-pointer ${
                    isScrolled
                      ? "liquid-glass-btn-scrolled"
                      : "liquid-glass-btn"
                  }`}
                >
                  Request Catalog
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 -mr-2 min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-brand-ink" />
              ) : (
                <Menu
                  className={`w-5 h-5 transition-colors duration-300 ${
                    isScrolled ? "text-brand-ink" : "text-white"
                  }`}
                />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu-overlay"
          className="fixed inset-0 z-40 bg-[#0d0d0d]/95 backdrop-blur-2xl flex flex-col justify-between pt-24 pb-16 px-6 sm:px-10 animate-settle"
        >
          {/* Close button inside overlay header */}
          <div className="absolute top-5 right-6 sm:right-10">
            <button
              id="mobile-menu-close"
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none"
              aria-label="Close Menu"
            >
              <X className="w-5 h-5 text-white/80 hover:text-white transition-colors duration-200" />
            </button>
          </div>

          {/* Dynamic links collection - centered and styled with Liquid Glass */}
          <div className="flex flex-col items-center justify-center gap-6 my-auto">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-sm uppercase tracking-widest font-semibold py-3 px-6 rounded-full transition-all duration-300 cursor-pointer liquid-glass-link text-center ${
                    isActive
                      ? "text-brand-accent scale-105"
                      : "text-neutral-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* CTA Selector button with Gold neon border at Bottom of Hamburger */}
          <div className="w-full flex justify-center mt-auto">
            <div className="neon-gold-container w-full max-w-[280px]">
              <div className="neon-gold-border-wrap">
                <div className="neon-gold-beam" />
              </div>
              <div className="neon-gold-inner">
                <button
                  id="mobile-nav-cta"
                  onClick={() => handleLinkClick("contact")}
                  className="w-full py-3 text-xs uppercase tracking-wider font-bold transition-all duration-300 cursor-pointer liquid-glass-btn text-center"
                >
                  Request Catalog
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
