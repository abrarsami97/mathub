import React from "react";
import { Sparkles } from "lucide-react";

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = 2026;

  const handleLinkClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    onScrollToSection(id);
  };

  return (
    <footer
      id="main-footer"
      className="bg-brand-bg text-brand-fg pt-[72px] pb-10 px-6 sm:px-10 border-t border-brand-graphite"
    >
      <div className="max-w-[1260px] mx-auto">
        {/* Top visual four-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[48px] text-left mb-16">
          {/* Column 1 - Brand description */}
          <div className="flex flex-col items-start">
            <button
              id="footer-logo"
              onClick={(e) => handleLinkClick("hero", e)}
              className="font-display font-medium text-2xl tracking-tight mb-4 flex items-center focus:outline-none"
            >
              <span>Material</span>
              <span className="text-brand-tertiary"> Hub</span>
              <sup className="text-[0.55em] align-super ml-0.5 text-brand-accent font-bold">
                ®
              </sup>
            </button>
            <p className="text-brand-tertiary text-[14.5px] font-light leading-relaxed mb-4 max-w-xs">
              Specification-grade interior hardware and physical assets designed to survive the heaviest touch metrics of modern human architecture.
            </p>
            <span className="text-brand-tertiary text-xs uppercase tracking-widest font-bold">
              Showroom Address
            </span>
            <p className="text-brand-muted text-[13.5px] font-light mt-1">
              84 Soho Exhibition Hall, New York, NY 10012
            </p>
          </div>

          {/* Column 2 - Collections */}
          <div>
            <h6 className="text-white text-[14.5px] font-bold uppercase tracking-[0.18em] mb-5">
              Collections
            </h6>
            <ul className="space-y-3">
              <li>
                <a
                  href="#handles"
                  onClick={(e) => handleLinkClick("collections", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  Handles & Pulls
                </a>
              </li>
              <li>
                <a
                  href="#doors"
                  onClick={(e) => handleLinkClick("collections", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  Pivoting Door Entry
                </a>
              </li>
              <li>
                <a
                  href="#shelving"
                  onClick={(e) => handleLinkClick("collections", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  Span Shelving
                </a>
              </li>
              <li>
                <a
                  href="#hinges"
                  onClick={(e) => handleLinkClick("collections", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  Heavy Hinges
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Company */}
          <div>
            <h6 className="text-white text-[14.5px] font-bold uppercase tracking-[0.18em] mb-5">
              Company
            </h6>
            <ul className="space-y-3">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleLinkClick("craft-statement", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  About Our Craft
                </a>
              </li>
              <li>
                <a
                  href="#craft"
                  onClick={(e) => handleLinkClick("craft-statement", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  Tactility Engineering
                </a>
              </li>
              <li>
                <a
                  href="#showroom"
                  onClick={(e) => handleLinkClick("hero", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  Soho Showroom
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick("contact", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  Contact Form
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Resources */}
          <div>
            <h6 className="text-white text-[14.5px] font-bold uppercase tracking-[0.18em] mb-5">
              Resources
            </h6>
            <ul className="space-y-3">
              <li>
                <a
                  href="#catalog"
                  onClick={(e) => handleLinkClick("contact", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  Digital Binder
                </a>
              </li>
              <li>
                <a
                  href="#finish"
                  onClick={(e) => handleLinkClick("finish-library", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  Finish Maintenance
                </a>
              </li>
              <li>
                <a
                  href="#specs"
                  onClick={(e) => handleLinkClick("contact", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  BIM Files & CAD Specs
                </a>
              </li>
              <li>
                <a
                  href="#care"
                  onClick={(e) => handleLinkClick("finish-library", e)}
                  className="text-[14.5px] text-brand-tertiary hover:text-white transition-colors duration-200 font-light"
                >
                  System Warranty Care
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar divider */}
        <div className="w-full h-[1px] bg-brand-graphite mb-8" />

        {/* Bottom row bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
          <div className="text-[13.5px] text-brand-muted font-light flex items-center gap-1.5">
            <span>© {currentYear} Material Hub. All rights reserved.</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
            <span className="text-[12px] uppercase letter-spacing-widest text-brand-accent flex items-center gap-1 font-bold">
              <Sparkles className="w-3 h-3" />
              SOHO DESIGN CENTER
            </span>
          </div>

          <div className="flex gap-6 text-[13px] text-brand-muted font-light">
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault();
                alert("Privacy Policy is maintained inside showroom terms.");
              }}
              className="hover:text-white transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              onClick={(e) => {
                e.preventDefault();
                alert("Terms of Specification and Sample Dispatch apply.");
              }}
              className="hover:text-white transition-colors duration-200"
            >
              Terms of Spec
            </a>
            <a
              href="#accessibility"
              onClick={(e) => {
                e.preventDefault();
                alert("This digital showroom complies with WCAG 2.1 AA targets.");
              }}
              className="hover:text-white transition-colors duration-200"
            >
              Accessibility AA
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
