import { useState, useEffect } from "react";

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  const [activeSwatch, setActiveSwatch] = useState<string | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const swatches = [
    {
      name: "Brushed Bronze",
      className: "bg-[#9C7A4D]",
      style: {
        background: "linear-gradient(135deg, #9C7A4D 0%, #B29165 50%, #82633C 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15)"
      }
    },
    {
      name: "Matte Black",
      className: "bg-[#141414]",
      style: {
        background: "#141414",
        border: "1px solid rgba(255,255,255,0.1)"
      }
    },
    {
      name: "Polished Chrome",
      className: "bg-[#E5E7EB]",
      style: {
        background: "linear-gradient(135deg, #E5E7EB 0%, #FFFFFF 30%, #9CA3AF 70%, #D1D5DB 100%)"
      }
    },
    {
      name: "Warm Brass",
      className: "bg-[#D4AF37]",
      style: {
        background: "linear-gradient(135deg, #CF9C1C 0%, #F5E08F 50%, #A27B13 100%)"
      }
    },
    {
      name: "Stone",
      className: "bg-[#F4F2EF]",
      style: {
        background: "#F4F2EF",
        border: "1px solid rgba(0,0,0,0.1)"
      }
    }
  ];

  const posterUrl = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop";
  // A premium cinematic architectural detail video (slow panning of luxury materials/building)
  const videoUrl = "https://player.vimeo.com/external/371433846.sd.mp4?s=231265cc8f2f4581a070c79ca91f547c8f2d80d2&profile_id=139&oauth2_token_id=57447761";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-40 pb-32 bg-brand-bg select-none"
    >
      {/* Background Video or Image fallback */}
      {!prefersReducedMotion ? (
        <video
          id="hero-video"
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          poster={posterUrl}
        >
          <source src={videoUrl} type="video/play" />
          <source src={videoUrl} type="video/mp4" />
        </video>
      ) : (
        <div
          id="hero-poster-only"
          className="absolute inset-0 w-full h-full bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${posterUrl})` }}
        />
      )}

      {/* Hero Scrim Overlays */}
      <div className="absolute inset-0 bg-black/50 z-1" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/85 z-1" />

      {/* Context Area */}
      <div className="relative z-10 max-w-[1260px] mx-auto w-full flex flex-col items-center">
        {/* Eyebrow */}
        <div className="flex items-center gap-4 w-full justify-center mb-6 animate-settle">
          <div className="h-[1px] w-8 sm:w-16 bg-brand-hairline opacity-30" />
          <p className="text-brand-tertiary text-xs sm:text-[14.5px] font-bold uppercase tracking-[0.18em]">
            Architectural Hardware, Considered
          </p>
          <div className="h-[1px] w-8 sm:w-16 bg-brand-hairline opacity-30" />
        </div>

        {/* H1 Heading */}
        <h1 className="text-white text-4xl sm:text-6xl md:text-[80px] font-medium tracking-tight leading-[1.05] max-w-4xl animate-settle-d1">
          Hardware that <span className="text-neutral-400">holds the room</span> together.
        </h1>

        {/* Supporting subtext description */}
        <p className="text-brand-tertiary text-base sm:text-[18.2px] max-w-2xl mt-8 leading-relaxed font-light animate-settle-d2">
          Levers, pulls, hinges, and shelving systems engineered for architects and interior designers who notice the details. Specification-grade finishes, built to be touched a thousand times a day.
        </p>

        {/* Dual Actions CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mt-12 animate-settle-d3 w-full sm:w-auto px-4">
          <button
            id="hero-primary-cta"
            onClick={() => onScrollToSection("collections")}
            className="bg-white text-brand-ink rounded-none px-12 py-4 text-base font-medium hover:bg-neutral-100 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 w-full sm:w-auto cursor-pointer"
          >
            Browse Collections
          </button>
          <button
            id="hero-secondary-cta"
            onClick={() => onScrollToSection("contact")}
            className="bg-transparent text-white rounded-none px-8 py-4 text-base font-normal border-b border-brand-hairline/40 hover:border-brand-accent hover:text-white/90 transition-all duration-300 w-full sm:w-auto cursor-pointer"
          >
            Request Catalog
          </button>
        </div>

        {/* Finish Swatch Strip */}
        <div className="mt-16 flex flex-col items-center gap-3 animate-settle-d4">
          <div className="flex gap-3 justify-center items-center">
            {swatches.map((swatch, index) => (
              <div
                key={index}
                className="relative group cursor-pointer"
                onMouseEnter={() => setActiveSwatch(swatch.name)}
                onMouseLeave={() => setActiveSwatch(null)}
                onClick={() => onScrollToSection("finish-library")}
              >
                <div
                  className={`w-[28px] h-[28px] rounded-[2px] transition-transform duration-300 ease-out hover:scale-125 border ${
                    activeSwatch === swatch.name
                      ? "border-brand-accent scale-110"
                      : "border-white/20"
                  }`}
                  style={swatch.style}
                />
                
                {/* Micro tooltip label */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-neutral-900 border border-neutral-800 text-white text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap rounded-[2px]">
                  {swatch.name}
                </div>
              </div>
            ))}
          </div>
          <span className="text-xs text-brand-tertiary tracking-wide uppercase mt-1">
            12 Finishes Available
          </span>
        </div>
      </div>
    </section>
  );
}
