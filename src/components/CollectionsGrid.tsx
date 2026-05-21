import { useState, useEffect, useRef } from "react";
import { ArrowRight, X, Sparkles, Sliders, ShieldCheck } from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  finish: string;
  spec: string;
  image: string;
  description: string;
  baseMaterial: string;
  dimensions: string;
  additionalFinishes: string[];
}

export default function CollectionsGrid() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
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

  const products: Product[] = [
    {
      id: "linea-lever",
      name: "Linea Lever",
      category: "Lever",
      finish: "Brushed Bronze",
      spec: "Solid forged brass, 150mm length, 55mm projection",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600&auto=format&fit=crop",
      description: "Crafted from solid high-density forged brass, the Linea Lever features crisp linear grooves and a subtle satin texture that interacts elegantly with ambient room lighting. Engineered with custom tension spring cartridges for heavy-duty daily operations.",
      baseMaterial: "99.2% Recycled Forged Brass",
      dimensions: "150mm (W) x 55mm (D) x 20mm (H)",
      additionalFinishes: ["Brushed Bronze", "Matte Black", "Satin Nickel", "Polushed Chrome"]
    },
    {
      id: "atlas-pull",
      name: "Atlas Cabinet Pull",
      category: "Cabinet Pull",
      finish: "Matte Black",
      spec: "Anodized lightweight aluminum, 320mm center-to-center",
      image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=600&auto=format&fit=crop",
      description: "An ultra-minimal solid extrusion with signature sharp margins and micro-chamfered edges. Perfectly balanced for integrated kitchen cabinets or tall panels, presenting a thin, crisp architectural profile.",
      baseMaterial: "6000-series Anodized Aluminum",
      dimensions: "320mm (W) x 30mm (D) x 12mm (H)",
      additionalFinishes: ["Matte Black", "Gunmetal", "Powder White", "Champagne Gold"]
    },
    {
      id: "pivot-door",
      name: "Pivot Door Hardware",
      category: "Door Entry",
      finish: "Warm Oak + Brass",
      spec: "Engineered oak veneer + solid micro-brushed brass hardware",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop",
      description: "A comprehensive hardware suite designed for heavy oversize wooden pivot doors. Floor spring assemblies capable of holding doors up to 300kg, paired with a gorgeous oversized timber pulled handle bounded in warm brass.",
      baseMaterial: "C260 Solid Brass & European White Oak",
      dimensions: "600mm Overall Height, 80mm Standoff Offset",
      additionalFinishes: ["Brushed Bronze", "Warm Brass", "Natural Oak", "Matte Black"]
    },
    {
      id: "span-shelving",
      name: "Span Shelving System",
      category: "Shelving",
      finish: "Powder-coat Black",
      spec: "Precision cold-rolled steel, custom heights, modules up to 4m",
      image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=600&auto=format&fit=crop",
      description: "An architectural structural component utilizing high-grade heavy wall steel tubing and custom CNC-milled floating anchors. Perfect for floor-to-ceiling libraries, luxury room partitions, or retail exhibitions.",
      baseMaterial: "Structural Cold-Rolled Carbon Steel",
      dimensions: "Modular, Width custom up to 1200mm per bay",
      additionalFinishes: ["Powder-coat Black", "Stone Grey", "Gunmetal", "Brushed Bronze"]
    },
    {
      id: "arc-handle",
      name: "Arc Entrance Handle",
      category: "Entrance Lever",
      finish: "Polished Chrome",
      spec: "Mirror-buffed stainless steel, 600mm luxury entrance handle",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600&auto=format&fit=crop",
      description: "Commanding attention with luxury mirroring, the Arc Entrance Handle is hand-buffed over sixteen radial passes to a perfect chrome look. Complete with structural bolt-through mounting for solid concrete, timber, or glass entrances.",
      baseMaterial: "Grade 316 Marine Stainless Steel",
      dimensions: "600mm Length, 40mm Diameter, 65mm Projection",
      additionalFinishes: ["Polished Chrome", "Gunmetal", "Champagne Gold"]
    },
    {
      id: "flush-mount",
      name: "Flush Mount Pull",
      category: "Sliding Pull",
      finish: "Stone Grey",
      spec: "Cast concrete & architectural polymer compound, 80mm flush",
      image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=600&auto=format&fit=crop",
      description: "A textured flush mount recess casting designed to sit perfectly flat inside sliding pockets or heavy bi-fold panels. Soft-touch sandblasted feeling that provides high friction grip without visual noise.",
      baseMaterial: "Cast Mineral Cement Compound",
      dimensions: "120mm (W) x 80mm (H) x 18mm Recessed Depth",
      additionalFinishes: ["Stone Grey", "Matte Black", "Powder White"]
    }
  ];

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="bg-brand-surf text-brand-ink py-[92px] px-6 sm:px-10 border-b border-brand-hairline"
    >
      <div className="max-w-[1260px] mx-auto">
        {/* Left Aligned Section Header */}
        <div className="mb-12">
          <p className="text-brand-accent text-sm font-bold uppercase tracking-[0.18em] mb-2">
            Our Collections
          </p>
          <h2 className="text-brand-ink text-4xl md:text-[46px] font-medium leading-[1.1] mb-4">
            Built for the spaces people touch.
          </h2>
          <p className="text-brand-muted text-base max-w-xl font-light">
            Each item is designed with sharp mathematical margins and machined from pure architectural bullion, then finished by hand.
          </p>
          <div className="w-full h-[1px] bg-brand-hairline mt-10" />
        </div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((product, idx) => (
            <div
              key={product.id}
              id={`product-card-${product.id}`}
              className={`flex flex-col h-full bg-transparent border-0 rounded-none shadow-none text-left reveal ${
                isVisible ? "in-view" : ""
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Product Image Frame */}
              <div
                id={`img-frame-${product.id}`}
                className="relative overflow-hidden aspect-[4/5] bg-neutral-100 hover:scale-[1.03] transition-transform duration-500 ease-out cursor-pointer group"
                onClick={() => setSelectedProduct(product)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Product Card Metadata */}
              <div id={`info-box-${product.id}`} className="mt-5 flex-grow flex flex-col items-start">
                <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-brand-accent mb-2">
                  {product.category}
                </span>
                <h3 className="text-2xl md:text-[28px] font-medium text-brand-ink tracking-tight mb-2 hover:text-brand-accent transition-colors cursor-pointer" onClick={() => setSelectedProduct(product)}>
                  {product.name}
                </h3>
                <p className="text-[14.5px] font-light text-brand-muted line-clamp-2 leading-relaxed mb-4">
                  {product.spec}
                </p>
                <button
                  id={`view-details-btn-${product.id}`}
                  onClick={() => setSelectedProduct(product)}
                  className="group inline-flex items-center gap-2 text-[14.5px] font-medium text-brand-ink hover:text-brand-accent transition-colors duration-200 mt-auto cursor-pointer focus:outline-none"
                >
                  View Details
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Showroom Interactive Product Spec Drawer */}
      {selectedProduct && (
        <div
          id="product-spec-modal-backdrop"
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            id="product-spec-modal"
            className="bg-white rounded-none w-full max-w-4xl max-h-[90vh] overflow-y-auto relative p-6 sm:p-10 text-brand-ink shadow-[0_10px_40px_rgba(0,0,0,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="close-spec-modal"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-brand-ink hover:text-brand-accent transition-colors focus:outline-none"
              aria-label="Close details"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
              {/* Product Image Panel */}
              <div className="aspect-[4/5] bg-neutral-100 overflow-hidden mt-2">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info Panel */}
              <div className="flex flex-col text-left">
                <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-brand-accent mb-2">
                  {selectedProduct.category}
                </span>
                <h3 className="text-3xl sm:text-[38px] font-medium tracking-tight mb-4">
                  {selectedProduct.name}
                </h3>
                <p className="text-[15.5px] sm:text-[16px] text-brand-muted font-light leading-relaxed mb-6">
                  {selectedProduct.description}
                </p>

                {/* Spec List */}
                <div className="space-y-4 mb-6 border-t border-b border-brand-hairline py-6">
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-brand-muted flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
                      Material
                    </span>
                    <span className="col-span-2 text-[14.5px] font-light">
                      {selectedProduct.baseMaterial}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-brand-muted flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-brand-accent" />
                      Dimensions
                    </span>
                    <span className="col-span-2 text-[14.5px] font-light">
                      {selectedProduct.dimensions}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-brand-muted flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-accent" />
                      Standard
                    </span>
                    <span className="col-span-2 text-[14.5px] font-light">
                      Specification-Grade / ISO 9001
                    </span>
                  </div>
                </div>

                {/* Color swatches variant */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-brand-muted mb-3">
                    Available Finish Variations
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.additionalFinishes.map((f, i) => (
                      <span
                        key={i}
                        className="text-xs bg-slate-100 hover:bg-slate-200 text-brand-ink px-3 py-1.5 font-medium transition-colors rounded-[2px]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Catalog sample CTA */}
                <div className="mt-8 pt-2">
                  <button
                    id="spec-sample-request-btn"
                    onClick={() => {
                      setSelectedProduct(null);
                      const target = document.getElementById("spec-band");
                      if (target) {
                        target.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="w-full bg-black text-white text-sm font-medium py-3 rounded-none hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Request Physical Sample Box
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
