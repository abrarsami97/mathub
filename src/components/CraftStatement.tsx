import { useState, useEffect, useRef } from "react";

export default function CraftStatement() {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const stats = [
    { value: "12", label: "Master Finishes" },
    { value: "10yr", label: "Full System Warranty" },
    { value: "200+", label: "Specified Projects" }
  ];

  return (
    <section
      id="craft-statement"
      ref={containerRef}
      className="bg-brand-bg text-brand-fg py-[92px] px-6 sm:px-10 border-b border-brand-graphite"
    >
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        {/* Why Eyebrow */}
        <p className="text-brand-accent text-xs sm:text-sm font-bold uppercase tracking-[0.18em] mb-4 animate-settle">
          Why Material Hub
        </p>

        {/* Large pulling display statement */}
        <h2 className="text-white text-3xl sm:text-[46px] font-medium leading-[1.1] mb-6 reveal tracking-normal" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "none" : "translateY(24px)", transition: "all 0.8s ease" }}>
          We make the <span className="text-neutral-500">smallest part</span> of a building feel deliberate.
        </h2>

        {/* Paragraph body statement */}
        <p className="text-brand-tertiary text-[17.5px] leading-relaxed font-light mb-12 max-w-2xl" style={{ opacity: isVisible ? 1 : 0, transition: "opacity 1.2s ease 0.2s" }}>
          Every curve is calculated. Every action weight is spring-tested over half a million cycles. We partner directly with master blacksmiths and materials physicists to engineer architectural levers and pulls that translate sensory tactility into solid security.
        </p>

        {/* Statistics Rows */}
        <div
          className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16 w-full pt-10 border-t border-brand-graphite"
          style={{ opacity: isVisible ? 1 : 0, transition: "opacity 1.2s ease 0.4s" }}
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center sm:items-start text-center sm:text-left relative w-full sm:w-auto"
            >
              <span className="text-white text-3xl sm:text-[35px] font-medium tracking-tight mb-1">
                {stat.value}
              </span>
              <span className="text-brand-tertiary text-xs uppercase tracking-[0.15em] font-semibold">
                {stat.label}
              </span>
              {/* Vertical graphite separator divider on right for desktop */}
              {idx < stats.length - 1 && (
                <div className="hidden sm:block absolute top-1/2 -translate-y-1/2 -right-8 w-[1px] h-10 bg-brand-graphite" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
