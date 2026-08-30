"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { serviceCategories, discoveryMappings } from "../_data/services";

const categoryNumbers: Record<string, string> = {
  residential: "01",
  specialized: "02",
  commercial: "03",
  project: "04",
};

export default function Services() {
  const [activeCategoryId, setActiveCategoryId] =
    useState<string>("residential");

  const activeCategory =
    serviceCategories.find((c) => c.id === activeCategoryId) ||
    serviceCategories[0];

  return (
    <section
      id="services"
      className="section bg-[#F8F7F2] border-t border-[rgba(32,37,34,0.12)]"
      aria-labelledby="services-heading"
    >
      <div className="container">
        {/* ── HEADER ─────────────────────────────────────────── */}
        <div className="mb-10 max-w-2xl">
          <p className="type-label mb-3">WHAT WE DO</p>
          <h2 id="services-heading" className="type-h1 text-[#173F35]">
            WE CLEAN THE
            <br />
            SPACES THAT
            <br />
            MATTER.
          </h2>
        </div>

        {/* ── CATEGORY LIST ───────────────────────────────────── */}
        <div className="border-t border-[rgba(32,37,34,0.12)]">
          {serviceCategories.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            const num = categoryNumbers[cat.id];

            return (
              <div
                key={cat.id}
                className="border-b border-[rgba(32,37,34,0.12)]"
              >
                {/* Category row — click or hover to expand */}
                <button
                  className="w-full text-left py-6 flex items-center justify-between gap-8 group cursor-pointer bg-transparent border-none"
                  onClick={() => setActiveCategoryId(isActive ? "" : cat.id)}
                  aria-expanded={isActive}
                >
                  <div className="flex items-baseline gap-6">
                    <span
                      className="font-mono text-xs font-bold tracking-widest"
                      style={{ color: "rgba(32,37,34,0.3)" }}
                    >
                      {num}
                    </span>
                    <span
                      className={`font-black text-2xl sm:text-3xl uppercase tracking-tight transition-colors duration-200 ${
                        isActive
                          ? "text-[#173F35]"
                          : "text-[#202522] group-hover:text-[#173F35]"
                      }`}
                      style={{ letterSpacing: "-0.025em" }}
                    >
                      {cat.title}
                    </span>
                  </div>

                  <span
                    className={`text-2xl font-light transition-transform duration-300 ${
                      isActive
                        ? "rotate-45 text-[#173F35]"
                        : "text-[#202522]/40"
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {/* Expanded service list */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pt-4">
                        {/* Description */}
                        <p className="text-sm text-[#202522]/60 mb-6 max-w-lg leading-relaxed">
                          {cat.description}
                        </p>

                        {/* Service list */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
                          {cat.services.map((svc, idx) => (
                            <Link
                              key={svc.id}
                              href={`/quote?service=${encodeURIComponent(svc.title)}`}
                              className={`group flex items-center justify-between py-3.5 pr-4 border-b border-[rgba(32,37,34,0.08)] hover:text-[#173F35] transition-colors`}
                            >
                              <span className="text-sm font-semibold text-[#202522] group-hover:text-[#173F35] transition-colors">
                                {svc.title}
                              </span>
                              <span className="text-[#202522]/30 group-hover:text-[#173F35] group-hover:translate-x-1 transition-all duration-150">
                                →
                              </span>
                            </Link>
                          ))}
                        </div>

                        {/* Quote CTA */}
                        <div className="mt-6">
                          <Link
                            href={`/quote?service=${encodeURIComponent(cat.services[0]?.title || "")}`}
                            className="btn btn-primary btn-sm"
                          >
                            REQUEST A QUOTE →
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ── DISCOVERY HELPER ────────────────────────────────── */}
        {/* <div className="mt-12 border-t border-[rgba(32,37,34,0.12)] pt-8">
          <p className="type-label mb-4">NOT SURE WHAT YOU NEED?</p>
          <div className="space-y-0">
            {discoveryMappings.map((m) => (
              <Link
                key={m.targetServiceId}
                href={`/quote?service=${encodeURIComponent(m.targetServiceName)}`}
                className="flex items-center justify-between py-4 border-b border-[rgba(32,37,34,0.08)] group"
              >
                <span className="text-sm text-[#202522]/70 italic">
                  "{m.prompt}"
                </span>
                <span className="text-sm font-bold text-[#173F35] group-hover:underline underline-offset-2 transition-all">
                  {m.targetServiceName} →
                </span>
              </Link>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}
