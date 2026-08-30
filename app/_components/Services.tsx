"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, X, Info, Clock, Home, Building2, Building, Hammer } from "lucide-react";
import { serviceCategories, ServiceItem } from "../_data/services";

const categoryIcons: Record<string, React.ElementType> = {
  residential: Home,
  specialized: CheckCircle2,
  commercial: Building2,
  project: Hammer,
};

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section
      id="services"
      className="section bg-white border-b border-[rgba(23,63,53,0.06)]"
      aria-labelledby="services-heading"
    >
      <div className="container">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="label-sm mb-3">Our Services</p>
          <h2 id="services-heading" className="heading-xl mb-4">
            Professional cleaning solutions for every space.
          </h2>
          <p
            className="text-base leading-relaxed"
            style={{ color: "rgba(32,37,34,0.75)" }}
          >
            From everyday home cleaning to specialized and commercial services — across Sri Lanka. Select a category to explore what we offer.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-12"
          role="tablist"
          aria-label="Service categories"
        >
          <button
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer whitespace-nowrap border ${
              activeCategory === "all"
                ? "bg-[#173F35] text-white border-[#173F35]"
                : "bg-white text-[#202522] border-[rgba(23,63,53,0.15)] hover:border-[#173F35]/40 hover:text-[#173F35]"
            }`}
          >
            All Services
          </button>
          {serviceCategories.map((category) => {
            const Icon = categoryIcons[category.id] || Building;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer whitespace-nowrap border flex items-center gap-2 ${
                  activeCategory === category.id
                    ? "bg-[#173F35] text-white border-[#173F35]"
                    : "bg-white text-[#202522] border-[rgba(23,63,53,0.15)] hover:border-[#173F35]/40 hover:text-[#173F35]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Service Categories */}
        <div className="flex flex-col gap-16">
          {serviceCategories
            .filter((cat) => activeCategory === "all" || activeCategory === cat.id)
            .map((category) => {
              const CatIcon = categoryIcons[category.id] || Building;
              return (
                <div key={category.id}>
                  {/* Category Header */}
                  <div className="flex items-start justify-between gap-4 pb-4 mb-8 border-b border-[rgba(23,63,53,0.08)]">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: "rgba(23,63,53,0.08)", color: "#173F35" }}
                      >
                        <CatIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#173F35]" style={{ fontSize: "1.25rem", letterSpacing: "-0.015em" }}>
                          {category.title}
                        </h3>
                        <p className="text-xs mt-0.5" style={{ color: "rgba(32,37,34,0.6)" }}>
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <span
                      className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md border flex-shrink-0"
                      style={{
                        color: "#7FA69A",
                        backgroundColor: "rgba(127,166,154,0.08)",
                        borderColor: "rgba(127,166,154,0.2)",
                      }}
                    >
                      {category.services.length} services
                    </span>
                  </div>

                  {/* Service List — text-based, no images */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {category.services.map((service) => (
                      <div
                        key={service.id}
                        className="group flex items-start justify-between gap-3 p-4 rounded-xl bg-white border border-[rgba(23,63,53,0.08)] hover:border-[#173F35]/30 hover:shadow-sm transition-all"
                      >
                        <div className="flex-1 min-w-0">
                          <h4
                            className="font-semibold text-[#173F35] mb-1 text-sm leading-snug"
                          >
                            {service.title}
                          </h4>
                          <p
                            className="text-xs leading-relaxed line-clamp-2"
                            style={{ color: "rgba(32,37,34,0.65)" }}
                          >
                            {service.description}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                          <button
                            onClick={() => setSelectedService(service)}
                            className="text-[#7FA69A] hover:text-[#173F35] transition-colors cursor-pointer"
                            aria-label={`More information about ${service.title}`}
                            title="What's included"
                          >
                            <Info className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Category quote CTA */}
                  <div className="mt-5 flex items-center justify-end">
                    <Link
                      href={`/quote?service=${encodeURIComponent(category.services[0]?.title || "")}`}
                      className="flex items-center gap-1.5 text-sm font-semibold text-[#173F35] hover:text-[#7FA69A] transition-colors"
                    >
                      <span>Request a quote for {category.title.toLowerCase()}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-14 p-8 md:p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border"
          style={{ backgroundColor: "#F8F7F2", borderColor: "rgba(23,63,53,0.1)" }}
        >
          <div className="max-w-xl">
            <h3
              className="font-bold text-[#173F35] mb-2"
              style={{ fontSize: "1.125rem" }}
            >
              Need something not listed here?
            </h3>
            <p className="text-sm" style={{ color: "rgba(32,37,34,0.75)" }}>
              Tell us about your specific cleaning requirement and we'll review it and let you know how we can help.
            </p>
          </div>
          <Link
            href="/quote"
            className="btn btn-primary btn-lg whitespace-nowrap flex items-center gap-2"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Progressive Disclosure Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(32,37,34,0.65)", backdropFilter: "blur(4px)" }}
          onClick={() => setSelectedService(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto border border-[rgba(23,63,53,0.12)]"
            style={{ boxShadow: "0 20px 60px rgba(23,63,53,0.15)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer"
              style={{ backgroundColor: "#F8F7F2", color: "#202522" }}
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="badge mb-4">{selectedService.categoryLabel}</span>
            <h3
              id="service-modal-title"
              className="font-bold text-[#173F35] mb-2"
              style={{ fontSize: "1.5rem", letterSpacing: "-0.02em" }}
            >
              {selectedService.title}
            </h3>
            <p className="text-sm mb-6" style={{ color: "rgba(32,37,34,0.75)", lineHeight: 1.6 }}>
              {selectedService.description}
            </p>

            <div className="space-y-5 pt-5 border-t border-[rgba(23,63,53,0.08)]">
              <div>
                <h4 className="text-xs font-bold text-[#173F35] uppercase tracking-widest mb-2.5">
                  Who is it for?
                </h4>
                <p
                  className="text-xs leading-relaxed p-3.5 rounded-xl border"
                  style={{
                    backgroundColor: "#F8F7F2",
                    borderColor: "rgba(23,63,53,0.06)",
                    color: "rgba(32,37,34,0.8)",
                  }}
                >
                  Designed for property owners, residents, tenants, or businesses requiring
                  structured, dependable {selectedService.title.toLowerCase()} services.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#173F35] uppercase tracking-widest mb-2.5">
                  What's included?
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "Structured room-by-room checklist",
                    "Surfaces & fixture cleaning",
                    "Dusting & debris removal",
                    "Floor care & finishing",
                    "Final customer inspection",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs" style={{ color: "rgba(32,37,34,0.85)" }}>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#173F35] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#173F35] uppercase tracking-widest mb-2.5">
                  What affects the quote?
                </h4>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(32,37,34,0.7)" }}>
                  Property size, current condition, number of rooms, your location across Sri Lanka, and any specific custom requirements.
                </p>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[rgba(23,63,53,0.08)] flex items-center justify-between gap-4">
              <button
                onClick={() => setSelectedService(null)}
                className="btn btn-secondary btn-sm"
              >
                Close
              </button>
              <Link
                href={`/quote?service=${encodeURIComponent(selectedService.title)}`}
                className="btn btn-primary btn-sm flex items-center gap-1.5"
                onClick={() => setSelectedService(null)}
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
