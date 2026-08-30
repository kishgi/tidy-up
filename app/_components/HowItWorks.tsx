import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Step {
  number: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Tell us what you need",
    description:
      "Share your location, property details and cleaning requirements online or via WhatsApp.",
  },
  {
    number: "02",
    title: "We review the details",
    description:
      "We'll assess the information, photos, and property size to determine the best next step.",
  },
  {
    number: "03",
    title: "Inspection when needed",
    description:
      "For certain large or deep cleaning jobs, we'll inspect the space before confirming the final quotation.",
  },
  {
    number: "04",
    title: "Get your quotation",
    description:
      "We'll explain the service checklist and provide the transparent, applicable quotation.",
  },
  {
    number: "05",
    title: "We clean",
    description:
      "Our cleaning team arrives prepared and completes the agreed cleaning service thoroughly.",
  },
  {
    number: "06",
    title: "Final check",
    description:
      "You inspect the completed work to ensure everything meets your expectations.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section bg-white"
      aria-labelledby="how-it-works-heading"
    >
      <div className="container">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <p className="label-sm mb-3">The Process</p>
          <h2 id="how-it-works-heading" className="heading-xl max-w-lg">
            Simple from start to finish.
          </h2>
          <p className="body-lg mt-3 max-w-xl">
            Getting your space cleaned is straightforward, transparent, and built around your convenience.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
          {steps.map((step, i) => (
            <div key={step.number} className="relative flex flex-col p-6 rounded-xl bg-[#F8F7F2] border border-[rgba(23,63,53,0.08)]">
              <span className="step-number text-lg mb-3 block text-[#7FA69A] font-bold">
                {step.number}
              </span>
              <h3 className="heading-md mb-2">
                {step.title}
              </h3>
              <p className="body-md text-sm text-[#202522]/75 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Action Callout */}
        <div className="p-8 rounded-2xl bg-[#173F35] text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="heading-md text-white mb-1">Ready to start?</h3>
            <p className="text-sm text-[#F8F7F2]/80">
              Request a quotation online in under 2 minutes.
            </p>
          </div>
          <Link href="/quote" className="btn btn-secondary btn-lg bg-white text-[#173F35] border-white hover:bg-[#F8F7F2] flex items-center gap-2 whitespace-nowrap">
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
