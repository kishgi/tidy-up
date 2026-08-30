"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How much does cleaning cost?",
    answer: "Costs vary depending on the size, condition, location and type of service required. We provide clear, itemised quotations — no hidden fees.",
  },
  {
    question: "Why don't you show fixed prices?",
    answer: "Every space is different. A generic flat rate would either overcharge or underserve you. Tailored quotes ensure accuracy.",
  },
  {
    question: "Do you inspect the property?",
    answer: "For larger, complex or post-construction jobs we may inspect the space before finalising the quotation.",
  },
  {
    question: "Can I get an estimate from photos?",
    answer: "Yes. Sharing photos of your space through our quote form or WhatsApp helps us provide a more accurate preliminary estimate.",
  },
  {
    question: "Do you clean apartments?",
    answer: "Yes. We clean studios, apartments and residential complexes across Sri Lanka.",
  },
  {
    question: "Do you provide cleaning equipment?",
    answer: "Yes. Our team brings professional cleaning products and tools appropriate for the job.",
  },
  {
    question: "How long does cleaning take?",
    answer: "It depends on the service. A standard home clean might take 2–4 hours. Post-construction or large-scale jobs take longer.",
  },
  {
    question: "Do you offer recurring cleaning?",
    answer: "Yes. We offer weekly, bi-weekly and monthly cleaning plans for homes and offices.",
  },
  {
    question: "Do you serve my area?",
    answer: "We operate islandwide — Colombo, Kandy, Galle, Jaffna, Negombo and more. Mention your location in your quote request.",
  },
  {
    question: "Do you clean offices?",
    answer: "Yes. We clean offices, retail spaces, restaurants, Airbnb properties and hotels.",
  },
  {
    question: "What happens after I request a quote?",
    answer: "We review your details, contact you if more information is needed, inspect the space when required, then provide a clear quotation.",
  },
  {
    question: "When do I pay?",
    answer: "Payment terms are confirmed at the quotation stage. Payment is typically made upon completion and your final inspection.",
  },
  {
    question: "Can I request multiple services together?",
    answer: "Yes. You can combine home cleaning, sofa, mattress, AC or any other services in a single request.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="section bg-[#F8F7F2] border-t border-[rgba(32,37,34,0.12)]"
      aria-labelledby="faq-heading"
    >
      <div className="container">

        {/* ── HEADER ─────────────────────────────────────────── */}
        <div className="mb-10 max-w-xl">
          <p className="type-label mb-3">FREQUENTLY ASKED</p>
          <h2 id="faq-heading" className="type-h1 text-[#173F35]">
            EVERYTHING<br />YOU NEED<br />TO KNOW.
          </h2>
        </div>

        {/* ── ACCORDION (2 COLUMNS) ───────────────────────────── */}
        {(() => {
          const half = Math.ceil(faqs.length / 2);
          const col1 = faqs.slice(0, half);
          const col2 = faqs.slice(half);

          const renderFaqItem = (faq: FAQItem, idx: number) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="border-b border-[rgba(32,37,34,0.12)]">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between py-4 gap-6 text-left bg-transparent border-none cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-[#202522] group-hover:text-[#173F35] transition-colors leading-snug">
                    {faq.question}
                  </span>
                  <span
                    className={`text-xl font-light flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-45 text-[#173F35]" : "text-[#202522]/40"
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 text-sm text-[#202522]/65 leading-relaxed max-w-2xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          };

          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 items-start">
              <div className="border-t border-[rgba(32,37,34,0.12)]">
                {col1.map((faq, i) => renderFaqItem(faq, i))}
              </div>
              <div className="border-t border-[rgba(32,37,34,0.12)]">
                {col2.map((faq, i) => renderFaqItem(faq, i + half))}
              </div>
            </div>
          );
        })()}

      </div>
    </section>
  );
}
