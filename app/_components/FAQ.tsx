"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, MessageCircle } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: "pricing",
    question: "How does Tidy Up pricing work?",
    answer:
      "Final pricing depends on property size, condition, location and your specific cleaning requirements. Every space is unique, so we provide custom quotations rather than blind fixed rates.",
  },
  {
    id: "inspection",
    question: "Is an inspection always required?",
    answer:
      "Not for every job. Simple regular cleans or clear photo reviews allow us to provide upfront estimates. For larger properties, deep cleans, or post-construction jobs, we may arrange an inspection before confirming the final quote.",
  },
  {
    id: "areas",
    question: "What areas of Sri Lanka do you cover?",
    answer:
      "Tidy Up serves customers across Sri Lanka, including Colombo, Kandy, Galle, Negombo, Jaffna, Kurunegala, Matara, and surrounding regions. Service availability may vary depending on location and service type.",
  },
  {
    id: "services-offered",
    question: "What services do you provide?",
    answer:
      "We provide residential cleaning (regular, deep, full home, move-in/out), specialized cleaning (sofa, mattress, carpet, curtain, window, floor, kitchen, bathroom, AC cleaning), commercial cleaning (offices, retail, restaurants, Airbnb, hotels), and project cleaning (post-construction, events, vacant properties).",
  },
  {
    id: "supplies",
    question: "Do I need to provide cleaning supplies?",
    answer:
      "Our team arrives equipped with professional cleaning tools and supplies. If you have specific preferred products or delicate materials, you can let us know when requesting your quote.",
  },
  {
    id: "booking-process",
    question: "How do I request a quotation?",
    answer:
      "Simply click 'Get a Quote', fill in your property details, select the services you need, and optionally upload photos. Our team will review your request and get back to you promptly.",
  },
  {
    id: "payment",
    question: "When do I pay for the cleaning?",
    answer:
      "You review and approve the quotation before work begins. Payment policies are straightforward and confirmed upon booking.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="faq"
      className="section bg-white"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Header Column */}
          <div className="lg:col-span-4">
            <p className="label-sm mb-3">FAQ</p>
            <h2 id="faq-heading" className="heading-xl mb-4 text-[#173F35]">
              Frequently asked questions.
            </h2>
            <p className="body-md text-[#202522]/80 mb-6">
              Have questions about our islandwide service, quotation process, or specific cleaning services? We're here to answer.
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/quote"
                className="btn btn-primary btn-sm justify-center"
              >
                Request a Quote
              </Link>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567"}?text=${encodeURIComponent("Hi Tidy Up, I have a question about your services.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm justify-center flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#7FA69A]" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Accordion Column */}
          <div className="lg:col-span-8">
            <dl className="divide-y divide-[rgba(23,63,53,0.08)]">
              {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className="py-4">
                    <dt>
                      <button
                        className="w-full text-left py-3 flex items-center justify-between gap-4 font-semibold text-base md:text-lg text-[#173F35] hover:text-[#7FA69A] transition-colors cursor-pointer"
                        onClick={() => toggle(faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${faq.id}`}
                        id={`faq-btn-${faq.id}`}
                      >
                        <span>{faq.question}</span>
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                            isOpen
                              ? "bg-[#173F35] text-white"
                              : "bg-[#F8F7F2] text-[#173F35]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                      </button>
                    </dt>
                    {isOpen && (
                      <dd
                        id={`faq-answer-${faq.id}`}
                        role="region"
                        aria-labelledby={`faq-btn-${faq.id}`}
                        className="pt-2 pb-4 body-md text-[#202522]/80 text-sm md:text-base leading-relaxed"
                      >
                        {faq.answer}
                      </dd>
                    )}
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
