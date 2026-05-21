import React, { useState, useEffect, useRef } from "react";
import { Check, MailOpen, ArrowRight, Download } from "lucide-react";

const bangladeshDistricts = [
  "Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola", "Bogura", "Brahmanbaria", 
  "Chandpur", "Chattogram", "Chapai Nawabganj", "Chuadanga", "Cox's Bazar", "Cumilla", 
  "Dhaka", "Dinajpur", "Faridpur", "Feni", "Gaibandha", "Gazipur", "Gopalganj", "Habiganj", 
  "Jamalpur", "Jashore (Jessore)", "Jhalokati", "Jhenaidah", "Joypurhat", "Khagrachhari", 
  "Khulna", "Kishoreganj", "Kurigram", "Kushtia", "Lakshmipur", "Lalmonirhat", "Madaripur", 
  "Magura", "Manikganj", "Meherpur", "Moulvibazar", "Munshiganj", "Mymensingh", "Naogaon", 
  "Narail", "Narayanganj", "Narsingdi", "Natore", "Netrokona", "Nilphamari", "Noakhali", 
  "Pabna", "Panchagarh", "Patuakhali", "Pirojpur", "Rajbari", "Rajshahi", "Rangamati", 
  "Rangpur", "Satkhira", "Shariatpur", "Sherpur", "Sirajganj", "Sunamganj", "Sylhet", 
  "Tangail", "Thakurgaon"
];

export default function SpecBand() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "Dhaka",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const bandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = bandRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.location) {
      return;
    }
    setIsSubmitting(true);
    // Simulate a premium database/CRM sync
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section
      id="contact"
      ref={bandRef}
      className="bg-brand-offwhite text-brand-ink py-[72px] px-6 sm:px-10 border-b border-brand-hairline"
    >
      <div className="max-w-[1260px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column Description */}
          <div
            className={`text-left reveal ${isVisible ? "in-view" : ""}`}
            style={{ transitionDelay: "100ms" }}
          >
            <p className="text-brand-accent text-sm font-bold uppercase tracking-[0.18em] mb-3">
              For Specifiers
            </p>
            <h2 className="text-brand-ink text-4xl sm:text-[46px] font-medium leading-[1.1] mb-6 tracking-tight">
              Request the full catalog and finish samples.
            </h2>
            <p className="text-brand-muted text-[17.5px] leading-relaxed font-light mb-6">
              Our curated Sample Box includes physical tactile metal-tags of all twelve catalog-grade finishes, machined door plate mockups and the comprehensive 2026 Architectural Binder.
            </p>
            <p className="text-[14.5px] text-brand-muted flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
              Complimentary next-day shipment to certified architecture firms.
            </p>
          </div>

          {/* Right Column Form Card */}
          <div
            id="spec-band"
            className={`reveal ${isVisible ? "in-view" : ""}`}
            style={{ transitionDelay: "300ms" }}
          >
            <div className="bg-white rounded-none p-6 sm:p-[36px] border border-brand-hairline shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  {/* Name Input */}
                  <div>
                    <label
                      htmlFor="firm-name-input"
                      className="block text-xs uppercase tracking-wider font-bold text-brand-ink mb-1.5"
                    >
                      FullName
                    </label>
                    <input
                      id="firm-name-input"
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Richard Neutra"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full h-11 px-3.5 bg-white text-brand-ink border border-neutral-300 rounded-[4px] font-body text-[15.5px] placeholder-neutral-400 focus:outline-none focus:border-brand-accent transition-colors duration-200"
                      style={{
                        boxShadow: "inset 0 1px 1px rgba(0,0,0,0.075)"
                      }}
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label
                      htmlFor="firm-phone-input"
                      className="block text-xs uppercase tracking-wider font-bold text-brand-ink mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="firm-phone-input"
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. +880 1712-345678"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full h-11 px-3.5 bg-white text-brand-ink border border-neutral-300 rounded-[4px] font-body text-[15.5px] placeholder-neutral-400 focus:outline-none focus:border-brand-accent transition-colors duration-200"
                      style={{
                        boxShadow: "inset 0 1px 1px rgba(0,0,0,0.075)"
                      }}
                    />
                  </div>

                  {/* Location Input (Districts of Bangladesh Dropdown) */}
                  <div>
                    <label
                      htmlFor="firm-location-select"
                      className="block text-xs uppercase tracking-wider font-bold text-brand-ink mb-1.5"
                    >
                      Location (District)
                    </label>
                    <div className="relative">
                      <select
                        id="firm-location-select"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full h-11 px-3.5 bg-white text-brand-ink border border-neutral-300 rounded-[4px] font-body text-[15.5px] focus:outline-none focus:border-brand-accent transition-colors duration-200 appearance-none cursor-pointer"
                        style={{
                          boxShadow: "inset 0 1px 1px rgba(0,0,0,0.075)"
                        }}
                      >
                        {bangladeshDistricts.map((district) => (
                          <option key={district} value={district}>
                            {district}
                          </option>
                        ))}
                      </select>
                      {/* Chevron indicator overlay */}
                      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500 text-[10px]">
                        ▼
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      id="spec-form-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-black text-white text-sm font-semibold rounded-none py-3.5 hover:bg-neutral-800 transition-colors cursor-pointer flex items-center justify-center gap-2 focus:outline-none"
                    >
                      {isSubmitting ? (
                        <span>Processing specification order...</span>
                      ) : (
                        <>
                          <span>Submit Spec Request</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div
                  id="spec-form-success"
                  className="py-6 flex flex-col items-center text-center animate-settle"
                >
                  <div className="w-14 h-14 bg-brand-accent/10 rounded-full flex items-center justify-center mb-6">
                    <Check className="w-6 h-6 text-brand-accent animate-pulse" />
                  </div>
                  <h3 className="font-display font-medium text-2xl mb-3 text-brand-ink">
                    Specification Confirmed
                  </h3>
                  <p className="font-light text-brand-muted text-sm leading-relaxed mb-8 max-w-sm">
                    Thank you, <strong className="font-semibold">{formData.name}</strong>. We've registered your request for <strong className="font-semibold">{formData.location}</strong> on phone <strong className="font-semibold">{formData.phone}</strong>. A consultant will contact you within 24 hours.
                  </p>

                  {/* Immediate Digital Download Bonus Box */}
                  <div className="w-full bg-brand-stone p-5 border border-brand-hairline text-left rounded-none">
                    <div className="flex gap-3.5 items-start">
                      <MailOpen className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs uppercase tracking-wider font-bold text-brand-ink mb-1">
                          Instant Architectural Catalog Opened
                        </h4>
                        <p className="text-[13px] text-brand-muted font-light leading-normal mb-3">
                          You can also download the technical 220-page specification guide layout in digital high-fidelity vector PDF right away.
                        </p>
                        <a
                          id="digital-catalog-download"
                          href="#download"
                          onClick={(e) => {
                            e.preventDefault();
                            alert("Digital BIM Models & 2026 Catalog downloaded successfully!");
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink hover:text-brand-accent transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Download Architectural PDF (42.1 MB)
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
