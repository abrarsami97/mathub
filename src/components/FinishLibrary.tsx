import { useState, useEffect, useRef } from "react";
import { Info, HelpCircle } from "lucide-react";

interface Finish {
  id: string;
  name: string;
  caption: string;
  durability: string;
  bgStyle: { [key: string]: string };
}

export default function FinishLibrary() {
  const [activeFinish, setActiveFinish] = useState<Finish | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const finishes: Finish[] = [
    {
      id: "brushed-bronze",
      name: "Brushed Bronze",
      caption: "PVD-coated, fingerprint-resistant",
      durability: "Architectural Grade - Lifetime guarantee",
      bgStyle: { background: "linear-gradient(135deg, #9C7A4D 0%, #B29165 50%, #82633C 100%)" }
    },
    {
      id: "matte-black",
      name: "Matte Black",
      caption: "Electroplated dual matte layer",
      durability: "High Performance - Ultra high scratch resistance",
      bgStyle: { background: "#141414" }
    },
    {
      id: "polished-chrome",
      name: "Polished Chrome",
      caption: "Mirror carbon-dipped finish",
      durability: "Heavy Commercial - Dual alloy plating",
      bgStyle: { background: "linear-gradient(135deg, #E5E7EB 0%, #FFFFFF 30%, #9CA3AF 70%, #D1D5DB 100%)" }
    },
    {
      id: "warm-brass",
      name: "Warm Brass",
      caption: "Hand-brushed gold satin sealant",
      durability: "Architectural Grade - Premium lacquer sealed",
      bgStyle: { background: "linear-gradient(135deg, #CF9C1C 0%, #F5E08F 50%, #A27B13 100%)" }
    },
    {
      id: "satin-nickel",
      name: "Satin Nickel",
      caption: "Delicate beaded metallic shine",
      durability: "Industrial Grade - Highly corrosion-resistant",
      bgStyle: { background: "linear-gradient(135deg, #C5C9C7 0%, #E2E4E3 40%, #A1A3A2 100%)" }
    },
    {
      id: "antique-copper",
      name: "Antique Copper",
      caption: "Acid-etched organic copper patina",
      durability: "Evolving Finish - Responds organically to touch",
      bgStyle: { background: "linear-gradient(135deg, #8C4B30 0%, #C86D51 45%, #6E341C 100%)" }
    },
    {
      id: "stone-grey",
      name: "Stone Grey",
      caption: "Textured ceramic baking lacquer",
      durability: "Shatterproof - Extreme thermal-shock resistance",
      bgStyle: { background: "#6B6C69" }
    },
    {
      id: "powder-white",
      name: "Powder White",
      caption: "Satin enamel baked at 220°C",
      durability: "Heavy Commercial - Antimicrobial top coating",
      bgStyle: { background: "#F4F4F4" }
    },
    {
      id: "smoked-bronze",
      name: "Smoked Bronze",
      caption: "Charcoal alloy-milling highlight",
      durability: "Architectural Grade - Highly wear-resistant",
      bgStyle: { background: "linear-gradient(135deg, #3A332C 0%, #5E5347 50%, #1F1B16 100%)" }
    },
    {
      id: "champagne-gold",
      name: "Champagne Gold",
      caption: "24k vapor PVD vacuum chamber",
      durability: "Architectural Grade - Zero tarnish lifetime warranty",
      bgStyle: { background: "linear-gradient(135deg, #DFBF77 0%, #F6ECE2 50%, #AA873D 100%)" }
    },
    {
      id: "gunmetal",
      name: "Gunmetal",
      caption: "Oxidized titanium-ion finish",
      durability: "Heavy Commercial - Extreme saltwater immunity",
      bgStyle: { background: "linear-gradient(135deg, #2D3134 0%, #535C62 50%, #151819 100%)" }
    },
    {
      id: "natural-oak",
      name: "Natural Oak",
      caption: "Matte-polyurethane certified grain",
      durability: "Premium Organic - Sustainably sourced timber",
      bgStyle: { background: "linear-gradient(135deg, #D2A874 0%, #E9D2B5 50%, #9F7542 100%)" }
    }
  ];

  return (
    <section
      id="finish-library"
      ref={sectionRef}
      className="bg-brand-stone text-brand-ink py-[84px] px-6 sm:px-10 border-b border-brand-hairline"
    >
      <div className="max-w-[1260px] mx-auto">
        {/* Header Block */}
        <div className="mb-12">
          <p className="text-brand-accent text-sm font-bold uppercase tracking-[0.18em] mb-2">
            Finish Library
          </p>
          <h2 className="text-brand-ink text-4xl md:text-[46px] font-medium leading-[1.1] mb-4">
            Twelve finishes. One standard.
          </h2>
          <p className="text-brand-muted text-base max-w-xl font-light">
            Every finish is engineered to exact physical tolerances. From PVD vacuum chambers to hand-brushed patinas, the durability remains unmatched.
          </p>
          <div className="w-full h-[1px] bg-brand-hairline opacity-60 mt-10" />
        </div>

        {/* 12 Swatches Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {finishes.map((finish, idx) => (
            <div
              key={finish.id}
              id={`finish-tile-${finish.id}`}
              onClick={() => setActiveFinish(finish)}
              className={`flex flex-col group cursor-pointer text-left reveal ${
                isVisible ? "in-view" : ""
              }`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Box swatch tile */}
              <div
                id={`swatch-square-${finish.id}`}
                className="aspect-square w-full rounded-[2px] transition-all duration-300 ease-out group-hover:scale-[1.03] group-hover:shadow-md relative overflow-hidden flex items-end p-2 border border-black/5"
                style={finish.bgStyle}
              >
                {/* Visual tactile texture shine overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/3 via-transparent to-white/12 pointer-events-none" />
                
                {/* Direct info button indicator */}
                <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 text-white rounded-full p-1 backdrop-blur-xs scale-75 group-hover:scale-100 duration-300">
                  <Info className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Text labels below */}
              <div className="mt-3 flex flex-col">
                <span className="text-[14.5px] font-bold text-brand-ink tracking-tight group-hover:text-brand-accent transition-colors relative inline-block">
                  {finish.name}
                  {/* Subtle hairline bronze underline on hover */}
                  <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-brand-accent group-hover:w-full transition-all duration-300" />
                </span>
                <span className="text-[12.8px] text-brand-muted font-light mt-1 leading-normal line-clamp-2">
                  {finish.caption}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Material Specification Zoom Card */}
        {activeFinish && (
          <div
            id="finish-zoom-overlay"
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
            onClick={() => setActiveFinish(null)}
          >
            <div
              id="finish-detail-card"
              className="bg-white rounded-none p-6 sm:p-10 w-full max-w-lg shadow-[0_10px_40px_rgba(0,0,0,0.25)] text-left relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                id="close-finish-detail"
                onClick={() => setActiveFinish(null)}
                className="absolute top-4 right-4 p-2 text-brand-ink hover:text-brand-accent min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none"
              >
                ✕
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-[4px] border border-black/10 flex-shrink-0"
                  style={activeFinish.bgStyle}
                />
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                    Specification Detail
                  </span>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {activeFinish.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-4 border-t border-brand-hairline pt-5">
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-brand-muted mb-1">
                    Application Technique
                  </h4>
                  <p className="text-[15px] font-light leading-normal text-brand-ink">
                    {activeFinish.caption}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-brand-muted mb-1">
                    Durability Profile
                  </h4>
                  <p className="text-[15px] font-light leading-normal text-brand-ink flex items-start gap-1.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 mt-2" />
                    {activeFinish.durability}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-brand-muted mb-1">
                    Care Guidelines
                  </h4>
                  <p className="text-[13.5px] text-brand-muted font-light leading-relaxed">
                    Wipe occasionally with a dry soft microfiber cloth. Do not use industrial acid chemicals, citrus solvents, steel wool, or coarse scrubbing scourers on the surface treatment.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <button
                  id="finish-library-request-samples"
                  onClick={() => {
                    setActiveFinish(null);
                    const target = document.getElementById("spec-band");
                    if (target) {
                      target.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="w-full bg-black text-white text-sm font-medium py-3 rounded-none hover:bg-neutral-800 transition-colors"
                >
                  Order Physical Swatch Tag
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
